# Changed — Bundle Modifications Report (Part 013 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `13 / 82` (**311** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/242.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/242.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee)

#### 26. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L209-L223` → after: `L755-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L755-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/242.js#L755-L765) · [Before (L209-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/242.js#L209-L223)

```diff
-     let OC = null;
- 
-     function zC() {
-       if (null === OC) {
-         const ss = Ps.split(ps.w),
-           Cs = new Map,
-           ts = new ps.A(Es);
-         let ks = 0,
-           os = 0;
-         for (; !ts.done;) {
-           ks += (0, ps.Q)(ts.next());
-           const Es = ts.next();
-           Cs.set(ks, Object.freeze(ss.slice(os, os + Es))), os += Es
-         }
-         OC = Cs
+     const ib = [1, 2, 3, 4];
+     async function ab(bb, Lb) {
+       const Qb = await Tb(bb, Lb);
+       if ("taken" !== Qb.outcome) return Qb;
+       for (const Yb of ib) {
+         const Qb = kb(Lb, Yb),
+           Vb = await Tb(bb, Qb);
+         if ("taken" !== Vb.outcome) return Vb
+       }
+       return {
+         outcome: "taken"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/243.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/243.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9)

#### 1. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L4)

```diff
-   36572: (ss, Cs, ts) => {
+   36673: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L6)

```diff
-       e: () => Ps
+       c: () => fb
```

#### 3. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L8-L10` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L8-L12) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L8-L10)

```diff
-     var ks = ts(1325),
-       os = ts.n(ks),
-       Es = ts(1516);
+     var Yb = Qb(5872),
+       Vb = Qb(1477),
+       Hb = Qb(4687),
+       Sb = Qb(1811),
+       rb = Qb(1569);
```

#### 4. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L14-L178` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L16-L17) · [Before (L14-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L14-L178)

```diff
-         owned: Cs,
-         total: ts
-       } = ss;
-       return ts <= 1 ? null : (0, Es.jsx)("span", {
-         className: "TierPips",
-         children: Array.from({
-           length: ts
-         }, ((ss, ts) => (0, Es.jsx)("span", {
-           className: os()("TierPip", {
-             Filled: ts < Cs
-           })
-         }, ts)))
-       })
-     }
-   },
-   42580: (ss, Cs, ts) => {
- ... (149 more removed lines; see GitHub link above)
+         text: Lb,
+         shareLabel: Qb
```

#### 5. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L182-L198` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L21) · [Before (L182-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L182-L198)

```diff
-       } = (0, xs.F)(), Ps = (0, ws.d)("itemInfo", (ss => ss[ts])), {
-         lore: Os,
-         droppedBy: zs
-       } = function(ss) {
-         if ("string" !== typeof ss) return {
-           lore: ss,
-           droppedBy: null
-         };
-         const Cs = bs.exec(ss);
-         return null === Cs ? {
-           lore: ss,
-           droppedBy: null
-         } : {
-           lore: "" === Cs[1] ? void 0 : Cs[1],
-           droppedBy: Cs[2]
-         }
- ... (1 more removed lines; see GitHub link above)
+       } = (0, Vb.F)(), [mb, Ab] = (0, Hb.k)(), Fb = void 0 !== Qb && (0, Hb.c)();
```

#### 6. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L200-L287` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L23-L25) · [Before (L200-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L200-L287)

```diff
-         className: "BoardChipTooltip",
-         children: [(0, vs.jsxs)("div", {
-           className: "BoardChipTooltipHeader",
-           children: [(0, vs.jsx)("span", {
-             className: "BoardChipTooltipIcon",
-             children: (0, vs.jsx)(as, {
-               itemName: ts
-             })
-           }), (0, vs.jsx)(Ms.c, {
-             text: null !== (Cs = null === Ps || void 0 === Ps ? void 0 : Ps.displayName) && void 0 !== Cs ? Cs : ts,
-             className: "BoardChipTooltipName"
-           })]
-         }), (void 0 !== Os || null !== zs) && (0, vs.jsxs)("div", {
-           className: "BoardChipTooltipBody",
-           children: [void 0 !== Os && (0, vs.jsx)(Ms.c, {
-             text: Os,
- ... (72 more removed lines; see GitHub link above)
+         className: "CopyTextRow",
+         children: [(0, rb.jsx)("div", {
+           className: "CopyTextRowText",
```

#### 7. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L289-L296` → after: `L27-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L27-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L27-L40) · [Before (L289-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L289-L296)

```diff
-         }), (0, vs.jsxs)("div", {
-           className: "BoardDetailHeading",
-           children: [(0, vs.jsx)("h3", {
-             children: ts
-           }), (0, vs.jsx)("span", {
-             className: "BoardDetailStatus",
-             children: ks
-           })]
+         }), (0, rb.jsx)(Sb.e, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+             Fb ? (0, Hb.g)(Lb, {
+               useShareSheet: !0,
+               onOutcome: bb => {
+                 "copied" === bb && Ab()
+               }
+             }) : ((0, Yb.c)(Lb).catch((bb => {
+               console.error("Failed to copy text:", bb)
+             })), Ab())
+           },
+           disabled: mb,
+           children: mb ? fb("general:copied") : Fb ? Qb : fb("general:copy")
```

#### 8. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L300-L342` → after: `L44-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L44-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L44-L53) · [Before (L300-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L300-L342)

```diff
- 
-     function Ls(ss) {
-       let {
-         coins: Cs,
-         children: ts
-       } = ss;
-       return (0, vs.jsxs)("div", {
-         className: "BoardWallet",
-         children: [(0, vs.jsx)(Bs, {
-           itemName: Vs,
-           amount: Cs
-         }), ts]
-       })
-     }
-     var gs = ts(41675);
-     const Us = "containmentCodexView";
- ... (27 more removed lines; see GitHub link above)
+   },
+   37012: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       DevPhoneTestOverlay: () => Zb
+     });
+     var Yb = Qb(73),
+       Vb = (bb => (bb[bb.Border = -1] = "Border", bb[bb.Data = 0] = "Data", bb[bb.Function = 1] = "Function", bb[bb.Position = 2] = "Position", bb[bb.Timing = 3] = "Timing", bb[bb.Alignment = 4] = "Alignment", bb))(Vb || {});
+     const Hb = [1, 0],
+       Sb = [2, 3],
+       rb = [3, 2],
```

#### 9. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L344-L346` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L55-L58) · [Before (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L344-L346)

```diff
-         codexContained: `${ls}:codexContainedBadge`,
-         codexEncountered: `${ls}:codexEncounteredBadge`,
-         codexUnidentified: `${ls}:codexUnidentifiedBadge`
+         L: [0, 1],
+         M: Hb,
+         Q: Sb,
+         H: rb
```

#### 10. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L348-L639` → after: `L60-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L60-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L60-L93) · [Before (L348-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L348-L639)

```diff
-       Zs = ["94%", "81%", "88%", "46%", "72%"];
- 
-     function Qs(ss) {
-       let {
-         entry: Cs
-       } = ss;
-       const {
-         t: ts
-       } = (0, xs.F)();
-       return (0, vs.jsx)("span", {
-         className: hs()("BoardBadge", is[Cs.codexEntryState]),
-         children: ts(rs[Cs.codexEntryState])
-       })
-     }
- 
-     function Is(ss) {
- ... (276 more removed lines; see GitHub link above)
+       mb = /^\d*$/,
+       Ab = /^[A-Z0-9 $%*+./:-]*$/,
+       Fb = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
+       wb = 1,
+       Xb = 40,
+       Gb = [
+         [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
+         [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
+         [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
+         [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
+       ],
+       Tb = [
+         [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
+         [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
+         [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
+         [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L642-L648` → after: `L96-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L96-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L96-L135) · [Before (L642-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L642-L648)

```diff
-         if ("loadoutUpgrade" === ts || !ks || "loadoutEquip" === ts === os || !os && Ps) return null;
-         return {
-           board: DC(ss, {
-             ...Cs,
-             loadoutPerkEquipped: !os
-           }),
-           notice: fC(os ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", Es)
+         this.mask = Yb, this.applyMask(Yb), this.drawFormatBits(Yb)
+       }
+       size;
+       mask;
+       modules = [];
+       types = [];
+       getModule(bb, Lb) {
+         return bb >= 0 && bb < this.size && Lb >= 0 && Lb < this.size && this.modules[Lb][bb]
+       }
+       drawFunctionPatterns() {
+         for (let Qb = 0; Qb < this.size; Qb++) this.setFunctionModule(6, Qb, Qb % 2 === 0, Vb.Timing), this.setFunctionModule(Qb, 6, Qb % 2 === 0, Vb.Timing);
+         this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
+         const bb = this.getAlignmentPatternPositions(),
+           Lb = bb.length;
+         for (let Qb = 0; Qb < Lb; Qb++)
+           for (let Yb = 0; Yb < Lb; Yb++) 0 === Qb && 0 === Yb || 0 === Qb && Yb === Lb - 1 || Qb === Lb - 1 && 0 === Yb || this.drawAlignmentPattern(bb[Qb], bb[Yb]);
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L690-L721` → after: `L138-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L138-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L138-L145) · [Before (L690-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L690-L721)

```diff
-     }
- 
-     function xC(ss, Cs, ts, ks) {
-       const os = {
-         ...Cs,
-         loadoutSlotEquippedId: ts,
-         loadoutSlotOptions: Cs.loadoutSlotOptions.map((ss => null !== ks && ss.loadoutOptionId === ks.loadoutOptionId ? ks : ss))
-       };
-       return {
-         ...ss,
-         loadoutSlots: ss.loadoutSlots.map((ss => ss === Cs ? os : ss))
-       }
-     }
- 
-     function DC(ss, Cs) {
-       return {
- ... (16 more removed lines; see GitHub link above)
+       drawFinderPattern(bb, Lb) {
+         for (let Qb = -4; Qb <= 4; Qb++)
+           for (let Yb = -4; Yb <= 4; Yb++) {
+             const Hb = Math.max(Math.abs(Yb), Math.abs(Qb)),
+               Sb = bb + Yb,
+               rb = Lb + Qb;
+             Sb >= 0 && Sb < this.size && rb >= 0 && rb < this.size && this.setFunctionModule(Sb, rb, 2 !== Hb && 4 !== Hb, Vb.Position)
+           }
```

#### 13. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L723-L730` → after: `L147-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L147-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L147-L200) · [Before (L723-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L723-L730)

```diff
-     }
- 
-     function fC(ss, Cs) {
-       return {
-         loadoutNoticeKey: ss,
-         loadoutNoticeRefused: !1,
-         loadoutNoticeName: Cs,
-         loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
+       drawAlignmentPattern(bb, Lb) {
+         for (let Qb = -2; Qb <= 2; Qb++)
+           for (let Yb = -2; Yb <= 2; Yb++) this.setFunctionModule(bb + Yb, Lb + Qb, 1 !== Math.max(Math.abs(Yb), Math.abs(Qb)), Vb.Alignment)
+       }
+       setFunctionModule(bb, Lb, Qb) {
+         let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Vb.Function;
+         this.modules[Lb][bb] = Qb, this.types[Lb][bb] = Yb
+       }
+       addEccAndInterleave(bb) {
+         const Lb = this.version,
+           Qb = this.ecc;
+         if (bb.length !== jb(Lb, Qb)) throw new RangeError("Invalid argument");
+         const Yb = Tb[Qb[0]][Lb],
+           Vb = Gb[Qb[0]][Lb],
+           Hb = Math.floor(ob(Lb) / 8),
+           Sb = Yb - Hb % Yb,
+ ... (38 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L732-L740` → after: `L202-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L202-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L202-L234) · [Before (L732-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L732-L740)

```diff
-     }
-     const HC = "containmentLoadoutView";
-     class TC extends kC {
-       constructor(ss, Cs, ts, ks) {
-         super(ss, Cs, ts, ks, ((ss, Cs) => ({
-           messageType: "containmentLoadoutAction",
-           data: {
-             loadoutAction: ss,
-             loadoutOptionId: Cs
+       applyMask(bb) {
+         if (bb < 0 || bb > 7) throw new RangeError("Mask value out of range");
+         for (let Lb = 0; Lb < this.size; Lb++)
+           for (let Qb = 0; Qb < this.size; Qb++) {
+             let Yb;
+             switch (bb) {
+               case 0:
+                 Yb = (Qb + Lb) % 2 === 0;
+                 break;
+               case 1:
+                 Yb = Lb % 2 === 0;
+                 break;
+               case 2:
+                 Yb = Qb % 3 === 0;
+                 break;
+               case 3:
+ ... (17 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L742-L743` → after: `L236-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L236-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L236-L251) · [Before (L742-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L742-L743)

```diff
-         })), zC), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = ss => {
-           this.slot = ss, this.selectedId = MC(this.board, ss), this.emit()
+       }
+       getPenaltyScore() {
+         let bb = 0;
+         for (let Yb = 0; Yb < this.size; Yb++) {
+           let Lb = !1,
+             Qb = 0;
+           const Vb = [0, 0, 0, 0, 0, 0, 0];
+           for (let Hb = 0; Hb < this.size; Hb++) this.modules[Yb][Hb] === Lb ? (Qb++, 5 === Qb ? bb += 3 : Qb > 5 && bb++) : (this.finderPenaltyAddHistory(Qb, Vb), Lb || (bb += 40 * this.finderPenaltyCountPatterns(Vb)), Lb = this.modules[Yb][Hb], Qb = 1);
+           bb += 40 * this.finderPenaltyTerminateAndCount(Lb, Qb, Vb)
+         }
+         for (let Yb = 0; Yb < this.size; Yb++) {
+           let Lb = !1,
+             Qb = 0;
+           const Vb = [0, 0, 0, 0, 0, 0, 0];
+           for (let Hb = 0; Hb < this.size; Hb++) this.modules[Hb][Yb] === Lb ? (Qb++, 5 === Qb ? bb += 3 : Qb > 5 && bb++) : (this.finderPenaltyAddHistory(Qb, Vb), Lb || (bb += 40 * this.finderPenaltyCountPatterns(Vb)), Lb = this.modules[Hb][Yb], Qb = 1);
+           bb += 40 * this.finderPenaltyTerminateAndCount(Lb, Qb, Vb)
```

#### 16. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L746-L747` → after: `L263-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L263-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L263-L271) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L746-L747)

```diff
-       messageOpens(ss) {
-         return ss.loadoutMessageOpens
+       getAlignmentPatternPositions() {
+         if (1 === this.version) return [];
+         {
+           const bb = Math.floor(this.version / 7) + 2,
+             Lb = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * bb - 2)),
+             Qb = [6];
+           for (let Yb = this.size - 7; Qb.length < bb; Yb -= Lb) Qb.splice(1, 0, Yb);
+           return Qb
+         }
```

#### 17. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L749-L750` → after: `L273-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L273-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L273-L276) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L749-L750)

```diff
-       messageNotice(ss) {
-         return ss.loadoutNotice
+       finderPenaltyCountPatterns(bb) {
+         const Lb = bb[1],
+           Qb = Lb > 0 && bb[2] === Lb && bb[3] === 3 * Lb && bb[4] === Lb && bb[5] === Lb;
+         return (Qb && bb[0] >= 4 * Lb && bb[6] >= Lb ? 1 : 0) + (Qb && bb[6] >= 4 * Lb && bb[0] >= Lb ? 1 : 0)
```

#### 18. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L752-L753` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L278-L279) · [Before (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L752-L753)

```diff
-       openingSelection(ss) {
-         return MC(ss, this.slot)
+       finderPenaltyTerminateAndCount(bb, Lb, Qb) {
+         return bb && (this.finderPenaltyAddHistory(Lb, Qb), Lb = 0), Lb += this.size, this.finderPenaltyAddHistory(Lb, Qb), this.finderPenaltyCountPatterns(Qb)
```

#### 19. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L755-L763` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L281-L282) · [Before (L755-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L755-L763)

```diff
-       buildSnapshot() {
-         return {
-           open: this.open,
-           loadout: this.board,
-           slot: this.slot,
-           selectedId: this.selectedId,
-           pending: this.requests.isPending(),
-           notice: this.notice
-         }
+       finderPenaltyAddHistory(bb, Lb) {
+         0 === Lb[0] && (bb += this.size), Lb.pop(), Lb.unshift(bb)
```

#### 20. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L767-L801` → after: `L286-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L286-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L286-L288) · [Before (L767-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L767-L801)

```diff
-     function MC(ss, Cs) {
-       if ("loadoutPerks" === Cs) {
-         var ts;
-         const Cs = ss.loadoutPerks;
-         return (null !== (ts = Cs.find((ss => ss.loadoutPerkEquipped))) && void 0 !== ts ? ts : Cs[0]).loadoutPerkId
-       }
-       return PC(ss, Cs).loadoutSlotEquippedId
-     }
-     const wC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
-     var XC = ts(39972),
-       AC = ts(1489);
-     const SC = {
-         loadoutPrimary: `${ls}:loadoutSlotPrimary`,
-         loadoutSecondary: `${ls}:loadoutSlotSecondary`,
-         loadoutOffensive: `${ls}:loadoutSlotOffensive`,
-         loadoutSelfHelp: `${ls}:loadoutSlotSelfHelp`,
- ... (19 more removed lines; see GitHub link above)
+     function ib(bb, Lb, Qb) {
+       if (Lb < 0 || Lb > 31 || bb >>> Lb !== 0) throw new RangeError("Value out of range");
+       for (let Yb = Lb - 1; Yb >= 0; Yb--) Qb.push(bb >>> Yb & 1)
```

#### 21. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L805-L832` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L292) · [Before (L805-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L805-L832)

```diff
-       const ts = Cs.loadoutTargetId;
-       if ("loadoutPerks" === Cs.loadoutTargetSection) {
-         const Cs = ss.loadoutPerks.find((ss => ss.loadoutPerkId === ts));
-         return {
-           name: Cs.loadoutPerkName,
-           owned: Cs.loadoutPerkOwned,
-           equipped: Cs.loadoutPerkEquipped
-         }
-       }
-       const ks = PC(ss, Cs.loadoutTargetSection),
-         os = ks.loadoutSlotOptions.find((ss => ss.loadoutOptionId === ts));
-       return {
-         name: os.loadoutOptionName,
-         owned: os.loadoutOptionOwnedTier > 0,
-         equipped: ks.loadoutSlotEquippedId === ts
-       }
- ... (12 more removed lines; see GitHub link above)
+       return 0 !== (bb >>> Lb & 1)
```

#### 22. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L834-L868` → after: `L294-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L294-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L294-L300) · [Before (L834-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L834-L868)

```diff
- 
-     function GC(ss) {
-       let {
-         view: Cs,
-         onDismiss: ts,
-         children: os
-       } = ss;
-       const {
-         t: Es
-       } = (0, xs.F)(), Ps = Cs.loadout, Os = Cs.open ? Ps.loadoutWalkthrough.map((ss => ({
-         target: ss,
-         info: lC(Ps, ss)
-       }))).find((ss => {
-         let {
-           info: Cs
-         } = ss;
- ... (19 more removed lines; see GitHub link above)
+     class lb {
+       constructor(bb, Lb, Qb) {
+         if (this.mode = bb, this.numChars = Lb, this.bitData = Qb, Lb < 0) throw new RangeError("Invalid argument");
+         this.bitData = Qb.slice()
+       }
+       getData() {
+         return this.bitData.slice()
```

#### 23. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1034-L1086` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L307-L308) · [Before (L1034-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1034-L1086)

```diff
-     function RC(ss) {
-       let {
-         view: Cs,
-         controller: ts,
-         slot: ks,
-         option: os
-       } = ss;
-       const {
-         t: Es
-       } = (0, xs.F)(), Ps = Cs.loadout, Os = os.loadoutOptionOwnedTier, zs = os.loadoutOptionTiers.length, hs = ks.loadoutSlotEquippedId === os.loadoutOptionId, ps = Os < zs ? os.loadoutOptionTiers[Os].loadoutTierCost : null, Ds = null !== ps && oC(Ps, ps), qs = os.loadoutOptionI … [truncated]
-       return (0, vs.jsxs)(vs.Fragment, {
-         children: [(0, vs.jsx)(gC, {
-           icon: os.loadoutOptionIcon,
-           name: os.loadoutOptionName,
-           status: 0 === Os ? Es(`${ls}:loadoutLocked`) : zs > 1 ? Es(`${ls}:loadoutTier`, {
-             tier: (0, CC.T)(Os)
- ... (37 more removed lines; see GitHub link above)
+     function zb(bb, Lb) {
+       return bb[Math.floor((Lb + 7) / 17) + 1]
```

#### 24. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1090-L1140` → after: `L312-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L312-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L312-L314) · [Before (L1090-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1090-L1140)

```diff
-       let {
-         view: Cs,
-         controller: ts,
-         perk: ks
-       } = ss;
-       const {
-         t: os
-       } = (0, xs.F)(), Es = Cs.loadout, Ps = OC(Es), Os = ks.loadoutPerkId, zs = vC();
-       return (0, vs.jsxs)(vs.Fragment, {
-         children: [(0, vs.jsx)(gC, {
-           icon: ks.loadoutPerkIcon,
-           name: ks.loadoutPerkName,
-           status: ks.loadoutPerkOwned ? null : os(`${ls}:loadoutLocked`),
-           locked: !ks.loadoutPerkOwned,
-           equipped: ks.loadoutPerkEquipped
-         }), (0, vs.jsx)("p", {
- ... (35 more removed lines; see GitHub link above)
+       const Lb = [];
+       for (const Qb of bb) ib(Qb, 8, Lb);
+       return new lb(xb, bb.length, Lb)
```

#### 25. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1144-L1168` → after: `L318-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L318-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L318-L324) · [Before (L1144-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1144-L1168)

```diff
-       let {
-         icon: Cs,
-         name: ts,
-         status: ks,
-         locked: os,
-         equipped: Es
-       } = ss;
-       const {
-         t: Ps
-       } = (0, xs.F)();
-       return (0, vs.jsxs)(Rs, {
-         icon: (0, vs.jsx)(as, {
-           itemName: Cs
-         }),
-         name: ts,
-         children: [null !== ks && (0, vs.jsx)("span", {
- ... (9 more removed lines; see GitHub link above)
+       if (!eb(bb)) throw new RangeError("String contains non-numeric characters");
+       const Lb = [];
+       for (let Qb = 0; Qb < bb.length;) {
+         const Yb = Math.min(bb.length - Qb, 3);
+         ib(Number.parseInt(bb.substring(Qb, Qb + Yb), 10), 3 * Yb + 1, Lb), Qb += Yb
+       }
+       return new lb(Nb, bb.length, Lb)
```

#### 26. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1172-L1186` → after: `L328-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L328-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L328-L333) · [Before (L1172-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1172-L1186)

```diff
-       let {
-         view: Cs,
-         controller: ts
-       } = ss;
-       const ks = Cs.loadout;
-       if ("loadoutPerks" === Cs.slot) {
-         const ss = ks.loadoutPerks.find((ss => ss.loadoutPerkId === Cs.selectedId));
-         return (0, vs.jsx)("section", {
-           className: "BoardDetail",
-           children: ss && (0, vs.jsx)(LC, {
-             view: Cs,
-             controller: ts,
-             perk: ss
-           })
-         })
+       if (!Kb(bb)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
+       const Lb = [];
+       let Qb;
+       for (Qb = 0; Qb + 2 <= bb.length; Qb += 2) {
+         let Yb = 45 * Fb.indexOf(bb.charAt(Qb));
+         Yb += Fb.indexOf(bb.charAt(Qb + 1)), ib(Yb, 11, Lb)
```

#### 27. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1188-L1198` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L335) · [Before (L1188-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1188-L1198)

```diff
-       const os = PC(ks, Cs.slot),
-         Es = os.loadoutSlotOptions.find((ss => ss.loadoutOptionId === Cs.selectedId));
-       return (0, vs.jsx)("section", {
-         className: "BoardDetail",
-         children: Es && (0, vs.jsx)(RC, {
-           view: Cs,
-           controller: ts,
-           slot: os,
-           option: Es
-         })
-       })
+       return Qb < bb.length && ib(Fb.indexOf(bb.charAt(Qb)), 6, Lb), new lb(sb, bb.length, Lb)
```

#### 28. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1202-L1249` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L339) · [Before (L1202-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1202-L1249)

```diff
-       let {
-         view: Cs,
-         controller: ts
-       } = ss;
-       const {
-         t: ks
-       } = (0, xs.F)(), os = Cs.loadout, Es = vC();
-       return (0, vs.jsxs)("nav", {
-         className: "LoadoutKit",
-         "aria-label": ks(`${ls}:loadoutKit`),
-         children: [os.loadoutSlots.map((ss => {
-           const os = ss.loadoutSlotOptions.find((Cs => Cs.loadoutOptionId === ss.loadoutSlotEquippedId));
-           return (0, vs.jsxs)("button", {
-             ref: Es("section", ss.loadoutSlotKind),
-             type: "button",
-             className: hs()("LoadoutKitSlot", {
- ... (32 more removed lines; see GitHub link above)
+       return mb.test(bb)
```

#### 29. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1253-L1304` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L343) · [Before (L1253-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1253-L1304)

```diff
-       let {
-         view: Cs,
-         controller: ts
-       } = ss;
-       const {
-         t: ks
-       } = (0, xs.F)(), os = Cs.loadout, Es = os.loadoutPerks.filter((ss => ss.loadoutPerkEquipped)), Ps = vC();
-       return (0, vs.jsxs)("button", {
-         ref: Ps("section", "loadoutPerks"),
-         type: "button",
-         className: hs()("LoadoutKitSlot", "LoadoutPerks", {
-           Selected: "loadoutPerks" === Cs.slot
-         }),
-         onClick: () => {
-           ts.selectSlot("loadoutPerks")
-         },
- ... (36 more removed lines; see GitHub link above)
+       return Ab.test(bb)
```

#### 30. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1307-L1341` → after: `L346-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L346-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L346-L353) · [Before (L1307-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1307-L1341)

```diff
-     function iC(ss) {
-       let {
-         icon: Cs,
-         name: ts,
-         selected: ks,
-         equipped: os,
-         locked: Es,
-         ownedTier: Ps,
-         tiers: Os,
-         buttonRef: zs,
-         onSelect: hs
-       } = ss;
-       const {
-         t: ps
-       } = (0, xs.F)();
-       return (0, vs.jsxs)(Ks, {
- ... (19 more removed lines; see GitHub link above)
+     function pb(bb, Lb) {
+       let Qb = 0;
+       for (const Yb of bb) {
+         const bb = zb(Yb.mode, Lb);
+         if (Yb.numChars >= 1 << bb) return Number.POSITIVE_INFINITY;
+         Qb += 4 + bb + Yb.bitData.length
+       }
+       return Qb
```

#### 31. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1345-L1383` → after: `L357-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L357-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L357-L360) · [Before (L1345-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1345-L1383)

```diff
-       let {
-         view: Cs,
-         controller: ts
-       } = ss;
-       const ks = Cs.loadout,
-         os = vC();
-       if ("loadoutPerks" === Cs.slot) return (0, vs.jsx)("div", {
-         className: "BoardTiles",
-         children: ks.loadoutPerks.map((ss => (0, vs.jsx)(iC, {
-           icon: ss.loadoutPerkIcon,
-           name: ss.loadoutPerkName,
-           selected: Cs.selectedId === ss.loadoutPerkId,
-           equipped: ss.loadoutPerkEquipped,
-           locked: !ss.loadoutPerkOwned,
-           ownedTier: 0,
-           tiers: 0,
- ... (23 more removed lines; see GitHub link above)
+       bb = encodeURI(bb);
+       const Lb = [];
+       for (let Qb = 0; Qb < bb.length; Qb++) "%" !== bb.charAt(Qb) ? Lb.push(bb.charCodeAt(Qb)) : (Lb.push(Number.parseInt(bb.substring(Qb + 1, Qb + 3), 16)), Qb += 2);
+       return Lb
```

#### 32. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1387-L1396` → after: `L364-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L364-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L364-L370) · [Before (L1387-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1387-L1396)

```diff
-       let {
-         loadout: Cs
-       } = ss;
-       return (0, vs.jsx)(Ls, {
-         coins: Cs.loadoutCoins,
-         children: Cs.loadoutHeldParts.filter((ss => ss.loadoutHeldPartAmount > 0)).map((ss => (0, vs.jsx)(Bs, {
-           itemName: ss.loadoutHeldPartItem,
-           amount: ss.loadoutHeldPartAmount
-         }, ss.loadoutHeldPartCurrency)))
-       })
+       if (bb < wb || bb > Xb) throw new RangeError("Version number out of range");
+       let Lb = (16 * bb + 128) * bb + 64;
+       if (bb >= 2) {
+         const Qb = Math.floor(bb / 7) + 2;
+         Lb -= (25 * Qb - 10) * Qb - 55, bb >= 7 && (Lb -= 36)
+       }
+       return Lb
```

#### 33. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1399-L1442` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L373-L374) · [Before (L1399-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1399-L1442)

```diff
-     function QC(ss) {
-       let {
-         controller: Cs
-       } = ss;
-       const ts = (0, ps.g)(HC, Cs.getSnapshot()),
-         {
-           t: ks
-         } = (0, xs.F)();
-       if (null === ts.loadout) return null;
-       const os = ts.notice;
-       return (0, vs.jsx)(GC, {
-         view: ts,
-         onDismiss: Cs.dismiss,
-         children: (0, vs.jsxs)(Gs, {
-           open: ts.open,
-           onDismiss: Cs.dismiss,
- ... (28 more removed lines; see GitHub link above)
+     function jb(bb, Lb) {
+       return Math.floor(ob(bb) / 8) - Gb[Lb[0]][bb] * Tb[Lb[0]][bb]
```

#### 34. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1445-L1470` → after: `L377-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L377-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L377-L381) · [Before (L1445-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1445-L1470)

```diff
-     function JC(ss, Cs, ts) {
-       const ks = ss.locatorEntries.find((ss => ss.locatorEntryId === ts));
-       if (!ks) return null;
-       const os = ks.locatorEntryName;
-       if ("locatorDisarm" === Cs) return ks.locatorEntryArmed ? {
-         board: IC(ss, null),
-         notice: YC("locatorNoticeDisarmed", os)
-       } : null;
-       if ("locatorArm" === Cs) return ks.locatorEntryOwned && !ks.locatorEntryArmed ? {
-         board: IC(ss, ts),
-         notice: YC("locatorNoticeArmed", os)
-       } : null;
-       if (ks.locatorEntryOwned || ss.locatorCoins < ks.locatorEntryPrice) return null;
-       const Es = IC({
-         ...ss,
-         locatorCoins: ss.locatorCoins - ks.locatorEntryPrice
- ... (10 more removed lines; see GitHub link above)
+     function Ib(bb, Lb) {
+       const Qb = Lb.map((bb => 0));
+       for (const Yb of bb) {
+         const bb = Yb ^ Qb.shift();
+         Qb.push(0), Lb.forEach(((Lb, Yb) => Qb[Yb] ^= Eb(Lb, bb)))
```

#### 35. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1475-L1484` → after: `L387-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L387-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L387-L390) · [Before (L1475-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1475-L1484)

```diff
-       return {
-         ...ss,
-         locatorEntries: ss.locatorEntries.map((ss => {
-           const ts = ss.locatorEntryId === Cs;
-           return ss.locatorEntryArmed === ts ? ss : {
-             ...ss,
-             locatorEntryArmed: ts
-           }
-         }))
-       }
+       if (bb >>> 8 !== 0 || Lb >>> 8 !== 0) throw new RangeError("Byte out of range");
+       let Qb = 0;
+       for (let Yb = 7; Yb >= 0; Yb--) Qb = Qb << 1 ^ 285 * (Qb >>> 7), Qb ^= (Lb >>> Yb & 1) * bb;
+       return Qb
```

#### 36. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1488-L1501` → after: `L394-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L394-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L394-L417) · [Before (L1488-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1488-L1501)

```diff
-       return {
-         locatorNoticeKey: ss,
-         locatorNoticeRefused: !1,
-         locatorNoticeName: Cs
-       }
-     }
-     const dC = "containmentLocatorView";
-     class eC extends kC {
-       constructor(ss, Cs, ts, ks) {
-         super(ss, Cs, ts, ks, ((ss, Cs) => ({
-           messageType: "containmentLocatorAction",
-           data: {
-             locatorAction: ss,
-             locatorAnomalyId: Cs
+       const {
+         ecc: Qb = "L",
+         boostEcc: Yb = !1,
+         minVersion: mb = 1,
+         maxVersion: Ab = 40,
+         maskPattern: Fb = -1,
+         border: Gb = 1
+       } = Lb || {}, Tb = "string" === typeof bb ? "" === (ab = bb) ? [] : eb(ab) ? [gb(ab)] : Kb(ab) ? [Jb(ab)] : [Pb(Mb(ab))] : Array.isArray(bb) ? [Pb(bb)] : void 0;
+       var ab;
+       if (!Tb) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof bb);
+       const lb = function(bb, Lb) {
+           let Qb, Yb, Vb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+             fb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
+             mb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+             Ab = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+           if (!(wb <= Vb && Vb <= fb && fb <= Xb) || mb < -1 || mb > 7) throw new RangeError("Invalid value");
+ ... (8 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1503-L1535` → after: `L419-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L419-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L419-L474) · [Before (L1503-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1503-L1535)

```diff
-         })), JC), this.snapshot = this.buildSnapshot()
-       }
-       messageOpens(ss) {
-         return ss.locatorMessageOpens
-       }
-       messageNotice(ss) {
-         return ss.locatorNotice
-       }
-       openingSelection(ss) {
-         var Cs;
-         const ts = ss.locatorEntries;
-         return (null !== (Cs = ts.find((ss => ss.locatorEntryArmed))) && void 0 !== Cs ? Cs : ts[0]).locatorEntryId
-       }
-       buildSnapshot() {
-         return {
-           open: this.open,
- ... (17 more removed lines; see GitHub link above)
+           for (const wb of [Hb, Sb, rb]) Ab && Yb <= 8 * jb(Qb, wb) && (Lb = wb);
+           const Fb = [];
+           for (const Hb of bb) {
+             ib(Hb.mode[0], 4, Fb), ib(Hb.numChars, zb(Hb.mode, Qb), Fb);
+             for (const bb of Hb.getData()) Fb.push(bb)
+           }
+           const Gb = 8 * jb(Qb, Lb);
+           ib(0, Math.min(4, Gb - Fb.length), Fb), ib(0, (8 - Fb.length % 8) % 8, Fb);
+           for (let Hb = 236; Fb.length < Gb; Hb ^= 253) ib(Hb, 8, Fb);
+           const Tb = Array.from({
+             length: Math.ceil(Fb.length / 8)
+           }, (() => 0));
+           return Fb.forEach(((bb, Lb) => Tb[Lb >>> 3] |= bb << 7 - (7 & Lb))), new kb(Qb, Lb, Tb, mb)
+         }(Tb, fb[Qb], mb, Ab, Fb, Yb),
+         Nb = function(bb) {
+           let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+ ... (40 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1538-L1549` → after: `L477-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L477-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L477-L499) · [Before (L1538-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1538-L1549)

```diff
-       return (0, vs.jsx)(vs.Fragment, {
-         children: Array.from({
-           length: 5
-         }, ((ss, Cs) => (0, vs.jsx)("span", {
-           className: "LocatorFly",
-           children: (0, vs.jsx)("img", {
-             src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
-             alt: "",
-             draggable: !1
-           })
-         }, Cs)))
-       })
+       const [bb, Lb] = (0, Yb.useState)((() => (0, cb.k)(window.location.hostname, (0, ub.j)()) ? window.location.href : void 0));
+       return (0, Yb.useEffect)((() => {
+         if (void 0 !== bb) return;
+         let Qb = !0;
+         return async function() {
+           if ((0, Bb.j)(hb.d.localDomain)) return hb.d.localDomain;
+           try {
+             const bb = await fetch(Bb.e, {
+                 cache: "no-store"
+               }),
+               {
+                 addresses: Lb
+               } = await bb.json();
+             return Array.isArray(Lb) && "string" === typeof Lb[0] ? Lb[0] : null
+           } catch (bb) {
+             return console.warn("The dev server gave no LAN address for the phone link", bb), null
+ ... (7 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1554` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L504) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1554)

```diff
-         entry: Cs
+         text: Lb
```

#### 40. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1557-L1578` → after: `L507-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L507-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L507-L526) · [Before (L1557-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1557-L1578)

```diff
-         t: ts
-       } = (0, xs.F)();
-       return Cs.locatorEntryArmed ? (0, vs.jsx)("span", {
-         className: "BoardBadge Armed",
-         children: ts(`${ls}:locatorArmedBadge`)
-       }) : Cs.locatorEntryOwned ? (0, vs.jsx)("span", {
-         className: "BoardBadge",
-         children: ts(`${ls}:locatorOwnedBadge`)
-       }) : null
-     }
- 
-     function Ct(ss) {
-       let {
-         entry: Cs,
-         coins: ts,
-         inTile: ks = !1
- ... (6 more removed lines; see GitHub link above)
+         data: Qb,
+         size: Vb
+       } = (0, Yb.useMemo)((() => Ob(Lb, {
+         ecc: "M",
+         border: 4
+       })), [Lb]), Hb = Qb.flatMap(((bb, Lb) => bb.map(((bb, Qb) => bb ? `M${Qb} ${Lb}h1v1h-1z` : "")))).join("");
+       return (0, yb.jsxs)("svg", {
+         className: "DevPhoneTestQr",
+         viewBox: `0 0 ${Vb} ${Vb}`,
+         shapeRendering: "crispEdges",
+         role: "img",
+         "aria-label": Lb,
+         children: [(0, yb.jsx)("rect", {
+           width: Vb,
+           height: Vb,
+           fill: "white"
+ ... (4 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1584-L1586` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L532) · [Before (L1584-L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1584-L1586)

```diff
-         view: Cs,
-         controller: ts,
-         entry: ks
+         onDismiss: Lb
```

#### 42. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1588-L1590` → after: `L534-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L534-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L534-L543) · [Before (L1588-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1588-L1590)

```diff
-       const {
-         t: os
-       } = (0, xs.F)(), Es = ks.locatorEntryId, Ps = Cs.locators.locatorEntries.find((ss => ss.locatorEntryArmed && ss !== ks));
+       const Qb = Db(),
+         Vb = (0, Yb.useRef)({
+           run: 0,
+           at: -1 / 0
+         });
+       (0, Cb.e)("skipped"), (0, Yb.useEffect)((() => ((0, qb.A)(Wb, {
+         overridesPause: !0
+       }), () => {
+         (0, qb.y)(Wb)
+       })), []);
```

#### 43. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1592-L1611` → after: `L545-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L545-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L545-L548) · [Before (L1592-L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1592-L1611)

```diff
-         className: "BoardActions",
-         children: [ks.locatorEntryArmed && (0, vs.jsx)(fs.P, {
-           disabled: Cs.pending,
-           onClick: () => {
-             ts.act("locatorDisarm", Es)
-           },
-           children: os(`${ls}:locatorDisarm`)
-         }), ks.locatorEntryOwned && !ks.locatorEntryArmed && (0, vs.jsx)(fs.c, {
-           disabled: Cs.pending,
-           onClick: () => {
-             ts.act("locatorArm", Es)
-           },
-           children: os(`${ls}:locatorArm`)
-         }), !ks.locatorEntryOwned && (0, vs.jsxs)("div", {
-           className: "LocatorBuy",
-           children: [(0, vs.jsx)(Ct, {
- ... (4 more removed lines; see GitHub link above)
+         className: "DevPhoneTestOverlay",
+         children: [(0, yb.jsxs)("h1", {
+           className: "DevPhoneTestTitle",
+           children: ["Test on your ", (0, yb.jsx)("span", {
```

#### 44. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1613` → after: `L550-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L550-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L550-L554) · [Before (L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1613)

```diff
-               ts.act("locatorBuy", Es)
+               const bb = performance.now();
+               Vb.current = {
+                 run: (0, cb.i)(Vb.current.run, Vb.current.at, bb),
+                 at: bb
+               }, Vb.current.run >= cb.d && ((0, ub.e)(), Lb())
```

#### 45. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1615-L1708` → after: `L556-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L556-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/243.js#L556-L569) · [Before (L1615-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/243.js#L1615-L1708)

```diff
-             children: os(`${ls}:locatorBuy`)
-           })]
-         }), Ps && !ks.locatorEntryArmed && (0, vs.jsx)("span", {
-           className: "BoardHint",
-           children: os(`${ls}:locatorReplacesHint`, {
-             name: Ps.locatorEntryName
-           })
-         })]
-       })
-     }
- 
-     function kt(ss) {
-       let {
-         entry: Cs
-       } = ss;
-       return "locatorUnseen" === Cs.locatorEntryStanding ? (0, vs.jsx)(as, {
- ... (78 more removed lines; see GitHub link above)
+             children: "p"
+           }), "hone"]
+         }), null === Qb && (0, yb.jsx)("p", {
+           className: "DevPhoneTestBody",
+           children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100)."
+         }), null !== Qb && void 0 !== Qb && (0, yb.jsxs)(yb.Fragment, {
+           children: [(0, yb.jsx)("p", {
+             className: "DevPhoneTestBody",
+             children: "Scan to open this page."
+           }), (0, yb.jsx)(Ub, {
+             text: Qb
+           }), (0, yb.jsx)(tb.c, {
+             text: Qb,
+             shareLabel: "Send to phone"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/244.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/244.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38)

#### 1. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L4)

```diff
-   36580: (ss, Cs, ts) => {
+   36714: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L6-L8` → after: `L6-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L6-L16) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L6-L8)

```diff
-       d: () => os,
-       e: () => Ps,
-       h: () => Es
+       b: () => LL,
+       f: () => zL,
+       h: () => BL,
+       l: () => OL,
+       m: () => tL,
+       o: () => aL,
+       p: () => sL,
+       s: () => xL,
+       v: () => gL,
+       w: () => hL,
+       x: () => PL
```

#### 3. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L10-L11` → after: `L18-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L18-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L18-L36) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L10-L11)

```diff
-     var ks = ts(49);
-     const os = new class {
+     var Yb = Qb(954),
+       Vb = Qb(23),
+       Hb = Qb(111),
+       Sb = Qb(2025),
+       rb = Qb(5981),
+       fb = Qb(4991),
+       mb = Qb(4994),
+       Ab = Qb(5109),
+       Fb = Qb(5107),
+       wb = Qb(40);
+     const {
+       windows: Xb,
+       target: Gb,
+       stepDown: Tb,
+       stepUp: kb,
+       noGain: ib,
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L13-L33` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L38) · [Before (L13-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L13-L33)

```diff
-         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
-       }
-       getInFlight(ss) {
-         var Cs;
-         return null !== (Cs = this.inFlight.get(ss)) && void 0 !== Cs ? Cs : 0
-       }
-       setInFlight(ss, Cs) {
-         this.getInFlight(ss) !== Cs && (this.inFlight.set(ss, Cs), this.notify())
-       }
-       subscribe(ss) {
-         return this.listeners.add(ss), () => {
-           this.listeners.delete(ss)
-         }
-       }
-       getLanding(ss) {
-         var Cs, ts;
- ... (5 more removed lines; see GitHub link above)
+         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
```

#### 5. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L35-L40` → after: `L40-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L40-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L40-L49) · [Before (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L35-L40)

```diff
-       addLanding(ss, Cs) {
-         var ts;
-         const ks = null !== (ts = this.landings.get(ss)) && void 0 !== ts ? ts : [];
-         return this.landings.set(ss, [...ks, Cs]), this.notify(), () => {
-           this.landings.set(ss, this.landings.get(ss).filter((ss => ss !== Cs))), this.notify()
-         }
+       frame(bb, Lb) {
+         const Qb = bb - this.lastMs;
+         this.lastMs = bb;
+         const Yb = function(bb) {
+           if (bb <= 0 || bb > 100) return -1;
+           if (bb <= lb) return 0;
+           if (bb >= Nb && bb <= sb) return 1;
+           return bb >= xb && bb <= zb ? 2 : -1
+         }(Qb);
+         0 === Yb && 2 === this.runBand && Lb && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), Yb !== this.runBand && (this.runBand = Yb, this.runLength = 0), Yb < 0 || ++this.runLength < 3 || (0 === … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L42-L43` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L51-L52) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L42-L43)

```diff
-       notify() {
-         for (const ss of this.listeners) ss()
+       hz() {
+         return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
```

#### 7. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L57-L69` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L56) · [Before (L57-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L57-L69)

```diff
-     function Ps(ss, Cs) {
-       let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-       (0, ks.useLayoutEffect)((() => {
-         if (ts) return os.addLanding(ss, Cs.current)
-       }), [ss, Cs, ts])
-     }
-   },
-   42761: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => os
-     });
-     var ks = ts(42764);
-     async function os() {
+     function gb(bb, Lb, Qb) {
```

#### 8. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L71-L84` → after: `L58-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L58-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L58-L72) · [Before (L71-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L71-L84)

```diff
-         averageColors: ss
-       } = await ts.e(259).then((() => ts(36749)));
-       return new ks.e(ss)
-     }
-   },
-   42736: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => zs
-     });
-     var ks = ts(39780),
-       os = ts(1428),
-       Es = ts(1464),
-       Ps = ts(41629),
-       Os = ts(41683);
+         fast: Yb,
+         masked: Vb,
+         longFrame: Hb,
+         paced: Sb
+       } = bb;
+       return !Hb && (Yb && !Sb || Lb) ? Vb && !Qb ? "hold" : "rise" : Vb ? bb.dropping ? "break" : "hold" : (Hb ? Yb || Lb : Yb && !Qb) ? "hold" : "break"
+     }
+     const Jb = Xb.windowMs,
+       eb = Xb.settleMs,
+       Kb = Xb.graceMs,
+       pb = Xb.minIntervals,
+       Mb = 1e3 * pb / Jb,
+       ob = Math.floor(1e4 / Jb),
+       jb = ib.backoffMs,
+       Ib = ib.maxMs;
```

#### 9. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L87-L119` → after: `L75-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L75-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L75-L88) · [Before (L87-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L87-L119)

```diff
-         var ts;
-         this.classes = ss, this.distanceKey = Cs, this.markers = new Map, this.refs = new Map, this.viewport = {
-           width: window.innerWidth,
-           height: window.innerHeight
-         }, this.render = null, this.Nf = !1, this.lV = () => {
-           this.viewport = {
-             width: window.innerWidth,
-             height: window.innerHeight
-           }
-         }, window.addEventListener("resize", this.lV), null === (ts = window.visualViewport) || void 0 === ts || ts.addEventListener("resize", this.lV)
-       }
-       bindMarker(ss) {
-         const Cs = this.refs.get(ss);
-         if (Cs) return Cs;
-         const ts = Cs => {
-           var ks;
- ... (17 more removed lines; see GitHub link above)
+         let {
+           lowest: Qb,
+           startStep: Yb = 0,
+           noGain: Vb = null,
+           storesNoGain: Hb = !0,
+           upWait: Sb = null,
+           probeShare: rb = 0,
+           fpsCap: fb = null
+         } = Lb;
+         this.hooks = bb, this.step = void 0, this.lowest = void 0, this.phase = {
+           kind: "watch"
+         }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.pr … [truncated]
+         const mb = Qb + 1;
+         this.downUntilMs = new Array(mb).fill(0), this.downBackoffMs = new Array(mb).fill(0), this.noGainFps = new Array(mb).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(mb).fill(0), this.lenientUpFps = new Array(mb).fill(0), t … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L121-L125` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L90-L91) · [Before (L121-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L121-L125)

```diff
-       dispose() {
-         var ss;
-         this.Nf = !0, window.removeEventListener("resize", this.lV), null === (ss = window.visualViewport) || void 0 === ss || ss.removeEventListener("resize", this.lV);
-         for (const Cs of this.markers.values()) Cs.stopObserving();
-         this.markers.clear(), this.refs.clear(), this.render = null
+       currentStep() {
+         return this.step
```

#### 11. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L127` → after: `L93-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L93-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L93-L169) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L127)

```diff
-       place(ss) {
+       frame(bb, Lb, Qb) {
+         let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this.refresh.frame(bb, Qb && !Yb), !Qb) return void this.leave(bb);
+         const Vb = bb - this.lastFrameMs,
+           Hb = this.resizeStall(bb);
+         if (Vb > 2e3 && !Hb && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = bb, this.quietUntilMs = Math.max(this.quietUntilMs, bb + Kb), this.graceUntilMs = bb + Kb, this.windowStartMs = -1, void(this.slowStartMs = -1);
+         Vb > 500 && (this.hitch(bb), Hb && (this.slowStartMs = -1)), this.lastFrameMs = bb, bb >= this.quietUntilMs && this.countWindow(bb, Lb, Yb) || Lb && bb >= this.graceUntilMs && this.countSlow(bb, Yb)
+       }
+       countWindow(bb, Lb, Qb) {
+         if (this.windowStartMs < 0) return !!Lb && (this.windowStartMs = bb, this.lastDrawnMs = bb, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = Qb, !1);
+         if (this.windowMasked ||= Qb, !Lb) return this.windowHeld++, !1;
+         this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, bb - this.lastDrawnMs), this.lastDrawnMs = bb;
+         const Yb = bb - this.windowStartMs;
+         if (Yb < Jb) return !1;
+         const Vb = this.windowIntervals,
+           Hb = 1e3 * Vb / Yb,
+ ... (61 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L129-L283` → after: `L171-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L171-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L171-L211) · [Before (L129-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L129-L283)

```diff
-           render: Cs,
-           viewport: ts
-         } = this;
-         if (!Cs || !ss.target) return;
-         const ks = (50 - Cs.screenBandPct.y) / 100 * ts.height,
-           os = {
-             x: ss.halfSize.width + 8,
-             top: ss.halfSize.height + 8,
-             bottom: ss.halfSize.height + ss.labelsBelow + ks
-           },
-           Es = Cs.projectWorldPosToViewport(ss.target),
-           zs = null !== Es && void 0 !== Es ? Es : Cs.projectWorldPosToScreenPos(ss.target),
-           hs = (0, Os.b)({
-             x: zs.x,
-             y: zs.y,
-             text: Es
- ... (139 more removed lines; see GitHub link above)
+           dropping: Vb,
+           masked: Hb
+         } = Qb;
+         128 === this.windows.length && this.windows.shift(), this.windows.push({
+           atMs: Yb,
+           step: this.step,
+           fps: Math.round(10 * bb) / 10,
+           windows: Lb,
+           masked: Hb,
+           dropping: Vb
+         });
+         const Sb = this.phase;
+         switch (Sb.kind) {
+           case "watch": {
+             Hb || 1 !== Lb || (this.baseFps[this.baseNext] = bb, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
+             const Sb = !Vb && this.keptAfterDip(this.step) && bb >= this.keptFps[this.step] * kb.recoverGain;
+ ... (25 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L285-L317` → after: `L213-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L213-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L213-L278) · [Before (L285-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L285-L317)

```diff
-           }, this.vx(this.view))
-         }), 900)
-       }
-     }
-     var qs = ts(1325),
-       fs = ts.n(qs),
-       Hs = ts(39694),
-       Ts = ts(2477),
-       Ms = ts(4159),
-       ws = ts(1762);
-     const Xs = ts.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
-     const As = ts.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
-     var Ss = ts(1516);
-     const us = {
-         rucksack: {
-           className: "Rucksack",
- ... (17 more removed lines; see GitHub link above)
+             return
+           }
+         }
+       }
+       watch(bb, Lb, Qb, Yb, Vb, Hb) {
+         const Sb = this.climbed;
+         null !== Sb && !Yb && !Vb && ++Sb.heldWindows >= kb.heldWindows && (this.climbed = null, this.record(Hb, bb, "zA"), this.hooks.zA(this.step)), Yb ? (this.dropRun += Lb, this.dropRunFpsSum += bb * Lb, this.dropRunMasked ||= Vb, Vb || (this.dropRunClean += Lb, this.dropRunC … [truncated]
+         const rb = null !== this.climbed ? kb : Tb;
+         if (this.dropRun >= (this.dropRunMasked ? rb.maskedWindows : rb.dropWindows)) {
+           const Lb = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
+             Qb = this.dropRunClean >= Tb.dropWindows && Lb < this.noGainFps[this.step] * ib.heavierShare;
+           this.resetDropRun();
+           const Yb = this.climbed;
+           return void(null !== Yb ? (this.failUp(this.step, Yb.from, bb, Hb), this.climbed = Yb.below) : this.step < this.lowest && (Qb || this.waitOver(Hb)) && (this.climbing = !1, this.phase = {
+             kind: "down",
+             from: this.step,
+ ... (50 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L319-L324` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L280-L282) · [Before (L319-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L319-L324)

```diff
-           bag: ts,
-           contents: ks,
-           pile: os,
-           capacity: Es,
-           full: Ps,
-           children: Os
+           from: Hb,
+           fromFps: Sb,
+           early: rb
```

#### 15. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L326-L347` → after: `L284-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L284-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L284-L328) · [Before (L326-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L326-L347)

```diff
-         const zs = us[ts];
-         return (0, Ss.jsxs)("div", {
-           ref: Cs,
-           className: fs()("GreenvilleBackpackBag", zs.className, {
-             Full: Ps
-           }),
-           children: [Os, (0, Ss.jsx)("img", {
-             className: "GreenvilleBackpackArt",
-             src: zs.back,
-             alt: "",
-             draggable: !1
-           }), "rucksack" === ts && (0, Ss.jsx)(Vs, {
-             contents: ks,
-             capacity: Es
-           }), "basket" === ts && (0, Ss.jsx)(Gs, {
-             pile: os
- ... (6 more removed lines; see GitHub link above)
+         const fb = 0 === Hb && this.storesNoGain,
+           mb = fb ? null !== (Yb = null === (Vb = this.noGain) || void 0 === Vb ? void 0 : Vb.backoffMs) && void 0 !== Yb ? Yb : 0 : this.downBackoffMs[Hb],
+           Ab = 0 === mb ? jb : rb ? mb : Math.min(2 * mb, Ib),
+           Fb = Math.max(Sb, Lb);
+         this.downBackoffMs[Hb] = Ab, this.downUntilMs[Hb] = Qb + Ab, this.noGainFps[Hb] = Fb, fb && (this.noGain = {
+           untilMs: Qb + Ab,
+           backoffMs: Ab,
+           fps: Fb
+         }, this.hooks.noGain(this.noGain)), this.watchAt(Hb), this.setStep(Hb, Lb, Qb, "no_gain")
+       }
+       spoilTrial(bb, Lb, Qb) {
+         bb.probe && (this.probeUntilMs[this.step] = Qb + kb.failWaitsMs[0]), this.watchAt(bb.from), this.setStep(bb.from, Lb, Qb, "spoiled")
+       }
+       failTrialOf(bb, Lb, Qb) {
+         if (!bb.probe) return void this.failUp(this.step, bb.from, Lb, Qb);
+         const Yb = kb.failWaitsMs;
+ ... (29 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L349` → after: `L330-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L330-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L330-L339) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L349)

```diff
-       }));
+       }
+     }
+     var Ob = Qb(36721),
+       Bb = Qb(4413),
+       hb = Qb(5188),
+       tb = Qb(36726);
+     const Cb = "autoGraphics",
+       qb = "autoGraphicsProbe",
+       ub = 6048e5,
+       cb = "startScale";
```

#### 17. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L352-L362` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L342) · [Before (L352-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L352-L362)

```diff
-       for (const {
-           back: ss,
-           front: Cs
-         }
-         of Object.values(us))
-         for (const ts of null === Cs ? [ss] : [ss, Cs]) {
-           const ss = new Image;
-           ss.src = ts, ss.decode().catch((ss => {
-             console.error("[greenville] bag art failed to load", ts, ss)
-           }))
-         }
+       return (0, fb.O)(Vb.c.get("clientEscMenuOptions").pixelScale) * (0, fb.J)()
```

#### 18. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L365-L387` → after: `L345-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L345-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L345-L351) · [Before (L365-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L365-L387)

```diff
-     function Vs(ss) {
-       let {
-         contents: Cs,
-         capacity: ts
-       } = ss;
-       const ks = [...Cs].sort(((ss, Cs) => {
-         let [ts] = ss, [ks] = Cs;
-         return ts.localeCompare(ks)
-       }));
-       let os = 0;
-       return (0, Ss.jsx)("div", {
-         className: "GreenvilleBackpackWindow",
-         children: ks.map((ss => {
-           let [Cs, ks] = ss;
-           const Es = Math.min(1 - os, ks / ts),
-             Ps = (0, Ss.jsx)(as, {
- ... (7 more removed lines; see GitHub link above)
+     function Wb() {
+       const bb = yb(),
+         Lb = (0, fb.s)(bb);
+       return (0, Fb.d)() ? function(bb, Lb) {
+         const Qb = mL(bb, Lb) + 1;
+         return bb.slice(Qb < bb.length ? Qb : 0)
+       }(Lb, bb) : null === (0, Fb.j)() ? Lb : Lb.slice(mL(Lb, bb))
```

#### 19. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L390-L410` → after: `L355-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L355-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L355-L375) · [Before (L390-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L390-L410)

```diff
-     function Gs(ss) {
-       let {
-         pile: Cs
-       } = ss;
-       return (0, Ss.jsx)(Ss.Fragment, {
-         children: Cs.map(((ss, Cs) => {
-           const [ts, ks, os] = ns[Cs];
-           return (0, Ss.jsx)("div", {
-             className: "GreenvilleBasketGood",
-             style: {
-               left: `${ts}%`,
-               top: `${ks}%`,
-               rotate: `${os}deg`
-             },
-             children: (0, Ss.jsx)(Ts.c, {
-               itemName: ss,
- ... (5 more removed lines; see GitHub link above)
+     function Ub() {
+       if (null === Db) {
+         const bb = new URLSearchParams(window.location.search).get("stepProbe"),
+           {
+             keepShare: Lb,
+             weakKeepShare: Qb
+           } = mb.d.probe;
+         if (null === bb) Db = {
+           share: (0, Ab.d)() ? Qb : 0,
+           byUrl: !1
+         };
+         else {
+           const Yb = Number(bb),
+             Vb = 1 === Yb ? (0, Bb.g)() ? Qb : Lb : Yb > .5 && Yb < 1 ? Yb : 0;
+           0 !== Yb && 0 === Vb && console.warn(`?stepProbe=${bb} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Db = {
+             share: Vb,
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L454-L464` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L378-L379) · [Before (L454-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L454-L464)

```diff
-     function Rs(ss, Cs) {
-       const ts = ss.getBoundingClientRect(),
-         ks = Cs.left + Cs.width / 2 - (ts.left + ts.width / 2);
-       return ss.animate([{
-         transform: `translate(${ks}px, ${Cs.bottom-ts.bottom}px) scale(${Cs.width/ts.width})`
-       }, {
-         transform: "none"
-       }], {
-         duration: 480,
-         easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
-       })
+     function Zb() {
+       return Ub().share
```

#### 21. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L467-L532` → after: `L382-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L382-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L382-L388) · [Before (L467-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L467-L532)

```diff
-     function Ls(ss) {
-       let {
-         view: Cs,
-         bursting: ts,
-         leaving: ks,
-         bagRef: Es,
-         cornerBag: Ps,
-         leftFrom: Os
-       } = ss;
-       const {
-         t: zs
-       } = (0, cs.F)(), {
-         isTouchScreen: hs
-       } = (0, Bs.j)(["isTouchScreen"]), xs = (0, os.useRef)(null), Ds = (0, os.useRef)(ts).current;
-       return (0, os.useLayoutEffect)((() => {
-         const ss = xs.current,
- ... (50 more removed lines; see GitHub link above)
+     function nb() {
+       return Ub().byUrl ? qb : Cb
+     }
+ 
+     function vb() {
+       const bb = wb.j.getItem(nb());
+       return "object" !== typeof bb || null === bb || "string" !== typeof bb.gpu ? null : bb
```

#### 22. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L549-L550` → after: `L393-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L393-L395) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L549-L550)

```diff
-         x: Math.min(Math.max(Cs, 32), window.innerWidth - 32),
-         y: Math.min(Math.max(ts, 32), window.innerHeight - 32)
+         untilEpochMs: Date.now() + (bb.untilMs - performance.now()),
+         backoffMs: bb.backoffMs,
+         fps: bb.fps
```

#### 23. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L555-L652` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L400-L404) · [Before (L555-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L555-L652)

```diff
-       let {
-         unload: Cs,
-         from: ts
-       } = ss;
-       const ks = (0, Ms.b)(),
-         [Es, Ps] = (0, os.useState)([]),
-         [Os, zs] = (0, os.useState)([]),
-         hs = (0, os.useRef)(null),
-         xs = (0, os.useRef)(null === Cs || void 0 === Cs ? void 0 : Cs.token);
-       (0, os.useLayoutEffect)((() => {
-         if (null !== Cs && Cs.token !== xs.current && (xs.current = Cs.token, !ks && !(0, ps.b)())) {
-           const ss = function(ss, Cs) {
-             const ts = Math.max(1, Math.min(4, Math.floor(14 / ss.items.length))),
-               ks = [];
-             for (const [Es, Ps] of ss.items) {
-               const ss = Math.min(Ps, ts);
- ... (82 more removed lines; see GitHub link above)
+       return void 0 === bb || "number" !== typeof bb.fps ? null : {
+         untilMs: performance.now() + (bb.untilEpochMs - Date.now()),
+         backoffMs: bb.backoffMs,
+         fps: bb.fps
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L655-L660` → after: `L408-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L408-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L408-L413) · [Before (L655-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L655-L660)

```diff
-     function Zs(ss, Cs, ts) {
-       let {
-         x: ks,
-         y: os
-       } = ss;
-       return `translate(${ks}px, ${os}px) scale(${Cs}) rotate(${ts}deg)`
+     function LL() {
+       if (null === bL) {
+         const bb = new URLSearchParams(window.location.search).get("msaa");
+         bL = Vb.c.get("clientEscMenuOptions").antiAliasing && ("0" === bb || "1" !== bb && !(0, rb.h)("antiAliasing") && (0, Bb.g)())
+       }
+       return bL
```

#### 25. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L664-L739` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L417-L418) · [Before (L664-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L664-L739)

```diff
-       let {
-         flight: Cs,
-         onLanded: ts
-       } = ss;
-       const ks = (0, os.useRef)(null);
-       return (0, os.useEffect)((() => {
-         const {
-           from: ss,
-           burstTo: os,
-           spinDeg: Es,
-           order: Ps
-         } = Cs, Os = ks.current, zs = Os.animate([{
-           transform: Zs(ss, .4, 0),
-           opacity: 0
-         }, {
-           opacity: 1,
- ... (60 more removed lines; see GitHub link above)
+       const Lb = "number" === typeof bb ? Date.now() - bb : -1;
+       return Lb >= 0 && Lb < ub
```

#### 26. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L741-L758` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L420) · [Before (L741-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L741-L758)

```diff
-     const Is = 1800,
-       Ys = [{
-         transform: "scale(1)"
-       }, {
-         transform: "scale(1.12, 0.86)",
-         offset: .3
-       }, {
-         transform: "scale(0.96, 1.05)",
-         offset: .65
-       }, {
-         transform: "scale(1)"
-       }],
-       ds = [{
-         transform: "scale(1.3)"
-       }, {
-         transform: "scale(1)"
- ... (2 more removed lines; see GitHub link above)
+     let YL = null;
```

#### 27. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L760-L771` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L422-L423) · [Before (L760-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L760-L771)

```diff
-     function Ns(ss) {
-       let {
-         controller: Cs
-       } = ss;
-       (0, ws.g)(xs, null), (0, os.useEffect)(ls, []);
-       const ts = Cs.getView();
-       return null === ts ? null : (0, Ss.jsx)(Hs.d, {
-         placement: "bottomLeft",
-         children: (0, Ss.jsx)(ms, {
-           view: ts
-         })
-       })
+     function VL() {
+       return YL ??= (0, Hb.getDeviceDefaultPixelScale)(), HL(YL)
```

#### 28. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L775-L795` → after: `L427-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L427-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L427-L434) · [Before (L775-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L775-L795)

```diff
-       let {
-         view: Cs
-       } = ss;
-       const ts = (0, Ms.b)(),
-         [ks, Es] = (0, os.useState)([]),
-         Ps = (0, os.useRef)(null),
-         Os = (0, os.useRef)(null),
-         zs = (0, os.useRef)(null),
-         hs = (0, os.useRef)(null),
-         xs = (0, os.useRef)([]),
-         Ds = (0, os.useRef)({
-           arrival: Cs.arrival,
-           showToken: Cs.showToken
-         }),
-         {
-           arrival: qs,
- ... (5 more removed lines; see GitHub link above)
+       const Lb = Vb.c.get("clientEscMenuOptions");
+       return Lb.pixelSmoothing && !(0, rb.h)("pixelScale") && Lb.pixelScale === bb
+     }
+     let SL = null,
+       rL = 0;
+ 
+     function fL() {
+       if (null === SL || rL !== yb()) {
```

#### 29. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L797-L853` → after: `L436-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L436-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L436-L444) · [Before (L797-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L797-L853)

```diff
-         if (Hs !== Ds.current.showToken) Es([]);
-         else if (null !== qs && qs.token !== (null === (ss = Ds.current.arrival) || void 0 === ss ? void 0 : ss.token) && !(0, ps.b)()) {
-           const ss = {
-             id: es++,
-             item: qs.item,
-             fromShards: qs.fromShards,
-             driftEm: 1.4 * (Math.random() - .5),
-             spinDeg: 70 * (Math.random() - .5)
-           };
-           Es((Cs => Cs.length < 6 ? [...Cs, ss] : Cs))
-         }
-         Ds.current = {
-           arrival: qs,
-           showToken: Hs
-         }
-       }), [qs, Hs]), (0, os.useEffect)((() => () => {
- ... (41 more removed lines; see GitHub link above)
+         rL = yb();
+         const Lb = Number(null !== (bb = new URLSearchParams(window.location.search).get(cb)) && void 0 !== bb ? bb : ""),
+           Qb = Wb();
+         if (Lb > 0 && Lb <= 1) SL = (0, fb.C)(Qb, Qb[0] / Lb);
+         else {
+           const bb = vb(),
+             Lb = mL(Qb, yb()),
+             Yb = !(0, Bb.s)() && QL(null === bb || void 0 === bb ? void 0 : bb.heldAt) && (null === bb || void 0 === bb ? void 0 : bb.heldTarget) === yb() ? null === bb || void 0 === bb ? void 0 : bb.heldN : void 0;
+           SL = "number" === typeof Yb ? Math.min(Lb, (0, fb.C)(Qb, Yb)) : Lb
```

#### 30. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L855-L932` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L446-L447) · [Before (L855-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L855-L932)

```diff
-       }), [Gs]);
-       const as = Cs.contents.map((ss => {
-           let [ts, os, Es] = ss;
-           const Ps = ks.filter((ss => ss.item === ts)),
-             Os = Ps.some((ss => ss.fromShards));
-           return [ts, os - Ps.length, Os ? Cs.shardsPerItem : Es]
-         })),
-         Fs = as.filter((ss => {
-           let [, Cs, ts] = ss;
-           return Cs > 0 || ts > 0
-         })).reverse().slice(0, 4);
-       return (0, Ss.jsxs)("div", {
-         className: fs()("GreenvilleBackpack", {
-           Basket: "basket" === Cs.bag,
-           Away: Gs
-         }),
- ... (62 more removed lines; see GitHub link above)
+       }
+       return SL
```

#### 31. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L935-L949` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L450-L451) · [Before (L935-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L935-L949)

```diff
-     function sC(ss) {
-       let {
-         shards: Cs,
-         shardsPerItem: ts
-       } = ss;
-       return (0, Ss.jsx)("div", {
-         className: "GreenvilleBackpackShards",
-         children: Array.from({
-           length: ts
-         }, ((ss, ts) => (0, Ss.jsx)("span", {
-           className: fs()("GreenvilleBackpackShard", {
-             Filled: ts < Cs
-           })
-         }, ts)))
-       })
+     function mL(bb, Lb) {
+       return (0, fb.C)(bb, (0, fb.G)(Lb))
```

#### 32. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L952-L992` → after: `L454-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L454-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L454-L456) · [Before (L952-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L952-L992)

```diff
-     function CC(ss) {
-       let {
-         drop: Cs,
-         onLanded: ts
-       } = ss;
-       const ks = (0, os.useRef)(null);
-       return (0, os.useLayoutEffect)((() => {
-         const {
-           driftEm: ss,
-           spinDeg: os
-         } = Cs, Es = ks.current.animate([{
-           transform: `translate(${ss}em, -3.2em) rotate(${os}deg) scale(1.2)`,
-           opacity: 0
-         }, {
-           transform: `translate(${.7*ss}em, -2.4em) rotate(${.7*os}deg) scale(1.1)`,
-           opacity: 1,
- ... (25 more removed lines; see GitHub link above)
+     function AL(bb, Lb, Qb) {
+       const Yb = bb.length - 1;
+       return !(0, Hb.isMobile)() || Zb() > 0 && ((0, Bb.g)() || (0, Ab.d)()) ? Yb : Math.min(Yb, Math.max(Qb, mL(bb, Lb) + mb.d.pixels.mobileRungsBelowStart))
```

#### 33. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L994-L998` → after: `L458-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L458-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L458-L470) · [Before (L994-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L994-L998)

```diff
-     var tC = ts(36585),
-       kC = ts(3846),
-       oC = ts(36580);
-     const EC = "gold",
-       PC = "Gold Coin";
+ 
+     function FL(bb, Lb) {
+       var Qb;
+       const Yb = Lb.indexOf(null !== (Qb = bb.failedUpN) && void 0 !== Qb ? Qb : -1);
+       return Yb >= 0 && QL(bb.failedUpAt) ? {
+         step: Yb,
+         untilMs: performance.now() + mb.d.stepUp.failWaitsMs[0]
+       } : null
+     }
+     let wL = null,
+       XL = !1,
+       GL = "";
+     const TL = new Set;
```

#### 34. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1001-L1002` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L473) · [Before (L1001-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L1001-L1002)

```diff
-       var ss, Cs;
-       return null !== (ss = null === (Cs = (0, kC.i)("currencyAmounts")) || void 0 === Cs ? void 0 : Cs[EC].amount) && void 0 !== ss ? ss : 0
+       for (const bb of TL) bb()
```

#### 35. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1022-L1031` → after: `L476-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L476-L477) · [Before (L1022-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L1022-L1031)

```diff
-     function xC(ss) {
-       var Cs;
-       let {
-         sounds: ts
-       } = ss;
-       const ks = null === (Cs = (0, kC.i)("currencyAmounts")) || void 0 === Cs ? void 0 : Cs[EC];
-       return !ks || ks.hidden ? null : (0, Ss.jsx)(DC, {
-         gold: ks.amount,
-         sounds: ts
-       })
+     function iL() {
+       return XL ? null : (pL(), null === wL ? (null !== YL || null !== (0, Hb.peekGpuVendor)() ? VL() : HL(1)) ? fL() : null : VL() ? wL.currentStep() : null)
```

#### 36. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1034-L1122` → after: `L480-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L480-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L480-L485) · [Before (L1034-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L1034-L1122)

```diff
-     function DC(ss) {
-       let {
-         gold: Cs,
-         sounds: ts
-       } = ss;
-       const ks = (0, Ms.b)(),
-         [Es, Ps] = (0, os.useState)([]),
-         Os = (0, os.useRef)(null),
-         zs = (0, os.useRef)(null),
-         hs = (0, os.useRef)(null),
-         xs = (0, os.useRef)(null),
-         Ds = (0, os.useRef)(Cs);
-       (0, os.useLayoutEffect)((() => {
-         const ss = Cs - Ds.current;
-         if (Ds.current = Cs, !(ss <= 0) && (ts.onGain(), !ks && !(0, ps.b)())) {
-           const Cs = function(ss) {
- ... (73 more removed lines; see GitHub link above)
+     function aL() {
+       const bb = iL();
+       if (null === bb) return null;
+       const Lb = Wb(),
+         Qb = Lb[Math.min(bb, Lb.length - 1)];
+       return Qb === lL() ? null : Qb
```

#### 37. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1125-L1199` → after: `L488-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L488-L489) · [Before (L1125-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L1125-L1199)

```diff
-     function qC(ss) {
-       let {
-         coin: Cs,
-         target: ts,
-         onLanded: ks
-       } = ss;
-       const Es = (0, os.useRef)(null),
-         [Ps] = (0, os.useState)((() => oC.d.getLanding(EC))),
-         [Os, zs] = (0, os.useState)(null !== Ps);
-       return (0, os.useEffect)((() => {
-         const ss = (null !== Ps && void 0 !== Ps ? Ps : ts.current).getBoundingClientRect(),
-           {
-             burst: os
-           } = Cs,
-           Os = window.innerWidth / 2,
-           hs = window.innerHeight / 2,
- ... (59 more removed lines; see GitHub link above)
+     function lL() {
+       return (0, fb.w)(Vb.c.get("clientEscMenuOptions").pixelScale, (0, fb.J)())
```

#### 38. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1201-L1217` → after: `L491-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L491-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L491-L495) · [Before (L1201-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L1201-L1217)

```diff
-     var fC = ts(41608);
-     class HC {
-       constructor(ss) {
-         this.onTimedOut = ss, this.timer = null, this.onTimeout = () => {
-           this.timer = null, this.onTimedOut()
-         }
-       }
-       start() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fC.d;
-         this.timer ??= setTimeout(this.onTimeout, ss)
-       }
-       restart() {
-         this.stop(), this.start()
-       }
-       stop() {
-         null !== this.timer && (clearTimeout(this.timer), this.timer = null)
- ... (1 more removed lines; see GitHub link above)
+ 
+     function NL() {
+       if (!(0, Fb.d)()) return lL();
+       const bb = Wb();
+       return bb[mL(bb, yb())]
```

#### 39. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1219-L1259` → after: `L497-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L497-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L497-L500) · [Before (L1219-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L1219-L1259)

```diff
-     class TC {
-       constructor(ss, Cs) {
-         this.send = ss, this.onAnswersTimedOut = Cs, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
-           const ss = performance.now();
-           for (; this.unanswered.length > 0 && ss - this.unanswered[0].sentAtMs >= fC.d;) this.unanswered.shift();
-           this.waitForOldest(), this.onAnswersTimedOut()
-         }, this.answerTimer = new HC(this.onAnswerTimeout)
-       }
-       getPending() {
-         return this.unanswered.map((ss => {
-           let {
-             request: Cs
-           } = ss;
-           return Cs
-         }))
-       }
- ... (25 more removed lines; see GitHub link above)
+ 
+     function sL() {
+       const bb = null === wL ? null : aL();
+       return null !== bb && bb !== NL()
```

#### 40. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1261-L1300` → after: `L502-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L502-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L502-L505) · [Before (L1261-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L1261-L1300)

```diff
-     class MC {
-       constructor(ss, Cs, ts) {
-         this.confirmed = ss, this.send = Cs, this.onAnswersTimedOut = ts, this.sent = void 0, this.hO = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
-           this.sendHeld() || this.onAnswersTimedOut()
-         }, this.answerTimer = new HC(this.onAnswerTimeout)
-       }
-       confirm(ss) {
-         this.confirmed = ss
-       }
-       getLastPending() {
-         var ss, Cs;
-         return null !== (ss = this.hO) && void 0 !== ss ? ss : null === (Cs = this.sent) || void 0 === Cs ? void 0 : Cs.Uq
-       }
-       getLatest() {
-         var ss;
-         return null !== (ss = this.getLastPending()) && void 0 !== ss ? ss : this.confirmed
- ... (24 more removed lines; see GitHub link above)
+ 
+     function xL() {
+       const bb = null === wL ? null : aL();
+       return null !== bb && bb > NL()
```

#### 41. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1302-L1323` → after: `L507-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L507-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L507-L514) · [Before (L1302-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L1302-L1323)

```diff
-     class wC {
-       constructor(ss, Cs, ts) {
-         this.closed = ss, this.vx = Cs, this.menu = ts, this.view = void 0, this.dismiss = () => {
-           this.closePanel() && this.menu.dismiss()
-         }, this.onMenuClosed = () => {
-           this.closePanel()
-         }, this.view = ss
-       }
-       getView() {
-         return this.view
-       }
-       show(ss) {
-         this.set(ss), this.menu.open(this)
-       }
-       close() {
-         this.closePanel() && this.menu.close()
- ... (6 more removed lines; see GitHub link above)
+ 
+     function zL() {
+       kL()
+     }
+ 
+     function PL(bb) {
+       return TL.add(bb), () => {
+         TL.delete(bb)
```

#### 42. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L6718-L6853` → after: `L518-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L518-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L518-L529) · [Before (L6718-L6853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L6718-L6853)

```diff
-     function XP(ss) {
-       return null === ss ? "" : "jobs" === ss.kind ? ss.kind : `${ss.owner}|${ss.lineKey}|${ss.action}`
-     }
-     class AP {
-       constructor(ss, Cs, ts, ks, os) {
-         this.markers = ss, this.vx = Cs, this.send = ts, this.celebrate = ks, this.nav = os, this.view = wP, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
-           this.press({
-             tutorialAction: "go",
-             tutorialPlace: null
-           })
-         }, this.goTo = ss => {
-           this.press({
-             tutorialAction: "go",
-             tutorialPlace: ss
-           })
-         }, this.skip = ss => {
- ... (120 more removed lines; see GitHub link above)
+     function gL(bb, Lb, Qb) {
+       var Vb;
+       if (null !== wL || XL || (0, Bb.s)()) return;
+       const Hb = (0, Ob.e)(bb, Lb, Qb);
+       null !== Hb && ((0, Bb.w)(Hb.vendor), "" !== Hb.renderer && (0, Yb.t)(Hb.vendor, Hb.renderer)), GL = `${bb}:${(null===Hb||void 0===Hb?void 0:Hb.renderer)||(null===Hb||void 0===Hb?void 0:Hb.vendor)||""}`, (null === (Vb = vb()) || void 0 === Vb ? void 0 : Vb.gpu) !== GL && (w … [truncated]
+         gpu: GL
+       }), SL = null), KL(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
+           var bb;
+           null === (bb = wL) || void 0 === bb || bb.hidden()
+         } catch (Lb) {
+           hL(), console.error("The quality steps stopped", Lb)
```

#### 43. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L6855-L7025` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L531) · [Before (L6855-L7025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L6855-L7025)

```diff
-       }
-       getTarget() {
-         const ss = this.view.card;
-         return "step" === (null === ss || void 0 === ss ? void 0 : ss.kind) ? ss.target : null
-       }
-       getShownHome() {
-         if (!this.view.homeMarker) return null;
-         const ss = this.nav.getHomeGate(),
-           Cs = this.getTarget();
-         return null === ss || Cs && Math.hypot(Cs.x - ss[0], Cs.z - ss[1]) < 12 ? null : ss
-       }
-       frame(ss, Cs) {
-         if (this.markers.setRender(ss), !this.markers.hasMarkers()) return;
-         const ts = this.getTarget();
-         ts && this.markers.update(HP, ts.x, ts.y + 1, ts.z, Cs);
-         const ks = Cs && this.getShownHome();
- ... (155 more removed lines; see GitHub link above)
+       }))
```

#### 44. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L7027-L7034` → after: `L533-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L533-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L533-L534) · [Before (L7027-L7034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L7027-L7034)

```diff
-     const bP = {
-         farm: "farming",
-         lumberMill: "woodcutting",
-         quarry: "mining",
-         marketStreet: "market",
-         demolitionYard: "demolition"
-       },
-       cP = new Xk.c;
+     let JL = 0,
+       eL = !0;
```

#### 45. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L7037-L7119` → after: `L537-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L537-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L537-L605) · [Before (L7037-L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L7037-L7119)

```diff
-       const [ss, Cs] = (0, os.useState)(null);
-       return (0, os.useLayoutEffect)((() => ss ? cP.claim(ss) : void 0), [ss]), (0, Ss.jsx)("div", {
-         ref: Cs,
-         className: "GreenvilleTutorialCardSlot"
-       })
-     }
- 
-     function RP(ss) {
-       let {
-         controller: Cs
-       } = ss;
-       (0, ws.g)(fP, null);
-       const ts = (0, wk.r)(Mk.h),
-         ks = (0, Hs.u)("topCentre"),
-         Es = (0, Xk.d)(cP),
-         Ps = ts ? Es : ks,
- ... (67 more removed lines; see GitHub link above)
+       var bb;
+       const Lb = null !== (bb = vb()) && void 0 !== bb ? bb : {
+           gpu: GL
+         },
+         Qb = Wb();
+       JL = yb();
+       const Yb = fL();
+       eL = Qb[0] === (0, fb.s)(JL)[0] && null === (0, Fb.j)(), wL = new Eb({
+           changed: kL,
+           SF: () => {
+             ML({
+               heldN: void 0
+             })
+           },
+           zA: bb => {
+             var Lb;
+ ... (53 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L7121-L7129` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L607) · [Before (L7121-L7129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L7121-L7129)

```diff
-         }),
-         actions: (xs || zs) && (0, Ss.jsxs)(Ss.Fragment, {
-           children: [xs, zs && (0, Ss.jsx)(UP, {
-             owner: Cs.owner,
-             skip: zs,
-             showKey: ps
-           })]
-         })
-       })
+         }(wL), kL()
```

#### 47. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L7132-L7180` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L610-L611) · [Before (L7132-L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L7132-L7180)

```diff
-     function gP(ss) {
-       let {
-         card: Cs,
-         controller: ts,
-         wide: ks
-       } = ss;
-       const {
-         t: os
-       } = (0, cs.F)(), Es = () => {
-         ts.skip("guide")
-       }, Ps = yP(), Os = FP(ts, XP(Cs), null, Es, Ps.compact);
-       return (0, Ss.jsx)(WP, {
-         wide: ks,
-         fold: Ps,
-         jobs: !0,
-         heading: (0, Ss.jsx)("span", {
- ... (33 more removed lines; see GitHub link above)
+     function pL() {
+       null !== wL && yb() !== JL && (SL = null, KL())
```

#### 48. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L7184-L7198` → after: `L615-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L615-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L615-L618) · [Before (L7184-L7198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L7184-L7198)

```diff
-       let {
-         owner: Cs,
-         skip: ts,
-         showKey: ks
-       } = ss;
-       const {
-         t: os
-       } = (0, cs.F)();
-       return (0, Ss.jsxs)(nC.d, {
-         className: "GreenvilleTutorialCardSkip",
-         touchPressOn: "pointerup",
-         onClick: ts,
-         children: [os("guide" === Cs ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), ks && (0, Ss.jsx)(BP, {
-           keyCode: "KeyX"
-         })]
+       wb.j.setItem(nb(), {
+         ...vb(),
+         ...bb,
+         gpu: GL
```

#### 49. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L7203-L7210` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L627) · [Before (L7203-L7210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L7203-L7210)

```diff
-       const ss = (0, lP.f)(),
-         [Cs, ts] = (0, os.useState)(!1);
-       return {
-         phone: ss,
-         expanded: Cs,
-         setExpanded: ts,
-         compact: ss && !Cs
-       }
+       oL++
```

#### 50. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L7213-L7402` → after: `L630-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L630-L632) · [Before (L7213-L7402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L7213-L7402)

```diff
-     function WP(ss) {
-       let {
-         wide: Cs,
-         fold: {
-           phone: ts,
-           expanded: ks,
-           setExpanded: os,
-           compact: Es
-         },
-         jobs: Ps = !1,
-         heading: Os,
-         compactAction: zs,
-         body: hs,
-         actions: ps
-       } = ss;
-       return (0, Ss.jsxs)("div", {
- ... (174 more removed lines; see GitHub link above)
+     function BL(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       pL(), null !== wL && (bb - IL >= 1e3 && (EL = oL - jL > mb.d.sceneChange.meshesPerSecond, jL = oL, IL = bb), tb.b.isHeld() || hb.b.isHeld() ? wL.paused(bb) : wL.frame(bb, Lb, Qb && !document.hidden && VL(), EL || Yb > 0 || (0, Sb.o)()))
```

#### 51. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L7464-L7596` → after: `L635-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L635-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L635-L638) · [Before (L7464-L7596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L7464-L7596)

```diff
-     function jP(ss) {
-       let {
-         controller: Cs
-       } = ss;
-       (0, ws.g)(IP, null);
-       const {
-         t: ts
-       } = (0, cs.F)(), ks = Cs ? Cs.getWeather() : "clear";
-       if ("clear" === ks) return null;
-       const {
-         modifier: os,
-         icon: Es,
-         nameKey: Ps,
-         perkKey: Os,
-         perk: zs
-       } = mP[ks], hs = ts(Os, {
- ... (117 more removed lines; see GitHub link above)
+     function hL() {
+       if (!XL) {
+         XL = !0, null !== wL && (wL = null, eL && ML({
+           noGain: void 0
```

#### 52. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L7598-L7688` → after: `L640-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L640-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L640-L643) · [Before (L7598-L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L7598-L7688)

```diff
-       Ms.push(Xs, As, Ss, Bs, bs, cs, ls);
-       let Ks = null,
-         Rs = null,
-         Ls = null;
-       return {
-         onCreate: ss => {
-           ps = ss, vs.start(ss), Vs = new So(us), Gs = new qo(ss, us), Fs = ts ? null : new dP(ss, qs, (ss => {
-             Es.j.vx(IP, ss)
-           })), as = new AP(new hs.c(Ao, "greenvilleGame:marketDistance"), (ss => {
-             Es.j.vx(fP, ss)
-           }), (Cs => {
-             ss.sendMessageToServer("greenvilleTutorialAction", Cs)
-           }), fs.celebrate, vs), Ks = (0, zs.S)((0, os.createElement)(os.Fragment, null, (0, os.createElement)(hP, {
-             controller: ns,
-             nav: vs
-           }), (0, os.createElement)(Ns, {
- ... (75 more removed lines; see GitHub link above)
+         try {
+           kL()
+         } catch (bb) {
+           console.error("The quality steps' resize to the player's n failed", bb)
```

#### 53. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L7821-L7835` → after: `L648-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L648-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L648-L650) · [Before (L7821-L7835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L7821-L7835)

```diff
-     function Es(ss, Cs, ts, ks) {
-       let [os, Es, Ps] = ss;
-       return [{
-         timeFraction: 0,
-         minColor: [os, Es, Ps, 0]
-       }, {
-         timeFraction: ts,
-         minColor: [os, Es, Ps, Cs]
-       }, {
-         timeFraction: ks,
-         minColor: [os, Es, Ps, Cs]
-       }, {
-         timeFraction: 1,
-         minColor: [os, Es, Ps, 0]
-       }]
+     function tL() {
+       var bb;
+       null === (bb = wL) || void 0 === bb || bb.resized(performance.now())
```

#### 54. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L7906` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L653) · [Before (L7906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L7906)

```diff
-   42764: (ss, Cs, ts) => {
+   36721: (bb, Lb, Qb) => {
```

#### 55. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L7908-L7909` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L655) · [Before (L7908-L7909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L7908-L7909)

```diff
-       e: () => Os,
-       f: () => Ps
+       e: () => Hb
```

#### 56. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L7911-L7944` → after: `L657-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L657-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/244.js#L657-L682) · [Before (L7911-L7944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/244.js#L7911-L7944)

```diff
-     var ks = ts(11557);
-     const os = {
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       Es = [150, 150, 150],
-       Ps = -2147483648;
-     class Os {
-       constructor(ss) {
-         this.averages = ss, this.byId = new Map
-       }
-       get(ss) {
-         var Cs, ts, Ps, Os, zs;
-         const hs = this.byId.get(ss);
-         if (void 0 !== hs) return hs;
-         const ps = null !== (Cs = null === (ts = ks.g[ss]) || void 0 === ts ? void 0 : ts.name) && void 0 !== Cs ? Cs : "",
- ... (18 more removed lines; see GitHub link above)
+     var Yb = Qb(111),
+       Vb = Qb(802);
+ 
+     function Hb(bb, Lb, Qb) {
+       if ("webgpu" === bb) return Qb ? ((0, Yb.seedGpuVendor)(Qb), {
+         vendor: Qb,
+         renderer: ""
+       }) : null;
+       try {
+         const Qb = function(bb, Lb) {
+           if ("transferControlToOffscreen" in Lb) return "webgl" === bb ? Lb.getContext("webgl2") : Lb.getContext("webgl");
+           return Lb.getContext("webgl2")
+         }(bb, Lb);
+         "webgl" === bb && Qb && (0, Vb.E)(Qb);
+         const Hb = null === Qb || void 0 === Qb ? void 0 : Qb.getExtension("WEBGL_debug_renderer_info");
+         if (Qb && Hb) {
+ ... (10 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/245.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/245.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc)

#### 1. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L2)

```diff
- export const ids = [245, 271];
+ export const ids = [245];
```

#### 2. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L4)

```diff
-   38876: (ss, Cs, ts) => {
+   36829: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L6-L10` → after: `L6-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L6-L29) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L6-L10)

```diff
-       capturePreviewPicture: () => Zs,
-       holdPreviewsLow: () => Ps.d,
-       openLiveFigure: () => rs,
-       pageRenderBackend: () => Rs.C,
-       rasterNametag: () => ds
+       MAX_BLOCK_ID: () => Yb,
+       armourReductionOf: () => qb,
+       clipSizeOf: () => Cb,
+       creativeAltNames: () => SL,
+       creativeCategoryOf: () => Rb,
+       creativeItemCategories: () => rb,
+       creativeItemCategoryIcons: () => fb,
+       creativeItemIds: () => vb,
+       descriptionOf: () => Bb,
+       displayNameOf: () => Ob,
+       dropsNothing: () => yb,
+       enchantmentPerksOf: () => Zb,
+       gunTypeOf: () => cb,
+       harvestsNullLevelOf: () => Wb,
+       isDevOnlyItem: () => QL,
+       itemIsDisabled: () => VL,
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L12-L77` → after: `L31-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L31-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L31-L47) · [Before (L12-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L12-L77)

```diff
-     var ks = ts(727),
-       os = ts(4059),
-       Es = ts(36597),
-       Ps = ts(38883),
-       Os = ts(38885),
-       zs = ts(4400),
-       hs = ts(38888),
-       ps = ts(38896),
-       xs = ts(38998),
-       Ds = ts(5396);
-     var qs = ts(5403);
-     const fs = new(ts(39039).d)(new URL(ts.p + ts.u(43), ts.b), {
-       name: "figurePictureWorker",
-       type: "module"
-     });
-     var Hs = ts(1170),
- ... (50 more removed lines; see GitHub link above)
+     const Yb = 8646,
+       Vb = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       Hb = "S-$SW$$R&$CM2$)$'$)$4$)$X*$I6$-$%$%$RI1$GJ1$%%%$]5$b7$cM4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$`D1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$D]3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
+       Sb = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       rb = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       fb = {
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
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L79-L87` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L49-L51) · [Before (L79-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L79-L87)

```diff
- 
-     function Fs(ss, Cs) {
-       try {
-         performance.measure(ss, {
-           start: Cs,
-           end: performance.now()
-         })
-       } catch {}
-     }
+     var mb = Qb(5354),
+       Ab = Qb(5363);
+     const Fb = Object.freeze([]);
```

#### 6. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L90-L94` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L54-L57) · [Before (L90-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L90-L94)

```diff
-       const Cs = Math.min(ss.width, Math.round(ss.height * Ds.g));
-       return {
-         canvas: ss,
-         x: Math.round((ss.width - Cs) / 2),
-         width: Cs
+       let Lb = null;
+       return Qb => {
+         var Yb;
+         return Lb ??= (0, Ab.y)(bb, 10218), null !== (Yb = Lb[Qb]) && void 0 !== Yb ? Yb : 0
```

#### 7. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L98-L194` → after: `L61-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L61-L68) · [Before (L98-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L98-L194)

```diff
-     function bs(ss, Cs, ts, ks) {
-       return new Promise((os => {
-         let Es = !1;
-         const Os = ks => {
-           (0, Ps.b)((() => {
-             if (!Cs() || !ss.isConnected) return void os();
-             const Ps = Bs(ss),
-               zs = cs(Ps);
-             if (null === zs) return void os();
-             if ("Gx" === ts.wanted(zs.height)) return ts.Gx(), void os();
-             const hs = (0, qs.r)(),
-               ps = () => {
-                 ks > 1 && Cs() ? Os(ks - 1) : os()
-               },
-               xs = ss => {
-                 const Cs = performance.now();
- ... (81 more removed lines; see GitHub link above)
+     function Xb(bb, Lb, Qb) {
+       const Yb = wb(bb);
+       let Vb = null,
+         Hb = [];
+       return bb => {
+         const Sb = Yb(bb);
+         if (0 !== Sb) return null === Vb && (Vb = Lb.split(Ab.o), Hb = new Array(Vb.length)), Hb[Sb - 1] ??= Qb(Vb[Sb - 1])
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L198-L207` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L72) · [Before (L198-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L198-L207)

```diff
-       let {
-         canvas: Cs,
-         width: ts
-       } = ss;
-       if (0 === ts || 0 === Cs.height) return null;
-       const ks = Math.min(1, Gs / Cs.height);
-       return {
-         width: Math.max(1, Math.round(ts * ks)),
-         height: Math.max(1, Math.round(Cs.height * ks))
-       }
+       return bb
```

#### 9. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L211-L226` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L76) · [Before (L211-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L211-L226)

```diff
-       const Cs = cs(ss);
-       if (null === Cs) return null;
-       const {
-         canvas: ts,
-         x: ks,
-         width: os
-       } = ss, Es = document.createElement("canvas");
-       Es.width = Cs.width, Es.height = Cs.height;
-       const Ps = Es.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return Ps ? (Ps.drawImage(ts, ks, 0, os, ts.height, 0, 0, Es.width, Es.height), function(ss) {
-         for (let Cs = 3; Cs < ss.length; Cs += 4)
-           if (0 !== ss[Cs]) return !0;
-         return !1
-       }(Ps.getImageData(0, 0, Es.width, Es.height).data) ? Es.toDataURL("image/webp", .85) : null) : null
+       return bb === Ab.d ? null : (0, Ab.C)(bb)
```

#### 10. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L228-L238` → after: `L78-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L78-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L78-L82) · [Before (L228-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L228-L238)

```diff
-     var Rs = ts(39042);
-     const Ls = 16,
-       gs = {
-         minGapMs: 250,
-         now: () => performance.now(),
-         skip: Ps.x
-       },
-       Us = 30,
-       ys = 1e4,
-       Ws = Os.e * Ds.g / Ds.d,
-       is = 40;
+     const kb = Xb("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
+       ib = Xb("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$,D&#%$+##$#4+#+##$ … [truncated]
+       ab = new Map,
+       lb = new Map;
+     let Nb = -1;
```

#### 11. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L240-L342` → after: `L84-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L84-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L84-L101) · [Before (L240-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L240-L342)

```diff
-     function rs(ss, Cs, ts, hs) {
-       const ps = Es.g.openCharacter(ss, "player");
-       let xs = !1,
-         Ds = !1,
-         qs = null,
-         fs = {
-           alpha: Es.d.player.yaw,
-           beta: Es.d.player.pitch
-         };
-       let Hs = null,
-         Ts = null;
-       const Ms = async () => {
-         const ss = ps.dev.canvas(),
-           Cs = await (ks = () => ss.isConnected && function(ss) {
-             const Cs = Is(Bs(ss), Ls);
-             return null !== Cs && Ys(Cs.pixels)
- ... (87 more removed lines; see GitHub link above)
+     function sb(bb, Lb, Qb) {
+       Nb !== (0, mb.e)() && (Nb = (0, mb.e)(), ab.clear(), lb.clear());
+       let Yb = bb.get(Lb);
+       return void 0 === Yb && (Yb = Qb(), void 0 !== Yb && bb.set(Lb, Yb)), Yb
+     }
+     const xb = Xb("_$IQ+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       zb = Xb("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       Pb = Xb(".O`+#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       gb = Xb("&HR+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       Jb = Xb(">O`+#%#)$)%9$", "none|sniper", Gb),
+       eb = Xb("*O`+#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", Gb),
+       Kb = wb("]%DY+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       pb = wb("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$"),
+       Mb = Xb("$]Q+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (bb => "" === bb ? null : Number(bb))),
+       ob = Xb("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+       jb = Xb(",IQ+####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L344-L353` → after: `L103-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L103-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L103-L107) · [Before (L344-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L344-L353)

```diff
-     function Zs(ss, Cs) {
-       return new Promise((ts => {
-         const ks = os => {
-           (0, Ps.b)((() => {
-             if (!Cs()) return void ts(null);
-             const Es = ss.isConnected ? Ks(Bs(ss)) : null;
-             null !== Es || os <= 1 || !ss.isConnected ? ts(Es) : ks(os - 1)
-           }))
-         };
-         ks(Us)
+     function Ob(bb) {
+       const Lb = kb(bb);
+       return null !== Lb ? Lb : sb(ab, bb, (() => {
+         const Lb = (0, mb.d)(bb);
+         return void 0 === Lb ? void 0 : (0, Ab.H)(Lb)
```

#### 13. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L358-L375` → after: `L111-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L111-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L111-L116) · [Before (L358-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L358-L375)

```diff
-     function Is(ss, Cs) {
-       let {
-         canvas: ts,
-         x: ks,
-         width: os
-       } = ss;
-       if (0 === os || 0 === ts.height) return null;
-       if (Qs ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === Qs) return null;
-       const Es = Qs.canvas;
-       Es.height = Math.min(ts.height, Cs), Es.width = Math.max(1, Math.round(os * Es.height / ts.height));
-       const Ps = Qs;
-       return Ps.imageSmoothingQuality = "high", Ps.drawImage(ts, ks, 0, os, ts.height, 0, 0, Es.width, Es.height), {
-         cols: Es.width,
-         rows: Es.height,
- ... (2 more removed lines; see GitHub link above)
+     function Bb(bb) {
+       const Lb = ib(bb);
+       return null !== Lb ? Lb : sb(lb, bb, (() => {
+         var Lb;
+         return null !== (Lb = (0, Ab.G)(Ob(bb))) && void 0 !== Lb ? Lb : void 0
+       }))
```

#### 14. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L379-L381` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L120) · [Before (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L379-L381)

```diff
-       for (let Cs = 3; Cs < ss.length; Cs += 4)
-         if (0 !== ss[Cs]) return !0;
-       return !1
+       return xb(bb)
```

#### 15. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L443-L447` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L124) · [Before (L443-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L443-L447)

```diff
-       var Cs;
-       return {
-         ...os.d.store,
-         yaw: os.d.store.yaw + (null !== (Cs = ks.d[ss].previewYaw) && void 0 !== Cs ? Cs : 0)
-       }
+       return zb(bb)
```

#### 16. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L450-L592` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L127-L128) · [Before (L450-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L450-L592)

```diff
-     function Ps(ss, Cs) {
-       ss instanceof Promise ? ss.then(Cs).catch((ss => {
-         console.error("Couldn't open the preview", ss)
-       })) : Cs(ss)
-     }
-     class Os {
-       constructor(ss) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, Ps(ss, (ss => {
-           this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
-         }))
-       }
-       show(ss) {
-         var Cs;
-         this.view = ss, null === (Cs = this.opened) || void 0 === Cs || Cs.show(ss)
-       }
-       resize(ss, Cs) {
- ... (127 more removed lines; see GitHub link above)
+     function Cb(bb) {
+       return Pb(bb)
```

#### 17. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L604-L607` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L131-L132) · [Before (L604-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L604-L607)

```diff
-     function Es(ss, Cs, ts) {
-       let [Es, Ps] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ss, Cs], Os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ks, zs = Math.min(Number.isFinite(ts) && ts > 0 ? ts : 1, os);
-       const hs = Math.max(0, Es, ss) * Math.max(0, Ps, Cs) * zs * zs;
-       return hs > Os && (zs *= Math.sqrt(Os / hs)), [Math.max(1, Math.floor(Math.max(0, ss) * zs)), Math.max(1, Math.floor(Math.max(0, Cs) * zs))]
+     function qb(bb) {
+       return gb(bb)
```

#### 18. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L629-L634` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L135-L136) · [Before (L629-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L629-L634)

```diff
-     function ps() {
-       0 === Es && (Ps = !1, Os = !1), Es++;
-       let ss = !1;
-       return () => {
-         ss || (ss = !0, Es--)
-       }
+     function ub(bb) {
+       return Jb(bb)
```

#### 19. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L638` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L140) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L638)

```diff
-       ss && (Os = !0)
+       return eb(bb)
```

#### 20. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L641-L642` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L143-L144) · [Before (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L641-L642)

```diff
-     function Ds() {
-       return Os
+     function yb(bb) {
+       return 0 !== pb(bb)
```

#### 21. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L646` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L148) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L646)

```diff
-       Ps = ss
+       return Mb(bb)
```

#### 22. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L649-L650` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L151-L152) · [Before (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L649-L650)

```diff
-     function fs() {
-       return Es > 0
+     function Db(bb) {
+       return 0 !== Kb(bb)
```

#### 23. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L654` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L156-L159) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L654)

```diff
-       return !(Es > 0 && (Ps || ss - zs < 1e3 / ks - os)) && (zs = ss, !0)
+       const Lb = ob(bb);
+       if (void 0 === Lb || Lb.startsWith(Ab.k)) return null === Lb || void 0 === Lb ? void 0 : Lb.slice(Ab.k.length);
+       const Qb = (0, mb.d)(bb);
+       return void 0 === Qb ? void 0 : `${Qb}${Ab.o}${Lb}`
```

#### 24. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L658-L660` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L163-L164) · [Before (L658-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L658-L660)

```diff
-       return hs.push(ss), () => {
-         hs = hs.filter((Cs => Cs !== ss))
-       }
+       var Lb;
+       return null !== (Lb = jb(bb)) && void 0 !== Lb ? Lb : Fb
```

#### 25. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L664-L670` → after: `L169-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L169-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L169-L174) · [Before (L664-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L664-L670)

```diff
-       if (0 === hs.length) return;
-       const ss = hs;
-       hs = [];
-       for (const ts of ss) try {
-         ts()
-       } catch (Cs) {
-         console.warn("[bloxd-previews] an after-draw callback threw", Cs)
+       if (null === nb) {
+         const bb = [],
+           Lb = new Ab.q(Vb);
+         let Qb = 0;
+         for (; !Lb.done;) Qb += (0, Ab.K)(Lb.next()), bb.push(Qb);
+         nb = Object.freeze(bb)
```

#### 26. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L673-L674` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L178) · [Before (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L673-L674)

```diff
-   },
-   39225: (ss, Cs, ts) => {
+ 
```

#### 27. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L676` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L180) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L676)

```diff
-       return "fetch" === ss || "timeout" === ss || "integrity" === ss ? "download" : "browser"
+       return Ib(bb)
```

#### 28. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L691-L715` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L184-L185) · [Before (L691-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L691-L715)

```diff
-       return "download" === ss ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === ss || "noContext" === ss || "graphicsLost" === ss ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${ss}Title`,
-         help: `wasmUnsupported:${ss}Help${Cs?"App":""}`,
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (9 more removed lines; see GitHub link above)
+       var Qb;
+       return 0 !== ((null !== (Qb = Eb(bb)) && void 0 !== Qb ? Qb : 0) & Lb)
```

#### 29. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L718-L722` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L188-L189) · [Before (L718-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L718-L722)

```diff
-     function Ps(ss, Cs) {
-       return {
-         ...Es(ss, Cs),
-         help: Cs ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ss}StillHelp`
-       }
+     function bL(bb) {
+       return db(bb, Ab.b.OnlyInSearch)
```

#### 30. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L726-L734` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L193) · [Before (L726-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L726-L734)

```diff
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${ss}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       }
+       return db(bb, Ab.b.OnlyInCategory)
```

#### 31. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L737-L748` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L196-L197) · [Before (L737-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L737-L748)

```diff
-     function zs(ss, Cs) {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: Cs ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: ss.code
-         },
-         discordLink: Cs,
-         confirm: "general:reload",
-         cancel: "general:back"
-       }
+     function QL(bb) {
+       return db(bb, Ab.b.DevOnly)
```

#### 32. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L751-L760` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L200-L201) · [Before (L751-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L751-L760)

```diff
-     function hs() {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
+     function YL(bb) {
+       return !db(bb, Ab.b.HiddenByDefault) && void 0
```

#### 33. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L763-L774` → after: `L204-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L204-L207) · [Before (L763-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L763-L774)

```diff
-     function ps(ss, Cs, ts) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: ts ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: ss.reason
-         },
-         discordLink: null === ss.name,
-         confirm: Cs ? "general:reconnect" : ss.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
-       }
+     function VL(bb, Lb, Qb, Yb) {
+       var Vb;
+       const Hb = null !== (Vb = Eb(bb)) && void 0 !== Vb ? Vb : 0;
+       return 0 !== (Hb & Ab.b.DisabledInPublicLobbies) && Lb || 0 !== (Hb & Ab.b.DisabledInProduction) && !0 || !Qb || !Yb && 0 !== (Hb & Ab.b.DevOnly)
```

#### 34. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L776-L854` → after: `L209-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L209-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/245.js#L209-L221) · [Before (L776-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/245.js#L776-L854)

```diff
-   },
-   39039: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => os
-     });
-     const ks = {
-       wait: function(ss) {
-         return new Promise((Cs => {
-           setTimeout(Cs, ss)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class os {
-       constructor(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
- ... (63 more removed lines; see GitHub link above)
+     let HL = null;
+ 
+     function SL() {
+       if (null === HL) {
+         const bb = Sb.split(Ab.o),
+           Lb = new Map,
+           Qb = new Ab.q(Hb);
+         let Yb = 0,
+           Vb = 0;
+         for (; !Qb.done;) {
+           Yb += (0, Ab.K)(Qb.next());
+           const Hb = Qb.next();
+           Lb.set(Yb, Object.freeze(bb.slice(Vb, Vb + Hb))), Vb += Hb
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/246.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/246.js` (89 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835)

#### 1. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L4` → after: `L4-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L4-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L4-L71) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L4)

```diff
-   39372: (ss, Cs, ts) => {
+   43098: (bb, Lb, Qb) => {
+     var Yb = {
+       "./breach-zero-uncaught.webp": 43103,
+       "./breach-zero.webp": 43106,
+       "./brood-father-uncaught.webp": 43115,
+       "./brood-father.webp": 43122,
+       "./carousel-uncaught.webp": 43125,
+       "./carousel.webp": 43128,
+       "./deadlock-uncaught.webp": 43133,
+       "./deadlock.webp": 43138,
+       "./doom-warlord-uncaught.webp": 43146,
+       "./doom-warlord.webp": 43153,
+       "./frost-revenant-uncaught.webp": 43160,
+       "./frost-revenant.webp": 43162,
+       "./hollow-choir-uncaught.webp": 43169,
+       "./hollow-choir.webp": 43176,
+ ... (52 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L6` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L73) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L6)

```diff
-       GiftOpening: () => zC
+       default: () => AQ
```

#### 3. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L8-L9` → after: `L75-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L75-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L75-L80) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L8-L9)

```diff
-     var ks = ts(49),
-       os = ts(1325),
+     var Yb = Qb(73);
+     var Vb = Qb(23),
+       Hb = Qb(2551),
+       Sb = Qb(30),
+       rb = Qb(3852),
+       fb = Qb(1385),
```

#### 4. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L11-L27` → after: `L82-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L82-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L82-L103) · [Before (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L11-L27)

```diff
-       Ps = ts(1428),
-       Os = ts(12),
-       zs = ts(1803),
-       hs = ts(36597),
-       ps = ts(5972),
-       xs = ts(1766),
-       Ds = ts(1679),
-       qs = ts(3790),
-       fs = ts(4182),
-       Hs = ts(3733),
-       Ts = ts(1343),
-       Ms = ts(5078),
-       ws = ts(1516);
-     const Xs = {
-       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
-       sweater: "\u2744"
- ... (1 more removed lines; see GitHub link above)
+       Ab = Qb(1804),
+       Fb = Qb(1477),
+       wb = Qb(6106),
+       Xb = Qb(1830),
+       Gb = Qb(1811),
+       Tb = Qb(2556),
+       kb = Qb(1710),
+       ib = Qb(2367),
+       ab = Qb(2476),
+       lb = Qb(134);
+     const Nb = Qb(43098),
+       sb = Object.fromEntries(Nb.keys().map((bb => [bb.replace(/^\.\/(.*)\.webp$/, "$1"), Nb(bb)]))),
+       xb = new Set;
+ 
+     function zb(bb, Lb) {
+       const Qb = Lb ? bb : `${bb}-uncaught`,
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L31` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L107-L109) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L31)

```diff
-         wrap: Cs,
+         open: Lb,
+         onDismiss: Qb,
+         title: Yb,
```

#### 6. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L33-L36` → after: `L111-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L111-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L111-L115) · [Before (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L33-L36)

```diff
-         rootRef: ks,
-         bodyRef: os,
-         lidRef: Ps,
-         seamRef: Os
+         decor: Hb,
+         headerExtra: Sb,
+         status: rb,
+         statusRefused: fb = !1,
+         children: Ab
```

#### 7. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L38-L86` → after: `L117-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L117-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L117-L139) · [Before (L38-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L38-L86)

```diff
-       const zs = Xs[Cs];
-       return (0, ws.jsxs)("div", {
-         className: Es()("GiftBox", `GiftBoxWrap_${Cs}`, ts),
-         ref: ks,
-         children: [(0, ws.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, ws.jsxs)("div", {
-           className: "GiftBoxBody",
-           ref: os,
-           children: [(0, ws.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, ws.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [zs && (0, ws.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: zs
- ... (33 more removed lines; see GitHub link above)
+       const Fb = `${Vb}Title`;
+       return (0, Pb.jsx)(wb.d, {
+         show: Lb,
+         close: Qb,
+         togglePointerLock: !1,
+         className: "ContainmentBoardOverlay",
+         children: (0, Pb.jsxs)("section", {
+           className: mb()("ContainmentBoardPanel", Vb),
+           role: "dialog",
+           "aria-modal": "true",
+           "aria-labelledby": Fb,
+           children: [Hb && (0, Pb.jsx)("div", {
+             className: "BoardDecor",
+             "aria-hidden": "true",
+             children: Hb
+           }), (0, Pb.jsxs)("header", {
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L89-L90` → after: `L142-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L142-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L142-L148) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L89-L90)

```diff
-             className: "GiftBoxSeam",
-             ref: Os
+             className: "BoardBody",
+             children: Ab
+           }), void 0 !== rb && (0, Pb.jsx)("footer", {
+             className: mb()("BoardStatus", {
+               Refused: fb
+             }),
+             children: rb
```

#### 9. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L92` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L150) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L92)

```diff
-         })]
+         })
```

#### 10. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L99-L106` → after: `L154-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L154-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L154-L160) · [Before (L99-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L99-L106)

```diff
-     function vs(ss, Cs) {
-       const [ts] = Cs.cosmeticPacks;
-       return void 0 !== ts ? (0, ns.h)(ts) : Cs.superDays > 0 ? ss("paymentHistory:superRankDays", {
-         count: Cs.superDays
-       }) : Cs.hyperDays > 0 ? ss("paymentHistory:hyperRankDays", {
-         count: Cs.hyperDays
-       }) : ss("paymentHistory:premiumCurrency", {
-         count: Cs.premiumCurrency
+     function Kb(bb) {
+       let {
+         itemName: Lb
+       } = bb;
+       return (0, Pb.jsx)(Tb.c, {
+         itemName: Lb,
+         amount: 0
```

#### 11. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L111-L119` → after: `L165-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L165-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L165-L173) · [Before (L111-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L111-L119)

```diff
-       var Cs, ts;
-       const {
-         t: ks
-       } = (0, Ps.F)(), os = us.j.find((Cs => Cs.id === ss.message));
-       return {
-         message: void 0 === os ? null : ks(os.key, {
-           name: ss.recipientName,
-           level: null !== (Cs = ss.senderLevel) && void 0 !== Cs ? Cs : 1,
-           tier: null !== (ts = ss.tierLabel) && void 0 !== ts ? ts : ""
+       let {
+         anomalyId: Lb,
+         caught: Qb
+       } = bb;
+       const Vb = (0, Yb.useRef)(null);
+       return (0, Xb.e)(Vb, !Qb), (0, Pb.jsx)("span", {
+         ref: Vb,
+         className: mb()("BoardMugshot", {
+           Uncaught: !Qb
```

#### 12. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L121-L122` → after: `L175-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L175-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L175-L178) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L121-L122)

```diff
-         level: null === ss.senderLevel || "levelFlex" === (null === os || void 0 === os ? void 0 : os.kind) ? null : ks("giftOpening:gifterLevel", {
-           level: ss.senderLevel
+         children: (0, Pb.jsx)("img", {
+           src: zb(Lb, Qb),
+           alt: "",
+           draggable: !1
```

#### 13. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L124` → after: `L180-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L180-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L180-L211) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L124)

```diff
-       }
+       })
+     }
+ 
+     function Mb(bb) {
+       let {
+         itemName: Lb,
+         amount: Qb,
+         zA: Yb,
+         inTile: Vb = !1
+       } = bb;
+       return (0, Pb.jsx)(kb.d, {
+         delayShow: 200,
+         hoverOnly: Vb,
+         placement: "top",
+         tooltipClassName: "BoardChipTooltipBox",
+         tooltipInner: (0, Pb.jsx)(jb, {
+ ... (16 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L129-L130` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L218-L220) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L129-L130)

```diff
-         gift: Cs,
-         shown: ts
+         itemName: Qb,
+         amount: Yb,
+         zA: Vb
```

#### 15. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L134-L137` → after: `L224-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L224-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L224-L240) · [Before (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L134-L137)

```diff
-       } = (0, Ps.F)(), {
-         message: os,
-         level: Os
-       } = ls(Cs);
+       } = (0, Fb.F)(), Sb = (0, ab.f)("itemInfo", (bb => bb[Qb])), {
+         lore: rb,
+         droppedBy: fb
+       } = function(bb) {
+         if ("string" !== typeof bb) return {
+           lore: bb,
+           droppedBy: null
+         };
+         const Lb = ob.exec(bb);
+         return null === Lb ? {
+           lore: bb,
+           droppedBy: null
+         } : {
+           lore: "" === Lb[1] ? void 0 : Lb[1],
+           droppedBy: Lb[2]
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L139-L150` → after: `L242-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L242-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L242-L286) · [Before (L139-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L139-L150)

```diff
-         className: Es()("GiftOpeningCard", {
-           GiftOpeningCardShown: ts
-         }),
-         children: [(0, ws.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: vs(ks, Cs.items)
-         }), null !== os && (0, ws.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
-           children: os
-         }), (0, ws.jsxs)("div", {
-           className: "GiftOpeningFrom SmallTextLight",
-           children: [Cs.senderName, null !== Os && ` \xb7 ${Os}`]
+         className: "BoardChipTooltip",
+         children: [(0, Pb.jsxs)("div", {
+           className: "BoardChipTooltipHeader",
+           children: [(0, Pb.jsx)("span", {
+             className: "BoardChipTooltipIcon",
+             children: (0, Pb.jsx)(Kb, {
+               itemName: Qb
+             })
+           }), (0, Pb.jsx)(ib.d, {
+             text: null !== (Lb = null === Sb || void 0 === Sb ? void 0 : Sb.displayName) && void 0 !== Lb ? Lb : Qb,
+             className: "BoardChipTooltipName"
+           })]
+         }), (void 0 !== rb || null !== fb) && (0, Pb.jsxs)("div", {
+           className: "BoardChipTooltipBody",
+           children: [void 0 !== rb && (0, Pb.jsx)(ib.d, {
+             text: rb,
+ ... (29 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L157` → after: `L293-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L293-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L293-L300) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L157)

```diff
-         gift: Cs
+         icon: Lb,
+         name: Qb,
+         selected: Yb,
+         locked: Vb,
+         className: Hb,
+         buttonRef: Sb,
+         onSelect: rb,
+         children: fb
```

#### 18. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L159-L168` → after: `L302-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L302-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L302-L311) · [Before (L159-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L159-L168)

```diff
-       const {
-         message: ts,
-         level: ks
-       } = ls(Cs);
-       return (0, ws.jsxs)(ws.Fragment, {
-         children: [null !== ts && (0, ws.jsx)("div", {
-           className: "GiftOpeningIntroMessage SmallTextLight",
-           children: `"${ts}"`
-         }), null !== ks && (0, ws.jsx)("div", {
-           className: "GiftOpeningIntroLevel SmallTextBold",
+       return (0, Pb.jsxs)("button", {
+         ref: Sb,
+         type: "button",
+         className: mb()("BoardTile", Hb, {
+           Selected: Yb,
+           Locked: Vb
+         }),
+         onClick: rb,
+         children: [(0, Pb.jsx)("span", {
+           className: "BoardTileIcon",
```

#### 19. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L170` → after: `L313-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L313-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L313-L316) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L170)

```diff
-         })]
+         }), (0, Pb.jsx)("span", {
+           className: "BoardTileName",
+           children: Qb
+         }), fb]
```

#### 20. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L174` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L320) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L174)

```diff
-     function as(ss) {
+     function Eb(bb) {
```

#### 21. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L176-L180` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L322-L324) · [Before (L176-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L176-L180)

```diff
-         gift: Cs,
-         preview: ts,
-         analyticsValue: ks,
-         onReplay: os,
-         onClose: Es
+         icon: Lb,
+         name: Qb,
+         children: Yb
```

#### 22. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L182-L212` → after: `L326-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L326-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L326-L338) · [Before (L182-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L182-L212)

```diff
-       const {
-         t: hs
-       } = (0, Ps.F)(), {
-         gameState: ps
-       } = (0, Os.j)(["gameState"]), qs = !ts && Cs.items.cosmeticPacks.length > 0 && !(0, Os.d)(ps);
-       return (0, ws.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [ts && (0, ws.jsxs)(xs.c, {
-           className: "GiftOpeningButton",
-           touchPressOn: "pointerup",
-           onClick: os,
-           children: [(0, ws.jsx)(Ds.c, {
-             name: "rotate-right"
-           }), " ", hs("giftOpening:replay")]
-         }), qs && (0, ws.jsx)(xs.c, {
-           className: "GiftOpeningButton",
- ... (15 more removed lines; see GitHub link above)
+       return (0, Pb.jsxs)("header", {
+         className: "BoardDetailHeader",
+         children: [(0, Pb.jsx)("span", {
+           className: "BoardDetailIcon",
+           children: Lb
+         }), (0, Pb.jsxs)("div", {
+           className: "BoardDetailHeading",
+           children: [(0, Pb.jsx)("h3", {
+             children: Qb
+           }), (0, Pb.jsx)("span", {
+             className: "BoardDetailStatus",
+             children: Yb
+           })]
```

#### 23. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L238-L244` → after: `L343-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L343-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L343-L354) · [Before (L238-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L238-L244)

```diff
-     function Rs(ss, Cs) {
-       let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       try {
-         Fs.e.play(Ks(ss, Cs), cs[ss]).rate(Math.pow(2, 2 * ts / 12))
-       } catch (ks) {
-         console.warn("[gift-opening] a sound failed to play", ks)
-       }
+     function Ob(bb) {
+       let {
+         coins: Lb,
+         children: Qb
+       } = bb;
+       return (0, Pb.jsxs)("div", {
+         className: "BoardWallet",
+         children: [(0, Pb.jsx)(Mb, {
+           itemName: Jb,
+           amount: Lb
+         }), Qb]
+       })
```

#### 24. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L246-L303` → after: `L356-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L356-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L356-L361) · [Before (L246-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L246-L303)

```diff
-     const Ls = "cubic-bezier(0.22, 1, 0.36, 1)";
-     class gs {
-       constructor(ss, Cs) {
-         this.parts = ss, this.options = Cs, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
-       }
-       setPhase(ss) {
-         this.phase = ss, this.options.onPhase(ss)
-       }
-       at(ss, Cs) {
-         this.timers.push(setTimeout(Cs, ss))
-       }
-       animate(ss, Cs, ts) {
-         this.animations.push(ss.animate(Cs, {
-           fill: "forwards",
-           ...ts
-         }))
- ... (42 more removed lines; see GitHub link above)
+     var Bb = Qb(42166);
+     const hb = "containmentCodexView";
+     class tb extends Bb.c {
+       constructor() {
+         super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = bb => {
+           this.selectedId = bb, this.emit()
```

#### 25. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L306-L398` → after: `L364-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L364-L365) · [Before (L306-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L306-L398)

```diff
-       openQuietly() {
-         this.setPhase("reveal"), this.markOpened(), this.animate(this.parts.body, [{
-           opacity: 1
-         }, {
-           opacity: 0
-         }], {
-           duration: 300
-         }), this.animate(this.parts.character, [{
-           opacity: 0,
-           transform: "scale(0.95)"
-         }, {
-           opacity: 1,
-           transform: "none"
-         }], {
-           duration: 300
-         }), Rs("sting", this.options.tier), this.at(300, (() => {
- ... (77 more removed lines; see GitHub link above)
+       JF(bb) {
+         this.entries = bb.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
```

#### 26. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L400-L401` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L367) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L400-L401)

```diff
-       boxCentre() {
-         const ss = this.parts.box.getBoundingClientRect();
+       buildSnapshot() {
```

#### 27. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L403-L504` → after: `L369-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L369-L371) · [Before (L403-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L403-L504)

```diff
-           x: ss.left + ss.width / 2,
-           y: ss.top + .45 * ss.height,
-           floorY: ss.bottom
-         }
-       }
-       burst(ss) {
-         const {
-           timeline: Cs,
-           tier: ts,
-           fx: ks
-         } = this.options;
-         if (this.popped) return;
-         this.popped = !0, this.markOpened();
-         const os = Cs => Math.max(0, Cs - ss),
-           Es = {
-             duration: 620,
- ... (86 more removed lines; see GitHub link above)
+           open: this.open,
+           entries: this.entries,
+           selectedId: this.selectedId
```

#### 28. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L569-L584` → after: `L376-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L376-L378) · [Before (L569-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L569-L584)

```diff
-       2: 500,
-       3: 1200
-     };
-     const ys = {
-       1: {
-         arriveMs: 450,
-         wobbles: [5, 9],
-         chargeMs: 500,
-         hitStopMs: 80,
-         revealAt: 700,
-         cardAt: 1050,
-         buttonsAt: 2400,
-         burstParticles: 50,
-         flashAlpha: .25,
-         kickPx: 0,
-         rain: !1
+         codexAnyDifficulty: `${gb}:codexNeedsAny`,
+         codexNormalOnly: `${gb}:codexNeedsNormal`,
+         codexHardOnly: `${gb}:codexNeedsHard`
```

#### 29. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L586-L597` → after: `L380-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L380-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L380-L383) · [Before (L586-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L586-L597)

```diff
-       2: {
-         arriveMs: 450,
-         wobbles: [4, 7, 11],
-         chargeMs: 720,
-         hitStopMs: 100,
-         revealAt: 950,
-         cardAt: 1300,
-         buttonsAt: 3e3,
-         burstParticles: 90,
-         flashAlpha: .35,
-         kickPx: 0,
-         rain: !1
+       qb = {
+         codexContained: "Contained",
+         codexEncountered: "Sighted",
+         codexUnidentified: "Unknown"
```

#### 30. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L599-L612` → after: `L385-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L385-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L385-L390) · [Before (L599-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L599-L612)

```diff
-       3: {
-         arriveMs: 450,
-         wobbles: [4, 8, 13],
-         chargeMs: 780,
-         hitStopMs: 140,
-         revealAt: 1050,
-         cardAt: 1450,
-         buttonsAt: 3400,
-         burstParticles: 140,
-         flashAlpha: .4,
-         kickPx: 4,
-         rain: !0
-       }
-     };
+       ub = {
+         codexContained: `${gb}:codexContainedBadge`,
+         codexEncountered: `${gb}:codexEncounteredBadge`,
+         codexUnidentified: `${gb}:codexUnidentifiedBadge`
+       },
+       cb = ["94%", "81%", "88%", "46%", "72%"];
```

#### 31. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L615-L634` → after: `L393-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L393-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L393-L402) · [Before (L615-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L615-L634)

```diff
-       const Cs = ys[ss];
-       return {
-         ...Cs,
-         burstAt: Cs.chargeMs + Cs.hitStopMs
-       }
-     }
-     const is = {
-       1: "#5ab8ff",
-       2: "#b673ff",
-       3: "#ffc83d"
-     };
- 
-     function rs(ss, Cs, ts) {
-       const ks = document.createElement("canvas"),
-         os = Math.ceil(ss * Cs);
-       ks.width = os, ks.height = os;
- ... (4 more removed lines; see GitHub link above)
+       let {
+         entry: Lb
+       } = bb;
+       const {
+         t: Qb
+       } = (0, Fb.F)();
+       return (0, Pb.jsx)("span", {
+         className: mb()("BoardBadge", qb[Lb.codexEntryState]),
+         children: Qb(ub[Lb.codexEntryState])
+       })
```

#### 32. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L637-L640` → after: `L405-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L405-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L405-L409) · [Before (L637-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L637-L640)

```diff
-     function Zs(ss, Cs) {
-       return rs(16, Cs, ((Cs, ts) => {
-         Cs.fillStyle = ss, Cs.fillRect(.3 * ts, 0, .4 * ts, ts)
-       }))
+     function Wb(bb) {
+       const {
+         t: Lb
+       } = (0, Fb.F)();
+       return "codexUnidentified" === bb.codexEntryState ? Lb(`${gb}:codexUnidentifiedName`) : bb.codexEntryName
```

#### 33. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L643-L646` → after: `L412-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L412-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L412-L429) · [Before (L643-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L643-L646)

```diff
-     function Qs(ss, Cs, ts) {
-       return rs(14, ts, ((ts, ks) => {
-         ts.fillStyle = Cs, ts.fillRect(0, 0, ks, ks), ts.fillStyle = ss, ts.fillRect(0, 0, ks, .35 * ks)
-       }))
+     function Db(bb) {
+       let {
+         entry: Lb
+       } = bb;
+       return "codexUnidentified" === Lb.codexEntryState ? (0, Pb.jsx)(Kb, {
+         itemName: "Book"
+       }) : (0, Pb.jsxs)("span", {
+         className: "CodexPhoto",
+         children: [(0, Pb.jsx)(pb, {
+           anomalyId: Lb.codexEntryId,
+           caught: "codexContained" === Lb.codexEntryState
+         }), (0, Pb.jsx)("img", {
+           className: "CodexPaperclip",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
+           alt: "",
+           draggable: !1
+ ... (2 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L649-L652` → after: `L432-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L432-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L432-L458) · [Before (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L649-L652)

```diff
-     function Is(ss, Cs) {
-       return rs(18, Cs, ((Cs, ts) => {
-         Cs.fillStyle = ss, Cs.beginPath(), Cs.moveTo(ts / 2, 0), Cs.lineTo(.85 * ts, .55 * ts), Cs.lineTo(ts / 2, ts), Cs.lineTo(.2 * ts, .45 * ts), Cs.closePath(), Cs.fill(), Cs.fillStyle = "rgba(255,255,255,0.55)", Cs.beginPath(), Cs.moveTo(ts / 2, 0), Cs.lineTo(.6 * ts, .5 * t … [truncated]
-       }))
+     function Ub(bb) {
+       let {
+         entry: Lb,
+         selected: Qb,
+         onSelect: Yb
+       } = bb;
+       const Vb = "codexUnidentified" === Lb.codexEntryState;
+       return (0, Pb.jsxs)(Ib, {
+         icon: (0, Pb.jsx)(Db, {
+           entry: Lb
+         }),
+         name: Wb(Lb),
+         selected: Qb,
+         locked: Vb,
+         className: mb()("CodexFolder", qb[Lb.codexEntryState]),
+         onSelect: () => {
+ ... (11 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L655-L665` → after: `L461-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L461-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L461-L480) · [Before (L655-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L655-L665)

```diff
-     function Ys(ss, Cs) {
-       return rs(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Cs, ((Cs, ts) => {
-         const ks = ts / 2;
-         Cs.fillStyle = ss, Cs.beginPath();
-         for (let ss = 0; ss < 10; ss++) {
-           const ts = ss % 2 === 0 ? ks : .45 * ks,
-             os = -Math.PI / 2 + ss * Math.PI / 5;
-           Cs.lineTo(ks + Math.cos(os) * ts, ks + Math.sin(os) * ts)
-         }
-         Cs.closePath(), Cs.fill()
-       }))
+     function Zb(bb) {
+       let {
+         count: Lb
+       } = bb;
+       const Qb = [];
+       for (let Yb = Math.min(Lb, 25); Yb > 0; Yb -= 5) Qb.push(Math.min(Yb, 5));
+       return (0, Pb.jsx)("span", {
+         className: "CodexTallyMarks",
+         "aria-hidden": "true",
+         children: Qb.map(((bb, Lb) => (0, Pb.jsx)("span", {
+           className: mb()("CodexTallyGroup", {
+             Gate: 5 === bb
+           }),
+           children: Array.from({
+             length: Math.min(bb, 4)
+           }, ((bb, Lb) => (0, Pb.jsx)("span", {
+ ... (4 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L668-L672` → after: `L483-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L483-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L483-L504) · [Before (L668-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L668-L672)

```diff
-     function ds(ss, Cs) {
-       return rs(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Cs, ((Cs, ts) => {
-         const ks = Cs.createRadialGradient(ts / 2, ts / 2, 0, ts / 2, ts / 2, ts / 2);
-         ks.addColorStop(0, "rgba(255,255,255,1)"), ks.addColorStop(.25, ss), ks.addColorStop(1, "rgba(0,0,0,0)"), Cs.fillStyle = ks, Cs.fillRect(0, 0, ts, ts)
-       }))
+     function nb(bb) {
+       let {
+         contained: Lb,
+         total: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, Fb.F)();
+       return (0, Pb.jsxs)("div", {
+         className: "CodexProgress",
+         children: [Yb(`${gb}:codexProgress`, {
+           contained: String(Lb),
+           total: String(Qb)
+         }), (0, Pb.jsx)("span", {
+           className: "CodexProgressMeter",
+           children: (0, Pb.jsx)("span", {
+ ... (6 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L747-L748` → after: `L508-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L508-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L508-L573) · [Before (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L747-L748)

```diff
-       let [Cs, ts] = ss;
-       return Cs + Math.random() * (ts - Cs)
+       let {
+         entry: Lb,
+         fileNumber: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, Fb.F)(), Vb = "codexContained" === Lb.codexEntryState;
+       return (0, Pb.jsx)("section", {
+         className: "BoardDetail",
+         children: (0, Pb.jsxs)("article", {
+           className: mb()("CodexDossier", qb[Lb.codexEntryState]),
+           children: [(0, Pb.jsx)("span", {
+             className: "CodexFileNumber",
+             children: Yb(`${gb}:codexFileNumber`, {
+               number: String(Qb).padStart(3, "0")
+             })
+ ... (50 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L752` → after: `L577-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L577-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L577-L608) · [Before (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L752)

```diff
-       return ss[Math.floor(Math.random() * ss.length)]
+       let {
+         controller: Lb
+       } = bb;
+       const Qb = (0, Ab.h)(hb, Lb.getSnapshot()),
+         {
+           t: Yb
+         } = (0, Fb.F)();
+       if (0 === Qb.entries.length) return null;
+       const Vb = Qb.entries.find((bb => bb.codexEntryId === Qb.selectedId)),
+         Hb = Qb.entries.filter((bb => "codexContained" === bb.codexEntryState)).length,
+         Sb = Qb.entries.map((bb => bb.codexEntryId)).sort().indexOf(Vb.codexEntryId) + 1;
+       return (0, Pb.jsxs)(eb, {
+         open: Qb.open,
+         onDismiss: Lb.dismiss,
+         title: Yb(`${gb}:codexTitle`),
+         className: "ContainmentCodexPanel",
+ ... (16 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L754-L892` → after: `L610-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L610-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L610-L624) · [Before (L754-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L754-L892)

```diff
-     class CC {
-       constructor(ss, Cs) {
-         var ts, ks, os;
-         this.canvas = ss, this.options = Cs, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const Cs = Math.min(ss - this.lastAt, 50);
-           this.lastAt = ss, this.spawnLingering(Cs), this.step(Cs), this.draw();
-           const ts = ss < this.embersUntil || ss < this.rainUntil;
-           this.frame = this.particles.length > 0 || ts ? requestAnimationFrame(this.kD) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = ss.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Cs.phone ? 1.5 : 2), this.sprites = (ts = Cs.wrap, ks = is[Cs.tier], os = this.scale, {
-           burst: es[ts](os),
-           spark: ds(ks, os),
-           rain: [Ys("#ffc83d", os, 16), Zs("#ffc83d", os), Zs("#fff1b8", os)]
-         }), this.resize()
-       }
-       resize() {
-         const {
- ... (123 more removed lines; see GitHub link above)
+     var db = Qb(445),
+       bL = Qb(36852);
+     class LL extends Bb.c {
+       constructor(bb, Lb, Qb, Yb, Vb, Hb) {
+         super(bb, Lb, Qb), this.requests = Yb, this.toRequest = Vb, this.predict = Hb, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = bb => {
+           this.selectedId = bb, this.emit()
+         }, this.act = (bb, Lb) => {
+           if (!this.open || null === this.board || !this.requests.send(this.toRequest(bb, Lb), this.rollBack)) return;
+           const Qb = this.predict(this.board, bb, Lb);
+           null !== Qb && (this.board = Qb.board, this.notice = Qb.notice, this.emit())
+         }, this.rollBack = () => {
+           this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
+         }, this.unsubscribeRequests = Yb.subscribe((() => {
+           this.emit()
+         }))
```

#### 40. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L894-L895` → after: `L626-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L626-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L626-L633) · [Before (L894-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L894-L895)

```diff
-       wake() {
-         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.kD), this.canvas.style.visibility = "visible")
+       JF(bb) {
+         const Lb = this.messageOpens(bb);
+         if (Lb && this.open) return this.board === this.confirmed && (this.board = bb), this.confirmed = bb, void this.emit();
+         this.board = bb, this.confirmed = bb;
+         const Qb = this.requests.settle();
+         if (Lb) return this.notice = null, this.selectedId = this.openingSelection(bb), void this.show();
+         const Yb = this.messageNotice(bb);
+         (null !== Yb || Qb) && (this.notice = Yb), this.emit()
```

#### 41. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L897-L911` → after: `L635-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L635-L636) · [Before (L897-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L897-L911)

```diff
-       step(ss) {
-         const Cs = ss / 1e3;
-         let ts = 0;
-         for (const ks of this.particles)
-           if (ks.ageMs += ss, !(ks.ageMs >= ks.lifeMs)) {
-             if ("converge" === ks.motion) {
-               const ss = ks.ageMs / ks.lifeMs,
-                 Cs = ss * ss * ss;
-               ks.x = ks.fromX + (ks.toX - ks.fromX) * Cs, ks.y = ks.fromY + (ks.toY - ks.fromY) * Cs
-             } else {
-               const ss = Math.pow(1 - ks.drag, Cs);
-               ks.vx *= ss, ks.YM = ks.YM * ss + ks.gravity * Cs, ks.x += ks.vx * Cs, ks.y += ks.YM * Cs, ks.y > ks.floorY && ks.YM > 0 && (ks.y = ks.floorY, ks.YM *= -.35, ks.vx *= .6, ks.floorY = 1 / 0)
-             }
-             ks.rotation += ks.spin * Cs, ks.flutter += ks.flutterSpeed * Cs, this.particles[ts++] = ks
-           } this.particles.length = ts
+       dispose() {
+         this.unsubscribeRequests(), super.dispose()
```

#### 42. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L913-L931` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L638-L639) · [Before (L913-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L913-L931)

```diff
-       draw() {
-         const ss = this.context;
-         if (ss) {
-           ss.setTransform(1, 0, 0, 1, 0, 0), ss.clearRect(0, 0, this.canvas.width, this.canvas.height);
-           for (const Cs of this.particles) {
-             const ts = Cs.ageMs / Cs.lifeMs,
-               ks = "converge" === Cs.motion ? .35 + .65 * ts : Math.min(1, 4 * (1 - ts)),
-               os = Cs.size,
-               Es = Math.cos(Cs.rotation) * os,
-               Ps = Math.sin(Cs.rotation) * os,
-               Os = 0 === Cs.flutterSpeed ? 1 : Math.cos(Cs.flutter);
-             ss.globalAlpha = ks, ss.globalCompositeOperation = Cs.additive ? "lighter" : "source-over", ss.setTransform(Es * Os, Ps * Os, -Ps, Es, Cs.x * this.scale, Cs.y * this.scale);
-             const {
-               image: zs
-             } = Cs.sprite;
-             ss.drawImage(zs, -zs.width / 2, -zs.height / 2)
- ... (3 more removed lines; see GitHub link above)
+       onClosed() {
+         this.notice = null
```

#### 43. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L941-L973` → after: `L643-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L643-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L643-L673) · [Before (L941-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L941-L973)

```diff
-     function zC(ss) {
-       let {
-         request: Cs
-       } = ss;
-       const {
-         t: ts
-       } = (0, Ps.F)(), {
-         userContext: os
-       } = (0, Ts.b)(), {
-         gift: Xs,
-         preview: ns
-       } = Cs, {
-         isTouchScreen: vs
-       } = (0, Os.j)(["isTouchScreen"]), ls = function(ss) {
-         var Cs;
-         const ts = us.k.find((Cs => Cs.id === ss));
- ... (17 more removed lines; see GitHub link above)
+     function QL(bb, Lb) {
+       return bb.loadoutCoins >= Lb.loadoutCostCoins && Lb.loadoutCostParts.every((Lb => function(bb, Lb) {
+         return YL(bb, Lb).loadoutHeldPartAmount
+       }(bb, Lb.loadoutPartCurrency) >= Lb.loadoutPartAmount))
+     }
+ 
+     function YL(bb, Lb) {
+       return bb.loadoutHeldParts.find((bb => bb.loadoutHeldPartCurrency === Lb))
+     }
+ 
+     function VL(bb, Lb) {
+       return bb.loadoutSlots.find((bb => bb.loadoutSlotKind === Lb))
+     }
+ 
+     function HL(bb) {
+       return bb.loadoutPerks.filter((bb => bb.loadoutPerkEquipped)).length >= bb.loadoutMaxPerks
+ ... (15 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L975-L981` → after: `L675-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L675-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L675-L678) · [Before (L975-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L975-L981)

```diff
-               ...Cs
-             },
-             Os = new Set;
-           for (const zs of (0, EC.j)(ts)) {
-             const [ss, Cs] = zs.split("|");
-             Os.has(ss) || (Os.add(ss), Ps[ss] = Cs)
-           }
+             ...Lb,
+             loadoutPerkOwned: !0,
+             loadoutPerkEquipped: !Sb
+           };
```

#### 45. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L983-L984` → after: `L680-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L680-L681) · [Before (L983-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L983-L984)

```diff
-             cosmetics: Ps,
-             badge: ks
+             board: AL(FL(bb, Lb.loadoutPerkCost), Qb),
+             notice: wL(Sb ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", Hb)
```

#### 46. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1015-L1064` → after: `L684-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L684-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L684-L690) · [Before (L1015-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1015-L1064)

```diff
-       }), []), (0, ks.useEffect)((() => {
-         const ss = (0, PC.b)(),
-           ts = zC.canvas.current,
-           ks = ts && !ss ? new CC(ts, {
-             wrap: ls,
-             tier: Bs,
-             phone: vs
-           }) : null,
-           os = () => {
-             null === ks || void 0 === ks || ks.resize()
-           };
-         window.addEventListener("resize", os),
-           function(ss) {
-             for (const Cs of ["wobble", "pop", "sparkle", "sting"]) Fs.e.preload(Ks(Cs, ss))
-           }(Bs), ys("arrive");
-         const Es = new gs({
- ... (34 more removed lines; see GitHub link above)
+         if ("loadoutUpgrade" === Qb || !Yb || "loadoutEquip" === Qb === Vb || !Vb && Sb) return null;
+         return {
+           board: AL(bb, {
+             ...Lb,
+             loadoutPerkEquipped: !Vb
+           }),
+           notice: wL(Vb ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", Hb)
```

#### 47. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1066-L1075` → after: `L692-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L692-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L692-L708) · [Before (L1066-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1066-L1075)

```diff
-       }), [rs]);
-       const hC = () => {
-           (0, Ss.e)(Cs)
-         },
-         pC = () => {
-           var ss;
-           ns || (0, zs.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${cs}:${Ls}`
-           }), null === (ss = sC.current) || void 0 === ss || ss.skip()
+       }(bb, Yb, Lb) : null
+     }
+ 
+     function rL(bb, Lb, Qb, Yb) {
+       const Vb = Qb.loadoutOptionOwnedTier,
+         Hb = Qb.loadoutOptionName;
+       if ("loadoutEquip" === Yb) return 0 === Vb ? null : {
+         board: mL(bb, Lb, Qb.loadoutOptionId, null),
+         notice: wL("loadoutNoticeEquipped", Hb)
+       };
+       const Sb = "loadoutUnlock" === Yb;
+       if (Sb && 0 !== Vb || "loadoutUpgrade" === Yb && (0 === Vb || Vb >= Qb.loadoutOptionTiers.length) || "loadoutUnequip" === Yb) return null;
+       const rb = Qb.loadoutOptionTiers[Vb].loadoutTierCost;
+       if (!QL(bb, rb)) return null;
+       const fb = {
+           ...Qb,
+ ... (1 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1077-L1197` → after: `L710-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L710-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L710-L714) · [Before (L1077-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1077-L1197)

```diff
-         xC = Qs || Ys || es,
-         DC = "arrive" === Ls || "wait" === Ls || "charge" === Ls,
-         qC = "charge" === Ls || "reveal" === Ls || "card" === Ls || "wait" === Ls && xC,
-         fC = {
-           "--gift-tier": is[Bs]
-         };
-       return (0, ws.jsx)(ps.c, {
-         className: "GiftOpeningScreen",
-         close: "done" === Ls ? hC : qC ? pC : () => {},
-         togglePointerLock: !0,
-         forcePointerUnlock: !0,
-         globallyUniqueKey: "giftOpening",
-         closeOnPressBackground: !1,
-         children: (0, ws.jsxs)("div", {
-           className: Es()("GiftOpening", `GiftOpeningTier${Bs}`, `GiftOpeningPhase_${Ls}`, {
-             GiftOpeningDrawn: Qs
- ... (105 more removed lines; see GitHub link above)
+         mb = Sb ? Qb.loadoutOptionId : Lb.loadoutSlotEquippedId;
+       return {
+         board: mL(FL(bb, rb), Lb, mb, fb),
+         notice: Sb ? wL("loadoutNoticeUnlocked", Hb) : wL("loadoutNoticeUpgraded", Hb, Vb + 1)
+       }
```

#### 49. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1199-L1218` → after: `L716-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L716-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L716-L726) · [Before (L1199-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1199-L1218)

```diff
-   },
-   36610: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Es
-     });
-     const ks = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       os = {
-         ...ks,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
- ... (4 more removed lines; see GitHub link above)
+ 
+     function fL(bb, Lb, Qb, Yb) {
+       const Vb = Qb.loadoutOptionOwnedTier > 0,
+         Hb = Qb.loadoutOptionName;
+       if ("loadoutEquip" === Yb && Vb) return {
+         board: mL(bb, Lb, Qb.loadoutOptionId, null),
+         notice: wL("loadoutNoticeEquipped", Hb)
+       };
+       const Sb = Qb.loadoutOptionTiers[0].loadoutTierCost;
+       return "loadoutUnlock" !== Yb || Vb || !QL(bb, Sb) ? null : {
+         board: mL(FL(bb, Sb), Lb, Qb.loadoutOptionId, {
```

#### 50. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1220-L1221` → after: `L728-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L728-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L728-L730) · [Before (L1220-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1220-L1221)

```diff
-           target: [0, 1.9, 0]
-         }
+           loadoutOptionOwnedTier: 1
+         }),
+         notice: wL("loadoutNoticeUnlocked", Hb)
```

#### 51. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1223-L1231` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L732) · [Before (L1223-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1223-L1231)

```diff
-   },
-   36605: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => os.d,
-       d: () => Es,
-       e: () => hs
-     });
-     var ks = ts(1902),
-       os = ts(36610);
+     }
```

#### 52. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1233-L1234` → after: `L734-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L734-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L734-L739) · [Before (L1233-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1233-L1234)

```diff
-     function Es(ss) {
-       var Cs;
+     function mL(bb, Lb, Qb, Yb) {
+       const Vb = {
+         ...Lb,
+         loadoutSlotEquippedId: Qb,
+         loadoutSlotOptions: Lb.loadoutSlotOptions.map((bb => null !== Yb && bb.loadoutOptionId === Yb.loadoutOptionId ? Yb : bb))
+       };
```

#### 53. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1236-L1237` → after: `L741-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L741-L742) · [Before (L1236-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1236-L1237)

```diff
-         ...os.d.store,
-         yaw: os.d.store.yaw + (null !== (Cs = ks.d[ss].previewYaw) && void 0 !== Cs ? Cs : 0)
+         ...bb,
+         loadoutSlots: bb.loadoutSlots.map((bb => bb === Lb ? Vb : bb))
```

#### 54. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1242-L1265` → after: `L747-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L747-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L747-L749) · [Before (L1242-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1242-L1265)

```diff
-       ss instanceof Promise ? ss.then(Cs).catch((ss => {
-         console.error("Couldn't open the preview", ss)
-       })) : Cs(ss)
-     }
-     class Os {
-       constructor(ss) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, Ps(ss, (ss => {
-           this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
-         }))
-       }
-       show(ss) {
-         var Cs;
-         this.view = ss, null === (Cs = this.opened) || void 0 === Cs || Cs.show(ss)
-       }
-       resize(ss, Cs) {
-         var ts;
- ... (8 more removed lines; see GitHub link above)
+       return {
+         ...bb,
+         loadoutPerks: bb.loadoutPerks.map((bb => bb.loadoutPerkId === Lb.loadoutPerkId ? Lb : bb))
```

#### 55. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1268-L1271` → after: `L752-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L752-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L752-L762) · [Before (L1268-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1268-L1271)

```diff
-     class zs {
-       constructor(ss) {
-         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Ps(ss, (ss => {
-           this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
+ 
+     function FL(bb, Lb) {
+       return {
+         ...bb,
+         loadoutCoins: bb.loadoutCoins - Lb.loadoutCostCoins,
+         loadoutHeldParts: bb.loadoutHeldParts.map((bb => {
+           const Qb = Lb.loadoutCostParts.find((Lb => Lb.loadoutPartCurrency === bb.loadoutHeldPartCurrency));
+           return Qb ? {
+             ...bb,
+             loadoutHeldPartAmount: bb.loadoutHeldPartAmount - Qb.loadoutPartAmount
+           } : bb
```

#### 56. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1274-L1279` → after: `L765-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L765-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L765-L772) · [Before (L1274-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1274-L1279)

```diff
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var ss, Cs;
-         return null !== (ss = null === (Cs = this.opened) || void 0 === Cs ? void 0 : Cs.isReady()) && void 0 !== ss && ss
+     }
+ 
+     function wL(bb, Lb) {
+       return {
+         loadoutNoticeKey: bb,
+         loadoutNoticeRefused: !1,
+         loadoutNoticeName: Lb,
+         loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
```

#### 57. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1281-L1283` → after: `L774-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L774-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L774-L786) · [Before (L1281-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1281-L1283)

```diff
-       setCosmetic(ss, Cs) {
-         var ts;
-         null === (ts = this.opened) || void 0 === ts || ts.setCosmetic(ss, Cs)
+     }
+     const XL = "containmentLoadoutView";
+     class GL extends LL {
+       constructor(bb, Lb, Qb, Yb) {
+         super(bb, Lb, Qb, Yb, ((bb, Lb) => ({
+           messageType: "containmentLoadoutAction",
+           data: {
+             loadoutAction: bb,
+             loadoutOptionId: Lb
+           }
+         })), SL), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = bb => {
+           this.slot = bb, this.selectedId = TL(this.board, bb), this.emit()
+         }
```

#### 58. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1285-L1287` → after: `L788-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L788-L789) · [Before (L1285-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1285-L1287)

```diff
-       setNametag(ss) {
-         var Cs;
-         null === (Cs = this.opened) || void 0 === Cs || Cs.setNametag(ss)
+       messageOpens(bb) {
+         return bb.loadoutMessageOpens
```

#### 59. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1289-L1291` → after: `L791-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L791-L792) · [Before (L1289-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1289-L1291)

```diff
-       playEmote(ss) {
-         var Cs;
-         null === (Cs = this.opened) || void 0 === Cs || Cs.playEmote(ss)
+       messageNotice(bb) {
+         return bb.loadoutNotice
```

#### 60. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1293-L1295` → after: `L794-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L794-L795) · [Before (L1293-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1293-L1295)

```diff
-       setOrbit(ss) {
-         var Cs;
-         null === (Cs = this.opened) || void 0 === Cs || Cs.setOrbit(ss)
+       openingSelection(bb) {
+         return TL(bb, this.slot)
```

#### 61. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1297-L1307` → after: `L797-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L797-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L797-L805) · [Before (L1297-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1297-L1307)

```diff
-       resetCamera() {
-         var ss;
-         null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
-       }
-       async untilDrawn(ss) {
-         var Cs;
-         await this.ready, await (null === (Cs = this.opened) || void 0 === Cs ? void 0 : Cs.untilDrawn(ss))
-       }
-       resize() {
-         for (var ss, Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
-         this.size = ts, null === (ss = this.opened) || void 0 === ss || ss.resize(...ts)
+       buildSnapshot() {
+         return {
+           open: this.open,
+           loadout: this.board,
+           slot: this.slot,
+           selectedId: this.selectedId,
+           pending: this.requests.isPending(),
+           notice: this.notice
+         }
```

#### 62. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1309` → after: `L807-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L807-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L807-L810) · [Before (L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1309)

```diff
-       close() {
+     }
+ 
+     function TL(bb, Lb) {
+       if ("loadoutPerks" === Lb) {
```

#### 63. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1311` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L812-L813) · [Before (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1311)

```diff
-         this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
+         const Lb = bb.loadoutPerks;
+         return (null !== (Qb = Lb.find((bb => bb.loadoutPerkEquipped))) && void 0 !== Qb ? Qb : Lb[0]).loadoutPerkId
```

#### 64. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1314-L1327` → after: `L817-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L817-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L817-L853) · [Before (L1314-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1314-L1327)

```diff
-     const hs = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(ss) {
-         this.host = ss
-       }
-       setDefaultHost(ss) {
-         this.makeDefault = ss
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
+     const kL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
+     var iL = Qb(40411),
+       aL = Qb(1551);
+     const lL = {
+         loadoutPrimary: `${gb}:loadoutSlotPrimary`,
+         loadoutSecondary: `${gb}:loadoutSlotSecondary`,
+         loadoutOffensive: `${gb}:loadoutSlotOffensive`,
+         loadoutSelfHelp: `${gb}:loadoutSlotSelfHelp`,
+         loadoutArmour: `${gb}:loadoutSlotArmour`,
+         loadoutPerks: `${gb}:loadoutSlotPerks`
+       },
+       NL = {
+         section: "right",
+         wX: "bottom",
+         act: "top"
+       },
+ ... (21 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1331-L1341` → after: `L856-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L856-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L856-L861) · [Before (L1331-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1331-L1341)

```diff
-       openMob(ss) {
-         return new Os(this.current().openMob(ss))
-       }
-       openPet(ss) {
-         return new Os(this.current().openPet(ss))
-       }
-       openMobLineup(ss) {
-         return new Os(this.current().openMobLineup(ss))
-       }
-       client() {
-         return this.current().client
+       const Yb = VL(bb, Lb.loadoutTargetSection),
+         Vb = Yb.loadoutSlotOptions.find((bb => bb.loadoutOptionId === Qb));
+       return {
+         name: Vb.loadoutOptionName,
+         owned: Vb.loadoutOptionOwnedTier > 0,
+         equipped: Yb.loadoutSlotEquippedId === Qb
```

#### 66. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1343-L1344` → after: `L863-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L863-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L863-L1228) · [Before (L1343-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1343-L1344)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+     }
+ 
+     function PL(bb, Lb, Qb, Yb) {
+       const [Vb, Hb] = bb(`${gb}:${Lb}`, {
+         [Qb]: "\x01"
+       }).split("\x01");
+       return (0, Pb.jsxs)(Pb.Fragment, {
+         children: [Vb, (0, Pb.jsx)("span", {
+           className: "LoadoutWalkthroughName",
+           children: Yb
+         }), Hb]
+       })
+     }
+ 
+     function gL(bb) {
+       let {
+ ... (350 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1346-L1347` → after: `L1230-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1230-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1230-L1512) · [Before (L1346-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1346-L1347)

```diff
-       openCharacter(ss, Cs) {
-         return new zs(this.current().openCharacter(ss, Cs))
+       const Vb = VL(Yb, Lb.slot),
+         Hb = Vb.loadoutSlotOptions.find((bb => bb.loadoutOptionId === Lb.selectedId));
+       return (0, Pb.jsx)("section", {
+         className: "BoardDetail",
+         children: Hb && (0, Pb.jsx)(jL, {
+           view: Lb,
+           controller: Qb,
+           slot: Vb,
+           option: Hb
+         })
+       })
+     }
+ 
+     function BL(bb) {
+       let {
+         view: Lb,
+ ... (267 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1350-L1360` → after: `L1515-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1515-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1515-L1525) · [Before (L1350-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1350-L1360)

```diff
-   },
-   36597: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => ks.b,
-       f: () => ks.d,
-       g: () => ks.e
-     });
-     var ks = ts(36605);
-     class os {
-       constructor(ss) {
-         this.load = ss, this.loaded = null, this.loading = null
+ 
+     function yL(bb, Lb) {
+       return {
+         ...bb,
+         locatorEntries: bb.locatorEntries.map((bb => {
+           const Qb = bb.locatorEntryId === Lb;
+           return bb.locatorEntryArmed === Qb ? bb : {
+             ...bb,
+             locatorEntryArmed: Qb
+           }
+         }))
```

#### 69. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1362-L1365` → after: `L1527-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1527-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1527-L1533) · [Before (L1362-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1362-L1365)

```diff
-       run(ss) {
-         return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
-           throw this.loading = null, ss
-         })), this.loading.then(ss))
+     }
+ 
+     function WL(bb, Lb) {
+       return {
+         locatorNoticeKey: bb,
+         locatorNoticeRefused: !1,
+         locatorNoticeName: Lb
```

#### 70. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1368-L1370` → after: `L1536-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1536-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1536-L1545) · [Before (L1368-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1368-L1370)

```diff
-     class Es {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new os((() => Promise.all([ts.e(92), ts.e(291), ts.e(290), ts.e(315), ts.e(123), ts.e(316), ts.e(96), ts.e(93), ts.e(97), ts.e(313), ts.e(94), ts.e(95), ts.e(323), ts.e(317), ts.e(322), ts.e(320), ts.e(312), t … [truncated]
+     const DL = "containmentLocatorView";
+     class UL extends LL {
+       constructor(bb, Lb, Qb, Yb) {
+         super(bb, Lb, Qb, Yb, ((bb, Lb) => ({
+           messageType: "containmentLocatorAction",
+           data: {
+             locatorAction: bb,
+             locatorAnomalyId: Lb
+           }
+         })), cL), this.snapshot = this.buildSnapshot()
```

#### 71. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1372-L1373` → after: `L1547-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1547-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1547-L1548) · [Before (L1372-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1372-L1373)

```diff
-       openMob(ss) {
-         return this.mobScene.run((Cs => Cs.openMobPreview(ss)))
+       messageOpens(bb) {
+         return bb.locatorMessageOpens
```

#### 72. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1375-L1376` → after: `L1550-L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1550-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1550-L1551) · [Before (L1375-L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1375-L1376)

```diff
-       openPet(ss) {
-         return this.mobScene.run((Cs => Cs.openPetPreview(ss)))
+       messageNotice(bb) {
+         return bb.locatorNotice
```

#### 73. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1378-L1379` → after: `L1553-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1553-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1553-L1556) · [Before (L1378-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1378-L1379)

```diff
-       openMobLineup(ss) {
-         return this.mobScene.run((Cs => Cs.openMobLineupPreview(ss)))
+       openingSelection(bb) {
+         var Lb;
+         const Qb = bb.locatorEntries;
+         return (null !== (Lb = Qb.find((bb => bb.locatorEntryArmed))) && void 0 !== Lb ? Lb : Qb[0]).locatorEntryId
```

#### 74. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1381-L1382` → after: `L1558-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1558-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1558-L1565) · [Before (L1381-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1381-L1382)

```diff
-       openCharacter(ss, Cs) {
-         return this.characterScene.run((ts => ts.openCharacterPreview(ss, Cs)))
+       buildSnapshot() {
+         return {
+           open: this.open,
+           locators: this.board,
+           selectedId: this.selectedId,
+           pending: this.requests.isPending(),
+           notice: this.notice
+         }
```

#### 75. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1385-L1395` → after: `L1568-L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1568-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1568-L1592) · [Before (L1385-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1385-L1395)

```diff
-     ks.e.setDefaultHost((() => new Es))
-   },
-   39407: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Es,
-       d: () => hs,
-       f: () => Ps,
-       h: () => Os
-     });
-     var ks = ts(707),
-       os = ts(2808);
+     const ZL = {
+         locatorContained: `${gb}:locatorFlavourContained`,
+         locatorEncountered: `${gb}:locatorFlavourEncountered`,
+         locatorUnseen: `${gb}:locatorFlavourUnseen`
+       },
+       nL = {
+         codexAnyDifficulty: null,
+         codexNormalOnly: `${gb}:locatorAttunedNormal`,
+         codexHardOnly: `${gb}:locatorAttunedHard`
+       };
+ 
+     function vL() {
+       return (0, Pb.jsx)(Pb.Fragment, {
+         children: Array.from({
+           length: 5
+         }, ((bb, Lb) => (0, Pb.jsx)("span", {
+ ... (9 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1398` → after: `L1595-L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1595-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1595-L1607) · [Before (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1398)

```diff
-       return ss === (0, os.e)().bY ? (0, os.e)().RY : ss
+       let {
+         entry: Lb
+       } = bb;
+       const {
+         t: Qb
+       } = (0, Fb.F)();
+       return Lb.locatorEntryArmed ? (0, Pb.jsx)("span", {
+         className: "BoardBadge Armed",
+         children: Qb(`${gb}:locatorArmedBadge`)
+       }) : Lb.locatorEntryOwned ? (0, Pb.jsx)("span", {
+         className: "BoardBadge",
+         children: Qb(`${gb}:locatorOwnedBadge`)
+       }) : null
```

#### 77. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1401-L1403` → after: `L1610-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1610-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1610-L1665) · [Before (L1401-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1401-L1403)

```diff
-     function Ps(ss, Cs) {
-       const ts = Es(Cs);
-       return String(ts) === String(ss.RY) ? ss.RY : ts
+     function dL(bb) {
+       let {
+         entry: Lb,
+         coins: Qb,
+         inTile: Yb = !1
+       } = bb;
+       return (0, Pb.jsx)(Mb, {
+         itemName: Jb,
+         amount: Lb.locatorEntryPrice,
+         zA: Qb,
+         inTile: Yb
+       })
+     }
+ 
+     function bQ(bb) {
+       let {
+ ... (40 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1407` → after: `L1669-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1669-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1669-L1677) · [Before (L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1407)

```diff
-       return !(0, ks.N)(ss) && Es(ss) === (0, os.e)().RY
+       let {
+         entry: Lb
+       } = bb;
+       return "locatorUnseen" === Lb.locatorEntryStanding ? (0, Pb.jsx)(Kb, {
+         itemName: "Compass"
+       }) : (0, Pb.jsx)(pb, {
+         anomalyId: Lb.locatorEntryId,
+         caught: "locatorContained" === Lb.locatorEntryStanding
+       })
```

#### 79. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1411-L1412` → after: `L1680-L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1680-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1680-L1720) · [Before (L1411-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1411-L1412)

```diff
-     function hs() {
-       return (0, os.e)().physics[zs][1]
+     function QQ(bb) {
+       let {
+         view: Lb,
+         controller: Qb,
+         entry: Yb
+       } = bb;
+       const {
+         t: Vb
+       } = (0, Fb.F)(), Hb = nL[Yb.locatorEntryDifficulty];
+       return (0, Pb.jsxs)("section", {
+         className: "BoardDetail",
+         children: [(0, Pb.jsxs)("div", {
+           className: mb()("LocatorLabel", {
+             Armed: Yb.locatorEntryArmed
+           }),
+           children: [(0, Pb.jsx)(Eb, {
+ ... (25 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1414-L1453` → after: `L1722-L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1722-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1722-L1800) · [Before (L1414-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1414-L1453)

```diff
-   },
-   39378: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Vs
-     });
-     var ks = ts(39381),
-       os = ts(831),
-       Es = ts(6727),
-       Ps = ts(39390),
-       Os = ts(39399),
-       zs = ts(39471),
-       hs = ts(39407),
-       ps = ts(416),
-       xs = ts.n(ps),
-       Ds = ts(2808),
-       qs = ts(39467),
- ... (24 more removed lines; see GitHub link above)
+ 
+     function YQ(bb) {
+       let {
+         controller: Lb
+       } = bb;
+       const Qb = (0, Ab.h)(DL, Lb.getSnapshot()),
+         {
+           t: Yb
+         } = (0, Fb.F)(),
+         Vb = Qb.locators;
+       if (null === Vb) return null;
+       const Hb = Vb.locatorEntries.find((bb => bb.locatorEntryId === Qb.selectedId)),
+         Sb = Qb.notice;
+       return (0, Pb.jsxs)(eb, {
+         open: Qb.open,
+         onDismiss: Lb.dismiss,
+ ... (63 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1456-L1461` → after: `L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1803) · [Before (L1456-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1456-L1461)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new zs.h, this._howl = (0, Os.countDecodesAs)(new Es.Howl({
-           src: [...(0, ks.q)(ss).src],
-           pool: 15
-         }), "sound"), this._howl.once("loaderror", (() => {
-           this._loadFailed = !0
-         }))
+         this.sendMessageToServer = bb, this.replyTimer = null, this.listeners = new Set
```

#### 82. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1463-L1527` → after: `L1805-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1805-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1805-L1806) · [Before (L1463-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1463-L1527)

```diff
-       play() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Cs = this._howl.play(Ps.b);
-         ss && this._howl.loop(!0, Cs);
-         let ts = 1;
-         this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Cs);
-         const ks = {
-           stop: () => {
-             var ss;
-             return null === (ss = this.liveHowl()) || void 0 === ss || ss.stop(Cs), ks
-           },
-           fade: (ss, ts, os) => {
-             var Es;
-             return null === (Es = this.liveHowl()) || void 0 === Es || Es.fade(ss, ts, os, Cs), ks
-           },
-           rate: ss => {
- ... (49 more removed lines; see GitHub link above)
+       isPending() {
+         return null !== this.replyTimer
```

#### 83. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1529-L1530` → after: `L1808-L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1808-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1808-L1811) · [Before (L1529-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1529-L1530)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+       send(bb, Lb) {
+         return !this.isPending() && (this.replyTimer = setTimeout((() => {
+           this.replyTimer = null, Lb(), this.notify()
+         }), HQ.d), this.sendMessageToServer(bb), this.notify(), !0)
```

#### 84. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1532-L1533` → after: `L1813-L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1813-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1813-L1814) · [Before (L1532-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1532-L1533)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       settle() {
+         return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
```

#### 85. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1535-L1538` → after: `L1816-L1819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1816-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1816-L1819) · [Before (L1535-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1535-L1538)

```diff
-       unloadOnceIdle() {
-         (0, Ps.e)(this._howl, (() => {
-           this._unloaded = !0
-         }))
+       subscribe(bb) {
+         return this.listeners.add(bb), () => {
+           this.listeners.delete(bb)
+         }
```

#### 86. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1540-L1541` → after: `L1821-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1821-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1821-L1822) · [Before (L1540-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1540-L1541)

```diff
-       setGlobalVolume(ss) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", ss), this._howl.volume(ss)
+       dispose() {
+         this.settle(), this.listeners.clear()
```

#### 87. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1543-L1570` → after: `L1824-L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1824-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1824-L1825) · [Before (L1543-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1543-L1570)

```diff
-       _setPannerAttr(ss) {
-         let {
-           id: Cs,
-           coneInnerAngle: ts = 360,
-           coneOuterAngle: ks = 360,
-           coneOuterGain: os = 0,
-           distanceModel: Es = "inverse",
-           maxDistance: Ps = 1e3,
-           panningModel: Os = "HRTF",
-           refDistance: zs = qs.j,
-           rolloffFactor: hs = 1
-         } = ss;
-         const ps = this.liveHowl();
-         if (null === ps) return;
-         ps.pannerAttr({
-           coneOuterAngle: ks
- ... (12 more removed lines; see GitHub link above)
+       notify() {
+         for (const bb of this.listeners) bb()
```

#### 88. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1573-L1644` → after: `L1828-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1828-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1828-L1874) · [Before (L1573-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1573-L1644)

```diff
-     const Vs = new class {
-       constructor() {
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Ts.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, fs.j.subscribe("appManagerUpdated|soundVolume", (ss => {
-           const Cs = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const ts of Cs) ts.setGlobalVolume(ss)
-         }))
-       }
-       play(ss, Cs) {
-         var ts;
-         let Es, Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (ts = (0, Ds.e)()) || void 0 === ts ? void 0 : ts.RY,
-           Os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qs.f,
-           zs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qs.j,
-           ps = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var fs;
-         (0, Ds.e)() ? Es = !!Array.isArray(Ps) || (0, hs.b)(Ps) !== (null === (fs = (0, Ds.e)()) || void 0 === fs ? void 0 : fs.RY): Es = !1;
-         const Hs = (0, ks.i)(ss),
- ... (56 more removed lines; see GitHub link above)
+     var rQ = Qb(42201);
+     const fQ = new Map([
+       ["npc_general", kL],
+       ["npc_tentacle_guy", rQ]
+     ]);
+ 
+     function mQ(bb) {
+       const Lb = fQ.get(bb);
+       if (void 0 === Lb) return null;
+       const Qb = document.createElement("img");
+       return Qb.src = Lb, Qb.alt = "", Qb.draggable = !1, Qb.style.imageRendering = "pixelated", Qb
+     }
+     const AQ = function() {
+       let bb, Lb = !1,
+         Qb = null,
+         fb = null;
+ ... (31 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1646-L1655` → after: `L1876-L1888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1876-L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/246.js#L1876-L1888) · [Before (L1646-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/246.js#L1646-L1655)

```diff
-           }
-         })
-       }
-       loadSound(ss, Cs) {
-         const ts = ss[Cs];
-         if (ts) return ts;
-         const os = this.makeSound(ss, Cs);
-         for (const Ps of null !== (Es = (0, ks.n)(Cs)) && void 0 !== Es ? Es : []) {
-           var Es;
-           ss[Ps] || this.makeSound(ss, Ps)
+           }), fb = (0, Hb.d)(mQ)
+         },
+         onReceivedMessageFromServer: (bb, Lb) => {
+           "containmentLoadout" === bb ? Xb.JF(Lb) : "containmentLoadoutClose" === bb ? Xb.isOpen() && (Xb.close(), (0, rb.m)()) : "containmentCodex" === bb ? Gb.JF(Lb) : "containmentLocator" === bb && Tb.JF(Lb)
+         },
+         pF: () => {
+           Lb || Vb.c.get("loadingOverlayVisible") || (Lb = !0, bb.sendMessageToServer("containmentEntered", null))
+         },
+         onClose: () => {
+           var bb, Lb;
+           null === (bb = Qb) || void 0 === bb || bb(), Qb = null, null === (Lb = fb) || void 0 === Lb || Lb(), fb = null;
+           for (const Qb of mb) Qb.dispose();
+           wb.dispose()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/247.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/247.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f)

#### 1. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L4)

```diff
-   56009: (ss, Cs, ts) => {
+   36858: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L6)

```diff
-       d: () => Es
+       c: () => Vb,
+       e: () => Sb,
+       h: () => Hb
```

#### 3. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L8-L20` → after: `L10-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L10-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L10-L39) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L8-L20)

```diff
-     var ks = ts(49),
-       os = ts(4499);
- 
-     function Es(ss, Cs, ts) {
-       const Es = (0, ks.useRef)(null),
-         {
-           width: Ps,
-           height: Os
-         } = (0, os.e)(ss);
-       (0, ks.useEffect)((() => {
-         const ts = Cs(ss.current);
-         return Es.current = ts, () => {
-           ts.close(), Es.current = null
+     var Yb = Qb(73);
+     const Vb = new class {
+       constructor() {
+         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
+       }
+       getInFlight(bb) {
+         var Lb;
+         return null !== (Lb = this.inFlight.get(bb)) && void 0 !== Lb ? Lb : 0
+       }
+       setInFlight(bb, Lb) {
+         this.getInFlight(bb) !== Lb && (this.inFlight.set(bb, Lb), this.notify())
+       }
+       subscribe(bb) {
+         return this.listeners.add(bb), () => {
+           this.listeners.delete(bb)
+         }
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L22-L26` → after: `L41-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L41-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L41-L61) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L22-L26)

```diff
-       }), [ss, Cs]), (0, ks.useEffect)((() => {
-         Ps <= 0 || Os <= 0 || Es.current.resize(Ps, Os)
-       }), [Ps, Os]), (0, ks.useEffect)((() => {
-         Es.current.show(ts)
-       }), [ts])
+       }
+       notify() {
+         for (const bb of this.listeners) bb()
+       }
+     };
+ 
+     function Hb(bb, Lb) {
+       const [Qb, Hb] = (0, Yb.useState)((() => Vb.getInFlight(bb)));
+       return (0, Yb.useLayoutEffect)((() => {
+         const Lb = () => {
+           Hb(Vb.getInFlight(bb))
+         };
+         return Lb(), Vb.subscribe(Lb)
+       }), [bb]), Math.max(0, Lb - Qb)
+     }
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L29` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L64) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L29)

```diff
-   56007: (ss, Cs, ts) => {
+   43268: (bb, Lb, Qb) => {
```

#### 6. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L31-L33` → after: `L66-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L66-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L66-L188) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L31-L33)

```diff
-       e: () => Ds,
-       g: () => xs,
-       j: () => zs
+       e: () => Vb
+     });
+     var Yb = Qb(43274);
+     async function Vb() {
+       const {
+         averageColors: bb
+       } = await Qb.e(262).then((() => Qb(37066)));
+       return new Yb.e(bb)
+     }
+   },
+   43249: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => fb
+     });
+     var Yb = Qb(40237),
+       Vb = Qb(1477),
+ ... (107 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L35-L36` → after: `L190-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L190-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L190-L452) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L35-L36)

```diff
-     var ks = ts(40230),
-       os = ts(41834);
+     const Yb = ["market", "demolition", "mining", "woodcutting", "farming"];
+     var Vb = Qb(73),
+       Hb = Qb(30),
+       Sb = Qb(42331),
+       rb = Qb(3861),
+       fb = Qb(3852),
+       mb = Qb(43249),
+       Ab = Qb(4423);
+     const Fb = "greenvilleBackpackView";
+     class wb {
+       constructor(bb, Lb) {
+         this.YF = bb, this.onCentredBurst = Lb, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
+       }
+       getView() {
+         return this.view
+       }
+ ... (247 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L39-L44` → after: `L455-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L455-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L455-L494) · [Before (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L39-L44)

```diff
-       let [ts, ks, os] = ss;
-       return [0, .5, 1].map((ss => ({
-         timeFraction: ss,
-         rotation: {
-           qs: "catmull-rom-spline",
-           point: [ts, ks, os + (.5 === ss ? Cs : 0)]
+       const Qb = bb.getBoundingClientRect(),
+         Yb = Lb.left + Lb.width / 2 - (Qb.left + Qb.width / 2);
+       return bb.animate([{
+         transform: `translate(${Yb}px, ${Lb.bottom-Qb.bottom}px) scale(${Lb.width/Qb.width})`
+       }, {
+         transform: "none"
+       }], {
+         duration: 480,
+         easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
+       })
+     }
+ 
+     function Ob(bb) {
+       let {
+         view: Lb,
+         bursting: Qb,
+ ... (24 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L46` → after: `L496-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L496-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L496-L532) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L46)

```diff
-       })))
+       }), [Qb, Hb]), (0, pb.createPortal)((0, sb.jsxs)("div", {
+         className: Gb()("GreenvilleBackpackSpotlight", {
+           Basket: "basket" === Lb.bag,
+           Bursting: Qb,
+           Leaving: Yb
+         }),
+         role: "status",
+         children: [(0, sb.jsx)("span", {
+           className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
+           children: fb("basket" === Lb.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
+         }), (0, sb.jsxs)("div", {
+           className: "GreenvilleBackpackSpotlightStage",
+           children: [(0, sb.jsx)("div", {
+             className: "GreenvilleBackpackSpotlightGlow"
+           }), (0, sb.jsx)("div", {
+             className: "GreenvilleBackpackSpotlightRing"
+ ... (21 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L49` → after: `L543-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L543-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L543-L547) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L49)

```diff
-     function Ps(ss, Cs, ts) {
+     function qb(bb) {
+       let {
+         x: Lb,
+         y: Qb
+       } = bb;
```

#### 11. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L51-L68` → after: `L549-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L549-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L549-L597) · [Before (L51-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L51-L68)

```diff
-         zs: 3200,
-         loop: !0,
-         ps: {
-           Root: {
-             timeline: [0, .5, 1].map((ss => ({
-               timeFraction: ss,
-               position: {
-                 qs: "catmull-rom-spline",
-                 point: [0, .5 === ss ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((ss => ({
-               timeFraction: ss,
-               rotation: {
- ... (2 more removed lines; see GitHub link above)
+         x: Math.min(Math.max(Lb, 32), window.innerWidth - 32),
+         y: Math.min(Math.max(Qb, 32), window.innerHeight - 32)
+       }
+     }
+ 
+     function ub(bb) {
+       let {
+         unload: Lb,
+         from: Qb
+       } = bb;
+       const Yb = (0, ib.e)(),
+         [Hb, Sb] = (0, Vb.useState)([]),
+         [rb, fb] = (0, Vb.useState)([]),
+         mb = (0, Vb.useRef)(null),
+         Fb = (0, Vb.useRef)(null === Lb || void 0 === Lb ? void 0 : Lb.token);
+       (0, Vb.useLayoutEffect)((() => {
+ ... (33 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L70` → after: `L599-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L599-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L599-L639) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L70)

```diff
-             })))
+             }))
+           }(Lb, Qb.current.getBoundingClientRect());
+           Sb((Lb => [...Lb, ...bb]))
+         }
+       }), [Lb]), (0, Vb.useEffect)((() => () => {
+         var bb;
+         null === (bb = mb.current) || void 0 === bb || bb.cancel()
+       }), []);
+       const wb = (0, Vb.useCallback)(((bb, Lb) => {
+           var Qb;
+           null !== Lb && void 0 !== Lb && Lb.slot && (null === (Qb = mb.current) || void 0 === Qb || Qb.cancel(), mb.current = Lb.element.animate(tb, {
+             duration: 200,
+             easing: "ease-out"
+           }));
+           if (null !== Lb && null !== bb.gain) {
+             const Qb = Lb.element.getBoundingClientRect(),
+ ... (25 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L72-L73` → after: `L641-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L641-L642) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L72-L73)

```diff
-           ArmLeftMesh: {
-             timeline: Es(ss, ts)
+           onAnimationEnd: () => {
+             Xb(bb.id)
```

#### 14. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L75-L76` → after: `L644-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L644-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L644-L727) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L75-L76)

```diff
-           ArmRightMesh: {
-             timeline: Es(Cs, -ts)
+           children: ["+", bb.count, (0, sb.jsx)("div", {
+             className: "GreenvilleBackpackGainIcon",
+             children: (0, sb.jsx)(kb.c, {
+               itemName: bb.item,
+               amount: 0
+             })
+           })]
+         }, bb.id)))]
+       }), document.body)
+     }
+ 
+     function cb(bb, Lb, Qb) {
+       let {
+         x: Yb,
+         y: Vb
+       } = bb;
+ ... (68 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L79` → after: `L732-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L732-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L732-L739) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L79)

```diff
-       }
+       }), [Lb, Qb]), (0, sb.jsx)("div", {
+         ref: Yb,
+         className: "GreenvilleBackpackFlyingOut",
+         children: (0, sb.jsx)(kb.c, {
+           itemName: Lb.item,
+           amount: 0
+         })
+       })
```

#### 16. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L81-L108` → after: `L741-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L741-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L741-L806) · [Before (L81-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L81-L108)

```diff
-     const Os = Ps([0, 0, 0], [0, 0, 0], .07),
-       zs = (0, os.e)((0, ks.h)(Os), "mobIdle"),
-       hs = Ps([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       ps = Ps([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       xs = (0, os.e)((0, ks.h)(hs), "gunReady"),
-       Ds = (0, os.e)((0, ks.h)(ps), "gunAimed")
-   },
-   36610: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Es
-     });
-     const ks = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
- ... (12 more removed lines; see GitHub link above)
+     const Wb = 1800,
+       Db = [{
+         transform: "scale(1)"
+       }, {
+         transform: "scale(1.12, 0.86)",
+         offset: .3
+       }, {
+         transform: "scale(0.96, 1.05)",
+         offset: .65
+       }, {
+         transform: "scale(1)"
+       }],
+       Ub = [{
+         transform: "scale(1.3)"
+       }, {
+         transform: "scale(1)"
+ ... (50 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L110-L117` → after: `L808-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L808-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L808-L933) · [Before (L110-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L110-L117)

```diff
-       }
-   },
-   41834: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => os,
-       f: () => Es
-     });
-     const ks = new WeakMap;
+         wb.current = {
+           arrival: Xb,
+           showToken: Tb
+         }
+       }), [Xb, Tb]), (0, Vb.useEffect)((() => () => {
+         for (const bb of Fb.current) bb.cancel()
+       }), []);
+       const Nb = (0, Vb.useCallback)((() => {
+           for (const bb of Fb.current) bb.cancel();
+           Fb.current = [Sb.current.animate(Db, {
+             duration: 300,
+             easing: "ease-out"
+           }), mb.current.animate(Ub, {
+             duration: 220,
+             easing: "ease-out"
+           })]
+ ... (110 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L119-L120` → after: `L935-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L935-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L935-L949) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L119-L120)

```diff
-     function os(ss, Cs) {
-       return ks.set(ss, Cs), ss
+     function Rb(bb) {
+       let {
+         shards: Lb,
+         shardsPerItem: Qb
+       } = bb;
+       return (0, sb.jsx)("div", {
+         className: "GreenvilleBackpackShards",
+         children: Array.from({
+           length: Qb
+         }, ((bb, Qb) => (0, sb.jsx)("span", {
+           className: Gb()("GreenvilleBackpackShard", {
+             Filled: Qb < Lb
+           })
+         }, Qb)))
+       })
```

#### 19. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L124-L125` → after: `L953-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L953-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L953-L992) · [Before (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L124-L125)

```diff
-       var Cs;
-       return null !== (Cs = ks.get(ss)) && void 0 !== Cs ? Cs : null
+       let {
+         drop: Lb,
+         onLanded: Qb
+       } = bb;
+       const Yb = (0, Vb.useRef)(null);
+       return (0, Vb.useLayoutEffect)((() => {
+         const {
+           driftEm: bb,
+           spinDeg: Vb
+         } = Lb, Hb = Yb.current.animate([{
+           transform: `translate(${bb}em, -3.2em) rotate(${Vb}deg) scale(1.2)`,
+           opacity: 0
+         }, {
+           transform: `translate(${.7*bb}em, -2.4em) rotate(${.7*Vb}deg) scale(1.1)`,
+           opacity: 1,
+           offset: .25
+ ... (24 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L127-L135` → after: `L994-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L994-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L994-L1020) · [Before (L127-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L127-L135)

```diff
-   },
-   36605: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => os.d,
-       d: () => Es,
-       e: () => hs
-     });
-     var ks = ts(1902),
-       os = ts(36610);
+     var bL = Qb(36869),
+       LL = Qb(3813),
+       QL = Qb(36858);
+     const YL = "gold",
+       VL = "Gold Coin";
+ 
+     function HL() {
+       var bb, Lb;
+       return null !== (bb = null === (Lb = (0, LL.j)("currencyAmounts")) || void 0 === Lb ? void 0 : Lb[YL].amount) && void 0 !== bb ? bb : 0
+     }
+     const SL = [{
+         transform: "scale(1.18)"
+       }, {
+         transform: "scale(1)"
+       }],
+       rL = [{
+ ... (11 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L139-L142` → after: `L1024-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1024-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1024-L1031) · [Before (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L139-L142)

```diff
-       return {
-         ...os.d.store,
-         yaw: os.d.store.yaw + (null !== (Cs = ks.d[ss].previewYaw) && void 0 !== Cs ? Cs : 0)
-       }
+       let {
+         sounds: Qb
+       } = bb;
+       const Yb = null === (Lb = (0, LL.j)("currencyAmounts")) || void 0 === Lb ? void 0 : Lb[YL];
+       return !Yb || Yb.hidden ? null : (0, sb.jsx)(AL, {
+         gold: Yb.amount,
+         sounds: Qb
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L145-L148` → after: `L1034-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1034-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1034-L1199) · [Before (L145-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L145-L148)

```diff
-     function Ps(ss, Cs) {
-       ss instanceof Promise ? ss.then(Cs).catch((ss => {
-         console.error("Couldn't open the preview", ss)
-       })) : Cs(ss)
+     function AL(bb) {
+       let {
+         gold: Lb,
+         sounds: Qb
+       } = bb;
+       const Yb = (0, ib.e)(),
+         [Hb, Sb] = (0, Vb.useState)([]),
+         rb = (0, Vb.useRef)(null),
+         fb = (0, Vb.useRef)(null),
+         mb = (0, Vb.useRef)(null),
+         Fb = (0, Vb.useRef)(null),
+         wb = (0, Vb.useRef)(Lb);
+       (0, Vb.useLayoutEffect)((() => {
+         const bb = Lb - wb.current;
+         if (wb.current = Lb, !(bb <= 0) && (Qb.onGain(), !Yb && !(0, Ab.d)())) {
+           const Lb = function(bb) {
+ ... (150 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L152-L154` → after: `L1204-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1204-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1204-L1206) · [Before (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L152-L154)

```diff
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, Ps(ss, (ss => {
-           this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
-         }))
+         this.onTimedOut = bb, this.timer = null, this.onTimeout = () => {
+           this.timer = null, this.onTimedOut()
+         }
```

#### 24. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L156-L158` → after: `L1208-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1208-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1208-L1210) · [Before (L156-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L156-L158)

```diff
-       show(ss) {
-         var Cs;
-         this.view = ss, null === (Cs = this.opened) || void 0 === Cs || Cs.show(ss)
+       start() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wL.d;
+         this.timer ??= setTimeout(this.onTimeout, bb)
```

#### 25. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L160-L165` → after: `L1212-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1212-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1212-L1213) · [Before (L160-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L160-L165)

```diff
-       resize(ss, Cs) {
-         var ts;
-         this.size = {
-           width: ss,
-           height: Cs
-         }, null === (ts = this.opened) || void 0 === ts || ts.resize(ss, Cs)
+       restart() {
+         this.stop(), this.start()
```

#### 26. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L167-L169` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1215-L1216) · [Before (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L167-L169)

```diff
-       close() {
-         var ss;
-         this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
+       stop() {
+         null !== this.timer && (clearTimeout(this.timer), this.timer = null)
```

#### 27. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L173-L176` → after: `L1220-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1220-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1220-L1225) · [Before (L173-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L173-L176)

```diff
-       constructor(ss) {
-         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Ps(ss, (ss => {
-           this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
-         }))
+       constructor(bb, Lb) {
+         this.send = bb, this.onAnswersTimedOut = Lb, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
+           const bb = performance.now();
+           for (; this.unanswered.length > 0 && bb - this.unanswered[0].sentAtMs >= wL.d;) this.unanswered.shift();
+           this.waitForOldest(), this.onAnswersTimedOut()
+         }, this.answerTimer = new XL(this.onAnswerTimeout)
```

#### 28. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L178-L179` → after: `L1227-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1227-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1227-L1233) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L178-L179)

```diff
-       get dev() {
-         return this.opened.dev
+       getPending() {
+         return this.unanswered.map((bb => {
+           let {
+             request: Lb
+           } = bb;
+           return Lb
+         }))
```

#### 29. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L181-L183` → after: `L1235-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1235-L1236) · [Before (L181-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L181-L183)

```diff
-       isReady() {
-         var ss, Cs;
-         return null !== (ss = null === (Cs = this.opened) || void 0 === Cs ? void 0 : Cs.isReady()) && void 0 !== ss && ss
+       sF() {
+         return 0 === this.unanswered.length
```

#### 30. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L185-L187` → after: `L1238-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1238-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1238-L1244) · [Before (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L185-L187)

```diff
-       setCosmetic(ss, Cs) {
-         var ts;
-         null === (ts = this.opened) || void 0 === ts || ts.setCosmetic(ss, Cs)
+       push(bb) {
+         const Lb = this.nextId++;
+         this.unanswered.push({
+           request: bb,
+           id: Lb,
+           sentAtMs: performance.now()
+         }), this.answerTimer.start(), this.send(bb, Lb)
```

#### 31. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L189-L191` → after: `L1246-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1246-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1246-L1252) · [Before (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L189-L191)

```diff
-       setNametag(ss) {
-         var Cs;
-         null === (Cs = this.opened) || void 0 === Cs || Cs.setNametag(ss)
+       takeAnswer(bb) {
+         const Lb = this.unanswered.findIndex((Lb => Lb.id === bb));
+         if (-1 === Lb) return null;
+         const {
+           request: Qb
+         } = this.unanswered[Lb];
+         return this.unanswered.splice(0, Lb + 1), this.waitForOldest(), Qb
```

#### 32. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L193-L195` → after: `L1254-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1254-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1254-L1255) · [Before (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L193-L195)

```diff
-       playEmote(ss) {
-         var Cs;
-         null === (Cs = this.opened) || void 0 === Cs || Cs.playEmote(ss)
+       clear() {
+         this.unanswered = [], this.answerTimer.stop()
```

#### 33. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L197-L199` → after: `L1257-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1257-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1257-L1258) · [Before (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L197-L199)

```diff
-       setOrbit(ss) {
-         var Cs;
-         null === (Cs = this.opened) || void 0 === Cs || Cs.setOrbit(ss)
+       waitForOldest() {
+         this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + wL.d - performance.now()))
```

#### 34. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L201-L203` → after: `L1260-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1260-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1260-L1265) · [Before (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L201-L203)

```diff
-       resetCamera() {
-         var ss;
-         null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
+     }
+     class TL {
+       constructor(bb, Lb, Qb) {
+         this.confirmed = bb, this.send = Lb, this.onAnswersTimedOut = Qb, this.sent = void 0, this.zA = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
+           this.sendHeld() || this.onAnswersTimedOut()
+         }, this.answerTimer = new XL(this.onAnswerTimeout)
```

#### 35. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L205-L207` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1267-L1268) · [Before (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L205-L207)

```diff
-       async untilDrawn(ss) {
-         var Cs;
-         await this.ready, await (null === (Cs = this.opened) || void 0 === Cs ? void 0 : Cs.untilDrawn(ss))
+       confirm(bb) {
+         this.confirmed = bb
```

#### 36. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L209-L211` → after: `L1270-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1270-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1270-L1272) · [Before (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L209-L211)

```diff
-       resize() {
-         for (var ss, Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
-         this.size = ts, null === (ss = this.opened) || void 0 === ss || ss.resize(...ts)
+       getLastPending() {
+         var bb, Lb;
+         return null !== (bb = this.zA) && void 0 !== bb ? bb : null === (Lb = this.sent) || void 0 === Lb ? void 0 : Lb.wX
```

#### 37. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L213` → after: `L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1274) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L213)

```diff
-       close() {
+       getLatest() {
```

#### 38. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L215` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1276) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L215)

```diff
-         this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
+         return null !== (bb = this.getLastPending()) && void 0 !== bb ? bb : this.confirmed
```

#### 39. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L217-L220` → after: `L1278-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1278-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1278-L1279) · [Before (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L217-L220)

```diff
-     }
-     const hs = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
+       sF() {
+         return void 0 === this.sent
```

#### 40. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L222-L223` → after: `L1281-L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1281-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1281-L1282) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L222-L223)

```diff
-       setHost(ss) {
-         this.host = ss
+       push(bb) {
+         void 0 === this.sent ? this.sendPick(bb) : this.zA = bb
```

#### 41. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L225-L226` → after: `L1284-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1284-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1284-L1286) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L225-L226)

```diff
-       setDefaultHost(ss) {
-         this.makeDefault = ss
+       takeAnswer(bb, Lb) {
+         var Qb;
+         this.confirmed = Lb, bb === (null === (Qb = this.sent) || void 0 === Qb ? void 0 : Qb.id) && (this.answerTimer.stop(), this.sendHeld())
```

#### 42. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L228-L233` → after: `L1288-L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1288-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1288-L1289) · [Before (L228-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L228-L233)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+       clear() {
+         this.sent = void 0, this.zA = void 0, this.answerTimer.stop()
```

#### 43. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L235-L236` → after: `L1291-L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1291-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1291-L1295) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L235-L236)

```diff
-       openMob(ss) {
-         return new Os(this.current().openMob(ss))
+       sendPick(bb) {
+         this.sent = {
+           wX: bb,
+           id: this.nextId++
+         }, this.answerTimer.restart(), this.send(bb, this.sent.id)
```

#### 44. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L238-L239` → after: `L1297-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1297-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1297-L1299) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L238-L239)

```diff
-       openPet(ss) {
-         return new Os(this.current().openPet(ss))
+       sendHeld() {
+         const bb = this.zA;
+         return this.sent = void 0, this.zA = void 0, void 0 !== bb && bb !== this.confirmed && (this.sendPick(bb), !0)
```

#### 45. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L241-L242` → after: `L1301-L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1301-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1301-L1308) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L241-L242)

```diff
-       openMobLineup(ss) {
-         return new Os(this.current().openMobLineup(ss))
+     }
+     class kL {
+       constructor(bb, Lb, Qb) {
+         this.closed = bb, this.YF = Lb, this.menu = Qb, this.view = void 0, this.dismiss = () => {
+           this.closePanel() && this.menu.dismiss()
+         }, this.onMenuClosed = () => {
+           this.closePanel()
+         }, this.view = bb
```

#### 46. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L244-L245` → after: `L1310-L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1310-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1310-L1311) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L244-L245)

```diff
-       client() {
-         return this.current().client
+       getView() {
+         return this.view
```

#### 47. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L247-L248` → after: `L1313-L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1313-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1313-L1314) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L247-L248)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+       show(bb) {
+         this.set(bb), this.menu.open(this)
```

#### 48. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L250-L251` → after: `L1316-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1316-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1316-L1317) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L250-L251)

```diff
-       openCharacter(ss, Cs) {
-         return new zs(this.current().openCharacter(ss, Cs))
+       close() {
+         this.closePanel() && this.menu.close()
```

#### 49. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L253-L264` → after: `L1319-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1319-L1320) · [Before (L253-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L253-L264)

```diff
-     }
-   },
-   36597: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => ks.b,
-       f: () => ks.d,
-       g: () => ks.e
-     });
-     var ks = ts(36605);
-     class os {
-       constructor(ss) {
-         this.load = ss, this.loaded = null, this.loading = null
+       set(bb) {
+         this.view = bb, this.YF(bb)
```

#### 50. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L266-L269` → after: `L1322-L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1322-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1322-L1323) · [Before (L266-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L266-L269)

```diff
-       run(ss) {
-         return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
-           throw this.loading = null, ss
-         })), this.loading.then(ss))
+       closePanel() {
+         return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
```

#### 51. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L272-L280` → after: `L1326-L1355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1326-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1326-L1355) · [Before (L272-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L272-L280)

```diff
-     class Es {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new os((() => Promise.all([ts.e(92), ts.e(291), ts.e(290), ts.e(315), ts.e(123), ts.e(316), ts.e(96), ts.e(93), ts.e(97), ts.e(313), ts.e(94), ts.e(95), ts.e(323), ts.e(317), ts.e(322), ts.e(320), ts.e(312), t … [truncated]
-       }
-       openMob(ss) {
-         return this.mobScene.run((Cs => Cs.openMobPreview(ss)))
-       }
-       openPet(ss) {
-         return this.mobScene.run((Cs => Cs.openPetPreview(ss)))
+     const iL = "greenvilleDepotView",
+       aL = {
+         open: !1,
+         explosives: [],
+         picked: 0,
+         selected: 0,
+         level: 1,
+         line: "demolitionDepotIntro"
+       };
+     class lL extends kL {
+       constructor(bb, Lb, Qb) {
+         super(aL, bb, Lb), this.picks = void 0, this.select = bb => {
+           this.set({
+             ...this.getView(),
+             selected: bb
+           })
+ ... (14 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L282-L283` → after: `L1357-L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1357-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1357-L1374) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L282-L283)

```diff
-       openMobLineup(ss) {
-         return this.mobScene.run((Cs => Cs.openMobLineupPreview(ss)))
+       JF(bb) {
+         if ("openDepot" === bb[0]) {
+           const Lb = bb[4];
+           null !== Lb && this.picks.takeAnswer(Lb, bb[2]);
+           const Qb = this.getView();
+           if (null !== Lb && !Qb.open) return;
+           this.picks.confirm(bb[2]);
+           const Yb = this.picks.getLatest(),
+             Vb = !Qb.open;
+           this.show({
+             open: !0,
+             explosives: bb[1],
+             picked: Yb,
+             selected: Vb ? Yb : Qb.selected,
+             level: bb[3],
+             line: Vb ? "demolitionDepotIntro" : Qb.line
+ ... (2 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L285-L286` → after: `L1376-L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1376-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1376-L1377) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L285-L286)

```diff
-       openCharacter(ss, Cs) {
-         return this.characterScene.run((ts => ts.openCharacterPreview(ss, Cs)))
+       dropPresses() {
+         this.picks.clear()
```

#### 54. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L289-L301` → after: `L1380-L6394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1380-L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L1380-L6394) · [Before (L289-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L289-L301)

```diff
-     ks.e.setDefaultHost((() => new Es))
-   },
-   56647: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       FrontlineMvpLineup: () => xs
-     });
-     var ks = ts(49),
-       os = ts(1325),
-       Es = ts.n(os),
-       Ps = ts(36597),
-       Os = ts(56007),
-       zs = ts(56009),
-       hs = ts(1516);
+     var NL = Qb(1729),
+       sL = Qb(1811),
+       xL = Qb(36829),
+       zL = Qb(5354),
+       PL = Qb(2367),
+       gL = Qb(6106);
+ 
+     function JL(bb) {
+       var Lb;
+       let {
+         item: Qb,
+         className: Yb
+       } = bb;
+       return (0, sb.jsx)(PL.d, {
+         className: Yb,
+         text: null !== (Lb = (0, xL.displayNameOf)((0, zL.c)(Qb))) && void 0 !== Lb ? Lb : Qb
+ ... (4999 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L304` → after: `L6397-L6414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR6397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L6397-L6414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L6397-L6414) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L304)

```diff
-       return Ps.g.openMobLineup(ss)
+       let {
+         blade: Lb,
+         textRef: Qb
+       } = bb;
+       return (0, sb.jsxs)("span", {
+         ref: Qb,
+         className: "GreenvilleNavBladeText",
+         children: [null !== Lb.number && (0, sb.jsx)("span", {
+           className: "GreenvilleNavNumber",
+           children: Lb.number
+         }), (0, sb.jsxs)("span", {
+           className: "GreenvilleNavStreet",
+           children: [Lb.street.shortName, " ", (0, sb.jsx)("span", {
+             className: "GreenvilleNavSuffix",
+             children: Lb.street.suffix
+           })]
+ ... (2 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L306` → after: `L6416-L6441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR6416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L6416-L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L6416-L6441) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L306)

```diff
-     const xs = (0, ks.memo)((function(ss) {
+     const dH = "4rem",
+       bS = `translateY(${dH}) scale(1.4)`,
+       LS = [{
+         transform: bS,
+         opacity: 0
+       }, {
+         transform: bS,
+         opacity: 1,
+         offset: .12
+       }, {
+         transform: bS,
+         opacity: 1,
+         offset: .7,
+         easing: "ease-in-out"
+       }, {
+         transform: "none",
+ ... (10 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L308-L309` → after: `L6443-L6444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR6443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L6443-L6444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L6443-L6444) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L308-L309)

```diff
-         players: Cs,
-         className: ts
+         controller: Qb,
+         nav: Yb
```

#### 58. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L311-L322` → after: `L6446-L6480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR6446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L6446-L6480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L6446-L6480) · [Before (L311-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L311-L322)

```diff
-       const os = (0, ks.useRef)(null),
-         Ps = (0, ks.useMemo)((() => Cs.map((ss => {
-           let {
-             cosmetics: Cs,
-             size: ts,
-             heldGun: ks
-           } = ss;
-           return {
-             cosmetics: Cs,
-             size: ts,
-             uF: ks.name,
-             animation: ks.aimed ? Os.e : Os.g
+       (0, ab.h)(fY, null), (0, ab.h)(ZV, null);
+       const {
+         t: Hb
+       } = (0, jb.F)(), Sb = (0, ib.e)(), rb = (0, Vb.useRef)(null), fb = (0, Vb.useRef)(null), mb = (0, Vb.useRef)(null), Fb = (0, Vb.useRef)(null), wb = (0, Vb.useRef)(null), Xb = (0, Vb.useRef)(null), Gb = (0, bQ.g)("hiddenPlayerNames"), [kb, lb] = (0, Vb.useState)(null), {
+         top: Nb,
+         bottom: xb,
+         belowToasts: zb
+       } = (0, DH.m)(kb, kb, !1, !0), Pb = Qb.getPlace(), gb = Yb.getAddress(), Jb = Yb.isInSewers(), eb = Pb && function(bb, Lb, Qb, Yb, Vb) {
+         if (Yb) return {
+           key: "sewers",
+           name: bb("greenvilleGame:placeSewers"),
+           eyebrow: null
+         };
+         switch (Lb.kind) {
+           case "hudTown":
+             return "city" !== Lb.place ? {
+ ... (19 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L324-L338` → after: `L6482-L6494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR6482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L6482-L6494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L6482-L6494) · [Before (L324-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L324-L338)

```diff
-         }))), [Cs]),
-         xs = function(ss) {
-           const [Cs, ts] = (0, ks.useState)([]);
-           return (0, ks.useEffect)((() => {
-             ts(ss.map((() => !1)));
-             const Cs = ss.map(((ss, Cs) => {
-               let {
-                 showAfterMs: ks
-               } = ss;
-               return window.setTimeout((() => {
-                 ts((ss => ss.map(((ss, ts) => ss || ts === Cs))))
-               }), ks)
-             }));
-             return () => {
-               for (const ss of Cs) window.clearTimeout(ss)
+           case "hudHome": {
+             const Qb = Lb.isOwner ? bb("greenvilleGame:placeYourHouse") : bb("greenvilleGame:homePlayersHouse", {
+                 player: (0, kY.g)(Lb.ownerName, Vb)
+               }),
+               Yb = `home|${Lb.ownerName}|${Lb.houseName}`;
+             return null === Lb.houseName ? {
+               key: Yb,
+               name: Qb,
+               eyebrow: null
+             } : {
+               key: Yb,
+               name: Lb.houseName,
+               eyebrow: Qb
```

#### 60. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L340-L350` → after: `L6496-L7892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR6496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L6496-L7892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/247.js#L6496-L7892) · [Before (L340-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/247.js#L340-L350)

```diff
-           }), [ss]), Cs
-         }(Cs),
-         Ds = (0, ks.useMemo)((() => ({
-           figures: Ps,
-           shown: xs
-         })), [Ps, xs]);
-       return (0, zs.d)(os, ps, Ds), (0, hs.jsx)("div", {
-         className: Es()("MobPreview", ts),
-         ref: os
-       })
-     }))
+           }
+           case "hudSpleef":
+             return {
+               key: "spleef", name: bb("greenvilleGame:placeSpleef"), eyebrow: null
+             }
+         }
+       }(Hb, Pb, gb, Jb, Gb), Kb = eb ? eb.key : null;
+       (0, Vb.useLayoutEffect)((() => {
+         var bb, Lb, Qb, Yb;
+         if (null === Kb) return null === (Qb = Fb.current) || void 0 === Qb || Qb.cancel(), void(null === (Yb = wb.current) || void 0 === Yb || Yb.cancel());
+         if (rb.current === Kb) return;
+         if (rb.current = Kb, Sb) return;
+         const Vb = (0, Ab.d)();
+         null === (bb = Fb.current) || void 0 === bb || bb.cancel(), Fb.current = fb.current.animate(Vb ? QS : LS, {
+           duration: Vb ? 400 : 2200
+         }), null === (Lb = wb.current) || void 0 === Lb || Lb.cancel(), !Vb && mb.current && (wb.current = mb.current.animate(function(bb) {
+ ... (1381 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/248.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/248.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6)

#### 1. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/248.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/248.js#L2)

```diff
- export const ids = [248];
+ export const ids = [248, 272];
```

#### 2. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L4` → after: `L4-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L4-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/248.js#L4-L82) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/248.js#L4)

```diff
-   56443: (ss, Cs, ts) => {
+   39177: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => mb,
+       h: () => fb
+     });
+     var Yb = Qb(39165),
+       Vb = Qb(39157);
+     const Hb = 16,
+       Sb = 40;
+     let rb = null;
+ 
+     function fb(bb) {
+       const Lb = Ab({
+         canvas: bb,
+         x: 0,
+         width: bb.width
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L6-L19` → after: `L84-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L84-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/248.js#L84-L300) · [Before (L6-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/248.js#L6-L19)

```diff
-       MobPreview: () => xs
-     });
-     var ks = ts(49),
-       os = ts(1325),
-       Es = ts.n(os),
-       Ps = ts(56009),
-       Os = ts(36597),
-       zs = ts(56007),
-       hs = ts(1516);
- 
-     function ps(ss) {
-       return Os.g.openMob(ss)
-     }
-     const xs = (0, ks.memo)((function(ss) {
+       rasterNametag: () => Sb
+     });
+     var Yb = Qb(39189),
+       Vb = Qb(39195),
+       Hb = Qb(39291);
+     async function Sb(bb) {
+       var Lb;
+       await Hb.n.load();
+       const Qb = {
+           name: bb.name,
+           info: null,
+           colour: null !== (Lb = bb.nameColour) && void 0 !== Lb ? Lb : "default",
+           ranks: bb.ranks,
+           effects: [],
+           health: null,
+           CS: null,
+ ... (201 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L21-L24` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/248.js#L302-L303) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/248.js#L21-L24)

```diff
-         mobType: Cs,
-         variation: ts = null,
-         animation: os = zs.j,
-         className: Os
+         canvas: Lb,
+         width: Qb
```

#### 5. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L26-L83` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/248.js#L305-L306) · [Before (L26-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/248.js#L26-L83)

```diff
-       const xs = (0, ks.useRef)(null),
-         Ds = (0, ks.useMemo)((() => ({
-           mobType: Cs,
-           variation: ts,
-           animation: os
-         })), [Cs, ts, os]);
-       return (0, Ps.d)(xs, ps, Ds), (0, hs.jsx)("div", {
-         className: Es()("MobPreview", Os),
-         ref: xs
-       })
-     }))
-   },
-   56009: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Es
-     });
- ... (42 more removed lines; see GitHub link above)
+       if (0 === Qb || 0 === Lb.height) return null;
+       const Yb = Math.min(1, Nb / Lb.height);
```

#### 6. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L85-L124` → after: `L308-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L308-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/248.js#L308-L340) · [Before (L85-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/248.js#L85-L124)

```diff
-         zs: 3200,
-         loop: !0,
-         ps: {
-           Root: {
-             timeline: [0, .5, 1].map((ss => ({
-               timeFraction: ss,
-               position: {
-                 qs: "catmull-rom-spline",
-                 point: [0, .5 === ss ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((ss => ({
-               timeFraction: ss,
-               rotation: {
- ... (24 more removed lines; see GitHub link above)
+         width: Math.max(1, Math.round(Qb * Yb)),
+         height: Math.max(1, Math.round(Lb.height * Yb))
+       }
+     }
+ 
+     function Jb(bb) {
+       const Lb = gb(bb);
+       if (null === Lb) return null;
+       const {
+         canvas: Qb,
+         x: Yb,
+         width: Vb
+       } = bb, Sb = document.createElement("canvas");
+       Sb.width = Lb.width, Sb.height = Lb.height;
+       const rb = Sb.getContext("2d", {
+         willReadFrequently: !0
+ ... (17 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L146-L153` → after: `L362-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L362-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/248.js#L362-L368) · [Before (L146-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/248.js#L146-L153)

```diff
-   36605: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => os.d,
-       d: () => Es,
-       e: () => hs
-     });
-     var ks = ts(1902),
-       os = ts(36610);
+   36889: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Hb,
+       f: () => mb
+     });
+     var Yb = Qb(1933),
+       Vb = Qb(36893);
```

#### 8. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L158-L159` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/248.js#L373-L374) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/248.js#L158-L159)

```diff
-         ...os.d.store,
-         yaw: os.d.store.yaw + (null !== (Cs = ks.d[ss].previewYaw) && void 0 !== Cs ? Cs : 0)
+         ...Vb.c.store,
+         yaw: Vb.c.store.yaw + (null !== (Lb = Yb.d[bb].previewYaw) && void 0 !== Lb ? Lb : 0)
```

#### 9. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L192-L193` → after: `L407-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L407-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/248.js#L407-L413) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/248.js#L192-L193)

```diff
-         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Ps(ss, (ss => {
-           this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(bb).then((bb => bb.ready)), Sb(bb, (bb => {
+           if (this.closed) bb.close();
+           else {
+             this.opened = bb, null !== this.size && bb.resize(...this.size);
+             for (const [Lb, Qb] of this.cosmetics) bb.setCosmetic(Lb, Qb);
+             null !== this.armour && bb.setArmour(this.armour), this.still && bb.setStill(!0), this.parked && bb.setParked(!0)
+           }
```

#### 10. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L205` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/248.js#L425) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/248.js#L205)

```diff
-         null === (ts = this.opened) || void 0 === ts || ts.setCosmetic(ss, Cs)
+         this.cosmetics.set(bb, Lb), null === (Qb = this.opened) || void 0 === Qb || Qb.setCosmetic(bb, Lb)
```

#### 11. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L273-L279` → after: `L505-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L505-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/248.js#L505-L510) · [Before (L273-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/248.js#L273-L279)

```diff
-   36597: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => ks.b,
-       f: () => ks.d,
-       g: () => ks.e
-     });
-     var ks = ts(36605);
+   36881: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Yb.e,
+       e: () => Yb.f
+     });
+     var Yb = Qb(36889);
```

#### 12. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L292` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/248.js#L523) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/248.js#L292)

```diff
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new os((() => Promise.all([ts.e(92), ts.e(291), ts.e(290), ts.e(315), ts.e(123), ts.e(316), ts.e(96), ts.e(93), ts.e(97), ts.e(313), ts.e(94), ts.e(95), ts.e(323), ts.e(317), ts.e(322), ts.e(320), ts.e(312), t … [truncated]
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Vb((() => Promise.all([Qb.e(93), Qb.e(126), Qb.e(298), Qb.e(297), Qb.e(322), Qb.e(323), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(320), Qb.e(95), Qb.e(96), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Q … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L307` → after: `L538-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L538-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/248.js#L538-L698) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/248.js#L307)

```diff
-     ks.e.setDefaultHost((() => new Es))
+     Yb.f.setDefaultHost((() => new Hb))
+   },
+   39147: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => ab,
+       d: () => Fb,
+       e: () => Tb,
+       h: () => Xb,
+       j: () => wb,
+       n: () => lb,
+       p: () => kb,
+       q: () => ib,
+       s: () => Gb
+     });
+     const Yb = 30,
+       Vb = 4;
+ ... (145 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/249.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/249.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479)

#### 1. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L4` → after: `L4-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L4-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/249.js#L4-L306) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/249.js#L4)

```diff
-   39366: (ss, Cs, ts) => {
+   56767: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Hb
+     });
+     var Yb = Qb(73),
+       Vb = Qb(4805);
+ 
+     function Hb(bb, Lb, Qb) {
+       const Hb = (0, Yb.useRef)(null),
+         {
+           width: Sb,
+           height: rb
+         } = (0, Vb.c)(bb);
+       (0, Yb.useEffect)((() => {
+         const Qb = Lb(bb.current);
+         return Hb.current = Qb, () => {
+ ... (287 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L6-L12` → after: `L308-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L308-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/249.js#L308-L316) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/249.js#L6-L12)

```diff
-       default: () => oC
-     });
-     var ks = ts(49);
-     const os = "newPlayerDeal",
-       Es = 36e5,
-       Ps = [4, 12, 20, 20, 30];
-     const Os = 12 * Es;
+       FrontlineMvpLineup: () => Fb
+     });
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(36881),
+       rb = Qb(56758),
+       fb = Qb(56767),
+       mb = Qb(1569);
```

#### 3. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L15-L28` → after: `L319-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L319-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/249.js#L319-L324) · [Before (L15-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/249.js#L15-L28)

```diff
-       return ss - Os
-     }
- 
-     function hs(ss, Cs, ts) {
-       const ks = zs(ts);
-       return Cs >= ks && Cs < ts && (null === ss.lastShownAt || ss.lastShownAt < ks)
-     }
- 
-     function ps(ss, Cs) {
-       const {
-         arrival: ts,
-         now: ks,
-         endsAt: os,
-         playedOnDevice: Os
+       return Sb.e.openMobLineup(bb)
+     }
+     const Fb = (0, Yb.memo)((function(bb) {
+       let {
+         players: Lb,
+         className: Qb
```

#### 4. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L30-L112` → after: `L326-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L326-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/249.js#L326-L337) · [Before (L30-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/249.js#L30-L112)

```diff
-       return !(ks >= os || !Os) && (!(!hs(ss, ks, os) && 0 !== ss.shownCount && null !== ss.lastShownAt) || "open" === ts && ks - ss.lastShownAt >= (zs = ss.shownCount, Ps[Math.min(Math.max(zs, 1), Ps.length) - 1] * Es));
-       var zs
-     }
-     var xs = ts(392),
-       Ds = ts(1803),
-       qs = ts(12),
-       fs = ts(2445),
-       Hs = ts(4833),
-       Ts = ts(4359),
-       Ms = ts(2372),
-       ws = ts(1438),
-       Xs = ts(1350);
-     var As = ts(1636),
-       Ss = ts(21),
-       us = ts(1016),
-       ns = ts(4034),
- ... (67 more removed lines; see GitHub link above)
+       const Vb = (0, Yb.useRef)(null),
+         Sb = (0, Yb.useMemo)((() => Lb.map((bb => {
+           let {
+             cosmetics: Lb,
+             size: Qb,
+             heldGun: Yb
+           } = bb;
+           return {
+             cosmetics: Lb,
+             size: Qb,
+             TE: Yb.name,
+             animation: Yb.aimed ? rb.c : rb.e
```

#### 5. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L114-L126` → after: `L339-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L339-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/249.js#L339-L363) · [Before (L114-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/249.js#L114-L126)

```diff
-         }), (0, Us.jsx)(Ks.i, {
-           notice: zs,
-           className: "SmallTextBold NewPlayerDealNotice"
-         }), (0, Us.jsx)(cs.d, {
-           className: "NewPlayerDealNoThanks",
-           padDestructive: !0,
-           onClick: () => {
-             qs((() => {
-               ts(!0)
-             }))
-           },
-           children: Es("newPlayerDeal:noThanks")
-         })]
+         }))), [Lb]),
+         Fb = function(bb) {
+           const [Lb, Qb] = (0, Yb.useState)([]);
+           return (0, Yb.useEffect)((() => {
+             Qb(bb.map((() => !1)));
+             const Lb = bb.map(((bb, Lb) => {
+               let {
+                 showAfterMs: Yb
+               } = bb;
+               return window.setTimeout((() => {
+                 Qb((bb => bb.map(((bb, Qb) => bb || Qb === Lb))))
+               }), Yb)
+             }));
+             return () => {
+               for (const bb of Lb) window.clearTimeout(bb)
+             }
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L128-L659` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/249.js#L365-L366) · [Before (L128-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/249.js#L128-L659)

```diff
-     }
- 
-     function Ws(ss) {
-       let {
-         arm: Cs,
-         children: ts
-       } = ss;
-       return (0, ks.useEffect)((() => {
-         (0, Fs.z)(!0)
-       }), []), (0, Fs.I)(Cs, "popup"), ts
-     }
- 
-     function is(ss) {
-       let Cs = null;
-       const ts = {
-         current: 1 / 0
- ... (516 more removed lines; see GitHub link above)
+     }))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/250.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/250.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977)

#### 1. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/250.js#L4-L38) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/250.js#L4)

```diff
-   36629: (ss, Cs, ts) => {
+   57170: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       MobPreview: () => Fb
+     });
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(56767),
+       rb = Qb(36881),
+       fb = Qb(56758),
+       mb = Qb(1569);
+ 
+     function Ab(bb) {
+       return rb.e.openMob(bb)
+     }
+     const Fb = (0, Yb.memo)((function(bb) {
+ ... (19 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L8` → after: `L42-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L42-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/250.js#L42-L322) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/250.js#L8)

```diff
-     const ks = 10
+     var Yb = Qb(73),
+       Vb = Qb(4805);
+ 
+     function Hb(bb, Lb, Qb) {
+       const Hb = (0, Yb.useRef)(null),
+         {
+           width: Sb,
+           height: rb
+         } = (0, Vb.c)(bb);
+       (0, Yb.useEffect)((() => {
+         const Qb = Lb(bb.current);
+         return Hb.current = Qb, () => {
+           Qb.close(), Hb.current = null
+         }
+       }), [bb, Lb]), (0, Yb.useEffect)((() => {
+         Sb <= 0 || rb <= 0 || Hb.current.resize(Sb, rb)
+ ... (265 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/251.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/251.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b)

#### 1. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L2)

```diff
- export const ids = [250, 251];
+ export const ids = [251];
```

#### 2. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L4-L6)

```diff
-   39292: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ms
+   39749: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       GiftOpening: () => SL
```

#### 3. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L8-L9)

```diff
-     var ks = ts(49),
-       os = ts(1325),
+     var Yb = Qb(73),
+       Vb = Qb(1385),
```

#### 4. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L11-L43` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L11-L27) · [Before (L11-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L11-L43)

```diff
-       Ps = ts(39297),
-       Os = ts(39305),
-       zs = ts(39294);
-     const hs = new Map([
-       [zs.cb, () => ts.e(341).then((() => ts(53963))).then((ss => ss.default))]
-     ]);
-     var ps = ts(1679),
-       xs = ts(1516);
-     const Ds = new Map;
- 
-     function qs(ss) {
-       var Cs;
-       const [ts, os] = (0, ks.useState)(null);
-       return (0, ks.useEffect)((() => {
-         if (null === ss || Ds.has(ss) || ! function(ss) {
-             return hs.has(ss)
- ... (17 more removed lines; see GitHub link above)
+       Sb = Qb(1477),
+       rb = Qb(23),
+       fb = Qb(1852),
+       mb = Qb(36893),
+       Ab = Qb(6106),
+       Fb = Qb(1811),
+       wb = Qb(1729),
+       Xb = Qb(3785),
+       Gb = Qb(4325),
+       Tb = Qb(3772),
+       kb = Qb(1400),
+       ib = Qb(5184),
+       ab = Qb(1569);
+     const lb = {
+       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
+       sweater: "\u2744"
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L47-L48` → after: `L31-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/251.js#L31-L36) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/251.js#L47-L48)

```diff
-         src: Cs,
-         silhouette: ts
+         wrap: Lb,
+         className: Qb,
+         rootRef: Yb,
+         bodyRef: Vb,
+         lidRef: Sb,
+         seamRef: rb
```
