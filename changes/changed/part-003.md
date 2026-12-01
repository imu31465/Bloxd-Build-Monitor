# Changed — Bundle Modifications Report (Part 003 / 073)

- **Updated at**: `2026-12-02T00:57 JST`
- **Part**: `3 / 73` (**272** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 002](part-002.md) · [Part 004 →](part-004.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/105.js` (2goem.1258214c → 1zrnn8.1a81ae0c · continued)

- **File**: `bundles/bloxd.io/chunks/js/105.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8)

#### 7. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L234-L240` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L48) · [Before (L234-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L234-L240)

```diff
-     var rx = Ox(5948);
-     const Kx = {
-       lockPointer: () => !1,
-       unlockPointer: () => {},
-       leaveGame: () => {}
-     };
-     let hx = Kx;
+     var Be = Pe(1456);
```

#### 8. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L243` → after: `L51-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L51-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L51-L64) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L243)

```diff
-       hx = null !== xx && void 0 !== xx ? xx : Kx
+       let {
+         href: Me,
+         children: Pe
+       } = ee;
+       return (0, Be.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: Me,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [Pe, " ", (0, Be.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L246-L247` → after: `L77-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L77-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L77-L106) · [Before (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L246-L247)

```diff
-     function Jx() {
-       return hx
+     function Qe(ee) {
+       let {
+         title: Me,
+         children: Pe,
+         isCalm: fe = !1,
+         isElsewhere: Qe = !1,
+         defaultOpen: Fe = !1,
+         isOpen: ge,
+         onToggle: Ue,
+         className: Ke
+       } = ee;
+       const [ke, ie] = (0, Be.useState)(Fe), de = null !== ge && void 0 !== ge ? ge : ke;
+       return (0, Ne.jsxs)("div", {
+         className: Ee()("WorldCodeAiLog", fe && "WorldCodeAiLog-calm", Qe && "WorldCodeAiLog-elsewhere", de && "WorldCodeAiLog-open", Ke),
+         children: [(0, Ne.jsxs)("button", {
+           className: "WorldCodeAiLogToggle",
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L249-L257` → after: `L108-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L108-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L108-L120) · [Before (L249-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L249-L257)

```diff
-     const tx = new Set,
-       Sx = new Set;
-     let Dx = -1;
-     const ox = new Set,
-       ix = new Set;
-     let Xx = 0,
-       Ix = 0;
-     const jx = new Set,
-       Nx = new Set;
+     const Fe = 4e5;
+     var ge = Pe(2269),
+       Ue = Pe(7650),
+       Ke = Pe(1702),
+       ke = Pe(39364),
+       ie = Pe(1585),
+       de = Pe(5871),
+       me = Pe(39352),
+       Oe = Pe(39392),
+       Re = Pe(1851),
+       ue = Pe(5972),
+       Ze = Pe(1378);
+     const Se = new URL(Re.d).host;
```

#### 11. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L260-L261` → after: `L123-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L123-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L123-L130) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L260-L261)

```diff
-       return tx.add(xx), () => {
-         tx.delete(xx)
+       const Me = ee.trim();
+       let Pe;
+       try {
+         const ee = /^docs\//i.test(Me) ? `${Re.d}/` : `${Re.d}/docs/`,
+           Be = Me.toLowerCase().replace(/^www\./, "").startsWith(`${Se}/`);
+         Pe = new URL(Be ? `https://${Me}` : Me, ee)
+       } catch {
+         return null
```

#### 12. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L265-L270` → after: `L137-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L137-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L137-L159) · [Before (L265-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L265-L270)

```diff
-     function fx(xx, Hx) {
-       for (const rx of tx) try {
-         rx(xx)
-       } catch (Ox) {
-         Hx(Ox)
-       }
+     function Ie(ee) {
+       return ee === ue.i || ee === ue.k
+     }
+ 
+     function De(ee) {
+       const Me = re(ee);
+       return null === Me ? ee : `${Re.d}${Me}`
+     }
+     var be = Pe(228),
+       ve = Pe(3527),
+       ne = Pe(55076),
+       Ae = Pe.n(ne);
+ 
+     function ae(ee) {
+       const Me = [];
+       let Pe = 0;
+ ... (7 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L274-L275` → after: `L163-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L163-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L163-L180) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L274-L275)

```diff
-       return Sx.add(xx), () => {
-         Sx.delete(xx)
+       return ee.replace(/^\s*\/\/.*$/, "").replace(/\s+/g, "").replace(/['`]/g, '"').replace(/[;,]+$/, "")
+     }
+ 
+     function we(ee, Me, Pe) {
+       if (0 === Me.length) return null;
+       let Be = null;
+       for (let fe = 0; fe + Me.length <= ee.length; fe++) {
+         if (Me.every(((Me, Be) => Pe(ee[fe + Be].text) === Me))) {
+           if (Be) return {
+             ...Be,
+             isOnly: !1
+           };
+           const Pe = ee[fe + Me.length - 1];
+           Be = {
+             from: ee[fe].from,
+             to: Pe.from + Pe.text.length
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L280-L285` → after: `L189-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L189-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L189-L226) · [Before (L280-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L280-L285)

```diff
-       const Ox = Dx < 0 ? 0 : xx - Dx;
-       Dx = xx;
-       for (const Kx of Sx) try {
-         Kx(Ox)
-       } catch (rx) {
-         Hx(rx)
+       if ("" === Me.trim()) return null;
+       const Pe = ae(ee),
+         Be = function(ee) {
+           return ee.split("\n").map((ee => ee.trim())).filter(((ee, Me, Pe) => "" !== ee || Me > 0 && Me < Pe.length - 1))
+         }(Me),
+         fe = we(Pe, Be, (ee => ee.trim()));
+       if (null !== fe) return {
+         from: fe.from,
+         to: fe.to,
+         isLoose: !fe.isOnly
+       };
+       const Ee = ee => ee.trim().replace(/;+$/, ""),
+         Ne = we(Pe, Be.map(Ee), Ee);
+       if (null !== Ne) {
+         const Pe = ee.indexOf(Me),
+           Be = -1 !== Pe && (Pe < Ne.from || Pe >= Ne.to);
+ ... (22 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L290-L291` → after: `L231-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L231-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L231-L265) · [Before (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L290-L291)

```diff
-       return ox.add(xx), () => {
-         ox.delete(xx)
+       var Me, Pe;
+       return null !== (Me = null === (Pe = /^[ \t]*/.exec(ee)) || void 0 === Pe ? void 0 : Pe[0]) && void 0 !== Me ? Me : ""
+     }
+ 
+     function le(ee, Me, Pe, Be) {
+       if (Me.from > 0 && "\n" !== ee[Me.from - 1]) return Be;
+       const fe = ee.slice(Me.from, Me.to).split("\n").filter((ee => "" !== ee.trim())),
+         Ee = Pe.split("\n").filter((ee => "" !== ee.trim()));
+       if (0 === fe.length || 0 === Ee.length) return Be;
+       const Ne = Xe(fe[0]),
+         Qe = Xe(Ee[0]);
+       if (Ne === Qe) return Be;
+       const Fe = Ee.length > 1 && Ee.length === fe.length && Ee.slice(1).every(((ee, Me) => Xe(ee) === Xe(fe[Me + 1]))),
+         ge = Be.split("\n"),
+         Ue = ge.findIndex((ee => "" !== ee.trim()));
+       if (-1 === Ue || Xe(ge[Ue]) === Ne) return Be;
+ ... (19 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L296-L297` → after: `L283-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L283-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L283-L297) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L296-L297)

```diff
-       return ix.add(xx), () => {
-         ix.delete(xx)
+       var Me;
+       return null !== (Me = ee.split("\n").find((ee => "" !== ee.trim()))) && void 0 !== Me ? Me : ""
+     }
+ 
+     function ye(ee, Me) {
+       const Pe = new Map;
+       for (const Ne of ee) {
+         var Be;
+         Pe.set(Ne, (null !== (Be = Pe.get(Ne)) && void 0 !== Be ? Be : 0) + 1)
+       }
+       let fe = 0;
+       for (const Ne of Me) {
+         var Ee;
+         const ee = null !== (Ee = Pe.get(Ne)) && void 0 !== Ee ? Ee : 0;
+         ee > 0 && (Pe.set(Ne, ee - 1), fe++)
```

#### 17. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L303` → after: `L303-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L303-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L303-L308) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L303)

```diff
-       Wx += xx
+       return {
+         text: ee,
+         pieces: Array.from({
+           length: ee.length - 1
+         }, ((Me, Pe) => ee.slice(Pe, Pe + 2)))
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L306-L308` → after: `L311-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L311-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L311-L334) · [Before (L306-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L306-L308)

```diff
-     function Fx() {
-       const xx = Wx;
-       return Wx = 0, xx
+     function Ce(ee, Me) {
+       const Pe = Me.split("\n").map(oe).filter(Boolean),
+         Be = ae(ee).filter((ee => "" !== oe(ee.text)));
+       if (0 === Pe.length || 0 === Be.length) return null;
+       const fe = Math.min(Pe.length, Be.length),
+         Ee = Pe.map(Le),
+         Ne = Be.map((ee => Le(oe(ee.text))));
+       let Qe = null;
+       for (let Ke = 0; Ke + fe <= Be.length; Ke++) {
+         let ee = 0;
+         for (let Me = 0; Me < fe; Me++) ee += (Fe = Ne[Ke + Me], ge = Ee[Me], Fe.text === ge.text ? 1 : 0 === Fe.pieces.length || 0 === ge.pieces.length ? 0 : 2 * ye(Fe.pieces, ge.pieces) / (Fe.pieces.length + ge.pieces.length));
+         ee /= Pe.length, (null === Qe || ee > Qe.score) && (Qe = {
+           start: Ke,
+           score: ee
+         })
+       }
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L312-L314` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L338) · [Before (L312-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L312-L314)

```diff
-       return jx.add(xx), () => {
-         jx.delete(xx)
-       }
+       return Ae().isFunctionExpression(ee) || Ae().isArrowFunction(ee)
```

#### 20. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L318-L319` → after: `L342-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L342-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L342-L352) · [Before (L318-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L318-L319)

```diff
-       return Nx.add(xx), () => {
-         Nx.delete(xx)
+       return Ae().isExpressionStatement(ee) && Ae().isBinaryExpression(ee.expression) && Ae().isPropertyAccessExpression(ee.expression.left) && ! function(ee) {
+         return Ae().isIdentifier(ee) && ("globalThis" === ee.text || "window" === ee.text || "self" === ee.text)
+       }(ee.expression.left.expression)
+     }
+ 
+     function Te(ee, Me, Pe) {
+       let Be = Pe;
+       for (const Ee of (null !== (fe = Ae().getLeadingCommentRanges(ee, Me.getFullStart())) && void 0 !== fe ? fe : []).reverse()) {
+         var fe;
+         if (/\n[^\S\n]*\n/.test(ee.slice(Ee.end, Be))) break;
+         Be = Ee.pos
```

#### 21. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L323-L324` → after: `L357-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L357-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L357-L363) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L323-L324)

```diff
-     function Gx() {
-       Xx = 0, Ix = 0, Dx = -1
+     function xe(ee) {
+       const {
+         parseDiagnostics: Me = []
+       } = ee;
+       let Pe = null;
+       for (const Be of Me) Pe = null === Pe ? Be.start : Math.min(Pe, Be.start);
+       return Pe
```

#### 22. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L327-L331` → after: `L366-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L366-L367) · [Before (L327-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L327-L331)

```diff
-     function bx(xx, Hx) {
-       if ("paced" === xx) return Ix += Hx, null;
-       if ("drawn" !== xx && "skipped" !== xx) return null;
-       const Ox = Hx + Ix;
-       return Ix = 0, Ox
+     function He(ee) {
+       return null !== xe(ee)
```

#### 23. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L334-L363` → after: `L370-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L370-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L370-L406) · [Before (L334-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L334-L363)

```diff
-     function Mx(xx, Hx, Ox, Kx) {
-       const hx = (0, rx.i)(Hx),
-         cx = xx > 0 ? performance.now() : 0;
-       for (let rx = 0; rx < xx; rx++)
-         for (const xx of jx) try {
-           xx()
-         } catch (Jx) {
-           Kx(Jx)
-         }
-       if (xx > 0 && Yx(performance.now() - cx), null !== Ox) {
-         for (const xx of ox) try {
-           xx(Ox)
-         } catch (Jx) {
-           Kx(Jx)
-         }
-         Xx += Ox
- ... (14 more removed lines; see GitHub link above)
+     function qe(ee) {
+       const Me = Ae().createSourceFile("worldCode.js", ee, Ae().ScriptTarget.Latest, !1, Ae().ScriptKind.JS),
+         Pe = [],
+         Be = (fe, Ee) => {
+           const Ne = function(ee) {
+             var Me, Pe;
+             if (Ae().isFunctionDeclaration(ee)) return null !== (Me = null === (Pe = ee.name) || void 0 === Pe ? void 0 : Pe.text) && void 0 !== Me ? Me : null;
+             if (Ae().isVariableStatement(ee) && 1 === ee.declarationList.declarations.length) {
+               const Me = ee.declarationList.declarations[0];
+               return Ae().isIdentifier(Me.name) && Me.initializer && We(Me.initializer) ? Me.name.text : null
+             }
+             if (Ae().isExpressionStatement(ee) && Ae().isBinaryExpression(ee.expression) && ee.expression.operatorToken.kind === Ae().SyntaxKind.EqualsToken && We(ee.expression.right)) {
+               const Me = ee.expression.left;
+               return Ae().isIdentifier(Me) ? Me.text : Ae().isPropertyAccessExpression(Me) ? Me.name.text : null
+             }
+             return null
+ ... (21 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L656` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L411) · [Before (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L656)

```diff
-       rx = xx
+       return qe(ee).functions
```

#### 25. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L660` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L415) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L660)

```diff
-       rx === xx && (rx = null)
+       return ee.trim().replace(/^(?:callback:|function\s+)/, "").replace(/\s*\(.*$/s, "").trim()
```

#### 26. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L663` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L418) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L663)

```diff
-     function cx() {
+     function ce(ee, Me) {
```

#### 27. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L665` → after: `L420-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L420-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L420-L496) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L665)

```diff
-       null === (xx = rx) || void 0 === xx || xx()
+       const Be = ee.filter((ee => ee.name === Me)),
+         fe = Be.filter((ee => !ee.isProperty)),
+         Ee = fe.length > 0 ? fe : Be,
+         Ne = Ee.filter((ee => ee.topLevel)),
+         Qe = Ne.filter((ee => ee.isDeclaration)).at(-1);
+       return null !== (Pe = null !== Qe && void 0 !== Qe ? Qe : Ne[0]) && void 0 !== Pe ? Pe : Ee[0]
+     }
+ 
+     function je(ee, Me) {
+       return "" === ee.trim() ? `${Me.trim()}\n` : `${ee.replace(/\s*$/,"")}\n\n${Me.trim()}\n`
+     }
+ 
+     function se(ee, Me, Pe) {
+       const Be = qe(ee),
+         fe = ze(Pe),
+         Ee = te(Be.functions, Me, fe);
+ ... (61 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L679` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L500) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L679)

```diff
-       return xx instanceof HTMLElement && (!!(xx.isContentEditable || xx instanceof HTMLTextAreaElement || xx instanceof HTMLSelectElement) || xx instanceof HTMLInputElement && !hx.has(xx.type))
+       return [...new Set(ze(ee).filter((ee => ee.topLevel)).map((ee => ee.name)))]
```

#### 29. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L683-L702` → after: `L506-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L506-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L506-L510) · [Before (L683-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L683-L702)

```diff
-       let Hx = null;
-       const Ox = Ox => {
-           const Kx = cx(Ox);
-           Kx !== Hx && (Hx = Kx, xx(rx.f.UiCapture, rx.z.Keyboard, 0, 0, Kx ? rx.z.Keyboard : 0))
-         },
-         Kx = xx => {
-           Ox(xx.target)
-         },
-         hx = xx => {
-           Ox(xx.relatedTarget)
-         },
-         Jx = () => {
-           Ox(document.activeElement)
-         },
-         tx = {
-           capture: !0,
- ... (4 more removed lines; see GitHub link above)
+       let Me = ee.replace(/\s+/g, " ").trim();
+       if ("" === Me || NM.test(Me)) return null;
+       if (Me.length > EM) {
+         const ee = Me.slice(0, EM);
+         Me = `${ee.slice(0,Math.max(ee.lastIndexOf(" "),60)).trimEnd()}\u2026`
```

#### 30. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L708-L713` → after: `L523-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L523-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L523-L558) · [Before (L708-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L708-L713)

```diff
-       var Ox;
-       let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
-       tx.set(rx, (null !== (Ox = tx.get(rx)) && void 0 !== Ox ? Ox : 0) & ~xx | Hx & xx);
-       let hx = 0;
-       for (const Kx of tx.values()) hx |= Kx;
-       return (0, Kx.D)(xx, hx & xx)
+       const Pe = new Set,
+         Be = new Set,
+         fe = new Set,
+         Ee = Object.values(ee).map((ee => {
+           const Me = ze(ee),
+             Pe = Me.filter((ee => "playerCommand" === ee.name)).map((Me => ee.slice(Me.from, Me.to)));
+           return {
+             text: ee,
+             found: Me,
+             own: Pe
+           }
+         })),
+         Ne = new Set(Ee.flatMap((ee => {
+           let {
+             own: Me
+           } = ee;
+ ... (20 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L715-L716` → after: `L560-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L560-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L560-L590) · [Before (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L715-L716)

```diff
-   },
-   39278: (xx, Hx, Ox) => {
+     const KM = new Map([
+       ["onPlayerJoin", "When a player joins"],
+       ["onPlayerLeave", "When a player leaves"],
+       ["onPlayerChat", "When a player chats"],
+       ["playerCommand", "When a player types a /command"],
+       ["tick", "Runs all the time"],
+       ["onPlayerJump", "When a player jumps"],
+       ["onPlayerClick", "When a player clicks"],
+       ["onPlayerAttack", "When a player attacks"],
+       ["onPlayerChangeBlock", "When a player changes a block"],
+       ["onPlayerAttemptChangeBlock", "Before a player changes a block"],
+       ["onPlayerDamagingOtherPlayer", "When a player hits another player"],
+       ["onPlayerKilledOtherPlayer", "When a player defeats another player"],
+       ["onPlayerDamagingMob", "When a player hits a mob"],
+       ["onPlayerKilledMob", "When a player defeats a mob"],
+       ["onMobDamagingPlayer", "When a mob hits a player"],
+ ... (15 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L718` → after: `L592-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L592-L594) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L718)

```diff
-       return xx.includes("Leaf Bed")
+       const Me = KM.get(ee);
+       if (Me) return Me;
+       return `When: ${ee.replace(/^on/,"").replace(/([a-z])([A-Z])/g,"$1 $2").toLowerCase()}`
```

#### 33. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L722` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L598) · [Before (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L722)

```diff
-       return / Bed(?: Head)?(?:\||$)/.test(xx) && !rx(xx)
+       return Array.isArray(ee) && ee.every((ee => "string" === typeof ee))
```

#### 34. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L726` → after: `L604-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L604-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L604-L608) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L726)

```diff
-       return xx.includes(" Strongbed")
+       var Me, Pe;
+       const Be = ee.trim().split(/\s+/).length,
+         fe = new Set((null !== (Me = ee.match(dM)) && void 0 !== Me ? Me : []).map((ee => ee.toLowerCase().replace(/s$/, "")))).size,
+         Ee = (null !== (Pe = ee.match(mM)) && void 0 !== Pe ? Pe : []).length;
+       return fe >= 2 && Ee >= 2 || Be >= 30 && Ee >= 3
```

#### 35. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L730` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L612-L613) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L730)

```diff
-       return rx(xx) || Kx(xx) || hx(xx)
+       const Me = ee.split(/\n|\|/).map((ee => ee.replace(/^\s*(?:[-*\u2022]|\d+[.)]|step\s*\d+[:.)]?)\s*/i, "").replace(/\s+/g, " ").trim())).filter((ee => "" !== ee)).slice(0, 5).map((ee => ee.length > 90 ? `${ee.slice(0,89).trimEnd()}\u2026` : ee));
+       return Me.length >= 2 ? Me : []
```

#### 36. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L732-L756` → after: `L615-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L615-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L615-L618) · [Before (L732-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L732-L756)

```diff
-     Ox.d(Hx, {
-       c: () => cx,
-       d: () => rx,
-       h: () => hx,
-       i: () => Kx
-     })
-   },
-   39273: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => Sx
-     });
-     var rx = Ox(39278),
-       Kx = Ox(10785);
-     const hx = [],
-       cx = [],
-       Jx = [],
- ... (9 more removed lines; see GitHub link above)
+     var uM = Pe(6027);
+ 
+     function ZM(ee) {
+       return ee.replace(/^on/, "").replace(/^player/i, "").toLowerCase()
```

#### 37. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L758-L790` → after: `L620-L16814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L620-L16814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/105.js#L620-L16814) · [Before (L758-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/105.js#L758-L790)

```diff
-   },
-   7781: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => cx,
-       i: () => Kx,
-       m: () => tx,
-       p: () => hx,
-       q: () => Sx,
-       s: () => rx,
-       v: () => Jx
-     });
-     let rx = function(xx) {
-         return xx[xx.DEFAULT = 0] = "DEFAULT", xx[xx.BOAT = 1] = "BOAT", xx[xx.GLIDER = 2] = "GLIDER", xx[xx.BALLOON = 3] = "BALLOON", xx[xx.SLEEPING = 4] = "SLEEPING", xx[xx.RIDING_MOB = 5] = "RIDING_MOB", xx[xx.CAR = 6] = "CAR", xx[xx.HOVERCRAFT = 7] = "HOVERCRAFT", xx
-       }({}),
-       Kx = function(xx) {
-         return xx[xx.WOOD = 0] = "WOOD", xx[xx.OBSIDIAN = 1] = "OBSIDIAN", xx[xx.SPEED = 2] = "SPEED", xx
- ... (17 more removed lines; see GitHub link above)
+ 
+     function SM(ee) {
+       const Me = new Set;
+       for (const Pe of ee.matchAll(/^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/gm)) Me.add(Pe[1]);
+       for (const Pe of ee.matchAll(/^([A-Za-z_$][\w$]*)\s*=\s*(?:async\s+)?(?:function\b|\([^)]*\)\s*=>|[A-Za-z_$][\w$]*\s*=>)/gm)) Me.add(Pe[1]);
+       return [...Me]
+     }
+ 
+     function rM(ee, Me) {
+       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
+       const Be = new Set(Me),
+         fe = new Map;
+       for (const Ke of Me) {
+         var Ee;
+         const ee = ZM(Ke);
+         fe.set(ee, [...null !== (Ee = fe.get(ee)) && void 0 !== Ee ? Ee : [], Ke])
+ ... (16179 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/106.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/106.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e)

#### 1. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L4-L716` → after: `L4-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L4-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/106.js#L4-L77) · [Before (L4-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/106.js#L4-L716)

```diff
-   5964: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       $: () => Mx,
-       $b: () => Kx,
-       B: () => Jx,
-       Bb: () => ex,
-       Cb: () => Ax,
-       D: () => rx,
-       F: () => hx,
-       G: () => Px,
-       Gb: () => bx,
-       Hb: () => Gx,
-       J: () => vx,
-       Jb: () => px,
-       K: () => ix,
-       Kb: () => wx,
- ... (697 more removed lines; see GitHub link above)
+     7680: (ee, Me, Pe) => {
+       Pe.d(Me, {
+         e: () => ue
+       });
+       var Be = Pe(59),
+         fe = Pe(1702),
+         Ee = Pe(1754),
+         Ne = Pe(4956),
+         Qe = Pe(1272),
+         Fe = Pe(1576),
+         ge = Pe(1617),
+         Ue = Pe(1585),
+         Ke = Pe(1251),
+         ke = Pe.n(Ke),
+         ie = Pe(7674),
+         de = Pe(1456);
+ ... (58 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L718-L757` → after: `L79-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L79-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/106.js#L79-L178) · [Before (L718-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/106.js#L718-L757)

```diff
-     function Ix(xx) {
-       return (xx.nametagsHidden ? Wx.NametagsHidden : 0) | (xx.crouchToggle ? Wx.CrouchToggle : 0) | (xx.bhopDisabled ? Wx.BhopDisabled : 0) | (xx.disableBobbing ? Wx.DisableBobbing : 0) | (xx.hitFreezeOff ? Wx.HitFreezeOff : 0) | (xx.hitFreezeFull ? Wx.HitFreezeFull : 0) | (null … [truncated]
-     }
-     const jx = {
-         Flags: 0,
-         PhysicsVersion: 1,
-         InbuiltOverwritten: 2,
-         AltComplete: 3,
-         ProbeUsedProp: 4
-       },
-       Nx = {
-         Ready: 1,
-         SendFnReplaced: 2,
-         Butto: 4,
-         IdentityChanged: 32,
-         CheckFuncHit: 128,
- ... (24 more removed lines; see GitHub link above)
+       function Ze(ee) {
+         let {
+           schematicId: Me,
+           canOverride: Pe,
+           onApprovalChanged: Ke
+         } = ee;
+         const {
+           t: ke
+         } = (0, Oe.A)(), {
+           userContext: ie
+         } = (0, Qe.c)(), Re = (0, Ne.b)(), [ue, Ze] = (0, Be.useState)(null), [Se, re] = (0, Be.useState)(null), [Ie, De] = (0, Be.useState)(!1), be = (0, Be.useCallback)((() => {
+           re(null), Ee.e.getGameApprovalInfo(ie, Me).then((ee => {
+             Re.current && Ze(ee)
+           })).catch((ee => {
+             console.error("Failed to get game approval info", ee), Re.current && re(ke("studio:approvalLoadFailed"))
+           }))
+ ... (84 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L759-L808` → after: `L180-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L180-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/106.js#L180-L185) · [Before (L759-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/106.js#L759-L808)

```diff
-         off: 0,
-         lit: Xx.CellLight,
-         all: Xx.CellLight | Xx.CellLightUnlit
-       } [xx.cellLight];
-       return (xx.showFog ? Xx.ShowFog : 0) | (xx.lighting ? Xx.Lighting : 0) | (xx.chunkFade ? Xx.ChunkFade : 0) | Hx
-     }
-     const zx = {
-         ResetFirst: 1,
-         AdStart: 2,
-         PreventMovement: 4,
-         AdEnd: 8,
-         PayloadMaxBytes: 1 << 20
-       },
-       Wx = {
-         NametagsHidden: 1,
-         CrouchToggle: 2,
- ... (34 more removed lines; see GitHub link above)
+         manuallyApproved: "studio:approvalStatusManuallyApproved",
+         manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
+         manuallyDenied: "studio:approvalStatusManuallyDenied",
+         autoApproved: "studio:approvalStatusAutoApproved",
+         notApproved: "studio:approvalStatusNotApproved",
+         notIndexed: "studio:approvalStatusNotIndexed"
```

#### 4. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L811-L857` → after: `L188-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L188-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/106.js#L188-L298) · [Before (L811-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/106.js#L811-L857)

```diff
-     function sx(xx, Hx) {
-       return (xx | Hx << 8) >>> 0
-     }
- 
-     function nx(xx) {
-       return 255 & xx
-     }
- 
-     function lx(xx) {
-       return xx >>> 8
-     }
- 
-     function ex(xx) {
-       return xx + 3 & -4
-     }
-     const px = 16777216,
- ... (31 more removed lines; see GitHub link above)
+       function Ne() {
+         const {
+           t: ee,
+           selectedLanguage: Me
+         } = (0, fe.A)();
+         return {
+           statusText: Me => ee(Ee[Me]),
+           rowText: Pe => {
+             const Ee = (ee, Pe) => (0, Be.bb)((0, fe.j)(Me.code, ee), 0, Pe),
+               Ne = (Me, Pe) => null === Pe ? Me : ee("studio:approvalWithMinDays", {
+                 value: Me,
+                 days: Pe
+               });
+             switch (Pe.kind) {
+               case "ownerAccountAge": {
+                 const Me = Pe.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L859-L957` → after: `L300-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L300-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/106.js#L300-L344) · [Before (L859-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/106.js#L859-L957)

```diff
-     function gx(xx) {
-       return xx === Zx.WorldgenSeed || xx === Zx.Generate
-     }
-     const Cx = 4,
-       kx = 99,
-       yx = {
-         PAIRS_MAX: 16,
-         FIXED_WORDS: 2,
-         PAIR_WORDS: 2,
-         WORDS_MAX: 34
-       },
-       vx = {
-         BYTES: 12,
-         WEBGPU: 1,
-         GL: 2,
-         WEBGPU_LOSSES_MAX: 2,
- ... (83 more removed lines; see GitHub link above)
+       function Ue(ee, Me) {
+         switch (ee.kind) {
+           case "heading":
+             return ee.level <= 2 ? (0, Ee.jsx)("h3", {
+               children: Fe(ee.text)
+             }, Me) : (0, Ee.jsx)("h4", {
+               children: Fe(ee.text)
+             }, Me);
+           case "paragraph":
+             return (0, Ee.jsx)("p", {
+               children: Fe(ee.text)
+             }, Me);
+           case "list":
+             return (0, Ee.jsx)(Be.Fragment, {
+               children: ge(ee.items, ee.ordered)
+             }, Me);
+ ... (29 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L959-L981` → after: `L346-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L346-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/106.js#L346-L360) · [Before (L959-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/106.js#L959-L981)

```diff
-     }
-   },
-   5948: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx,
-       e: () => hx,
-       i: () => Kx
-     });
-     var rx = Ox(5956);
- 
-     function Kx(xx) {
-       return "none" !== xx
-     }
- 
-     function hx(xx, Hx) {
-       if (!xx) return "none";
- ... (7 more removed lines; see GitHub link above)
+ 
+       function Ke(ee) {
+         let {
+           markdown: Me
+         } = ee, Pe = 0;
+         return (0, Ee.jsx)("div", {
+           className: "StudioAiAnswerText",
+           children: (0, fe.x)(Me).map(((ee, Me) => {
+             if ("list" !== ee.kind || !ee.ordered) return Pe = 0, Ue(ee, Me);
+             const fe = Pe + 1;
+             return Pe += ee.items.length, (0, Ee.jsx)(Be.Fragment, {
+               children: ge(ee.items, !0, fe)
+             }, Me)
+           }))
+         })
```

#### 7. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L983-L991` → after: `L362-L32742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L362-L32742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/106.js#L362-L32742) · [Before (L983-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/106.js#L983-L991)

```diff
-     }
- 
-     function cx(xx) {
-       return "drawn" === xx
-     }
-   }
- };
- Object.freeze(modules);
- for (const xx in modules) Object.freeze(modules[xx]);
+     },
+     6076: (ee, Me, Pe) => {
+         Pe.r(Me), Pe.d(Me, {
+           default: () => mz
+         });
+         var Be = Pe(59),
+           fe = Pe(1780),
+           Ee = Pe(1251),
+           Ne = Pe.n(Ee),
+           Qe = Pe(1223),
+           Fe = Pe(1394),
+           ge = Pe(340),
+           Ue = Pe(1211),
+           Ke = Pe(349),
+           ke = Pe(1802),
+           ie = Pe(1203),
+ ... (32365 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/107.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/107.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa)

#### 1. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L4-L183` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/107.js#L4) · [Before (L4-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/107.js#L4-L183)

```diff
-   38729: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Dx,
-       e: () => Jx,
-       h: () => Sx,
-       k: () => tx,
-       m: () => Tx
-     });
-     var rx = Ox(737),
-       Kx = Ox(2098),
-       hx = Ox(5964);
-     class cx {
-       constructor(xx, Hx) {
-         this.width = xx, this.ji = Hx, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(xx * Hx)
-       }
-       push(xx) {
- ... (164 more removed lines; see GitHub link above)
+   5899: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L185-L412` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/107.js#L6) · [Before (L185-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/107.js#L185-L412)

```diff
-       LOOK_DEBUG_HEADER: () => Dx,
-       endLookDebugTake: () => Ax,
-       noteLookDroppedCopy: () => fx,
-       saveLookCapture: () => Tx,
-       startLookDebug: () => Nx
-     });
-     var rx = Ox(5964),
-       Kx = Ox(4160),
-       hx = Ox(2282);
-     const cx = new Map(Object.entries(rx.j).map((xx => {
-       let [Hx, Ox] = xx;
-       return [Ox, Hx]
-     })));
- 
-     function Jx(xx) {
-       return (0, hx.A)(xx).toFixed(1)
- ... (212 more removed lines; see GitHub link above)
+       default: () => Be
```

#### 3. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L414-L945` → after: `L8-L4542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L8-L4542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/107.js#L8-L4542) · [Before (L414-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/107.js#L414-L945)

```diff
-     const rx = 32,
-       Kx = 33.333333333333336,
-       hx = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (516 more removed lines; see GitHub link above)
+     const Be = String.raw`export interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4519 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/108.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/108.js` (426 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141)

#### 1. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2)

```diff
- export const ids = [108, 717];
+ export const ids = [108, 261];
```

#### 2. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4-L23` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L4) · [Before (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L4-L23)

```diff
-   54862: (xx, Hx, Ox) => {
-     async function rx(xx, Hx) {
-       const [{
-         clientSideServerUrls: rx
-       }, {
-         postJsonWithMetricsCookiesAndJsonResponse: Kx
-       }, {
-         gameBridge: hx
-       }] = await Promise.all([Promise.resolve().then((() => Ox(1373))), Promise.resolve().then((() => Ox(1294))), Promise.resolve().then((() => Ox(2318)))]), cx = hx.latest("connectedGame").websocketUrl;
-       if (!cx) throw new Error("AI Helper: not connected to a game server");
-       const Jx = `${rx.getHttpUrlFromWebSocketUrl(cx)}${xx}`;
-       return await Kx(Jx, Hx, {
-         retries: 0
-       })
-     }
-     Ox.r(Hx), Ox.d(Hx, {
- ... (4 more removed lines; see GitHub link above)
+   39072: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L25-L49` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L6-L7) · [Before (L25-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L25-L49)

```diff
-       d: () => Kx
-     });
-     var rx = Ox(1484);
- 
-     function Kx(xx) {
-       let {
-         href: Hx,
-         children: Ox
-       } = xx;
-       return (0, rx.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: Hx,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [Ox, " ", (0, rx.jsx)("span", {
-           "aria-hidden": "true",
- ... (9 more removed lines; see GitHub link above)
+       e: () => ce,
+       i: () => ze
```

#### 4. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L51-L52` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L9-L11) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L51-L52)

```diff
-     var rx = Ox(64),
-       Kx = Ox(1271),
+     var Be = Pe(59),
+       fe = Pe(2269),
+       Ee = Pe(39078),
```

#### 5. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L54-L108` → after: `L13-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L13-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L13-L44) · [Before (L54-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L54-L108)

```diff
-       cx = Ox(1484);
- 
-     function Jx(xx) {
-       let {
-         title: Hx,
-         children: Ox,
-         isCalm: Kx = !1,
-         isElsewhere: Jx = !1,
-         defaultOpen: tx = !1,
-         isOpen: Sx,
-         onToggle: Dx,
-         className: ox
-       } = xx;
-       const [ix, Xx] = (0, rx.useState)(tx), Ix = null !== Sx && void 0 !== Sx ? Sx : ix;
-       return (0, cx.jsxs)("div", {
-         className: hx()("WorldCodeAiLog", Kx && "WorldCodeAiLog-calm", Jx && "WorldCodeAiLog-elsewhere", Ix && "WorldCodeAiLog-open", ox),
- ... (39 more removed lines; see GitHub link above)
+       Qe = Pe(5533),
+       Fe = Pe(2242),
+       ge = Pe(1697),
+       Ue = Pe(105),
+       Ke = Pe(126),
+       ke = Pe(349),
+       ie = Pe(1251),
+       de = Pe.n(ie),
+       me = Pe(24),
+       Oe = Pe(1585),
+       Re = Pe(1901),
+       ue = Pe(2034),
+       Ze = Pe(1955),
+       Se = Pe(2348),
+       re = Pe(1661),
+       Ie = Pe(2442),
+ ... (16 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L110-L150` → after: `L46-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L46-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L46-L52) · [Before (L110-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L110-L150)

```diff
-       if ("https:" !== Ox.protocol && "http:" !== Ox.protocol || Ox.host !== Tx && Ox.host !== `www.${Tx}`) return null;
-       const rx = Ox.pathname.toLowerCase();
-       return Px(rx) || null !== (0, Ax.C)(rx) ? rx : (0, Ax.B)(rx)
-     }
- 
-     function Px(xx) {
-       return xx === Ax.i || xx === Ax.n
-     }
- 
-     function zx(xx) {
-       const Hx = ax(xx);
-       return null === Hx ? xx : `${Nx.d}${Hx}`
-     }
-     var Wx = Ox(224),
-       Yx = Ox(54795),
-       Fx = Ox.n(Yx);
- ... (25 more removed lines; see GitHub link above)
+       keyboardUp() {
+         if (!this.saved) {
+           this.saved = {
+             x: window.scrollX,
+             y: window.scrollY,
+             viewportTop: window.visualViewport.offsetTop,
+             viewportLeft: window.visualViewport.offsetLeft
```

#### 7. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L152-L156` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L54-L57) · [Before (L152-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L152-L156)

```diff
-           const Ox = xx[Kx + Hx.length - 1];
-           rx = {
-             from: xx[Kx].from,
-             to: Ox.from + Ox.text.length
-           }
+           for (const ee of le) window.addEventListener(ee, this.countTouches, {
+             capture: !0,
+             passive: !0
+           })
```

#### 8. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L159-L186` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L61-L62) · [Before (L159-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L159-L186)

```diff
-       return rx ? {
-         ...rx,
-         isOnly: !0
-       } : null
-     }
- 
-     function bx(xx, Hx) {
-       if ("" === Hx.trim()) return null;
-       const Ox = ux(xx),
-         rx = function(xx) {
-           return xx.split("\n").map((xx => xx.trim())).filter(((xx, Hx, Ox) => "" !== xx || Hx > 0 && Hx < Ox.length - 1))
-         }(Hx),
-         Kx = Gx(Ox, rx, (xx => xx.trim()));
-       if (null !== Kx) return {
-         from: Kx.from,
-         to: Kx.to,
- ... (12 more removed lines; see GitHub link above)
+       keyboardDown() {
+         this.putBack()
```

#### 9. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L188-L196` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L64-L65) · [Before (L188-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L188-L196)

```diff
-       const Jx = xx.indexOf(Hx);
-       if (-1 !== Jx) {
-         var tx, Sx, Dx;
-         const Ox = /\w/.test(Hx[0]) && /\w/.test(null !== (tx = xx[Jx - 1]) && void 0 !== tx ? tx : "") || /\w/.test(null !== (Sx = Hx.at(-1)) && void 0 !== Sx ? Sx : "") && /\w/.test(null !== (Dx = xx[Jx + Hx.length]) && void 0 !== Dx ? Dx : "");
-         return {
-           from: Jx,
-           to: Jx + Hx.length,
-           isLoose: Ox || -1 !== xx.indexOf(Hx, Jx + 1)
-         }
+       keyboardSettled() {
+         this.saved && (this.settled = !0, this.putBack())
```

#### 10. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L198-L203` → after: `L67-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L67-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L67-L82) · [Before (L198-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L198-L203)

```diff
-       const ox = Hx.split("\n").map(dx).filter(Boolean),
-         ix = Gx(Ox.filter((xx => "" !== dx(xx.text))), ox, dx);
-       return null === ix ? null : {
-         from: ix.from,
-         to: ix.to,
-         isLoose: !0
+       putBack() {
+         if (!this.saved) return;
+         if (this.touchesDown > 0) return void(this.due = !0);
+         this.due = !1;
+         const {
+           x: ee,
+           y: Me,
+           viewportTop: Pe,
+           viewportLeft: Be
+         } = this.saved, fe = window.visualViewport;
+         if (window.scrollX === ee && window.scrollY === Me && fe.offsetTop === Pe && fe.offsetLeft === Be || window.scrollTo(ee, Me), this.settled) {
+           this.saved = null, this.settled = !1;
+           for (const ee of le) window.removeEventListener(ee, this.countTouches, {
+             capture: !0
+           })
+         }
```

#### 11. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L205` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L84-L93) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L205)

```diff
-     }
+     };
+     Je.e.onRelease((() => {
+       Ge.keyboardSettled()
+     }));
+     var Ve = Pe(10232),
+       ye = Pe(10224),
+       Le = Pe(861),
+       Ce = Pe(1456);
+     const We = 8,
+       Ye = 256;
```

#### 12. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L207-L209` → after: `L95-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L95-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L95-L189) · [Before (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L207-L209)

```diff
-     function Mx(xx) {
-       var Hx, Ox;
-       return null !== (Hx = null === (Ox = /^[ \t]*/.exec(xx)) || void 0 === Ox ? void 0 : Ox[0]) && void 0 !== Hx ? Hx : ""
+     function Te() {
+       const {
+         t: ee
+       } = (0, oe.A)(), [Me, Pe] = (0, Be.useState)(!1), [fe, Ee] = (0, Be.useState)(0), [Ne, Qe] = (0, Be.useState)(null), Fe = (0, Be.useRef)(null), ge = (0, Be.useRef)(null), Ue = (0, Ve.u)();
+       (0, Be.useEffect)((() => {
+         if (!Me) return;
+         const ee = ee => {
+           var Me;
+           ee.target instanceof Node && null !== (Me = Fe.current) && void 0 !== Me && Me.contains(ee.target) || Pe(!1)
+         };
+         return document.addEventListener("pointerdown", ee, {
+           capture: !0,
+           passive: !0
+         }), () => {
+           document.removeEventListener("pointerdown", ee, {
+             capture: !0
+ ... (79 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L212-L233` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L195-L196) · [Before (L212-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L212-L233)

```diff
-     function Qx(xx, Hx, Ox, rx) {
-       if (Hx.from > 0 && "\n" !== xx[Hx.from - 1]) return rx;
-       const Kx = xx.slice(Hx.from, Hx.to).split("\n").filter((xx => "" !== xx.trim())),
-         hx = Ox.split("\n").filter((xx => "" !== xx.trim()));
-       if (0 === Kx.length || 0 === hx.length) return rx;
-       const cx = Mx(Kx[0]),
-         Jx = Mx(hx[0]);
-       if (cx === Jx) return rx;
-       const tx = hx.length > 1 && hx.length === Kx.length && hx.slice(1).every(((xx, Hx) => Mx(xx) === Mx(Kx[Hx + 1]))),
-         Sx = rx.split("\n"),
-         Dx = Sx.findIndex((xx => "" !== xx.trim()));
-       if (-1 === Dx || Mx(Sx[Dx]) === cx) return rx;
-       let ox = !1;
-       return Sx.map(((xx, Hx) => {
-         var Ox, rx;
-         const Kx = ox;
- ... (6 more removed lines; see GitHub link above)
+     function ze() {
+       return qe || (0, ue.isTextEntry)(document.activeElement)
```

#### 14. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L236-L256` → after: `L199-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L199-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L199-L206) · [Before (L236-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L236-L256)

```diff
-     function mx(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-       const rx = new Map;
-       for (const Jx of xx.split("\n")) {
-         const xx = Jx.trim(),
-           Hx = xx.replace(/;$/, "");
-         "" === Hx || xx.endsWith(";") || rx.has(Hx) || rx.set(Hx, xx)
-       }
-       const Kx = Hx.split("\n");
-       let hx = !1;
-       const cx = Kx.map(((xx, Hx) => {
-         var cx, Jx, tx;
-         const Sx = hx;
-         (null !== (cx = null === (Jx = xx.replace(/\\`/g, "").match(/`/g)) || void 0 === Jx ? void 0 : Jx.length) && void 0 !== cx ? cx : 0) % 2 === 1 && (hx = !hx);
-         const Dx = xx.trim(),
-           ox = rx.get(Dx.replace(/;$/, ""));
- ... (5 more removed lines; see GitHub link above)
+     function pe() {
+       var ee, Me;
+       (0, Ie.e)();
+       const Pe = null !== (ee = null === (Me = (0, re.f)()) || void 0 === Me ? void 0 : Me.getBoundButton("keyboardChannel")) && void 0 !== ee ? ee : null;
+       return Pe ? (0, Ce.jsx)(Se.c, {
+         className: "ChatInputChannelGlyph",
+         glyph: Pe
+       }) : null
```

#### 15. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L259` → after: `L209-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L209-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L209-L218) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L259)

```diff
-     function sx(xx) {
+     function ce() {
+       const {
+         t: ee
+       } = (0, oe.A)(), {
+         isTouchScreen: Me
+       } = (0, me.o)(["isTouchScreen"]), Pe = (0, De.u)(), [Ee, ie] = (0, Be.useState)(!1), Se = (0, Be.useRef)(Ee), re = (0, Be.useRef)(null), {
+         messages: Ie,
+         reportedPlayers: le,
+         channel: Ve
+       } = (0, be.p)(), ye = (0, Be.useRef)(0), Le = (0, Be.useRef)(""), We = (0, Be.useRef)(null);
```

#### 16. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L261-L262` → after: `L220-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L220-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L220-L249) · [Before (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L261-L262)

```diff
-       return null !== (Hx = xx.split("\n").find((xx => "" !== xx.trim()))) && void 0 !== Hx ? Hx : ""
-     }
+       Ye = We, (0, Be.useEffect)((() => {
+         if (!(0, Ue.isIOS)()) return;
+         const ee = Ye.current;
+         let Me = null;
+         const Pe = Pe => {
+             const Be = Pe.changedTouches[0];
+             Me = "none" === getComputedStyle(ee).pointerEvents ? {
+               id: Be.identifier,
+               y: Be.clientY
+             } : null
+           },
+           Be = Pe => {
+             const Be = Me,
+               fe = Be && (0, we.c)(Pe.changedTouches, Be.id);
+             fe && (Pe.preventDefault(), ee.scrollBy({
+               top: Be.y - fe.clientY,
+ ... (14 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L264-L268` → after: `L251-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L251-L252) · [Before (L264-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L264-L268)

```diff
-     function nx(xx, Hx) {
-       const Ox = new Map;
-       for (const cx of xx) {
-         var rx;
-         Ox.set(cx, (null !== (rx = Ox.get(cx)) && void 0 !== rx ? rx : 0) + 1)
+       function QM() {
+         Se.current = !1, ie(!1), BM.current.blur()
```

#### 18. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L270-L274` → after: `L254-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L254-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L254-L256) · [Before (L270-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L270-L274)

```diff
-       let Kx = 0;
-       for (const cx of Hx) {
-         var hx;
-         const xx = null !== (hx = Ox.get(cx)) && void 0 !== hx ? hx : 0;
-         xx > 0 && (Ox.set(cx, xx - 1), Kx++)
+ 
+       function FM(ee) {
+         te.current = ee, ce(ee)
```

#### 19. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L279-L284` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L259-L261) · [Before (L279-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L279-L284)

```diff
-     function lx(xx) {
-       return {
-         text: xx,
-         pieces: Array.from({
-           length: xx.length - 1
-         }, ((Hx, Ox) => xx.slice(Ox, Ox + 2)))
+       function gM() {
+         const ee = BM.current.value;
+         BM.current.value = "", UM(ee)
```

#### 20. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L288-L302` → after: `L264-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L264-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L264-L265) · [Before (L288-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L288-L302)

```diff
-     function ex(xx, Hx) {
-       const Ox = Hx.split("\n").map(dx).filter(Boolean),
-         rx = ux(xx).filter((xx => "" !== dx(xx.text)));
-       if (0 === Ox.length || 0 === rx.length) return null;
-       const Kx = Math.min(Ox.length, rx.length),
-         hx = Ox.map(lx),
-         cx = rx.map((xx => lx(dx(xx.text))));
-       let Jx = null;
-       for (let ox = 0; ox + Kx <= rx.length; ox++) {
-         let xx = 0;
-         for (let Hx = 0; Hx < Kx; Hx++) xx += (tx = cx[ox + Hx], Sx = hx[Hx], tx.text === Sx.text ? 1 : 0 === tx.pieces.length || 0 === Sx.pieces.length ? 0 : 2 * nx(tx.pieces, Sx.pieces) / (tx.pieces.length + Sx.pieces.length));
-         xx /= Ox.length, (null === Jx || xx > Jx.score) && (Jx = {
-           start: ox,
-           score: xx
-         })
+       function UM(ee) {
+         (0, be.n)(ee), ye.current = 0, FM(!1)
```

#### 21. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L304-L310` → after: `L267-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L267-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L267-L273) · [Before (L304-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L304-L310)

```diff
-       var tx, Sx;
-       if (null === Jx || Jx.score < .5) return null;
-       const Dx = rx.slice(Jx.start, Jx.start + Kx);
-       return {
-         line: Dx[0].index + 1,
-         lastLine: Dx[Dx.length - 1].index + 1,
-         text: Dx.map((xx => xx.text.trim())).join("\n")
+ 
+       function KM(ee, Me) {
+         0 === ye.current && (Le.current = BM.current.value);
+         const Pe = (0, be.l)(ye.current + ee, Me);
+         ye.current = Pe.stepsBack, BM.current.value = 0 === Pe.stepsBack ? Le.current : Pe.text, setTimeout((() => {
+           BM.current && BM.current.setSelectionRange(-1, -1)
+         }), 0)
```

#### 22. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L314-L315` → after: `L276-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L276-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L276-L478) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L314-L315)

```diff
-     function px(xx) {
-       return Fx().isFunctionExpression(xx) || Fx().isArrowFunction(xx)
+       function kM() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         We.current && (!ee && te.current || (We.current.scrollTop = 1e5))
+       }
+       return (0, Qe.b)(!0, Ee, "ChatComponent", !0), (0, Be.useEffect)((() => (qe = Ee, () => {
+           qe = !1
+         })), [Ee]), (0, ge.h)("appManagerUpdated|openEverythingMenuName", (() => {
+           (0, Re.v)() && ie(!1)
+         })), (0, Be.useEffect)((() => {
+           BM.current.addEventListener("blur", (ee => {
+             if (null === BM.current) return;
+             Array.from(document.querySelectorAll(":hover")).some((ee => ee.classList.contains("ChatInputChannel") || ee.classList.contains("ChatMsgSelectWrapper"))) || ((0, Ue.isMobile)() && Se.current && "" !== BM.current.value && EM.current(), ie(!1))
+           }));
+           const ee = ee => {
+             re.current.contains(ee.target) || (0, Ze.m)(ee.target) || ie(!1)
+           };
+ ... (187 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L319-L329` → after: `L509-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L509-L511) · [Before (L319-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L319-L329)

```diff
-       return Fx().isExpressionStatement(xx) && Fx().isBinaryExpression(xx.expression) && Fx().isPropertyAccessExpression(xx.expression.left) && ! function(xx) {
-         return Fx().isIdentifier(xx) && ("globalThis" === xx.text || "window" === xx.text || "self" === xx.text)
-       }(xx.expression.left.expression)
-     }
- 
-     function Rx(xx, Hx, Ox) {
-       let rx = Ox;
-       for (const hx of (null !== (Kx = Fx().getLeadingCommentRanges(xx, Hx.getFullStart())) && void 0 !== Kx ? Kx : []).reverse()) {
-         var Kx;
-         if (/\n[^\S\n]*\n/.test(xx.slice(hx.end, rx))) break;
-         rx = hx.pos
+       for (let Pe = ee.length - 1; Pe >= 0; Pe--) {
+         const Be = "string" === typeof(Me = ee[Pe]) ? Me : "str" in Me && "string" === typeof Me.str ? Me.str : "";
+         if ("" !== Be.trim()) return Be
```

#### 24. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L331` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L513-L514) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L331)

```diff
-       return rx
+       var Me;
+       return ""
```

#### 25. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L335-L337` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L518-L520) · [Before (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L335-L337)

```diff
-       var Hx;
-       const {
-         parseDiagnostics: Ox
+       let {
+         messages: Me,
+         reportedPlayers: Pe
```

#### 26. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L339` → after: `L522-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L522-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L522-L527) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L339)

```diff
-       return (null !== (Hx = null === Ox || void 0 === Ox ? void 0 : Ox.length) && void 0 !== Hx ? Hx : 0) > 0
+       return (0, De.jsx)(De.Fragment, {
+         children: Me.map((ee => (0, De.jsx)(ne, {
+           message: ee,
+           reportedPlayers: Pe
+         }, ee.clientChatMsgId)))
+       })
```

#### 27. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L341-L355` → after: `L529-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L529-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L529-L624) · [Before (L341-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L341-L355)

```diff
- 
-     function qx(xx) {
-       const Hx = Fx().createSourceFile("worldCode.js", xx, Fx().ScriptTarget.Latest, !1, Fx().ScriptKind.JS),
-         Ox = [],
-         rx = (Kx, hx) => {
-           const cx = function(xx) {
-             var Hx, Ox;
-             if (Fx().isFunctionDeclaration(xx)) return null !== (Hx = null === (Ox = xx.name) || void 0 === Ox ? void 0 : Ox.text) && void 0 !== Hx ? Hx : null;
-             if (Fx().isVariableStatement(xx) && 1 === xx.declarationList.declarations.length) {
-               const Hx = xx.declarationList.declarations[0];
-               return Fx().isIdentifier(Hx.name) && Hx.initializer && px(Hx.initializer) ? Hx.name.text : null
-             }
-             if (Fx().isExpressionStatement(xx) && Fx().isBinaryExpression(xx.expression) && xx.expression.operatorToken.kind === Fx().SyntaxKind.EqualsToken && px(xx.expression.right)) {
-               const Hx = xx.expression.left;
-               return Fx().isIdentifier(Hx) ? Hx.text : Fx().isPropertyAccessExpression(Hx) ? Hx.name.text : null
+     const ne = (0, Be.memo)((function(ee) {
+       var Me;
+       let {
+         message: Pe,
+         reportedPlayers: fe
+       } = ee;
+       const ve = (0, Be.useRef)(null),
+         [ne] = (0, Be.useState)(re.d),
+         {
+           author: Ae
+         } = Pe,
+         ae = null === Ae || void 0 === Ae ? void 0 : Ae.id,
+         oe = null !== (Me = null === Ae || void 0 === Ae ? void 0 : Ae.name) && void 0 !== Me ? Me : void 0,
+         we = (0, Ue.b)(oe),
+         Je = null !== Ae && void 0 !== Ae && Ae.profileEffect ? de.f[Ae.profileEffect] : void 0,
+         Xe = null !== Ae && !Ae.local,
+ ... (80 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L357-L379` → after: `L626-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L626-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L626-L656) · [Before (L357-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L357-L379)

```diff
-             return null
-           }(Kx);
-           if (null !== cx) {
-             const rx = Kx.getStart(Hx);
-             Ox.push({
-               name: cx,
-               from: rx,
-               to: Kx.getEnd(),
-               commentFrom: Rx(xx, Kx, rx),
-               topLevel: hx,
-               isProperty: Ex(Kx)
-             })
-           }
-           Fx().forEachChild(Kx, (xx => {
-             rx(xx, !1)
-           }))
- ... (7 more removed lines; see GitHub link above)
+           })), ...Ye, {
+             icon: "user-plus",
+             text: "socialBar:sendFriendRequest",
+             onPointerDown: ee => {
+               (0, Fe.n)(oe, "chat")
+             },
+             analyticsClick: {
+               id: "social.add_friend",
+               value: "chat"
+             },
+             show: Ge && "blocked" !== ye
+           }]
+         }), (0, De.jsx)(ke.e, {
+           text: Pe.content,
+           friendBadgeFor: we ? oe : void 0
+         }, Pe.clientChatMsgId)]
+ ... (15 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L381-L382` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L658-L659) · [Before (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L381-L382)

```diff
-     function Lx(xx) {
-       return qx(xx).functions
+     function Ue() {
+       return window.matchMedia("(max-width: 900px)").matches
```

#### 30. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L422-L423` → after: `L664-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L664-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L664-L669) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L422-L423)

```diff
-         functions: hx,
-         hasErrors: cx
+         side: Me,
+         defaultSize: Pe,
+         covers: fe,
+         onClose: Ue,
+         className: Ke,
+         children: ke
```

#### 31. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L425-L428` → after: `L671-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L671-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L671-L731) · [Before (L425-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L425-L428)

```diff
-       const Jx = hx.some((xx => xx.from > Ox.from && xx.to <= Ox.to && !rx.some((Hx => Hx.name === xx.name))));
-       if (cx && Jx) return null;
-       const tx = /^\s*(?:\/\/|\/\*)/.test(Kx) ? Ox.commentFrom : Ox.from;
-       return xx.slice(0, tx) + mx(xx.slice(tx, Ox.to), Kx.trim(), sx(xx.slice(Ox.to))) + xx.slice(Ox.to)
+       const ie = (0, Be.useRef)(null),
+         [de, me] = (0, Be.useState)(null),
+         [Oe, Re] = (0, Be.useState)(Pe);
+       Oe !== Pe && (Re(Pe), me(null));
+       const ue = (0, Be.useRef)(null),
+         Ze = "top" === Me || "bottom" === Me,
+         Se = ee => Ze ? ee.clientY : ee.clientX,
+         re = () => {
+           ue.current = null
+         };
+       return (0, Qe.jsxs)("div", {
+         ref: ie,
+         className: Ee()("ResizableSidePanel", Me && `ResizableSidePanel-${Me}`, Ke, {
+           Covers: "always" === fe,
+           CoversWhenNarrow: "narrow" === fe,
+           Dragged: null !== de
+ ... (45 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L430-L452` → after: `L733-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L733-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L733-L763) · [Before (L430-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L430-L452)

```diff
- 
-     function yx(xx, Hx, Ox, rx, Kx) {
-       const hx = rx.trim();
-       if (hx.includes("\n") || !hx.endsWith("{")) return null;
-       const cx = qx(xx),
-         Jx = cx.functions.find((rx => rx.topLevel && vx(xx, rx.from) <= Hx && Ox < rx.to && !xx.slice(rx.from, Ox).includes("\n"))),
-         tx = qx(Kx),
-         Sx = tx.functions.filter((xx => xx.topLevel)),
-         Dx = !tx.hasErrors && (1 === Sx.length || Sx.some((xx => xx.name === (null === Jx || void 0 === Jx ? void 0 : Jx.name)))),
-         ox = 1 === Sx.length && Sx[0].name !== (null === Jx || void 0 === Jx ? void 0 : Jx.name) ? Sx[0].name : void 0,
-         ix = void 0 === ox ? void 0 : cx.functions.find((xx => xx.topLevel && xx.name === ox));
-       return Jx && Dx ? kx(xx, cx, null !== ix && void 0 !== ix ? ix : Jx, tx.functions, Kx) : function(xx, Hx, Ox, rx, Kx) {
-         const hx = Fx().createSourceFile("worldCode.js", xx, Fx().ScriptTarget.Latest, !0, Fx().ScriptKind.JS),
-           cx = hx.statements.find((rx => {
-             const Kx = rx.getStart(hx);
-             return vx(xx, Kx) <= Hx && Ox < rx.getEnd() && !xx.slice(Kx, Ox).includes("\n")
- ... (7 more removed lines; see GitHub link above)
+   },
+   39333: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Fe,
+       h: () => Qe,
+       l: () => Ne
+     });
+     var Be = Pe(39340),
+       fe = Pe(39347),
+       Ee = Pe(1456);
+     const Ne = new Be.e("aiHelperMistralSafetyCheck"),
+       Qe = new fe.e((() => {
+         Ne.set(!0)
+       }), {
+         title: "aiHelperSafetyCheck:title",
+         confirmText: "aiHelperSafetyCheck:turnOn",
+ ... (15 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L454-L458` → after: `L765-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L765-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L765-L805) · [Before (L454-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L454-L458)

```diff
- 
-     function vx(xx, Hx) {
-       let Ox = Hx;
-       for (; Ox > 0 && (" " === xx[Ox - 1] || "\t" === xx[Ox - 1]);) Ox--;
-       return 0 === Ox || "\n" === xx[Ox - 1] ? Ox : Hx
+   },
+   39347: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => fe
+     });
+     var Be = Pe(39313);
+     class fe {
+       constructor(ee, Me) {
+         this.accept = ee, this.popup = Me, this.isAsking = !1, this.closePopup = null
+       }
+       async ask() {
+         if (this.isAsking) return !1;
+         this.isAsking = !0;
+         try {
+           var ee, Me;
+           const [{
+ ... (25 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L462-L465` → after: `L820-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L820-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L820-L826) · [Before (L462-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L462-L465)

```diff
-       const rx = Hx.trim().toLowerCase();
-       if ("" !== xx.trim() && ("top" === rx || "start" === rx)) return `${Ox.trim()}\n\n${xx.replace(/^\s+/,"")}`;
-       const Kx = "end" === rx ? void 0 : wx(Lx(xx), Vx(Hx));
-       return Kx ? `${xx.slice(0,Kx.to)}\n\n${Ox.trim()}${xx.slice(Kx.to)}` : Bx(xx, Ox)
+       return {
+         key: ee,
+         label: `Code block at ${Me.join(", ")}`,
+         codeBlock: !0,
+         pos: Me,
+         canChangePos: Pe
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L469` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L840) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L469)

```diff
-       return [...new Set(Lx(xx).filter((xx => xx.topLevel)).map((xx => xx.name)))]
+       return ee.trim().toLowerCase().startsWith(fe.toLowerCase())
```

#### 36. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L475-L479` → after: `L844-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L844-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L844-L897) · [Before (L475-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L475-L479)

```diff
-       let Hx = xx.replace(/\s+/g, " ").trim();
-       if ("" === Hx || rH.test(Hx)) return null;
-       if (Hx.length > OH) {
-         const xx = Hx.slice(0, OH);
-         Hx = `${xx.slice(0,Math.max(xx.lastIndexOf(" "),60)).trimEnd()}\u2026`
+       return ee.trim().slice(fe.length).replace(/^\.?\//, "")
+     }
+   },
+   39340: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Fe,
+       h: () => Ue
+     });
+     var Be = Pe(59),
+       fe = Pe(26),
+       Ee = Pe(36);
+     let Ne = null;
+     async function Qe() {
+       var ee, Me;
+       return Ne ??= Promise.resolve().then((() => Pe(1276))).then((ee => ee.userContextManager)), null !== (ee = null === (Me = (await Ne).peekCurrentUserContextOwner()) || void 0 === Me ? void 0 : Me.whamm) && void 0 !== ee ? ee : null
+     }
+ ... (38 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L486-L488` → after: `L902-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L902-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L902-L905) · [Before (L486-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L486-L488)

```diff
-       var Hx, Ox;
-       const rx = null === (Hx = /\(([^)]*)\)/.exec(xx)) || void 0 === Hx || null === (Ox = Hx[1].split(",")[1]) || void 0 === Ox ? void 0 : Ox.trim();
-       return rx && /^[A-Za-z_$][\w$]*$/.test(rx) ? [...xx.matchAll(/\b([A-Za-z_$][\w$]*)\s*\(([^()]*)\)/g)].flatMap((xx => xx[2].split(",").some((xx => xx.trim() === rx)) ? [xx[1]] : [])) : []
+       return {
+         answer: ee.get(),
+         hasPlayer: null !== ee.getPlayer()
+       }
```

#### 38. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L491-L513` → after: `L908-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L908-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L908-L944) · [Before (L491-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L491-L513)

```diff
-     function JH(xx, Hx) {
-       const Ox = new Set,
-         rx = new Set,
-         Kx = new Set,
-         hx = Object.values(xx).map((xx => {
-           const Hx = Lx(xx),
-             Ox = Hx.filter((xx => "playerCommand" === xx.name)).map((Hx => xx.slice(Hx.from, Hx.to)));
-           return {
-             text: xx,
-             found: Hx,
-             own: Ox
-           }
-         })),
-         cx = new Set(hx.flatMap((xx => {
-           let {
-             own: Hx
- ... (7 more removed lines; see GitHub link above)
+     function Ue(ee) {
+       const [Me, Pe] = (0, Be.useState)((() => ge(ee)));
+       return (0, Be.useEffect)((() => {
+         const Me = ee.subscribe((() => {
+           Pe(ge(ee))
+         }));
+         return ee.refresh(), Me
+       }), [ee]), Me
+     }
+   },
+   39352: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Ne,
+       f: () => ge,
+       j: () => Ue,
+       n: () => Fe,
+ ... (21 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L567` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L950) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L567)

```diff
-       return Array.isArray(xx) && xx.every((xx => "string" === typeof xx))
+       return "boolean" === typeof ee ? ee : null
```

#### 40. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L569-L570` → after: `L952-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L952-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L952-L954) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L569-L570)

```diff
-     const oH = /\b(?:game|minigame|tycoon|rpg|simulator|obby|shop|store|upgrades?|levels?|rounds?|teams?|quests?|leaderboards?|lobby|economy|inventory|bosse?s?|waves?|missions?)\b/gi,
-       iH = /,|\band\b|\bthen\b|\bplus\b|\bwith\b|\balso\b/gi;
+     const Fe = new Ne("codeEditorLightMode", !1, Qe),
+       ge = new Ne("codeEditorAiHints", !0, Qe),
+       Ue = new Ne("codeEditorAiKeySafetyCheck", !0, Qe, Ee.featureFlags.isOwnTopLevelSite);
```

#### 41. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L573-L577` → after: `L957-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L957-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L957-L961) · [Before (L573-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L573-L577)

```diff
-       var Hx, Ox;
-       const rx = xx.trim().split(/\s+/).length,
-         Kx = new Set((null !== (Hx = xx.match(oH)) && void 0 !== Hx ? Hx : []).map((xx => xx.toLowerCase().replace(/s$/, "")))).size,
-         hx = (null !== (Ox = xx.match(iH)) && void 0 !== Ox ? Ox : []).length;
-       return Kx >= 2 && hx >= 2 || rx >= 30 && hx >= 3
+       const [Me, Pe] = (0, Be.useState)(ee.get);
+       return (0, Be.useEffect)((() => {
+         const Me = ee.subscribe(Pe);
+         return Pe(ee.get()), Me
+       }), [ee]), [Me, ee.set]
```

#### 42. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L580-L582` → after: `L980-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L980-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L980-L989) · [Before (L580-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L580-L582)

```diff
-     function IH(xx) {
-       const Hx = xx.split(/\n|\|/).map((xx => xx.replace(/^\s*(?:[-*\u2022]|\d+[.)]|step\s*\d+[:.)]?)\s*/i, "").replace(/\s+/g, " ").trim())).filter((xx => "" !== xx)).slice(0, 5).map((xx => xx.length > 90 ? `${xx.slice(0,89).trimEnd()}\u2026` : xx));
-       return Hx.length >= 2 ? Hx : []
+     function Qe(ee, Me, Pe) {
+       ee ? Pe(!0) : Be.NotificationProvider.showPromptPopup({
+         title: Me,
+         confirmText: "general:yes",
+         destructive: !0,
+         cancelText: "general:no",
+         middleScreenPopupContainerClassName: Ne.c
+       }).getResult().then((ee => {
+         !0 === ee && Pe(!1)
+       }))
```

#### 43. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L587` → after: `L993-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L993-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L993-L995) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L587)

```diff
-       return xx.replace(/^on/, "").replace(/^player/i, "").toLowerCase()
+       Qe(ee, "aiHelperSafetyCheck:offWarning", (ee => {
+         fe.l.set(ee)
+       }))
```

#### 44. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L591-L594` → after: `L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L999) · [Before (L591-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L591-L594)

```diff
-       const Hx = new Set;
-       for (const Ox of xx.matchAll(/^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/gm)) Hx.add(Ox[1]);
-       for (const Ox of xx.matchAll(/^([A-Za-z_$][\w$]*)\s*=\s*(?:async\s+)?(?:function\b|\([^)]*\)\s*=>|[A-Za-z_$][\w$]*\s*=>)/gm)) Hx.add(Ox[1]);
-       return [...Hx]
+       Qe(ee, "codeEditorAiKeySafetyCheck:offWarning", Ee.j.set)
```

#### 45. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L598-L616` → after: `L1028-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1028-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1028-L1060) · [Before (L598-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L598-L616)

```diff
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-       const rx = new Set(Hx),
-         Kx = new Map;
-       for (const ox of Hx) {
-         var hx;
-         const xx = NH(ox);
-         Kx.set(xx, [...null !== (hx = Kx.get(xx)) && void 0 !== hx ? hx : [], ox])
-       }
-       const cx = AH(xx),
-         Jx = new Set(AH(Ox)),
-         tx = [];
-       let Sx = xx;
-       for (const ox of cx) {
-         var Dx;
-         if (rx.has(ox) || Jx.has(ox) || !/^(on|player)[A-Z]/.test(ox)) continue;
-         const xx = null !== (Dx = Kx.get(NH(ox))) && void 0 !== Dx ? Dx : [];
- ... (3 more removed lines; see GitHub link above)
+       return `${ee}::${Me}`
+     }
+     const ge = new Set(["node_modules", ".git"]);
+ 
+     function Ue() {
+       return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
+     }
+ 
+     function Ke() {
+       return new Promise(((ee, Me) => {
+         const Pe = indexedDB.open(Ee, 1);
+         Pe.onupgradeneeded = () => {
+           const ee = Pe.result;
+           ee.objectStoreNames.contains(Ne) || ee.createObjectStore(Ne)
+         }, Pe.onsuccess = () => {
+           ee(Pe.result)
+ ... (17 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L618-L621` → after: `L1062-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1062-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1062-L1063) · [Before (L618-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L618-L621)

```diff
-       }
-       return {
-         code: Sx,
-         renames: tx
+       } finally {
+         Pe.close()
```

#### 47. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L624-L1105` → after: `L1066-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1066-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1066-L1081) · [Before (L624-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L624-L1105)

```diff
-     const TH = {
-         functions: "api",
-         callbacks: "callback",
-         "client options": "clientOption"
-       },
-       aH = Object.keys(TH).map((xx => `"${xx}"`)).join(", ").replace(/, ([^,]*)$/, " or $1"),
-       PH = {
-         type: "string",
-         description: "A few plain words for the creator on what this change does, under 80 characters"
-       },
-       zH = {
-         readOnlyHint: !0,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       },
- ... (466 more removed lines; see GitHub link above)
+     async function ie(ee) {
+       const Me = await Ke();
+       try {
+         return await new Promise(((Pe, Be) => {
+           const fe = Me.transaction(Ne, "readonly").objectStore(Ne).get(ee);
+           fe.onsuccess = () => {
+             var ee;
+             Pe(null !== (ee = fe.result) && void 0 !== ee ? ee : null)
+           }, fe.onerror = () => {
+             var ee;
+             Be(null !== (ee = fe.error) && void 0 !== ee ? ee : new Error("Failed to load directory handle"))
+           }
+         }))
+       } finally {
+         Me.close()
+       }
```

#### 48. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1107-L1111` → after: `L1083-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1083-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1083-L1097) · [Before (L1107-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1107-L1111)

```diff
- 
-     function FH(xx) {
-       const Hx = WH.find((Hx => Hx.name === xx));
-       if (!Hx) throw new Error(`No AI Helper tool ${xx}`);
-       return Hx
+     async function de(ee) {
+       const Me = await Ke();
+       try {
+         await new Promise(((Pe, Be) => {
+           const fe = Me.transaction(Ne, "readwrite");
+           fe.objectStore(Ne).delete(ee), fe.oncomplete = () => {
+             Pe()
+           }, fe.onerror = () => {
+             var ee;
+             Be(null !== (ee = fe.error) && void 0 !== ee ? ee : new Error("Failed to clear directory handle"))
+           }
+         }))
+       } finally {
+         Me.close()
+       }
```

#### 49. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1113-L1120` → after: `L1099-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1099-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1099-L1103) · [Before (L1113-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1113-L1120)

```diff
-     const uH = WH.map((xx => xx.name)).filter((xx => "plan" !== xx && "remember" !== xx)).join("|"),
-       dH = new RegExp(String.raw`^(?:\s*(?:We(?:'ll|'d| will| need to| should| must| can(?!'t))|Will use|Need to|Simpler:)(?:[^\n.]*\.(?=[A-Z])|[^\n]*(?:\n+|$))|\s*(?:Now,? )?(?:I'll |I will |[Ll]et's |[Ll]et me )?(?:[Ww]rite|[Mm]ake|[Ss]end|[Oo]utput|[Pp]roduce|[Uu]se|[Dd]o|[Cc] … [truncated]
-       GH = [new RegExp(String.raw`(?:^|[^\w"</=.])(?:${uH})\b(?!\s*\()`), /\btool calls?\b|^(?:so,? )?(?:(?:we(?:'ll| will)?|I'll|let's) (?:produce|output|generate)|now (?:produce|output))\b|^The user (?:wants?|wanted|asks?|asked|requests?|requested|says|said)\b/i, /^We (?:need|h … [truncated]
-       bH = /[.!?](?=[ \t]|[A-Z]|$)|\n|$/g;
- 
-     function MH(xx) {
-       const Hx = xx.trim();
-       return GH.some((xx => xx.test(Hx)))
+     async function me(ee) {
+       const Me = {
+         mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
+       };
+       return "granted" === await ee.queryPermission(Me) || "granted" === await ee.requestPermission(Me)
```

#### 50. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1122-L1136` → after: `L1105-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1105-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1105-L1117) · [Before (L1122-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1122-L1136)

```diff
- 
-     function QH(xx, Hx) {
-       const Ox = xx.replace(dH, "");
-       return Hx ? function(xx) {
-         const Hx = xx.indexOf("```"),
-           Ox = -1 === Hx ? xx : xx.slice(0, Hx);
-         let rx = -1,
-           Kx = -1,
-           hx = 0;
-         for (const cx of Ox.matchAll(bH)) {
-           const xx = cx.index + cx[0].length;
-           MH(Ox.slice(hx, xx)) && (rx = -1 === rx ? hx : rx, Kx = xx), hx = xx
-         }
-         return -1 === Kx ? xx : "" !== Ox.slice(Kx).trim() ? xx.slice(Kx).trimStart() : `${xx.slice(0,rx).trimEnd()}\n${xx.slice(Ox.length)}`.trim()
-       }(Ox) : "" !== Ox.trim() ? Ox : xx
+     async function Oe(ee) {
+       if (!Ue()) return null;
+       try {
+         const Me = await window.showDirectoryPicker({
+           mode: "readwrite"
+         });
+         return await ke(ee, Me), Me
+       } catch (Me) {
+         if (function(ee) {
+             return ee instanceof DOMException && "AbortError" === ee.name
+           }(Me)) return null;
+         throw Me
+       }
```

#### 51. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1142-L1145` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1121) · [Before (L1142-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1142-L1145)

```diff
-       const Hx = "string" === typeof xx ? xx.split(/[./:]/).pop() : void 0;
-       return function(xx) {
-         return WH.some((Hx => Hx.name === xx))
-       }(Hx) ? Hx : null
+       return ee.startsWith(".") || ge.has(ee)
```

#### 52. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1148-L1174` → after: `L1124-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1124-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1124-L1138) · [Before (L1148-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1148-L1174)

```diff
-     function lH(xx, Hx) {
-       return Ox => {
-         const rx = [];
-         let Kx;
-         for (const tx of Ox.matchAll(xx)) {
-           var hx;
-           const xx = nH(tx[1]);
-           if (null === xx) continue;
-           const Sx = {};
-           for (const Ox of tx[2].matchAll(Hx)) {
-             var cx, Jx;
-             Sx[null !== (cx = Ox[1]) && void 0 !== cx ? cx : Ox[2]] = null !== (Jx = Ox[3]) && void 0 !== Jx ? Jx : Ox[4]
-           }(null === (hx = Kx) || void 0 === hx ? void 0 : hx.call.name) === xx && "" === Ox.slice(Kx.index + Kx.call.source.length, tx.index).trim() ? rx[rx.length - 1] = {
-             call: {
-               name: xx,
-               args: Sx,
- ... (11 more removed lines; see GitHub link above)
+     function ue(ee) {
+       if (!ee) return !0;
+       const Me = ee.split("/");
+       for (const Pe of Me)
+         if ("" === Pe || "." === Pe || ".." === Pe) return !1;
+       return !0
+     }
+     async function Ze(ee, Me, Pe) {
+       for await (const [Ee, Ne] of ee.entries()) {
+         if ("directory" === Ne.kind) {
+           if (Re(Ee)) continue;
+           const ee = Me ? `${Me}/${Ee}` : Ee;
+           if (!ue(ee)) continue;
+           await Ze(Ne, ee, Pe);
+           continue
```

#### 53. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1176` → after: `L1140-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1140-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1140-L1143) · [Before (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1176)

```diff
-         return rx
+         const ee = Me ? `${Me}/${Ee}` : Ee;
+         if (!(0, Be.s)(ee) && !(0, fe.b)(ee)) continue;
+         const Qe = await Ne.getFile();
+         Pe[ee] = (0, fe.b)(ee) ? await oe(Qe) : await Qe.text()
```

#### 54. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1179-L1181` → after: `L1146-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1146-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1146-L1148) · [Before (L1179-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1179-L1181)

```diff
- 
-     function eH(xx) {
-       return xx.replace(/\\(["\\nt])/g, ((xx, Hx) => "n" === Hx ? "\n" : "t" === Hx ? "\t" : Hx))
+     async function Se(ee) {
+       const Me = {};
+       return await Ze(ee, "", Me), Me
```

#### 55. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1185-L1194` → after: `L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1152) · [Before (L1185-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1185-L1194)

```diff
-       let Hx = null !== xx && void 0 !== xx ? xx : {};
-       if ("string" === typeof Hx) try {
-         Hx = JSON.parse("" === Hx ? "{}" : Hx)
-       } catch {
-         return null
-       }
-       if ("object" !== typeof Hx || null === Hx) return null;
-       const Ox = {};
-       for (const [rx, Kx] of Object.entries(Hx)) "string" === typeof Kx ? Ox[rx] = sH.has(rx) && mH.test(Kx) && !Kx.includes("\n") ? eH(Kx) : Kx : "boolean" === typeof Kx || "number" === typeof Kx ? Ox[rx] = String(Kx) : "object" !== typeof Kx || null === Kx || Array.isArray(Kx)  … [truncated]
-       return Ox
+       return !(!ee || ee !== ee.trim() || ee.startsWith("/") || ee.includes("\\") || ee.includes("\0")) && ue(ee)
```

#### 56. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1196-L1205` → after: `L1154-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1154-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1154-L1163) · [Before (L1196-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1196-L1205)

```diff
- 
-     function EH(xx, Hx) {
-       let Ox = 0,
-         rx = !1;
-       for (let Kx = Hx; Kx < xx.length; Kx++) {
-         const Hx = xx[Kx];
-         if (rx) "\\" === Hx ? Kx++ : '"' === Hx && (rx = !1);
-         else if ('"' === Hx) rx = !0;
-         else if ("{" === Hx) Ox++;
-         else if ("}" === Hx && (Ox--, 0 === Ox)) return Kx + 1
+     async function Ie(ee, Me, Pe) {
+       const Be = Me.split("/"),
+         fe = Be[Be.length - 1];
+       let Ee = ee;
+       for (let Ne = 0; Ne < Be.length - 1; Ne++) Ee = await Ee.getDirectoryHandle(Be[Ne], {
+         create: Pe
+       });
+       return {
+         dir: Ee,
+         fileName: fe
```

#### 57. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1209-L1217` → after: `L1166-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1166-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1166-L1174) · [Before (L1209-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1209-L1217)

```diff
- 
-     function RH(xx, Hx) {
-       let Ox = xx;
-       for (const {
-           call: rx,
-           index: Kx
-         }
-         of Hx) Ox = Ox.slice(0, Kx) + " ".repeat(rx.source.length) + Ox.slice(Kx + rx.source.length);
-       return Ox
+     async function De(ee, Me, Pe) {
+       if (!re(Me)) throw new Error(`Refusing to write unsafe path: ${Me}`);
+       const {
+         dir: Be,
+         fileName: fe
+       } = await Ie(ee, Me, !0), Ee = await Be.getFileHandle(fe, {
+         create: !0
+       }), Ne = await Ee.createWritable();
+       await Ne.write(Pe), await Ne.close()
```

#### 58. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1219-L1253` → after: `L1176-L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1176-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1176-L1187) · [Before (L1219-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1219-L1253)

```diff
-     const UH = new RegExp(`\\b(${WH.map((xx=>xx.name)).join("|")})\\s*\\(\\s*(?=\\{)`, "g");
-     const qH = {
-         formatCall: (xx, Hx) => {
-           const Ox = Object.fromEntries(Object.entries(Hx).filter((xx => {
-             let [, Hx] = xx;
-             return void 0 !== Hx
-           })));
-           return `${xx}(${JSON.stringify(Ox)})`
-         },
-         declareTools: xx => xx,
-         callStyle: "Make each call with function calling, its code in full: never write a call, or the code it carries, in your answer's words or in a code fence.",
-         fileResult: (xx, Hx, Ox) => `<file path="${xx}"${Ox?' open_in_editor="true"':""}>\n${Hx}\n</file>`,
-         editFailure: (xx, Hx) => `${xx} failed: ${Hx}`,
-         lookupResult: (xx, Hx, Ox) => `${xx} ${Hx}:\n${Ox}`
-       },
-       LH = /(?:<\|start\|>\s*assistant\s*)?<\|channel\|>[^<{]*?\bto=([\w./:-]+)[^{]*?(?=\{)/g;
- ... (19 more removed lines; see GitHub link above)
+     async function be(ee, Me, Pe) {
+       const Be = await async function(ee, Me) {
+         if (!re(Me)) return null;
+         try {
+           const {
+             dir: Pe,
+             fileName: Be
+           } = await Ie(ee, Me, !1), fe = await Pe.getFileHandle(Be), Ee = await fe.getFile();
+           return await Ee.text()
+         } catch (Pe) {
+           if (Pe instanceof DOMException && ("NotFoundError" === Pe.name || "NotAllowedError" === Pe.name)) return null;
+           throw Pe
```

#### 59. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1256` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1197) · [Before (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1256)

```diff
-       return Hx
+       await De(ee, Me, Pe)
```

#### 60. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1258-L1269` → after: `L1199-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1199-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1199-L1201) · [Before (L1258-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1258-L1269)

```diff
- 
-     function wH(xx) {
-       var Hx, Ox, rx, Kx;
-       let hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       if ("object" !== typeof xx || null === xx) return [];
-       const cx = xx;
-       if (Array.isArray(cx.tool_calls)) return cx.tool_calls.flatMap((xx => wH(xx, !0)));
-       if (void 0 !== cx.tool_call) return wH(cx.tool_call, !0);
-       if (void 0 !== cx.function) return wH(cx.function, !0);
-       const Jx = null !== (Hx = null !== (Ox = null !== (rx = null !== (Kx = cx.arguments) && void 0 !== Kx ? Kx : cx.params) && void 0 !== rx ? rx : cx.param) && void 0 !== Ox ? Ox : cx.args) && void 0 !== Hx ? Hx : cx.input,
-         tx = nH(cx.tool);
-       if (null !== tx) {
+     async function ne(ee, Me) {
+       if (!re(Me)) throw new Error(`Refusing to remove unsafe path: ${Me}`);
+       try {
```

#### 61. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1271-L1277` → after: `L1203-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1203-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1203-L1209) · [Before (L1271-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1271-L1277)

```diff
-           tool: xx,
-           ...Hx
-         } = cx, Ox = pH(null !== Jx && void 0 !== Jx ? Jx : Hx);
-         return null === Ox ? [] : [{
-           name: tx,
-           args: Ox
-         }]
+           dir: Pe,
+           fileName: Be
+         } = await Ie(ee, Me, !1);
+         await Pe.removeEntry(Be)
+       } catch (Pe) {
+         if (Pe instanceof DOMException && ("NotFoundError" === Pe.name || "NotAllowedError" === Pe.name)) return;
+         throw Pe
```

#### 62. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1287-L1306` → after: `L1212-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1212-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1212-L1221) · [Before (L1287-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1287-L1306)

```diff
- 
-     function BH(xx) {
-       const Hx = [];
-       let Ox = xx.indexOf("{");
-       for (; - 1 !== Ox;) {
-         const rx = EH(xx, Ox);
-         let Kx = [];
-         if (null !== rx) try {
-           Kx = wH(JSON.parse(xx.slice(Ox, rx)))
-         } catch {}
-         if (null !== rx && Kx.length > 0) {
-           const hx = xx.slice(Ox, rx);
-           Hx.push(...Kx.map((xx => ({
-             call: {
-               ...xx,
-               source: hx
- ... (4 more removed lines; see GitHub link above)
+     async function Ae(ee, Me) {
+       if (!re(Me)) return null;
+       try {
+         const Pe = Me.split("/");
+         let Be = ee;
+         for (const ee of Pe) Be = await Be.getDirectoryHandle(ee);
+         return Be
+       } catch (Pe) {
+         if (Pe instanceof DOMException && ("NotFoundError" === Pe.name || "NotAllowedError" === Pe.name)) return null;
+         throw Pe
```

#### 63. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1318-L1366` → after: `L1224-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1224-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1224-L1227) · [Before (L1318-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1318-L1366)

```diff
-     const gH = {
-         formatCall: (xx, Hx) => `<tool_call>\n<function=${xx}>\n${Object.entries(Hx).flatMap((xx=>{let[Hx,Ox]=xx;return void 0===Ox?[]:[`<parameter=${Hx}>\n${Ox}\n</parameter>\n`]})).join("")}</function>\n</tool_call>`,
-         declareTools: (xx, Hx, Ox) => Ox || 0 === Hx.length ? xx : `${function(xx){return`# Tools\n\nYou have access to the following functions:\n\n<tools>${xx.map((xx=>`\n${ZH({type:"function",function:{name:xx.name,description:xx.description,parameters:xx.inputSchema}})}`)).joi … [truncated]
-         callStyle: "Write each call in your answer as a <tool_call> holding a <function=name> block with a <parameter=name> for each argument, the code inside as it is, not escaped and in full: never as JSON or inside a code fence.",
-         fileResult: (xx, Hx, Ox) => `<tool_response>\nview_file ${xx}${Ox?" (open in the editor)":""}:\n${Hx}\n</tool_response>`,
-         editFailure: (xx, Hx) => `<tool_response>\nError: ${Hx}\n</tool_response>`,
-         lookupResult: (xx, Hx, Ox) => `<tool_response>\n${xx} ${Hx}:\n${Ox}\n</tool_response>`
-       },
-       CH = lH(/(?:<tool_call>\s*)?<function=([\w.:/-]+)>((?:(?!<tool_call\b|<function=)[\s\S])*?(?:<\/parameter>(?=\s*(?:<tool_call\b|<function=|$))|(?=<\/function>|<\/tool_call>)))(?:<\/function>(?:\s*<\/tool_call>)?|<\/tool_call>|\s*(?=<tool_call\b|<function=|$))/g, /<parameter … [truncated]
-       kH = new Set(["path", "why", "name", "after", "question", "allow_other", "note"]),
-       yH = {
-         formatCall: (xx, Hx) => `<tool_call name="${xx}">\n${Object.entries(Hx).flatMap((xx=>{let[Hx,Ox]=xx;return void 0===Ox?[]:[`<param name="${Hx}">${kH.has(Hx)?Ox:`\n${Ox}\n`}</param>\n`]})).join("")}</tool_call>`,
-         declareTools: xx => xx,
-         callStyle: "Write each call in your answer as a <tool_call> with a <param> for each argument, the code inside as it is, not escaped and in full: never as JSON, a function call or inside a code fence.",
-         fileResult: (xx, Hx, Ox) => `<tool_result name="view_file" path="${xx}"${Ox?' open_in_editor="true"':""}>\n${Hx}\n</tool_result>`,
-         editFailure: (xx, Hx) => `<tool_result name="${xx}" is_error="true">\n${Hx}\n</tool_result>`,
- ... (33 more removed lines; see GitHub link above)
+     async function ae(ee, Me) {
+       if ((0, Be.s)(Me) || (0, fe.b)(Me)) {
+         if ((0, fe.b)(Me)) {
+           if (await we(ee, Me) === Qe) throw new Error(`Refusing to remove a binary schematic: ${Me}`)
```

#### 64. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1368-L1372` → after: `L1229-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1229-L1230) · [Before (L1368-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1368-L1372)

```diff
-       },
-       OO = ["simple", "qwenXml"];
- 
-     function rO(xx) {
-       return "deepseek" === xx ? "simple" : xx
+         await ne(ee, Me)
+       }
```

#### 65. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1374-L1406` → after: `L1232-L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1232-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1232-L1238) · [Before (L1374-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1374-L1406)

```diff
-     const KO = /<\|[a-z_]+\|>/g,
-       hO = /^[ \t]*`{1,2}[ \t]*$/gm,
-       cO = /^[ \t]*<\/(?:tool_call|invoke|function|param(?:eter)?)>[ \t]*$/gm,
-       JO = /^[ \t]*(?:Wait|Oops|Hmm)\b[^\n]*\b(?:redo|re-do|the format|let me (?:fix|try|rewrite|write) (?:that|it|this))\b[^\n]*$/gim,
-       tO = /```[\w-]*/g,
-       SO = /^[\s[\],]*$/,
-       DO = {
-         use_prefab: 0,
-         add_world_code: 1,
-         write_file: 2,
-         edit_file: 3,
-         replace_function: 4,
-         insert_code: 5,
-         edit_code_in_place: 6,
-         export_game: 7,
-         switch_to_world_code: 8,
- ... (17 more removed lines; see GitHub link above)
+     async function oe(ee) {
+       if (ee.size > 64) return Qe;
+       const Me = await ee.text();
+       return Array.from(Me).some((ee => {
+         const Me = ee.charCodeAt(0);
+         return Me < 9 || Me > 13 && Me < 32 || 65533 === Me
+       })) ? Qe : Me
```

#### 66. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1408-L1414` → after: `L1240-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1240-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1240-L1249) · [Before (L1408-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1408-L1414)

```diff
- 
-     function iO(xx, Hx) {
-       const Ox = nH(xx),
-         rx = pH(Hx);
-       return null === Ox || null === rx ? null : {
-         name: Ox,
-         args: rx
+     async function we(ee, Me) {
+       try {
+         const {
+           dir: Pe,
+           fileName: Be
+         } = await Ie(ee, Me, !1);
+         return await oe(await (await Pe.getFileHandle(Be)).getFile())
+       } catch (Pe) {
+         if (Pe instanceof DOMException && "NotFoundError" === Pe.name) return null;
+         throw Pe
```

#### 67. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1417-L1430` → after: `L1252-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1252-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1252-L1255) · [Before (L1417-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1417-L1430)

```diff
- 
-     function XO(xx, Hx) {
-       const Ox = [];
-       for (const rx of function(xx) {
-           const Hx = rO(xx),
-             Ox = OO.filter((xx => xx !== Hx));
-           return [HO[Hx], ...xx === Hx ? [] : [HO[xx]], ...Ox.map((xx => HO[xx])), VH, BH]
-         }(Hx)) Ox.push(...rx(RH(xx, Ox)));
-       return Ox.map((xx => {
-         let {
-           call: Hx
-         } = xx;
-         return Hx
-       }))
+     async function Je(ee, Me) {
+       const Pe = await Se(ee);
+       for (const Be of Object.keys(Pe)) Be in Me || (0, fe.b)(Be) || await ae(ee, Be);
+       for (const [Ee, Ne] of Object.entries(Me))((0, Be.s)(Ee) || (0, fe.b)(Ee)) && await ve(ee, Ee, Ne)
```

#### 68. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1434-L1474` → after: `L1259-L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1259-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1259-L1270) · [Before (L1434-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1434-L1474)

```diff
-       return XO(xx, Hx).sort(((xx, Hx) => DO[xx.name] - DO[Hx.name]))
-     }
- 
-     function jO(xx) {
-       return function(xx) {
-         const Hx = [...xx.matchAll(tO)],
-           Ox = [];
-         let rx = 0;
-         for (; rx < Hx.length;) {
-           const Kx = Hx[rx],
-             hx = Hx.at(rx + 1);
-           void 0 !== hx && "```" === hx[0] ? (SO.test(xx.slice(Kx.index + Kx[0].length, hx.index)) && Ox.push({
-             from: Kx.index,
-             to: hx.index + hx[0].length
-           }), rx += 2) : (Ox.push({
-             from: Kx.index,
- ... (25 more removed lines; see GitHub link above)
+       var Pe, Be;
+       let fe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Ee = null !== (Pe = fe.debounceMs) && void 0 !== Pe ? Pe : 300,
+         Ne = null !== (Be = fe.pollMs) && void 0 !== Be ? Be : 1e3;
+       let Qe = !1,
+         Fe = null,
+         ge = null,
+         Ue = null;
+       const Ke = () => {
+           Qe || (Fe && clearTimeout(Fe), Fe = setTimeout((() => {
+             Fe = null, ke()
+           }), Ee))
```

#### 69. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1476-L1490` → after: `L1272-L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1272-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1272-L1295) · [Before (L1476-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1476-L1490)

```diff
-         onPlayerDamagingOtherPlayer: {
-           stopsWhen: xx => `${xx} === "preventDamage"`,
-           passedOn: !0
-         }
-       };
- 
-     function TO(xx) {
-       var Hx;
-       const Ox = Fx().createSourceFile("worldCode.js", xx, Fx().ScriptTarget.Latest, !0, Fx().ScriptKind.JS),
-         {
-           parseDiagnostics: rx
-         } = Ox;
-       return {
-         file: Ox,
-         hasErrors: (null !== (Hx = null === rx || void 0 === rx ? void 0 : rx.length) && void 0 !== Hx ? Hx : 0) > 0
+         ke = async () => {
+           if (!Qe) try {
+             if (!await me(ee, "readwrite")) return;
+             const Pe = await Se(ee);
+             Qe || Me(Pe)
+           } catch (Pe) {
+             console.error("[WorldCodeDirectorySync] Failed to read watched directory", Pe)
+           }
+         };
+       ke();
+       const ie = window.FileSystemObserver;
+       if (ie) try {
+         Ue = new ie((() => {
+           Ke()
+         })), Ue.observe(ee, {
+           recursive: !0
+ ... (8 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1494-L1495` → after: `L1328-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1328-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1328-L1334) · [Before (L1494-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1494-L1495)

```diff
-     function aO(xx) {
-       return void 0 !== xx && (Fx().isFunctionExpression(xx) || Fx().isArrowFunction(xx))
+     function De() {
+       const {
+         loadingOverlayVisible: ee,
+         openInGameMenuName: Me,
+         openEverythingMenuName: Pe
+       } = (0, de.o)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), Be = (0, ge.b)();
+       return ee || null !== Me || null !== Pe || Be
```

#### 71. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1498-L1508` → after: `L1337-L1356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1337-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1337-L1356) · [Before (L1498-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1498-L1508)

```diff
-     function PO(xx) {
-       if (Fx().isFunctionDeclaration(xx) && xx.name) return {
-         Go: xx,
-         nameNode: xx.name
-       };
-       if (Fx().isVariableStatement(xx) && 1 === xx.declarationList.declarations.length) {
-         const Hx = xx.declarationList.declarations[0],
-           Ox = Hx.initializer && zO(Hx.initializer);
-         if (Fx().isIdentifier(Hx.name) && aO(Ox)) return {
-           Go: Ox,
-           nameNode: Hx.name
+     function be(ee, Me, Pe) {
+       const fe = (0, Be.useRef)(Pe);
+       fe.current = Pe;
+       const Ee = (0, Be.useRef)({
+         card: ee,
+         ms: 0
+       });
+       (0, Be.useEffect)((() => {
+         if (Me || null === ee) return;
+         Ee.current.card !== ee && (Ee.current = {
+           card: ee,
+           ms: 0
+         });
+         const Pe = Ee.current,
+           Be = performance.now(),
+           Ne = setTimeout((() => {
+ ... (4 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1510-L1516` → after: `L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1358) · [Before (L1510-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1510-L1516)

```diff
-       }
-       const Hx = WO(xx),
-         Ox = Hx && zO(Hx.value);
-       return Hx && aO(Ox) ? {
-         Go: Ox,
-         nameNode: Hx.name
-       } : null
+       }), [Me, ee])
```

#### 73. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1519-L1520` → after: `L1407-L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1407-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1407-L1433) · [Before (L1519-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1519-L1520)

```diff
-     function zO(xx) {
-       return Fx().isParenthesizedExpression(xx) ? zO(xx.expression) : xx
+     function ne() {
+       const ee = (0, Oe.u)();
+       return (0, re.jsxs)("div", {
+         className: "KeyControlDiv",
+         children: [(0, re.jsx)("div", {
+           className: "KeyHeader",
+           children: "Move"
+         }), ee && (0, re.jsx)(me.e, {
+           noaAction: "forward"
+         }), !ee && (0, re.jsxs)(re.Fragment, {
+           children: [(0, re.jsx)("div", {
+             className: "WasdKeysTopRow",
+             children: (0, re.jsx)(me.e, {
+               noaAction: "forward"
+             })
+           }), (0, re.jsxs)("div", {
+ ... (11 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1524-L1527` → after: `L1437-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1437-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1437-L1460) · [Before (L1524-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1524-L1527)

```diff
-       return Fx().isExpressionStatement(xx) && Fx().isBinaryExpression(xx.expression) && xx.expression.operatorToken.kind === Fx().SyntaxKind.EqualsToken && Fx().isIdentifier(xx.expression.left) ? {
-         name: xx.expression.left,
-         value: xx.expression.right
-       } : null
+       let {
+         covered: Me
+       } = ee;
+       const {
+         t: Pe
+       } = (0, Ze.A)(), Be = (0, Fe.k)("useInventory");
+       return (0, re.jsxs)("div", {
+         className: Ee()("ControlsTutorialDiv", {
+           Covered: Me
+         }),
+         children: [(0, re.jsx)(ae, {
+           header: Pe("controller:tutorialMine"),
+           noaAction: "primary-fire"
+         }), (0, re.jsx)(ae, {
+           header: Pe("controller:tutorialPlace"),
+           noaAction: "alt-fire"
+ ... (8 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1531` → after: `L1464-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1464-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1464-L1476) · [Before (L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1531)

```diff
-       return Fx().isIdentifier(xx) ? [xx.text] : xx.elements.flatMap((xx => Fx().isOmittedExpression(xx) ? [] : YO(xx.name)))
+       let {
+         header: Me,
+         noaAction: Pe
+       } = ee;
+       return (0, re.jsxs)("div", {
+         className: "KeyControlDiv",
+         children: [(0, re.jsx)("div", {
+           className: "KeyHeader",
+           children: Me
+         }), (0, re.jsx)(me.e, {
+           noaAction: Pe
+         })]
+       })
```

#### 76. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1535-L1545` → after: `L1480-L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1480-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1480-L1503) · [Before (L1535-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1535-L1545)

```diff
-       if (!Fx().isVariableStatement(xx)) return null;
-       const Hx = xx.declarationList.declarations.find((xx => Fx().isIdentifier(xx.name) && "CONFIG" === xx.name.text));
-       return null !== Hx && void 0 !== Hx && Hx.initializer && Fx().isObjectLiteralExpression(Hx.initializer) ? Hx.initializer : null
-     }
- 
-     function uO(xx, Hx) {
-       return Hx.statements.map((Ox => {
-         var rx;
-         const Kx = function(xx, Hx, Ox) {
-             let rx = Ox.getStart(Hx);
-             for (const hx of (null !== (Kx = Fx().getLeadingCommentRanges(xx, Ox.getFullStart())) && void 0 !== Kx ? Kx : []).reverse()) {
+       let {
+         showingMovementControls: Me
+       } = ee;
+       const {
+         isTouchScreen: Pe
+       } = (0, de.o)(["isTouchScreen"]), fe = (0, Oe.u)(), Ee = (0, ue.e)("OpenShop"), [Ne, Qe] = (0, Be.useState)(!1), ge = `SeenShopControls|${(0,ie.e)("connectedGame",(ee=>ee.gameNameWithVariation))}`, me = () => (!(0, Oe.j)() || null !== (0, Re.b)("OpenShop")) && !ke.k.getItem … [truncated]
+         Qe(!1)
+       }), 7e3));
+       (0, Be.useEffect)((() => {
+         let ee;
+         const Me = Ue.i.subscribe("showShopTutorial", (() => {
+           me() && (ee = Ze())
+         }));
+         return () => {
+           clearTimeout(ee), Ue.i.unsubscribe(Me)
+         }
+ ... (8 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1547-L1548` → after: `L1505-L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1505-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1505-L1509) · [Before (L1547-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1547-L1548)

```diff
-               if (/\n[^\S\n]*\n/.test(xx.slice(hx.end, rx))) break;
-               rx = hx.pos
+               const Ne = Be[fe].items[Ee];
+               if (void 0 !== Ne.currency && ee[Ne.currency] && Ne.cost <= ee[Ne.currency].amount && (null === (Me = Ne.hidden) || void 0 === Me || !Me)) {
+                 Pe = !0;
+                 break
+               }
```

#### 78. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1550-L1570` → after: `L1511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1511) · [Before (L1550-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1550-L1570)

```diff
-             return rx
-           }(xx, Hx, Ox),
-           hx = PO(Ox);
-         if (null !== hx && void 0 !== hx && hx.nameNode) {
-           const xx = hx.nameNode.text;
-           return {
-             kind: NO(xx) ? "callback" : "function",
-             names: [xx],
-             from: Kx,
-             to: Ox.getEnd(),
-             node: Ox
-           }
-         }
-         const cx = Fx().isVariableStatement(Ox) ? Ox.declarationList.declarations.flatMap((xx => YO(xx.name))) : [];
-         if (FO(Ox)) {
-           return {
- ... (5 more removed lines; see GitHub link above)
+             if (Pe) break
```

#### 79. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1573-L1595` → after: `L1515-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1515-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1515-L1523) · [Before (L1573-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1573-L1595)

```diff
-         if (Fx().isVariableStatement(Ox)) return {
-           kind: "variable",
-           names: cx,
-           from: Kx,
-           to: Ox.getEnd(),
-           node: Ox
-         };
-         if (Fx().isClassDeclaration(Ox) && Ox.name) return {
-           kind: "function",
-           names: [Ox.name.text],
-           from: Kx,
-           to: Ox.getEnd(),
-           node: Ox
-         };
-         const Jx = null === (rx = WO(Ox)) || void 0 === rx ? void 0 : rx.name.text;
-         return {
- ... (7 more removed lines; see GitHub link above)
+       })), (0, Be.useEffect)((() => () => {
+         clearTimeout(Se.current)
+       }), [Me]), !Ne || fe && !Ee ? null : (0, re.jsx)("div", {
+         className: "ControlsTutorialDiv",
+         children: Pe && !fe ? null : (0, re.jsx)(ae, {
+           header: "Shop",
+           noaAction: "OpenShop"
+         })
+       })
```

#### 80. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1599-L1601` → after: `L1544-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1544-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1544-L1545) · [Before (L1599-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1599-L1601)

```diff
-       if (!Fx().isPropertyAssignment(xx) && !Fx().isShorthandPropertyAssignment(xx)) return null;
-       const Hx = xx.name;
-       return Fx().isIdentifier(Hx) || Fx().isStringLiteral(Hx) ? Hx.text : null
+       let Me = ke.get(ee);
+       return void 0 === Me && (Me = ie++, ke.set(ee, Me)), Me
```

#### 81. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1604-L1605` → after: `L1548-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1548-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1548-L1562) · [Before (L1604-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1604-L1605)

```diff
-     function GO(xx, Hx) {
-       return xx.lastIndexOf("\n", Hx - 1) + 1
+     function me(ee) {
+       let {
+         piece: Me
+       } = ee;
+       return "space" === Me.kind ? (0, Ke.jsx)(Ke.Fragment, {
+         children: Me.text
+       }) : (0, Ke.jsx)("span", {
+         className: "DialogueWord",
+         style: {
+           "--word-delay": `${Me.delayMs}ms`
+         },
+         children: (0, Ke.jsx)(Qe.b, {
+           text: "icon" === Me.kind ? `[[${Me.icon}]]` : Me.text
+         })
+       })
```

#### 82. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1608-L1611` → after: `L1565-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1565-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1565-L1588) · [Before (L1608-L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1608-L1611)

```diff
-     function bO(xx, Hx) {
-       var Ox, rx;
-       const Kx = xx.slice(GO(xx, Hx), Hx);
-       return /^\s*$/.test(Kx) ? Kx : `${null!==(Ox=null===(rx=/^\s*/.exec(Kx))||void 0===rx?void 0:rx[0])&&void 0!==Ox?Ox:""}\t`
+     function Oe(ee) {
+       let {
+         display: Me
+       } = ee;
+       const {
+         selectedLanguage: Pe
+       } = (0, Ne.A)(), Be = (0, Ee.useMemo)((() => (0, Ue.b)((0, Ue.e)(Me).plan.pieces)), [Me, Pe.code]);
+       return (0, Ke.jsxs)("div", {
+         className: fe()("Dialogue", {
+           DialogueAnimateIn: !1 !== Me.animateIn
+         }),
+         children: [Me.speakerName && (0, Ke.jsx)(Fe.e, {
+           text: Me.speakerName,
+           className: "DialogueSpeaker"
+         }), (0, Ke.jsx)("p", {
+           className: "DialogueLine",
+ ... (8 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1614-L1621` → after: `L1619-L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1619-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1619-L1626) · [Before (L1614-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1614-L1621)

```diff
-     function MO(xx, Hx, Ox) {
-       const rx = xx.slice(GO(xx, Hx.getStart(Ox)), function(xx, Hx) {
-           const Ox = xx.indexOf("\n", Hx);
-           return -1 === Ox ? xx.length : Ox
-         }(xx, Hx.getEnd())),
-         Kx = rx.trim(),
-         hx = /^[\w$"']+\s*:/.test(Kx) && "" === xx.slice(GO(xx, Hx.getStart(Ox)), Hx.getStart(Ox)).trim() ? rx.replace(/^\s*/, "\t") : `\t${Hx.getText(Ox)},`;
-       return /,\s*(?:\/\/.*)?$/.test(hx) ? hx : hx.replace(/(\s*(?:\/\/.*)?)$/, ",$1")
+     function ke() {
+       return {
+         source: null,
+         direction: null,
+         ZH: null,
+         timeout: void 0,
+         writtenAngle: null
+       }
```

#### 84. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1624-L1627` → after: `L1629-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1629-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1629-L1630) · [Before (L1624-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1624-L1627)

```diff
-     function QO(xx, Hx) {
-       let Ox = xx;
-       for (const rx of [...Hx].sort(((xx, Hx) => Hx.from - xx.from))) Ox = Ox.slice(0, rx.from) + rx.text + Ox.slice(rx.to);
-       return Ox
+     function ie(ee) {
+       return Ke.find((Me => null !== Me.source && Me.source === ee))
```

#### 85. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1631` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1634) · [Before (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1631)

```diff
-       return xx.charAt(0).toUpperCase() + xx.slice(1)
+       clearTimeout(ee.timeout), ee.source = null, ee.direction = null, ee.writtenAngle = null, ee.ZH && (ee.ZH.style.rotate = "")
```

#### 86. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1635` → after: `L1687-L1691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1687-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1687-L1691) · [Before (L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1635)

```diff
-       return xx.replace(/[^A-Za-z0-9]+(.)?/g, ((xx, Hx) => Hx ? Hx.toUpperCase() : ""))
+       for (const Me of Ke) {
+         if (null === Me.source || (0, Qe.M)(Me.direction)) continue;
+         const Pe = Me.direction - ee;
+         Pe !== Me.writtenAngle && (Me.writtenAngle = Pe, Me.ZH.style.rotate = `${Pe}rad`)
+       }
```

#### 87. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1638-L1655` → after: `L1725-L1726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1725-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1725-L1726) · [Before (L1638-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1638-L1655)

```diff
-     function nO(xx, Hx) {
-       var Ox, rx;
-       const Kx = xx.filter((xx => xx.names.includes(Hx))),
-         hx = Kx.filter((xx => !Fx().isFunctionDeclaration(xx.node) && function(xx, Hx) {
-           return !Fx().isVariableStatement(xx) || xx.declarationList.declarations.some((xx => void 0 !== xx.initializer && YO(xx.name).includes(Hx)))
-         }(xx.node, Hx))),
-         cx = null !== (Ox = hx[hx.length - 1]) && void 0 !== Ox ? Ox : Kx[Kx.length - 1];
-       if ("callback" === (null === cx || void 0 === cx ? void 0 : cx.kind)) return PO(cx.node);
-       const Jx = "other" === (null === cx || void 0 === cx ? void 0 : cx.kind) ? null === (rx = WO(cx.node)) || void 0 === rx ? void 0 : rx.value : void 0;
-       if (!Jx || !Fx().isIdentifier(Jx)) return null;
-       const tx = xx.filter((xx => {
-           var Hx;
-           const Ox = null === (Hx = WO(xx.node)) || void 0 === Hx ? void 0 : Hx.value;
-           return void 0 !== Ox && Fx().isIdentifier(Ox) && Ox.text === Jx.text
-         })),
-         Sx = xx.filter((xx => xx.names.includes(Jx.text))),
- ... (2 more removed lines; see GitHub link above)
+     function Ae() {
+       return null !== ne
```

#### 88. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1658-L1659` → after: `L1729-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1729-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1729-L1730) · [Before (L1658-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1658-L1659)

```diff
-     function lO(xx) {
-       return xx.parameters.map((xx => Fx().isIdentifier(xx.name) ? xx.name.text : null))
+     function ae() {
+       return "pad" === ne
```

#### 89. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1662-L1664` → after: `L1733-L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1733-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1733-L1740) · [Before (L1662-L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1662-L1664)

```diff
-     function eO(xx, Hx, Ox, rx, Kx, hx, cx) {
-       var Jx;
-       let tx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+     function oe() {
+       return "inGame" === me.d.get("gameState") && !(0, Oe.s)()
+     }
+ 
+     function we(ee) {
+       return (0, Se.r)(ee, Ue.n, Se.e, Se.f, Se.i)
+     }
+     const Je = (0, Be.memo)((function() {
```

#### 90. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1666-L1684` → after: `L1742-L1754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1742-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1742-L1754) · [Before (L1666-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1666-L1684)

```diff
-         Go: Sx
-       } = Ox, Dx = Sx.body;
-       if (!Dx) return [];
-       const ox = [],
-         ix = lO(Sx),
-         Xx = [],
-         Ix = new Set([...ix.filter((xx => null !== xx)), ...RO(Dx)]),
-         jx = (xx, Hx) => {
-           let Ox = xx;
-           for (let rx = Hx; Ix.has(Ox); rx++) Ox = `${xx}${rx}`;
-           return Ix.add(Ox), Ox
-         },
-         Nx = [];
-       for (const [Fx, dx] of hx.entries()) {
-         var Ax;
-         const xx = ix[Fx];
- ... (3 more removed lines; see GitHub link above)
+         t: ee
+       } = (0, de.A)(), {
+         userContext: Me
+       } = (0, Ee.c)(), [Pe, me] = (0, Be.useState)(null), [Re, Ae] = (0, Be.useState)(null), ae = (0, Be.useRef)(null), Je = (0, Be.useCallback)((ee => {
+         ae.current = ee, Ae(ee)
+       }), []), Xe = (0, Be.useRef)(0), le = (0, Be.useRef)(null), Ge = (0, Be.useRef)({
+         x: 0,
+         y: 0
+       }), [Ve, ye] = (0, Be.useState)(0), Le = (0, Be.useMemo)((() => function(ee) {
+         const Me = [];
+         for (let Be = 0; Be < Ue.n; Be++) {
+           var Pe;
+           Me.push(null !== (Pe = ee[Be]) && void 0 !== Pe ? Pe : null)
```

#### 91. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1686-L1709` → after: `L1756-L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1756-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1756-L1781) · [Before (L1686-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1686-L1709)

```diff
-         if (void 0 !== xx) {
-           Xx.push(null !== xx && void 0 !== xx ? xx : "undefined");
-           continue
-         }
-         const Hx = jx(dx, Fx);
-         Nx.push(Hx), Xx.push(Hx)
-       }
-       if (Nx.length > 0) {
-         const xx = Sx.getChildren(Hx).find((xx => xx.kind === Fx().SyntaxKind.CloseParenToken)),
-           Ox = xx ? xx.getStart(Hx) : -1;
-         if (-1 === Ox) {
-           const xx = Sx.parameters[0];
-           if (!xx) return [];
-           ox.push({
-             from: xx.getStart(Hx),
-             to: xx.getEnd(),
- ... (8 more removed lines; see GitHub link above)
+         return Me
+       }((0, Ke.h)(Me.getPlayerCosmetics().emote))), [Me, Ve]);
+       (0, ie.b)("cosmeticsUpdated", (ee => {
+         ee.some((ee => ee.local && "emote" === ee.lE)) && ye((ee => ee + 1))
+       }));
+       const Ce = (0, Be.useRef)(!1),
+         We = (0, Be.useCallback)((function(ee) {
+           let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           "pad" === ee && (0, re.g)(), Ce.current = Me, Ge.current = {
+             x: 0,
+             y: 0
+           }, Je(null), me(ee)
+         }), [Je]),
+         Ye = (0, Be.useCallback)((() => {
+           me(null), Je(null), Ge.current = {
+             x: 0,
+ ... (10 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1711-L1747` → after: `L1783-L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1783-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1783-L1825) · [Before (L1711-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1711-L1747)

```diff
-         }
-       }
-       const fx = `${Kx}(${Xx.join(", ")})`,
-         Tx = jx(`${sO(cx)}Result`, 2),
-         ax = fO[rx],
-         Px = AO.has(rx) ? [fx] : ax ? [`const ${Tx} = ${fx}`, `if (${ax.stopsWhen(Tx)}) return ${Tx}`] : [`const ${Tx} = ${fx}`],
-         zx = !AO.has(rx) && (null === (Jx = null === ax || void 0 === ax ? void 0 : ax.passedOn) || void 0 === Jx || Jx);
-       if (zx && Fx().isBlock(Dx)) {
-         const Ox = function(xx, Hx) {
-             const Ox = new Set;
-             for (const rx of xx.statements) {
-               const xx = Fx().isVariableStatement(rx) ? rx.declarationList.declarations[0] : void 0;
-               xx && Fx().isIdentifier(xx.name) && xx.initializer && pO(xx.initializer, Hx) && Ox.add(xx.name.text)
-             }
-             return Ox
-           }(Dx, rx),
- ... (21 more removed lines; see GitHub link above)
+         }), []);
+       (0, Ne.h)("requestToggleEmoteWheel", (() => {
+         null === Pe ? oe() && We("click") : Ye()
+       })), (0, Ne.h)("requestEmoteWheelHoldOpen", (() => {
+         null === Pe && oe() && We((0, Ze.e)() ? "hold" : "click")
+       })), (0, Ne.h)("requestEmoteWheelPadOpen", (ee => {
+         null !== Pe || !oe() || (0, Ie.d)() || (0, De.p)() || We("pad", ee)
+       })), (0, Ne.h)("requestEmoteRepeatLast", (() => {
+         if (null !== Pe || !oe() || (0, Ie.d)() || (0, De.p)()) return;
+         const ee = le.current;
+         null !== ee && Le.includes(ee) ? Te(ee) : We("pad", !0)
+       }));
+       const xe = () => {
+         const ee = ae.current,
+           Me = null !== ee ? Le[ee] : null;
+         null !== Me && "pad" === Pe && Date.now() < Xe.current || (Ye(), null !== Me && Te(Me))
+ ... (27 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1749-L1790` → after: `L1827-L1930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1827-L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1827-L1930) · [Before (L1749-L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1749-L1790)

```diff
-         Dx.statements.forEach(Kx);
-         const hx = Dx.statements[Dx.statements.length - 1];
-         if (!hx || !Fx().isReturnStatement(hx) && !Fx().isThrowStatement(hx)) {
-           const Ox = Dx.getEnd() - 1,
-             rx = hx ? bO(xx, hx.getStart(Hx)) : `${xx.slice(GO(xx,Sx.getStart(Hx)),Sx.getStart(Hx)).replace(/\S.*$/,"")}\t`,
-             Kx = xx.slice(GO(xx, Ox), Ox),
-             cx = /^\s*$/.test(Kx) ? `${rx}return ${Tx}\n${Kx}` : `\n${rx}return ${Tx}\n`;
-           ox.push({
-             from: /^\s*$/.test(Kx) ? GO(xx, Ox) : Ox,
-             to: Ox,
-             text: cx
-           })
-         }
-       }
-       const Wx = Fx().isBlock(Dx) ? [...Dx.statements] : [],
-         Yx = Wx.findIndex((xx => ! function(xx, Hx) {
- ... (26 more removed lines; see GitHub link above)
+           return document.addEventListener("keydown", ee, !0), () => {
+             document.removeEventListener("keydown", ee, !0)
+           }
+         }), [Pe, Ye]), (0, fe.b)(!0, "click" === Pe, "EmoteWheelOverlay"), (0, Be.useEffect)((() => {
+           if ("hold" === Pe) return ke.gameBridge.send("holdEmoteWheel", !0), () => {
+             ke.gameBridge.send("holdEmoteWheel", !1)
+           }
+         }), [Pe]), (0, Be.useEffect)((() => {
+           if ("hold" !== Pe) return;
+           const ee = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
+             Me = Se.o * ee,
+             Be = Se.n * ee,
+             fe = ee => {
+               let Pe = Ge.current.x + ee.movementX,
+                 fe = Ge.current.y + ee.movementY;
+               const Ee = Math.hypot(Pe, fe);
+ ... (88 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1792-L1802` → after: `L1932-L1951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1932-L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1932-L1951) · [Before (L1792-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1792-L1802)

```diff
-       }
-       return ox
-     }
- 
-     function pO(xx, Hx) {
-       return Fx().isCallExpression(xx) && Fx().isIdentifier(xx.expression) && xx.expression.text.endsWith(mO(Hx)) && xx.expression.text !== mO(Hx)
-     }
- 
-     function EO(xx, Hx) {
-       return Fx().isIdentifier(xx) ? Hx.has(xx.text) ? xx : null : Fx().isConditionalExpression(xx) ? EO(xx.whenFalse, Hx) : null
-     }
+       })
+     }))
+   },
+   39085: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Oe
+     });
+     var Be = Pe(59),
+       fe = Pe(80),
+       Ee = Pe(1355),
+       Ne = Pe(1251),
+       Qe = Pe.n(Ne),
+       Fe = Pe(2034),
+       ge = Pe(1585),
+       Ue = Pe(1442),
+       Ke = Pe(1729),
+ ... (4 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1805-L1818` → after: `L1954-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1954-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1954-L1958) · [Before (L1805-L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1805-L1818)

```diff
-       const Hx = [],
-         Ox = xx => {
-           Fx().isIdentifier(xx) && Hx.push(xx.text), Fx().forEachChild(xx, Ox)
-         };
-       return Ox(xx), Hx
-     }
- 
-     function UO(xx, Hx, Ox) {
-       var rx, Kx;
-       return (0, jH.g)(null !== (rx = null === (Kx = xx.body) || void 0 === Kx ? void 0 : Kx.getText(Hx)) && void 0 !== rx ? rx : "", new RegExp(`${Ox}\\s*\\(`), jH.m).length > 0
-     }
- 
-     function qO(xx, Hx, Ox) {
-       var rx;
+       let {
+         className: Me,
+         triggerElementRef: Pe,
+         options: Ne
+       } = ee;
```

#### 96. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1820-L1935` → after: `L1960-L1970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1960-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1960-L1970) · [Before (L1820-L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1820-L1935)

```diff
-         owner: Kx,
-         heading: hx
-       } = Ox, cx = null !== (rx = Ox.overrides) && void 0 !== rx ? rx : new Set;
-       if ("" === xx.trim() && !0 !== Ox.chainCallbacks) {
-         const xx = `${hx?`${hx}\n`:""}${Hx.trim()}\n`,
-           {
-             file: Ox,
-             hasErrors: rx
-           } = TO(xx);
-         if (rx) return null;
-         const Kx = uO(xx, Ox);
-         return {
-           text: xx,
-           added: Kx.flatMap((xx => "config" === xx.kind ? [] : xx.names)),
-           chained: [],
-           settings: Kx.flatMap((xx => {
- ... (100 more removed lines; see GitHub link above)
+         t: Oe
+       } = (0, Ee.A)(), [Re, ue] = (0, Be.useState)(!1), [Ze, Se] = (0, Be.useState)({
+         x: 0,
+         y: 0
+       }), re = (0, Be.useRef)(null);
+       (0, Be.useEffect)((() => {
+         let ee = null;
+         const Me = Me => {
+             ee = {
+               x: Me.clientX,
+               y: Me.clientY
```

#### 97. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1937-L1997` → after: `L1972-L1988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1972-L1988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1972-L1988) · [Before (L1937-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1937-L1997)

```diff
-           }(xx, Jx.file, rx, Hx, tx.file, Ox, cx);
-           Xx.push(...Kx.edits), Ax = Kx.settings
-         } else if (Ox) {
-           if (ix.has("CONFIG")) return null;
-           const rx = function(xx, Hx) {
-               const Ox = Hx.statements[0];
-               return Ox ? GO(xx, Ox.getStart(Hx)) : xx.length
-             }(xx, Jx.file),
-             Kx = rx > 0 && "\n" !== xx[rx - 1] ? "\n" : "";
-           Xx.push({
-             from: rx,
-             to: rx,
-             text: `${Kx}${Hx.slice(fx.from,fx.to)}\n\n`
-           }), Ax = Ox.properties.flatMap((xx => {
-             const Hx = dO(xx);
-             return null === Hx ? [] : [Hx]
- ... (45 more removed lines; see GitHub link above)
+           },
+           Be = Me => {
+             if (null === ee || !(0, ie.c)(ee, Me)) return;
+             ee = null;
+             const Pe = me * (0, Fe.getRemInPx)();
+             Se({
+               x: Math.min(Me.clientX, window.innerWidth - Pe - 5),
+               y: Me.clientY
+             }), ue((ee => !ee))
+           },
+           fe = ee => {
+             var Me;
+             null !== (Me = re.current) && void 0 !== Me && Me.contains(ee.relatedTarget) || ue(!1)
+           },
+           Ee = Pe.current;
+         return Ee.addEventListener("pointerdown", Me), Ee.addEventListener("pointerup", Be), Ee.addEventListener("mouseleave", fe), () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1999-L2010` → after: `L1990-L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1990-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L1990-L2039) · [Before (L1999-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L1999-L2010)

```diff
-       }
-       let zx = QO(xx, Xx);
-       if (Ix.length > 0) {
-         const xx = zx.replace(/\s*$/, "");
-         zx = `${""===xx?"":`${xx}\n\n`}${hx?`${hx}\n`:""}${Ix.join("")}\n`
-       }
-       return TO(zx).hasErrors ? null : {
-         text: zx,
-         added: jx,
-         chained: Nx,
-         settings: Ax
-       }
+       }), [Pe]), (0, Be.useEffect)((() => {
+         if (Re) return (0, ke.e)("pointerdown", (ee => {
+           !re.current || re.current.contains(ee.target) || Pe.current.contains(ee.target) || ue(!1)
+         }))
+       }), [Re, Pe]), (0, Be.useLayoutEffect)((() => {
+         if (!Re || !re.current) return;
+         const ee = re.current.getBoundingClientRect().height,
+           Me = Math.max(5, window.innerHeight - ee - 5);
+         Ze.y > Me && Se({
+           x: Ze.x,
+           y: Me
+         })
+       }), [Re, Ze]), (0, Ue.y)("popup", re, (() => {
+         ue(!1)
+       }), Re);
+       const Ie = Ne.filter((ee => !1 !== ee.show));
+ ... (34 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2014-L2017` → after: `L2056-L2072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2056-L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L2056-L2072) · [Before (L2014-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2014-L2017)

```diff
-       const {
-         file: Hx
-       } = TO(xx);
-       return new Set(uO(xx, Hx).flatMap((xx => xx.names)))
+       let {
+         className: Me,
+         style: Pe,
+         vw: Be,
+         maxPx: fe,
+         children: Ee
+       } = ee;
+       console.assert("number" === typeof Be && "number" === typeof fe, "vw and maxPx passed to Text must be numbers");
+       const Ne = window.innerWidth * (Be / 100) > fe ? `${fe}px` : `${Be}vw`;
+       return (0, Ue.jsx)("div", {
+         className: Me,
+         style: {
+           ...Pe,
+           fontSize: Ne
+         },
+         children: Ee
+ ... (1 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2021-L2026` → after: `L2081-L2090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2081-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L2081-L2090) · [Before (L2021-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2021-L2026)

```diff
-       const {
-         file: Hx
-       } = TO(xx), Ox = new Set, rx = xx => {
-         Fx().isCallExpression(xx) && Fx().isIdentifier(xx.expression) && Ox.add(xx.expression.text), Fx().forEachChild(xx, rx)
-       };
-       return rx(Hx), Ox
+       let {
+         tasks: Me,
+         lastDisplayedTasks: Pe
+       } = ee;
+       return (0, Ue.jsx)(Ue.Fragment, {
+         children: Object.keys(Me).map((ee => (0, Ue.jsx)(ue, {
+           task: Me[ee],
+           lastDisplayedAs: Pe[ee]
+         }, Me[ee].text)))
+       })
```

#### 101. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2030-L2044` → after: `L2094-L2141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2094-L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L2094-L2141) · [Before (L2030-L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2030-L2044)

```diff
-       return !TO(xx).hasErrors
-     }
- 
-     function BO(xx, Hx) {
-       return Fx().isCallExpression(xx) && Fx().isPropertyAccessExpression(xx.expression) && "api" === xx.expression.expression.getText(Hx)
-     }
- 
-     function ZO(xx, Hx) {
-       var Ox;
-       const rx = xx.getPropertiesOfType(xx.getNonNullableType(Hx)),
-         Kx = null !== (Ox = rx.find((xx => "color" === xx.name))) && void 0 !== Ox ? Ox : rx[0];
-       if (!Kx) return;
-       const hx = xx.typeToString(xx.getNonNullableType(xx.getTypeOfSymbol(Kx))),
-         cx = "color" === Kx.name ? '"red"' : hx.includes("number") ? "1" : "boolean" === hx ? "true" : '"..."';
-       return `{ ${Kx.name}: ${cx} }`
+       let {
+         task: Me,
+         lastDisplayedAs: Pe
+       } = ee;
+       const [Be, Ee] = (0, fe.useState)(null !== Pe && void 0 !== Pe && Pe.progress ? Pe.progress / Me.goal : 0), [Ne, Qe] = (0, fe.useState)(!1), [Fe, ge] = (0, fe.useState)(Me.claimed || !1);
+       return (0, fe.useEffect)((() => {
+         Ee(Me.progress / Me.goal)
+       }), [Me.progress, Me.goal]), Fe ? null : (0, Ue.jsxs)("div", {
+         className: "Task",
+         children: [(0, Ue.jsx)("div", {
+           className: "TaskDescDiv",
+           children: (0, Ue.jsx)(Ke, {
+             className: "",
+             style: {},
+             vw: 1.5,
+             maxPx: 30,
+ ... (32 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2048-L2093` → after: `L2145-L2206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2145-L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L2145-L2206) · [Before (L2048-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2048-L2093)

```diff
-       return xx.isUnion() ? xx.types.every((xx => 0 !== (xx.flags & Fx().TypeFlags.Object))) : 0 !== (xx.flags & Fx().TypeFlags.Object)
-     }
- 
-     function CO(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const rx = xx.getNonNullableType(Hx);
-       if (rx.isUnion()) {
-         const Hx = [...new Set(rx.types.map((Hx => CO(xx, Hx, Ox))))];
-         return Hx.length > 7 ? `${Hx.slice(0,7).join(" or ")} or ...` : Hx.join(" or ")
-       }
-       if (rx.isStringLiteral()) return `"${rx.value}"`;
-       if (rx.isNumberLiteral()) return `${rx.value}`;
-       if (rx.flags & Fx().TypeFlags.StringLike) return "text";
-       if (rx.flags & Fx().TypeFlags.NumberLike) return "a number";
-       if (rx.flags & Fx().TypeFlags.BooleanLike) return "true or false";
-       if (xx.isTupleType(rx)) {
- ... (30 more removed lines; see GitHub link above)
+       let {
+         task: Me,
+         close: Pe
+       } = ee;
+       const [Be, Ee] = (0, fe.useState)({}), [Ne, Qe] = (0, fe.useState)("closed");
+       (0, fe.useEffect)((() => {
+         let ee;
+         return "animStart" === Ne && (ee = setTimeout((() => {
+           Qe("animEnd")
+         }), 700)), () => {
+           clearTimeout(ee)
+         }
+       }), [Ne]), (0, ke.e)((() => {
+         ge.gameBridge.send("completeTask", Me.text)
+       }));
+       const Ke = (0, Fe.k)("currencyAmounts");
+ ... (46 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2096-L2114` → after: `L2209-L2223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2209-L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L2209-L2223) · [Before (L2096-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2096-L2114)

```diff
-     function vO(xx, Hx) {
-       const Ox = new Set,
-         rx = Kx => {
-           if (BO(Kx, xx)) {
-             var hx, cx, Jx;
-             const rx = Hx.getResolvedSignature(Kx),
-               tx = null !== (hx = null === rx || void 0 === rx ? void 0 : rx.getParameters()) && void 0 !== hx ? hx : [],
-               Sx = new Set((null !== (cx = null === rx || void 0 === rx || null === (Jx = rx.getDeclaration()) || void 0 === Jx ? void 0 : Jx.typeParameters) && void 0 !== cx ? cx : []).map((xx => xx.name.text)));
-             Kx.arguments.forEach(((Hx, rx) => {
-               var hx;
-               const cx = null === (hx = tx[rx]) || void 0 === hx ? void 0 : hx.valueDeclaration,
-                 Jx = cx && Fx().isParameter(cx) ? cx : void 0;
-               if (Hx.kind === Fx().SyntaxKind.NullKeyword && null !== Jx && void 0 !== Jx && Jx.type && !yO(Jx.type, Sx) && !/\b(?:null|any|unknown)\b/.test(Jx.type.getText())) {
-                 const Hx = !!Jx.questionToken || !!Jx.initializer || !!Jx.dotDotDotToken,
-                   hx = rx === Kx.arguments.length - 1,
-                   cx = Hx ? hx ? "leave it out" : "give undefined instead" : "give it a value";
- ... (3 more removed lines; see GitHub link above)
+     function Se() {
+       const [ee, Me] = (0, fe.useState)(0);
+       (0, fe.useEffect)((() => {
+         Me(1)
+       }), []);
+       return (0, Ue.jsx)(Ue.Fragment, {
+         children: Array.from({
+           length: 40
+         }).map(((Me, Pe) => (0, Ue.jsx)(Oe.c, {
+           name: "star",
+           className: "3x UiCurrencyIcon OpenStar",
+           style: {
+             bottom: 50 * ee * Math.cos(Pe / 40 * (2 * Math.PI)) + 50 + "vh",
+             left: 50 * ee * Math.sin(Pe / 40 * (2 * Math.PI)) + "vh",
+             opacity: 0 === ee ? 1 : 0
```

#### 104. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2116-L2118` → after: `L2225-L2226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2225-L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L2225-L2226) · [Before (L2116-L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2116-L2118)

```diff
-           Fx().forEachChild(Kx, rx)
-         };
-       return rx(xx), [...Ox]
+         }, Pe)))
+       })
```

#### 105. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2121-L2122` → after: `L2243-L2249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2243-L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L2243-L2249) · [Before (L2121-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2121-L2122)

```diff
-     function xr(xx, Hx) {
-       return !!xx && BO(xx, Hx) && "createEnchantmentAttributesForItem" === xx.expression.name.text
+     function ae(ee) {
+       var Me, Pe;
+       let {
+         byId: Be,
+         localId: fe
+       } = ee;
+       return null === fe ? null : null !== (Me = null === (Pe = Be[fe]) || void 0 === Pe ? void 0 : Pe.name) && void 0 !== Me ? Me : null
```

#### 106. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2126-L2127` → after: `L2253-L2256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2253-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L2253-L2256) · [Before (L2126-L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2126-L2127)

```diff
-       let Hx = xx;
-       for (; Fx().isParenthesizedExpression(Hx.parent) || Fx().isArrayLiteralExpression(Hx.parent) || Fx().isSpreadElement(Hx.parent) || Fx().isSpreadAssignment(Hx.parent) || Fx().isShorthandPropertyAssignment(Hx.parent) || Fx().isPropertyAssignment(Hx.parent) && Hx.parent.initia … [truncated]
+       let {
+         lbStats: Me,
+         storedState: Pe = {}
+       } = ee;
```

#### 107. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2129` → after: `L2258-L2527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2258-L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L2258-L2527) · [Before (L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2129)

```diff
-         parent: Ox
+         userContext: Be
+       } = (0, Ie.c)(), Ee = (0, ne.e)("players", ae), [Ne, Qe] = (0, fe.useState)(Pe.selectedCat || (null === Me || void 0 === Me ? void 0 : Me[0]) || null), [Fe, Ke] = (0, fe.useState)(Pe.selectedTimeframe || "Today"), [ke, ie] = (0, fe.useState)(null);
+       (0, fe.useEffect)((() => {
+         null === Ne && null !== Me && Me.length > 0 && Qe(Me[0])
+       }), [Me, Ne]);
+       const [de, me] = (0, fe.useState)(Pe.seeingTop || !1), [Oe, Re] = (0, fe.useState)(!1), ue = (0, fe.useCallback)((() => {
+         null !== Ne && null !== Fe && (ge.gameBridge.send("requestLeaderboard", {
+           category: Ne.value,
+           timeframe: Fe,
+           seeTop: de
+         }), Se(!0), Xe && le(null))
+       }), [Ne, Fe, Pe, de]);
+       (0, fe.useEffect)((() => {
+         ue(), Pe.selectedCat = Ne, Pe.selectedTimeframe = Fe, Pe.seeingTop = de
+       }), [Ne, Fe, Pe, de, ue]), (0, fe.useEffect)((() => {
+         if ((null === ke || void 0 === ke ? void 0 : ke.length) > 0)
+ ... (254 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2131` → after: `L2529-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2529-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L2529-L2538) · [Before (L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2131)

```diff
-       return Fx().isBinaryExpression(Ox) && Ox.left === Hx && Ox.operatorToken.kind >= Fx().SyntaxKind.FirstAssignment && Ox.operatorToken.kind <= Fx().SyntaxKind.LastAssignment || (Fx().isForOfStatement(Ox) || Fx().isForInStatement(Ox)) && Ox.initializer === Hx || (Fx().isPrefix … [truncated]
+       return (0, Ue.jsx)("div", {
+         className: "MenuHeader",
+         children: Object.keys(Be).map((ee => Be[ee].getIsDefined() ? (0, Ue.jsx)("div", {
+           className: "MenuHeaderCategory " + (ee === Me ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
+           onClick: () => {
+             Pe(ee)
+           },
+           children: Be[ee].Title
+         }, ee) : null))
+       })
```

#### 109. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2134-L2142` → after: `L2541-L2561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2541-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L2541-L2561) · [Before (L2134-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2134-L2142)

```diff
-     function Or(xx, Hx, Ox, rx) {
-       var Kx, hx;
-       if (!Hx || "ItemAttributes" !== (null === (Kx = rx.getNonNullableType(Hx).aliasSymbol) || void 0 === Kx ? void 0 : Kx.name)) return !1;
-       if (xr(xx, Ox)) return !0;
-       const cx = Fx().isIdentifier(xx) ? rx.getSymbolAtLocation(xx) : void 0,
-         Jx = 1 === (null === cx || void 0 === cx || null === (hx = cx.declarations) || void 0 === hx ? void 0 : hx.length) ? cx.declarations[0] : void 0;
-       if (!Jx || !Fx().isVariableDeclaration(Jx) || !xr(Jx.initializer, Ox)) return !1;
-       const tx = xx => Fx().isIdentifier(xx) && Hr(xx) && rx.getSymbolAtLocation(xx) === cx || !0 === Fx().forEachChild(xx, tx);
-       return 0 !== (Jx.parent.flags & Fx().NodeFlags.Const) || !tx(Ox)
+     function Le() {
+       const ee = (0, Fe.k)("currencyAmounts");
+       return (0, Ue.jsx)("div", {
+         className: "TopScreenCurrencies",
+         children: Object.keys(null !== ee && void 0 !== ee ? ee : {}).map((Me => {
+           const Pe = ee[Me];
+           return Pe.hidden ? null : (0, Ue.jsxs)("div", {
+             className: "TopScreenCurrencyDiv",
+             children: [(0, Ue.jsx)(Oe.c, {
+               name: Pe.icon,
+               className: "3x UiCurrencyIcon",
+               style: {
+                 color: Pe.iconColour
+               }
+             }), (0, Ue.jsx)("div", {
+               className: "UiCurrencyAmount",
+ ... (5 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2145-L2154` → after: `L2564-L2633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2564-L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L2564-L2633) · [Before (L2145-L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2145-L2154)

```diff
-     function rr(xx, Hx) {
-       const Ox = new Set,
-         rx = Kx => {
-           if (BO(Kx, xx)) {
-             var hx, cx;
-             const rx = null !== (hx = null === (cx = Hx.getResolvedSignature(Kx)) || void 0 === cx ? void 0 : cx.getParameters()) && void 0 !== hx ? hx : [];
-             Kx.arguments.forEach(((hx, cx) => {
-               const Jx = rx[cx];
-               Jx && Or(hx, Hx.getTypeOfSymbol(Jx), xx, Hx) && Ox.add(`${Kx.expression.getText(xx)} can't take api.createEnchantmentAttributesForItem(...) as ${Jx.name} (value ${cx+1}): put it in { customAttributes: ... }, or it throws when that line runs.`)
-             }))
+     function Ce(ee) {
+       let {
+         tasks: Me
+       } = ee;
+       return (0, Ue.jsxs)("a", {
+         className: "MenuDiscordButtonWrapper",
+         href: "https://discord.gg/playbloxd",
+         target: "_blank",
+         rel: "noreferrer",
+         onClick: () => {
+           Xe.k.setItem("DiscordPressed", !0), ge.gameBridge.send("setServerCookie", {
+             key: "joinDiscord",
+             value: "true"
+           }), (0, Ge.b)("discord_visit"), "joinDiscord" in Me && de.i.cU("clientTaskProgress", {
+             taskId: "joinDiscord",
+             progress: 1
+ ... (54 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2156-L2158` → after: `L2635-L2674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2635-L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L2635-L2674) · [Before (L2156-L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2156-L2158)

```diff
-           Fx().forEachChild(Kx, rx)
-         };
-       return rx(xx), [...Ox]
+         }, Ee("worldSocial:playedWithYou"));
+       const ke = ee => {
+         Fe((Me => [...Me, ee])), Be(ee).finally((() => {
+           Fe((Me => Me.filter((Me => Me !== ee))))
+         }))
+       };
+       return (0, Ue.jsx)(Ue.Fragment, {
+         children: ge.map(((ee, Me) => {
+           let {
+             player: Pe,
+             status: Be
+           } = ee;
+           return (0, Ue.jsx)(FM.e, {
+             zIndex: ge.length - Me,
+             player: Pe,
+             status: Be,
+ ... (24 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2162` → after: `L2686-L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2686-L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L2686-L2691) · [Before (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2162)

```diff
-       return TO(xx).file
+       return uM.includes(ee)
+     }
+ 
+     function SM(ee, Me) {
+       const Pe = (0, iM.nb)(ee);
+       return null !== Me && (0, iM.nb)(Me) === Pe || (0, RM.c)().some((ee => (0, iM.nb)(ee.name) === Pe))
```

#### 113. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2166-L2169` → after: `L2696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L2696) · [Before (L2166-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2166-L2169)

```diff
-       return {
-         from: xx.getFullStart(),
-         to: xx.getEnd()
-       }
+       return `worldSocialSeen:${ee}`
```

#### 114. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2173-L2218` → after: `L2700-L2722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2700-L2722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L2700-L2722) · [Before (L2173-L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2173-L2218)

```diff
-       if (!/\buse_?prefab\s*\(/i.test(xx)) return {
-         code: xx,
-         calls: []
-       };
-       const Hx = Kr(xx),
-         Ox = function(xx) {
-           const Hx = new Map;
-           for (const Ox of xx.statements)
-             if (Fx().isVariableStatement(Ox))
-               for (const xx of Ox.declarationList.declarations)
-                 if (Fx().isIdentifier(xx.name) && "CONFIG" === xx.name.text && xx.initializer && Fx().isObjectLiteralExpression(xx.initializer))
-                   for (const Ox of xx.initializer.properties) Fx().isPropertyAssignment(Ox) && (Fx().isIdentifier(Ox.name) || Fx().isStringLiteral(Ox.name)) && Hx.set(Ox.name.text, Ox.initializer.getText());
-           return Hx
-         }(Hx),
-         rx = [],
-         Kx = [],
- ... (30 more removed lines; see GitHub link above)
+       return !ee || rM.has(ee) || !0 === Xe.k.getItem(IM(ee))
+     }
+ 
+     function bM(ee) {
+       ee && !rM.has(ee) && (rM.add(ee), Xe.k.setItem(IM(ee), !0))
+     }
+     var vM = Pe(3536),
+       nM = Pe(3538);
+ 
+     function AM(ee) {
+       let {
+         show: Me,
+         onClose: Pe,
+         opener: Be
+       } = ee;
+       const {
+ ... (7 more added lines; see GitHub link above)
```

#### 115. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2220-L2224` → after: `L2724-L2737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2724-L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L2724-L2737) · [Before (L2220-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2220-L2224)

```diff
-       }
-       return {
-         code: QO(xx, Kx),
-         calls: rx
-       }
+       }), [Me]), (0, Ue.jsx)(Ne.c, {
+         show: Me && null !== Ee,
+         close: Pe,
+         togglePointerLock: !1,
+         className: "WorldSocialBackgroundScreen",
+         globallyUniqueKey: "WorldSocialPopup",
+         doGameplayStartStopOnShow: !0,
+         ignorePressesAsShown: "icon" !== Be,
+         children: Me && null !== Ee && (0, Ue.jsx)(aM, {
+           lobbyName: Ee,
+           worldCode: null !== Qe && void 0 !== Qe ? Qe : Ee,
+           onClose: Pe
+         }, Ee)
+       })
```

#### 116. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2228-L2240` → after: `L2741-L2806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2741-L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L2741-L2806) · [Before (L2228-L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2228-L2240)

```diff
-       if (!/=\s*(?:on[A-Z]\w*|tick|playerCommand)\b/.test(xx)) return xx;
-       const Hx = Kr(xx),
-         Ox = new Set(Hx.statements.flatMap((xx => Fx().isFunctionDeclaration(xx) && xx.name ? [xx.name.text] : []))),
-         rx = [];
-       for (const Kx of Hx.statements)
-         if (Fx().isExpressionStatement(Kx) && Fx().isBinaryExpression(Kx.expression) && Kx.expression.operatorToken.kind === Fx().SyntaxKind.EqualsToken && Fx().isIdentifier(Kx.expression.left) && Ox.add(Kx.expression.left.text), Fx().isVariableStatement(Kx))
-           for (const xx of Kx.declarationList.declarations) {
-             const Hx = xx.initializer;
-             Hx && Fx().isIdentifier(Hx) && NO(Hx.text) && !Ox.has(Hx.text) && rx.push({
-               from: Hx.getStart(),
-               to: Hx.getEnd(),
-               text: "function () {}"
-             }), Hx && Fx().isIdentifier(xx.name) && Ox.add(xx.name.text)
+       var Me;
+       let {
+         lobbyName: Pe,
+         worldCode: Be,
+         onClose: Ee
+       } = ee;
+       const {
+         t: Ne
+       } = (0, je.A)(), Qe = (0, fe.useRef)(null), {
+         settings: Fe,
+         loading: ge,
+         answered: Ke,
+         change: ke,
+         retry: de
+       } = (0, fM.k)(Pe), me = (0, se.l)(), Re = (0, ne.h)("players"), ue = (0, ne.h)("hiddenPlayerNames"), [Ze, Se] = (0, fe.useState)([]), [re, De] = (0, fe.useState)([]), [be, ve] = (0, fe.useState)(!1), ae = (0, vM.d)(), oe = (0, fe.useMemo)((() => {
+         var ee, Me;
+ ... (50 more added lines; see GitHub link above)
```

#### 117. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2242` → after: `L2808-L3041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2808-L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L2808-L3041) · [Before (L2242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2242)

```diff
-       return QO(xx, rx)
+           return !0
+         }, rM = ee => {
+           if (ye && le) return {
+             on: (0, EM.i)(le.whitelist, ee),
+             onChange: Me => {
+               (0, BM.reportAnalyticsClick)({
+                 id: "world_social.whitelist_toggle",
+                 value: Me ? "on" : "off"
+               }), ke(Me ? {
+                 whitelistAdd: [ee]
+               } : {
+                 whitelistRemove: ee
+               }, (Pe => (0, EM.p)(Pe, [ee], Me)))
+             }
+           }
+         }, IM = async (ee, Me) => {
+ ... (218 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2245-L2253` → after: `L3046-L3060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3046-L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L3046-L3060) · [Before (L2245-L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2245-L2253)

```diff
-     function tr(xx, Hx) {
-       if (!xx.includes("api.setBlockRect(")) return xx;
-       const Ox = Kr(xx);
-       if (Ox.statements.some((xx => {
-           var Hx;
-           return Fx().isFunctionDeclaration(xx) && "fillBox" === (null === (Hx = xx.name) || void 0 === Hx ? void 0 : Hx.text) && 3 !== xx.parameters.length
-         }))) return xx;
-       const rx = [],
-         Kx = xx => {
+     function JM(ee) {
+       let {
+         show: Me,
+         onClose: Pe,
+         option: Be
+       } = ee;
+       const Ee = (0, ne.e)("connectedGame", (ee => (0, oM.c)(ee) ? ee.lobbyName : null));
+       return function(ee) {
+         const {
+           gameEntrySource: Me,
+           loadingOverlayVisible: Pe
+         } = (0, We.o)(["gameEntrySource", "loadingOverlayVisible"]), {
+           userContext: Be
+         } = (0, Ie.c)(), Ee = (0, ne.h)("localPlayerAlive"), Ne = (0, ne.e)("players", (ee => null !== ee.localId && void 0 !== ee.byId[ee.localId])), Qe = (0, wM.h)(), Fe = (0, fe.useRef)(null), ge = (0, fe.useRef)(null), Ue = "worldCreation" === Me, Ke = Be.whamm, ke = Be.getPe … [truncated]
+         (0, fe.useEffect)((() => {
```

#### 119. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2255-L3894` → after: `L3062-L4336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3062-L4336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L3062-L4336) · [Before (L2255-L3894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L2255-L3894)

```diff
-           Fx().isFunctionDeclaration(xx) && "fillBox" === (null === (hx = xx.name) || void 0 === hx ? void 0 : hx.text) || (BO(xx, Ox) && "setBlockRect" === xx.expression.name.text && 3 === xx.arguments.length && !Hx.includes(xx.getText()) && rx.push({
-             from: xx.expression.getStart(),
-             to: xx.expression.getEnd(),
-             text: "fillBox"
-           }), Fx().forEachChild(xx, Kx))
-         };
-       return Kx(Ox), QO(xx, rx)
-     }
-     const Sr = [{
-         name: "parkour",
-         kind: "game",
-         title: "Parkour / obby",
-         category: "parkour",
-         summary: "A course to the finish, built for you in stages that get harder (or your own course): checkpoint blocks save progress, falling or kill blocks send you back, your time is shown and the best one saved",
-         keywords: ["parkour", "parkor", "obby", "obbie", "obby that gets harder", "checkpoint", "checkpoints", "course", "jumps", "finish", "speedrun", "kill brick", "killbrick", "tower", "tower of hell", "climb", "stage", "stages", "gets harder", "difficulty"],
-         howItPlays: 'With buildCourse (the default) the game builds its own course on the first join: a line of platforms going east from startPosition (or, with courseShape "tower", a climb spiralling up around startPosition, a block higher every jump) in `stages` stages of `jum … [truncated]
- ... (1624 more removed lines; see GitHub link above)
+           null !== ee && (null === (Me = ge.current) || void 0 === Me ? void 0 : Me.lobbyName) !== ee && null !== VM(ee, Ue, Ke, ke) && (ge.current = (0, fM.h)(ee))
+         }), [Ue, ee, Ke, ke]), (0, fe.useEffect)((() => {
+           if (null !== ee && (!Pe && Ee && Ne)) return Qe.whenShown((() => {
+             var Me;
+             const Pe = Fe.current === ee ? null : VM(ee, Ue, Ke, ke);
+             if (null === Pe) return;
+             const Be = (null === (Me = ge.current) || void 0 === Me ? void 0 : Me.lobbyName) === ee ? ge.current : (0, fM.h)(ee);
+             ge.current = null, Fe.current = ee,
+               function(ee, Me, Pe, Be) {
+                 const {
+                   lobbyName: fe
+                 } = ee, Ee = () => {
+                   ! function(ee, Me) {
+                     if (!YM()) return void Me(!0);
+                     const Pe = performance.now() + CM;
+                     let Be = 0;
+ ... (1259 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3896-L3899` → after: `L4338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L4338) · [Before (L3896-L3899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L3896-L3899)

```diff
-           key: "levelXpBase",
-           kind: "number",
-           value: "100",
-           about: "XP needed to go from level 1 to level 2"
+           opacity: .4
```

#### 121. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3901-L3904` → after: `L4340-L4342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4340-L4342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L4340-L4342) · [Before (L3901-L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L3901-L3904)

```diff
-           key: "levelXpGrowth",
-           kind: "number",
-           value: "50",
-           about: "how much more XP each level after that needs (0: every level needs the same)"
+           opacity: 1
+         }] : [{
+           transform: "translateX(0)"
```

#### 122. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3906-L3909` → after: `L4344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L4344) · [Before (L3906-L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L3906-L3909)

```diff
-           key: "levelUpCoins",
-           kind: "number",
-           value: "25",
-           about: "coins for each level up (0: none)"
+           transform: "translateX(-0.25rem)"
```

#### 123. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3911-L3914` → after: `L4346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L4346) · [Before (L3911-L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L3911-L3914)

```diff
-           key: "ranks",
-           kind: "list",
-           value: '[["Newbie", 1, "white"], ["Pro", 5, "lime"], ["Expert", 10, "aqua"], ["Legend", 20, "gold"]]',
-           about: "ranks as [name, level it starts at, colour], lowest first; the rank shows before the player's name in chat"
+           transform: "translateX(0.25rem)"
```

#### 124. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3916-L3924` → after: `L4348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L4348) · [Before (L3916-L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L3916-L3924)

```diff
-           key: "saveProgress",
-           kind: "boolean",
-           value: "true",
-           about: "true: level, XP, kills and deaths are kept after a player leaves"
-         }],
-         code: '// XP and levels: players earn XP for kills, mobs, mining and playing. Enough XP levels them up (each level needs more),\n// and their level gives them a rank, shown before their name in chat and on their sidebar. /stats shows their stats.\n// Other code can give X … [truncated]
-         changeable: [{
-           name: "levelUp",
-           about: "what a level-up gives and says: coins, items, a message, a rank announcement"
+           transform: "translateX(-0.15rem)"
```

#### 125. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3926-L3929` → after: `L4350-L9696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4350-L9696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L4350-L9696) · [Before (L3926-L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L3926-L3929)

```diff
-           name: "xpNeeded",
-           about: "how much XP a level needs, e.g. doubling every level"
-         }],
-         setup: "Nothing to build. Turn PvP on for XP from kills, and allow mobs for XP and coins from mobs."
+           transform: "translateX(0)"
+         }];
+         for (const Be of null !== (Me = null === (Pe = Xe.current) || void 0 === Pe ? void 0 : Pe.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== Me ? Me : []) {
+           var Me, Pe;
+           Be.animate(ee, {
+             duration: 280,
+             easing: "ease-out"
+           })
+         }
+       }), [re]);
+       const Ve = (ee, Me, Pe) => {
+           var Be;
+           if ((0, zP.g)().has(Fe)) return void(Pe && clearInterval(ye.current));
+           const fe = null !== (Be = null === me || void 0 === me ? void 0 : me.resultStackable) && void 0 !== Be && Be,
+             Ee = HP(ge.gameBridge.latest("inventory").player),
+             {
+ ... (5331 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3931-L3973` → after: `L9698-L9699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R9698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L9698-L9699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L9698-L9699) · [Before (L3931-L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L3931-L3973)

```diff
-         name: "quests",
-         kind: "feature",
-         title: "Quests",
-         category: "players",
-         summary: "Quests like kill 5 mobs, mine 10 logs, place 25 blocks or walk 100 blocks, each giving coins and items when done, one at a time or all at once, on the sidebar, listed with /quests and saved; can reset every day",
-         keywords: ["quest", "quests", "questing", "questline", "quest line", "quest system", "qwest", "qwests", "quets", "mission", "missions", "mision", "misions", "missons", "daily quest", "daily quests", "daily task", "daily tasks", "daily mission", "daily missions", "daily ch … [truncated]
-         howItPlays: 'Every quest in quests has a goal and a count: kill mobs, kill players, mine blocks, place blocks, collect coins (coins earned any way but from quests) or walk (count is blocks walked). A mob or block named in the goal ("kill zombies", "mine coal") or given as … [truncated]
-         settings: [{
-           key: "quests",
-           kind: "list",
-           names: "item",
-           value: '[{ name: "First Steps", goal: "walk", count: 100, coins: 10 }, { name: "Lumberjack", goal: "mine blocks", block: "Log", count: 10, coins: 20 }, { name: "Builder", goal: "place blocks", count: 25, coins: 25 }, { name: "Miner", goal: "mine blocks", block: "Ore", c … [truncated]
-           about: 'each quest as { name, goal, count, coins, items }, every name different. goal: "kill mobs", "kill players", "mine blocks", "place blocks", "collect coins", "walk" (count in blocks), or words of your own counted with addQuestProgress. A mob or block in the goal ( … [truncated]
-         }, {
-           key: "questsInOrder",
-           kind: "boolean",
- ... (27 more removed lines; see GitHub link above)
+         name: Pe("codeEditor:docsOverviewTutorial"),
+         tutorial: "docsOverview"
```

#### 127. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3975-L4034` → after: `L9701-L10288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R9701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L9701-L10288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L9701-L10288) · [Before (L3975-L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L3975-L4034)

```diff
-         name: "pets",
-         kind: "feature",
-         title: "Pets and eggs",
-         category: "economy",
-         summary: "Hatch eggs bought with coins for random pets, rare ones less often; equipped pets follow you and boost every coin you earn, and are saved",
-         keywords: ["pet", "pets", "pet sim", "pet simulator", "pet simulater", "pet sim 99", "pet simulator 99", "egg", "eggs", "hatch", "hatching", "hatch eggs", "egg hatching", "open eggs", "rare pets", "legendary pet", "pet egg", "pet eggs", "equip pets", "pet follows", "pet t … [truncated]
-         howItPlays: "Each egg in eggs has a price in coins and pets, each with a chance in percent and a coin boost in percent. Standing by an egg's spot in eggPositions (in the same order as eggs) and typing /hatch buys it and hatches a random pet, the rarer the bigger its name  … [truncated]
-         settings: [{
-           key: "eggs",
-           kind: "list",
-           value: '[["Basic Egg", 50, [["Dog", 60, 10], ["Cat", 30, 20], ["Dragon", 10, 50]]], ["Golden Egg", 500, [["Unicorn", 60, 50], ["Phoenix", 35, 100], ["Galaxy Dragon", 5, 300]]]]',
-           about: "the eggs, each [name, price in coins, its pets]; each pet is [name, chance in percent, extra coins it gives in percent]"
-         }, {
-           key: "eggPositions",
-           kind: "list",
-           value: "[[5, 10, 0], [-5, 10, 0]]",
- ... (44 more removed lines; see GitHub link above)
+         name: Pe("codeEditorAiTutorial:tutorialName"),
+         tutorial: "aiHelperOverview"
+       }];
+       return (0, Ue.jsxs)("div", {
+         className: "PromptGenericPopup CodeEditorTutorialsPopup",
+         children: [(0, Ue.jsx)("div", {
+           className: "PromptGenericPopupTitle SmallTextBold",
+           children: Pe("codeEditor:tutorialsTitle")
+         }), (0, Ue.jsx)("div", {
+           className: "CodeEditorTutorialsList",
+           children: Be.map((ee => (0, Ue.jsx)(ie.h, {
+             className: "CodeEditorTutorialsListButton",
+             onClick: () => {
+               Me(), (0, AN.M)(ee.tutorial)
+             },
+             children: ee.name
+ ... (572 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4036-L4084` → after: `L10290-L12349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R10290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L10290-L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L10290-L12349) · [Before (L4036-L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L4036-L4084)

```diff
-         name: "fishing",
-         kind: "feature",
-         title: "Fishing",
-         category: "economy",
-         summary: "Players catch random fish by water, with /fish or by casting a fishing rod in, buy faster rods with /buyrod, and sell their fish for coins with /sell or on a sell pad",
-         keywords: ["fishing", "fish", "fishes", "fishing sim", "fishing simulator", "fishing game", "fisherman", "fishermen", "fisher", "catch fish", "catching fish", "go fishing", "fishing rod", "fishing rods", "rod", "rods", "better rods", "rare fish", "sell fish", "fish market … [truncated]
-         howItPlays: "Each fish in fishTable is [fish, chance, price]: the chances are weights, so bigger is more common. Standing within waterDistance blocks of water, /fish catches a random fish after catchSeconds; casting a fishing rod into water works too, with the game's own  … [truncated]
-         settings: [{
-           key: "fishTable",
-           kind: "list",
-           names: "item",
-           value: '[["Wheatfish", 45, 2], ["Moonfish", 30, 5], ["Needlefish", 15, 10], ["Oarfish", 8, 25], ["Pearlescent Moonfish", 2, 100]]',
-           about: "the fish, each [fish item, chance (bigger is more common), coins it sells for]"
-         }, {
-           key: "catchSeconds",
-           kind: "number",
- ... (33 more removed lines; see GitHub link above)
+         value: "world",
+         label: Ne("codeEditorWorld:title")
+       }];
+       fe && Fe.push({
+         value: "ai",
+         label: Ne("codeEditorWorld:aiPane")
+       });
+       return (0, Ue.jsx)("div", {
+         className: "CodeEditorPaneSwitch",
+         children: (0, Ue.jsx)(sN.d, {
+           options: Fe,
+           value: Qe,
+           onChange: ee => {
+             "world" !== ee ? (fe && Ee(), Pe("hidden")) : "hidden" === Me ? Be() : Ee()
+           },
+           ariaLabel: Ne("codeEditorWorld:panes"),
+ ... (2044 more added lines; see GitHub link above)
```

#### 129. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4086-L4109` → after: `L12351-L13517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R12351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L12351-L13517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L12351-L13517) · [Before (L4086-L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L4086-L4109)

```diff
-         name: "starterKit",
-         kind: "feature",
-         title: "Starter kit",
-         category: "players",
-         summary: "Items every player gets when they join and again after respawning, with armour put on for them",
-         keywords: ["kit", "starter kit", "starterkit", "starting items", "when they join", "when they respawn", "when you join", "when you respawn", "on join", "on respawn", "respawn", "start items", "give items", "items on join", "items on spawn", "respawn items", "inventory", " … [truncated]
-         howItPlays: "Every player gets kitItems when they join, and again each time they respawn after dying if giveOnRespawn is on. Each piece of armour in wornArmour is put on them. With emptyInventoryFirst on, their inventory is emptied first, so the kit never piles up.",
-         settings: [{
-           key: "kitItems",
-           kind: "list",
-           names: "item",
-           value: '[["Stone Sword", 1], ["Wood Pickaxe", 1], ["Bread", 5]]',
-           about: "the items each player gets, as [item, amount]"
-         }, {
-           key: "wornArmour",
-           kind: "list",
- ... (8 more removed lines; see GitHub link above)
+         strokeDashoffset: 0
+       }], {
+         delay: 400,
+         duration: 600,
+         fill: "forwards"
+       })
+     }
+     const uM = (0, fe.forwardRef)((function(ee, Me) {
+       let {
+         className: Pe
+       } = ee;
+       const Be = "round" === (0, OM.nb)().hudShape;
+       return (0, Ue.jsx)("svg", {
+         className: Pe,
+         viewBox: "0 0 100 100",
+         preserveAspectRatio: "none",
+ ... (1151 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4111-L4119` → after: `L13519-L13785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R13519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L13519-L13785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L13519-L13785) · [Before (L4111-L4119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L4111-L4119)

```diff
-           key: "emptyInventoryFirst",
-           kind: "boolean",
-           value: "true",
-           about: "true: a player's inventory is emptied before they get the kit"
-         }],
-         code: '// Starter kit: every player gets the kit items when they join, and again when they respawn after dying. Armour in\n// CONFIG.wornArmour is put on for them.\nconst armourSlots = { Helmet: 46, Chestplate: 47, Gauntlets: 48, Leggings: 49, Boots: 50 }\n\nfunction onPl … [truncated]
-         changeable: [{
-           name: "giveStarterKit",
-           about: "what a player is given: the items and the armour"
+           duration: 150,
+           easing: "ease-out"
+         }))
+       }
+     }
+ 
+     function uP(ee, Me, Pe) {
+       let {
+         key: Be,
+         x: fe,
+         y: Ee,
+         reach: Ne
+       } = ee;
+       const Qe = Me - fe,
+         Fe = Pe - Ee,
+         ge = Math.min(1, Ne / (Math.hypot(Qe, Fe) || 1));
+ ... (251 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4122-L4253` → after: `L14984-L14986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R14984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L14984-L14986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L14984-L14986) · [Before (L4122-L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L4122-L4253)

```diff
-         name: "kitSelector",
-         kind: "feature",
-         title: "Kit selector",
-         category: "players",
-         summary: "Players pick a kit (Archer, Tank, Mage...) with /kit <name>, /kits lists them, and they get it when they join and each time they respawn, armour put on. Kits can cost coins or need a level to unlock, and a wait between picks can be set",
-         keywords: ["battlegrounds", "kit selector", "kitselector", "kit select", "select kit", "choose kit", "choose a kit", "pick kit", "pick a kit", "kits", "kit", "classes", "class", "clases", "roles", "loadout", "loadouts", "archer", "tank", "mage", "wizard", "warrior", "kit  … [truncated]
-         howItPlays: "Each kit in kits is a name and its items. /kits lists them; /kit Tank picks one (by name or number). Every player starts with defaultKit and gets their kit when they join and each time they respawn, armour in it put on them, replacing what they had. With chan … [truncated]
-         settings: [{
-           key: "kits",
-           kind: "list",
-           names: "item",
-           value: '[["Archer", [["Iron Bow", 1], ["Arrow", 32], ["Stone Sword", 1], ["Bread", 5]]], ["Tank", [["Iron Sword", 1], ["Diamond Chestplate", 1], ["Diamond Leggings", 1], ["Iron Helmet", 1], ["Bread", 5]]], ["Mage", [["Stone Sword", 1], ["Splash Instant Damage Potion", 4 … [truncated]
-           about: 'the kits, each [kit name, [[item, amount], ...]]; armour in a kit is put on. A kit can end with what unlocks it: { cost: 100 } coins to buy it once, { level: 5 } a level to reach (from the XP and levels prefab), or both: ["Tank", [["Iron Sword", 1]], { cost: 100 … [truncated]
-         }, {
-           key: "defaultKit",
-           kind: "string",
- ... (116 more removed lines; see GitHub link above)
+         opacity: 1,
+         transform: "scale(1)",
+         offset: .25
```

#### 132. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4255-L4300` → after: `L14988-L14995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R14988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L14988-L14995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L14988-L14995) · [Before (L4255-L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L4255-L4300)

```diff
-         name: "luckyBlocks",
-         kind: "feature",
-         title: "Lucky blocks",
-         category: "world",
-         summary: "Breaking a lucky block gives a random surprise: items, coins, a mob or a short effect, told to the player",
-         keywords: ["mystery box", "lucky", "lucky block", "lucky blocks", "luckyblock", "luck", "luky", "surprise", "mystery block", "loot", "chance", "gamble", "prize"],
-         howItPlays: "Breaking a luckyBlock gives one random reward, every one equally likely: one of rewardItems, rewardCoins coins, one of rewardMobs appearing on the spot, or one of rewardEffects for effectSeconds. The player is told what they got. The block drops nothing else. … [truncated]
-         settings: [{
-           key: "luckyBlock",
-           kind: "block",
-           value: '"Lucky Block"',
-           about: "breaking this block gives a random reward"
-         }, {
-           key: "rewardItems",
-           kind: "list",
-           names: "item",
- ... (30 more removed lines; see GitHub link above)
+         opacity: 0,
+         transform: "scale(0.85)",
+         offset: 1
+       }],
+       df = [{
+         opacity: 1,
+         transform: "scale(1.7)",
+         offset: 0
```

#### 133. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4302-L4353` → after: `L14997-L14999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R14997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L14997-L14999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L14997-L14999) · [Before (L4302-L4353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L4302-L4353)

```diff
-         name: "jumpPads",
-         kind: "feature",
-         title: "Jump pads and speed pads",
-         category: "parkour",
-         summary: "Standing on a pad block launches a player up and forward, and a speed block gives a short speed boost",
-         keywords: ["jump pad", "jump pads", "jumppad", "jumppads", "launch pad", "launchpad", "bounce", "bouncy", "boost", "booster", "speed pad", "speed boost", "trampoline", "launch", "fling"],
-         howItPlays: "Standing on a padBlock launches the player upwards with launchPower, and forwards the way they face with forwardPower (0 for straight up). Standing on a speedBlock makes them run faster for speedSeconds. After a pad or speed block works, it waits cooldownSeco … [truncated]
-         settings: [{
-           key: "padBlock",
-           kind: "block",
-           value: '"Block of Emerald"',
-           about: "standing on this block launches a player"
-         }, {
-           key: "launchPower",
-           kind: "number",
-           value: "20",
- ... (36 more removed lines; see GitHub link above)
+         opacity: 1,
+         transform: "scale(1.1)",
+         offset: .2
```

#### 134. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4355-L4413` → after: `L15001-L15003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R15001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L15001-L15003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L15001-L15003) · [Before (L4355-L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L4355-L4413)

```diff
-         name: "abilities",
-         kind: "feature",
-         title: "Player abilities",
-         category: "players",
-         summary: "Powers every player has from joining and after respawning: double jump, higher jumps, low gravity, speed, more health, no fall damage, always night and flying",
-         keywords: ["abilities", "ability", "powers", "power", "perks", "perk", "super powers", "superpowers", "double jump", "doublejump", "double jumps", "triple jump", "air jump", "moon jump", "moon gravity", "low gravity", "lowgravity", "less gravity", "jump higher", "high jum … [truncated]
-         howItPlays: "Every player gets the same abilities when they join, and again after each respawn. doubleJump is how many extra jumps they get in the air. jumpBoost makes jumps higher and speedBoost makes them run faster (1 is normal for both). lowGravity below 1 makes them  … [truncated]
-         settings: [{
-           key: "doubleJump",
-           kind: "number",
-           value: "1",
-           about: "extra jumps in the air: 1 is a double jump, 2 a triple jump, 0 none"
-         }, {
-           key: "jumpBoost",
-           kind: "number",
-           value: "1.5",
- ... (43 more removed lines; see GitHub link above)
+         opacity: .9,
+         transform: "scale(1)",
+         offset: .5
```

#### 135. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4415-L4496` → after: `L15005-L16266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R15005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L15005-L16266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L15005-L16266) · [Before (L4415-L4496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L4415-L4496)

```diff
-         name: "serverBasics",
-         kind: "feature",
-         title: "Server basics",
-         category: "players",
-         summary: "What every server needs: a welcome message and rules, /spawn, /tpa to visit a friend, admin commands (/kick, /tp, /tphere, /announce), a friends-only list, blocks near spawn only admins can change, and small rules: a kill feed, PvP off, respawn protection, no ho … [truncated]
-         keywords: ["server", "my server", "server basics", "smp", "welcome", "welcome message", "rules", "server rules", "tp to spawn", "back to spawn", "tpa", "tpaccept", "teleport to friend", "teleport to a friend", "tp to friend", "admin", "admins", "admin commands", "admin on … [truncated]
-         howItPlays: 'Joining shows welcomeMessage, the rules and the commands; /rules shows the rules again. /spawn sends a player to spawnPosition. With allowTpa, /tpa <name> asks that player, who types /tpaccept (or /tpdeny) within a minute. Players named in admins are admins:  … [truncated]
-         settings: [{
-           key: "admins",
-           kind: "list",
-           value: "[]",
-           about: 'Bloxd names of the admins, e.g. ["YourName"]; they get the admin commands and can build at spawn'
-         }, {
-           key: "welcomeMessage",
-           kind: "string",
-           value: '"Welcome to the server! Have fun!"',
- ... (66 more removed lines; see GitHub link above)
+         opacity: 0,
+         transform: "scale(0.85)",
+         offset: 1
+       }],
+       mf = {
+         duration: 300,
+         easing: "ease-out",
+         fill: "forwards"
+       },
+       Of = {
+         duration: 400,
+         easing: "ease-out",
+         fill: "forwards"
+       },
+       Rf = (0, fe.memo)((function() {
+         const ee = (0, fe.useRef)(null),
+ ... (1246 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4498-L4983` → after: `L16268-L16292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R16268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L16268-L16292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L16268-L16292) · [Before (L4498-L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L4498-L4983)

```diff
-       Dr = [{
-         group: "timers",
-         code: "// Ready-made timers: runLater(seconds, fn) runs fn once after some seconds, repeatEvery(seconds, fn) runs it every\n// few seconds, and cancelTimer(id) stops either. Time is counted in tick. The list is a var made on first use, so\n// they can be called from the t … [truncated]
-         helpers: [{
-           name: "runLater",
-           category: "rounds",
-           signature: "runLater(seconds, fn)",
-           about: "Runs fn once, after some seconds. Returns an id for cancelTimer.",
-           example: 'runLater(5, () => api.broadcastMessage("5 seconds later!"))'
-         }, {
-           name: "repeatEvery",
-           category: "rounds",
-           signature: "repeatEvery(seconds, fn)",
-           about: "Runs fn every few seconds, until cancelTimer(id). Returns the id.",
-           example: 'repeatEvery(10, () => spawnMobs("Draugr Zombie", 3, [0, 10, 0], 5))'
-         }, {
- ... (470 more removed lines; see GitHub link above)
+       dN = (0, fe.memo)((function() {
+         var ee;
+         const Me = (0, re.k)("crosshairText"),
+           {
+             interactPrompt: Pe,
+             blockText: Be,
+             neededTool: Ee
+           } = (0, Te.h)("crosshairTarget"),
+           {
+             isTouchScreen: Ne
+           } = (0, Se.o)(["isTouchScreen"]),
+           Qe = (0, MM.u)(),
+           Ke = (0, KN.e)("alt-fire");
+         (0, fe.useEffect)((() => {
+           de.gameBridge.send("setCrosshairInteractPrompt", !Ne || Qe ? "key" : "touch")
+         }), [Ne, Qe]);
+ ... (9 more added lines; see GitHub link above)
```

#### 137. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4985-L5022` → after: `L16294-L16672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R16294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L16294-L16672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L16294-L16672) · [Before (L4985-L5022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L4985-L5022)

```diff
-           name: "aimedBlock",
-           category: "world",
-           signature: "aimedBlock(playerId, range)",
-           about: "The [x, y, z] of the block a player is looking at, up to range blocks away (50 if left out), or null if there is none in range.",
-           example: "const spot = aimedBlock(playerId, 40)"
-         }]
-       }, {
-         group: "fall",
-         code: "// Ready-made falling: whenFallBelow(y, onFall) calls onFall(playerId) when a player's height drops below y, once: again\n// only after they have been back above y. One timer checks everyone a few times a second, however many whenFallBelow\n// there are. The list i … [truncated]
-         uses: ["repeatEvery"],
-         helpers: [{
-           name: "whenFallBelow",
-           category: "players",
-           signature: "whenFallBelow(y, onFall)",
-           about: "Runs onFall(playerId) when a player's height drops below y (they fell off the map or into the void): once, and again only after they were back above y, e.g. after you teleported them. Players who join below y count too. It checks a few times a second, so it is c … [truncated]
-           example: "whenFallBelow(0, (playerId) => api.setPosition(playerId, 0, 10, 0))"
- ... (22 more removed lines; see GitHub link above)
+           str: " needed",
+           style: {
+             opacity: .8
+           }
+         }]);
+         const Re = (0, fe.useRef)(null),
+           ue = JSON.stringify(me ? null !== (ee = Pe.label) && void 0 !== ee ? ee : iN : Oe);
+         var Ze;
+         return (0, jP.f)(me || !!Oe, Re, ue), me ? (0, Ue.jsxs)("div", {
+           ref: Re,
+           className: "CrosshairText SmallTextBold InteractPrompt",
+           children: [(0, Ue.jsx)(kN.e, {
+             noaAction: "alt-fire"
+           }), (0, Ue.jsx)(ge.e, {
+             text: null !== (Ze = Pe.label) && void 0 !== Ze ? Ze : iN
+           })]
+ ... (363 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5024-L5039` → after: `L16674-L16675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R16674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L16674-L16675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L16674-L16675) · [Before (L5024-L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5024-L5039)

```diff
-         group: "randomEvents",
-         code: '// Ready-made random events: randomEvents(everySeconds, events) picks one of the events every few seconds (never the one\n// just before) and announces it. An event is { name, start, end, seconds }: start() runs when it begins, end() (if any)\n// when it is over, s … [truncated]
-         uses: ["repeatEvery", "runLater", "announce"],
-         helpers: [{
-           name: "randomEvents",
-           category: "world",
-           signature: "randomEvents(everySeconds, events)",
-           about: 'Every few seconds picks one of the events (not the one just before), announces "Event: name!" and runs it. events is a list of { name, start, end, seconds }: start() runs when it begins; end() (optional) when it is over; seconds (optional) is how long it lasts,  … [truncated]
-           example: 'randomEvents(120, [{ name: "Double coins", seconds: 60, start: () => setCoinMultiplier(2), end: () => setCoinMultiplier(1) }, { name: "Meteor shower", start: () => itemRain(["Diamond"], 20, [0, 10, 0], 10) }, { name: "Low gravity", seconds: 30, start: () => {  … [truncated]
-         }, {
-           name: "isEventOn",
-           category: "world",
-           signature: "isEventOn(name)",
-           about: "Whether the random event with that name (capitals don't matter) is on now; isEventOn() with no name says whether any is. Use it in your own code, e.g. in onPlayerJoin to give a player who joins during \"Low gravity\" its low gravity. An event that calls setCoinM … [truncated]
-           example: 'if (isEventOn("Low gravity")) setAbility(playerId, "gravity", true)'
-         }]
+         label: "Ease",
+         easing: [.25, .1, .25, 1]
```

#### 139. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5041-L5056` → after: `L16677-L16678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R16677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L16677-L16678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L16677-L16678) · [Before (L5041-L5056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5041-L5056)

```diff
-         group: "leaderboard",
-         code: '// Ready-made leaderboard: showLeaderboard(title, getValue, count) shows the top players on everyone\'s sidebar, best\n// first, and a line for the player themselves if they are further down; getValue(playerId) gives a number. It updates\n// by itself every second, … [truncated]
-         uses: ["setSidebar", "repeatEvery", "runLater"],
-         helpers: [{
-           name: "showLeaderboard",
-           category: "screen",
-           signature: "showLeaderboard(title, getValue, count)",
-           about: 'Shows the top count players (5 if left out, at most 10) for getValue(playerId), a number, best first, on everyone\'s sidebar under title, with a line "You: #7 ..." for a player further down. It keeps itself up to date every second and sits beside your other setS … [truncated]
-           example: 'showLeaderboard("Top coins", (playerId) => getCoins(playerId), 5)'
-         }, {
-           name: "hideLeaderboard",
-           category: "screen",
-           signature: "hideLeaderboard(title)",
-           about: "Takes a leaderboard made with showLeaderboard off everyone's sidebar and stops updating it.",
-           example: 'hideLeaderboard("Top coins")'
-         }]
+         label: "Ease In",
+         easing: BQ.h
```

#### 140. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5058-L5067` → after: `L16680-L16681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R16680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L16680-L16681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L16680-L16681) · [Before (L5058-L5067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5058-L5067)

```diff
-         group: "selling",
-         code: '// Ready-made selling: sellItems(playerId, prices) takes every one of each item in prices from the player\'s inventory and\n// gives coins for it, returning the coins earned (0 if they had none to sell). prices is { "Wheat": 5 } or [["Wheat", 5]],\n// coins for eac … [truncated]
-         uses: ["addCoins"],
-         helpers: [{
-           name: "sellItems",
-           category: "economy",
-           signature: "sellItems(playerId, prices)",
-           about: 'Takes every one of each item in prices from the player\'s inventory and gives coins (addCoins) for them: prices is { "Wheat": 5, "Carrot": 3 } or [["Wheat", 5]], the coins for each item. Returns the coins earned, 0 if they had nothing to sell, so tell the player … [truncated]
-           example: 'const earned = sellItems(playerId, { Wheat: 5, Carrot: 3 }); api.sendMessage(playerId, "Sold for " + earned + " coins")'
-         }]
+         label: "Ease Out",
+         easing: BQ.j
```

#### 141. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5069-L5085` → after: `L16683-L18599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R16683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L16683-L18599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L16683-L18599) · [Before (L5069-L5085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5069-L5085)

```diff
-         group: "lava",
-         code: '// Ready-made rising lava: risingLava(corner1, corner2, everySeconds, block) fills the box between two corners [x, y, z]\n// one layer at a time from its lowest y, a new layer every few seconds (the first after the first few seconds), with\n// Lava unless another b … [truncated]
-         uses: ["repeatEvery", "cancelTimer", "fillBox", "whenWorldLoaded"],
-         helpers: [{
-           name: "risingLava",
-           category: "world",
-           signature: "risingLava(corner1, corner2, everySeconds, block)",
-           about: 'Fills the box between two corners [x, y, z] one layer at a time from its lowest y, a new layer every everySeconds (the first one after the first everySeconds), with block ("Lava" if left out): rising lava, a flood. It only fills empty spots, so a parkour or buil … [truncated]
-           example: "const lava = risingLava([0, 10, 0], [30, 40, 30], 8)"
-         }, {
-           name: "stopLava",
-           category: "world",
-           signature: "stopLava(handle, clear)",
-           about: "Stops a risingLava (the handle it returned). With clear true it also takes away the blocks it placed, and only those, e.g. for the next round. Returns nothing.",
-           example: "stopLava(lava, true)"
-         }]
- ... (1 more removed lines; see GitHub link above)
+         label: "Ease In Out",
+         easing: BQ.e
+       }],
+       EQ = 200,
+       NQ = 150;
+ 
+     function QQ(ee) {
+       const Me = ee => Number(ee.toFixed(3)).toString();
+       return `cubic-bezier(${Me(ee[0])}, ${Me(ee[1])}, ${Me(ee[2])}, ${Me(ee[3])})`
+     }
+ 
+     function FQ(ee, Me) {
+       return {
+         cx: 25 + ee * NQ,
+         cy: 25 + (1 - Me) * NQ
+       }
+ ... (1901 more added lines; see GitHub link above)
```

#### 142. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5087-L5092` → after: `L18601-L18641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R18601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L18601-L18641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L18601-L18641) · [Before (L5087-L5092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5087-L5092)

```diff
-         group: xx.group,
-         code: xx.code,
-         ...xx.uses ? {
-           uses: xx.uses
-         } : {}
-       })))));
+         onLostPointerCapture: Qe,
+         children: [(0, Ue.jsx)(cQ.b, {
+           icon: Me.icon,
+           keyboardHint: (0, jQ.b)(Me.keycode),
+           padGlyph: Pe,
+           onPointerDown: ee => {
+             try {
+               ee.currentTarget.setPointerCapture(ee.pointerId)
+             } catch {
+               return
+             }
+             null === Be.current && de.gameBridge.send("pressCustomButton", {
+               id: Me.id,
+               down: !0
+             }), Be.current = ee.pointerId
+           },
+ ... (25 more added lines; see GitHub link above)
```

#### 143. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5095-L5101` → after: `L18644-L18705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R18644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L18644-L18705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L18644-L18705) · [Before (L5095-L5101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5095-L5101)

```diff
-       const {
-         file: Hx,
-         hasErrors: Ox
-       } = TO(`(${xx})`), rx = Hx.statements[0];
-       if (Ox || 1 !== Hx.statements.length || !rx || !Fx().isExpressionStatement(rx)) return null;
-       const Kx = rx.expression;
-       return Fx().isParenthesizedExpression(Kx) ? Kx.expression : Kx
+       return null === ee.watching ? "flying" : ee.close ? "close" : "chase"
+     }
+     const NF = (0, fe.memo)((function() {
+         const ee = (0, re.k)("_spectatorHud"),
+           {
+             t: Me
+           } = (0, De.A)(),
+           [Pe, Be] = (0, fe.useState)(null);
+         return (0, Le.f)(Pe), ee ? (0, Ue.jsx)("div", {
+           className: "SpectatorBannerLayer",
+           "data-spectator-view": EF(ee),
+           children: (0, Ue.jsx)("div", {
+             ref: Be,
+             className: "SpectatorRibbon",
+             children: (0, Ue.jsxs)("div", {
+               className: "SpectatorRibbonTitle FullyFancyText",
+ ... (46 more added lines; see GitHub link above)
```

#### 144. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5105` → after: `L18724-L18763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R18724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L18724-L18763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L18724-L18763) · [Before (L5105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5105)

```diff
-       return !!(Fx().isNumericLiteral(xx) || Fx().isStringLiteral(xx) || Fx().isNoSubstitutionTemplateLiteral(xx)) || (xx.kind === Fx().SyntaxKind.TrueKeyword || xx.kind === Fx().SyntaxKind.FalseKeyword || xx.kind === Fx().SyntaxKind.NullKeyword || (!Fx().isPrefixUnaryExpression( … [truncated]
+       let {
+         children: Me
+       } = ee;
+       const Pe = (0, fe.useRef)(null),
+         {
+           isTouchScreen: Be
+         } = (0, Se.o)(["isTouchScreen"]),
+         Ee = (0, fe.useRef)(null);
+       return (0, Fe.h)(aM.d, (() => {
+         var ee;
+         null === (ee = Ee.current) || void 0 === ee || ee.call(Ee)
+       })), (0, fe.useLayoutEffect)((() => {
+         const ee = Pe.current;
+         if (!Be || !ee) return;
+         const Me = () => {
+           ee.style.removeProperty("translate");
+ ... (24 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5109` → after: `L18767-L18773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R18767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L18767-L18773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L18767-L18773) · [Before (L5109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5109)

```diff
-       return Fx().isNumericLiteral(xx) || Fx().isPrefixUnaryExpression(xx) && Fx().isNumericLiteral(xx.operand)
+       de.gameBridge.send("pressCustomButton", {
+         id: ee,
+         down: !0
+       }), de.gameBridge.send("pressCustomButton", {
+         id: ee,
+         down: !1
+       })
```

#### 146. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5113` → after: `L18777-L18812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R18777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L18777-L18812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L18777-L18812) · [Before (L5113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5113)

```diff
-       return Fx().isStringLiteral(xx) || Fx().isNoSubstitutionTemplateLiteral(xx) ? xx.text : null
+       let {
+         button: Me,
+         label: Pe
+       } = ee;
+       const Be = Me.id === Vf.v.playAgain,
+         fe = BF.has(Me.id),
+         Ee = Be ? iB.o : iB.h,
+         Qe = (0, jQ.b)(Me.keycode);
+       return (0, Ue.jsx)(Ee, {
+         className: Ne()("SpectatorButton", {
+           SpectatorIconButton: fe,
+           SpectatorPlayAgain: Be
+         }),
+         onClick: () => {
+           KF(Me.id)
+         },
+ ... (20 more added lines; see GitHub link above)
```

#### 147. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5115-L5133` → after: `L18814-L18822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R18814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L18814-L18822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L18814-L18822) · [Before (L5115-L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5115-L5133)

```diff
-     const jr = /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g;
- 
-     function Nr(xx) {
-       const Hx = xx.trim();
-       if ("" === Hx) return [];
-       if (Hx.startsWith("{")) try {
-         const xx = JSON.parse(Hx);
-         if (xx && "object" === typeof xx && !Array.isArray(xx)) return Object.entries(xx).map((xx => {
-           let [Hx, Ox] = xx;
-           return [Hx, JSON.stringify(Ox)]
-         }))
-       } catch {}
-       const Ox = function(xx) {
-         const Hx = or(xx);
-         if (!Hx || !Fx().isObjectLiteralExpression(Hx)) return null;
-         const Ox = [];
- ... (3 more removed lines; see GitHub link above)
+     var iF = Pe(3515),
+       dF = Pe(258);
+     const mF = {
+       frame: ee => {
+         const Me = requestAnimationFrame((() => {
+           ee()
+         }));
+         return () => {
+           cancelAnimationFrame(Me)
```

#### 148. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5135-L5151` → after: `L18824-L18828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R18824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L18824-L18828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L18824-L18828) · [Before (L5135-L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5135-L5151)

```diff
-         return Ox
-       }(Hx.startsWith("{") ? Hx : `{${Hx}}`);
-       if (Ox) return Ox;
-       const rx = [];
-       let Kx = null,
-         hx = 0;
-       const cx = Hx.startsWith("{") ? Hx.replace(/^\{/, "").replace(/\}\s*$/, "") : Hx;
-       for (const ox of cx.split("\n")) {
-         var Jx, tx, Sx, Dx;
-         const xx = /\/\//.exec(ox.replace(jr, (xx => " ".repeat(xx.length)))),
-           Hx = (xx ? ox.slice(0, xx.index) : ox).trim();
-         if ("" === Hx) continue;
-         if (Kx && hx > 0) Kx[1] += `\n${Hx}`;
-         else {
-           const xx = /^["']?([A-Za-z_$][\w$]*)["']?\s*[:=]\s*(.*)$/.exec(Hx.replace(/^[-*\u2022]\s*/, ""));
-           if (!xx) continue;
- ... (1 more removed lines; see GitHub link above)
+       },
+       afterFrame: ee => {
+         const Me = setTimeout(ee, 0);
+         return () => {
+           clearTimeout(Me)
```

#### 149. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5156-L5250` → after: `L18831-L18867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R18831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L18831-L18867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L18831-L18867) · [Before (L5156-L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5156-L5250)

```diff
-       return rx.map((xx => {
-         let [Hx, Ox] = xx;
-         return [Hx, Ox.trim().replace(/[,;]\s*$/, "")]
-       }))
-     }
- 
-     function Ar(xx, Hx, Ox) {
-       const rx = "string" === xx.kind || "block" === xx.kind || "item" === xx.kind || "mob" === xx.kind;
-       let Kx = or(Hx),
-         hx = Hx;
-       var cx;
-       if (Kx && ir(Kx) || !rx || (cx = Hx, hx = JSON.stringify(cx.replace(/^["'`]|["'`]$/g, "")), Kx = or(hx)), !Kx || !ir(Kx)) return {
-         problem: `${xx.key} must be a plain value like ${xx.value}, not ${Hx}`
-       };
-       if ("number" === xx.kind && !Xr(Kx)) return {
-         problem: `${xx.key} must be a number, like ${xx.value}`
- ... (79 more removed lines; see GitHub link above)
+     };
+     class OF {
+       constructor() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dF.b,
+           Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mF,
+           Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
+         this.idle = ee, this.frames = Me, this.onHiddenMount = Pe, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.shown = !1
+       }
+       request(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this.shown ? (ee(), () => {}) : (Me ? this.waiting.unshift(ee) : this.waiting.push(ee), this.schedule(), () => {
+           const Me = this.waiting.indexOf(ee);
+           Me >= 0 && (this.waiting.splice(Me, 1), this.settle())
+         })
+       }
+       show() {
+ ... (21 more added lines; see GitHub link above)
```

#### 150. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5253-L5254` → after: `L18870-L18875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R18870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L18870-L18875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L18870-L18875) · [Before (L5253-L5254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5253-L5254)

```diff
-       return {
-         value: Kx.getText()
+       settle() {
+         0 === this.waiting.length && this.stop()
+       }
+       stop() {
+         var ee, Me, Pe;
+         null === (ee = this.cancelIdle) || void 0 === ee || ee.call(this), this.cancelIdle = null, null === (Me = this.cancelFrame) || void 0 === Me || Me.call(this), this.cancelFrame = null, null === (Pe = this.cancelAfterFrame) || void 0 === Pe || Pe.call(this), this.cancelAfte … [truncated]
```

#### 151. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5257-L5280` → after: `L18878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R18878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L18878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L18878) · [Before (L5257-L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5257-L5280)

```diff
-     const fr = Sr,
-       Tr = new Map([
-         ["parkour", "parkour, obbies and races to a finish"],
-         ["pvp", "fighting other players: arenas, kills, last one standing"],
-         ["teams", "teams against each other"],
-         ["survival", "surviving mobs, zombies and waves"],
-         ["tag", "tag, infection, hide and seek: one side chases the other"],
-         ["economy", "coins, shops, upgrades and saved progress"],
-         ["rounds", "lobbies, countdowns and rounds that start and end"],
-         ["building", "building and changing blocks"],
-         ["world", "places, areas and random picks in the world"],
-         ["players", "players' items, health, scores and teleports"],
-         ["screen", "text on players' screens and announcements"]
-       ]);
- 
-     function ar(xx) {
- ... (8 more removed lines; see GitHub link above)
+     const RF = (0, fe.createContext)(null);
```

#### 152. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5283-L5284` → after: `L18881-L18891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R18881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L18881-L18891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L18881-L18891) · [Before (L5283-L5284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5283-L5284)

```diff
-       var Hx;
-       return null !== (Hx = Dr.find((Hx => Hx.name === xx))) && void 0 !== Hx ? Hx : null
+       let {
+         children: Me,
+         first: Pe = !1
+       } = ee;
+       const Be = (0, fe.useContext)(RF),
+         [Ee, Ne] = (0, fe.useState)(null === Be);
+       return (0, fe.useEffect)((() => {
+         if (!Ee && null !== Be) return Be.request((() => {
+           Ne(!0)
+         }), Pe)
+       }), [Pe, Ee, Be]), Ee ? (0, fe.createElement)(fe.Fragment, null, Me) : null
```

#### 153. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5287-L5294` → after: `L19067-L19102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R19067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L19067-L19102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L19067-L19102) · [Before (L5287-L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5287-L5294)

```diff
-     function Wr(xx) {
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
-       const Ox = function(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
-         return 0 === xx.length ? "" : `const CONFIG = {\n${xx.map((xx=>{var Ox;return`\t${xx.key}: ${null!==(Ox=Hx.get(xx.key))&&void 0!==Ox?Ox:xx.value}, // ${xx.about}`})).join("\n")}\n}`
-       }(xx.settings, Hx);
-       return `${""===Ox?"":`${Ox}\n\n`}${xx.code.trim()}\n`
-     }
+     function rF() {
+       return (0, fe.useEffect)((() => {
+         const ee = setTimeout((() => {
+           (0, ie.h)()
+         }), 0);
+         return () => {
+           clearTimeout(ee), ie.i.uZ(!1)
+         }
+       }), []), null
+     }
+     const IF = (0, fe.memo)((function() {
+         const ee = (0, Fe.i)("aimingOverlay", "none");
+         (0, Ae.c)();
+         const Me = (0, re.o)("middleTextUpper"),
+           Pe = (0, re.o)("middleTextLower"),
+           Be = "sniper" === ee;
+ ... (20 more added lines; see GitHub link above)
```

#### 154. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5297-L5307` → after: `L19105-L19148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R19105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L19105-L19148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L19105-L19148) · [Before (L5297-L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5297-L5307)

```diff
-       const Hx = [],
-         Ox = new Set,
-         rx = xx => {
-           const Kx = zr(xx);
-           if (Kx && !Ox.has(Kx.group)) {
-             Ox.add(Kx.group);
-             for (const xx of null !== (hx = Kx.uses) && void 0 !== hx ? hx : []) {
-               var hx;
-               rx(xx)
-             }
-             Hx.push(Kx)
+       let {
+         text: Me,
+         className: Pe,
+         maxHeightFraction: Be,
+         shown: Ee
+       } = ee;
+       const Ne = (0, fe.useRef)(null),
+         Qe = (0, fe.useRef)(null);
+       return function(ee, Me, Pe, Be) {
+         (0, fe.useLayoutEffect)((() => {
+           const Be = ee.current,
+             fe = Me.current;
+           if (!Be || !fe) return;
+           let Ee = -1,
+             Ne = -1;
+           const Qe = ee => (fe.style.setProperty("zoom", String(ee)), Be.getBoundingClientRect().height),
+ ... (28 more added lines; see GitHub link above)
```

#### 155. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5309-L5311` → after: `L19150-L19159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R19150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L19150-L19159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L19150-L19159) · [Before (L5309-L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5309-L5311)

```diff
-         };
-       for (const Kx of xx) rx(Kx);
-       return Hx
+         }), [ee, Me, Pe, Be])
+       }(Ne, Qe, Be, Me.content), (0, jP.f)(Ee && Me.hasText, Qe, Me.content), (0, Ue.jsx)("div", {
+         ref: Ne,
+         className: "MiddleTextFit",
+         children: (0, Ue.jsx)(oN, {
+           ref: Qe,
+           text: Me,
+           className: Pe
+         })
+       })
```

#### 156. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5314-L5317` → after: `L19326-L19351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R19326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L19326-L19351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L19326-L19351) · [Before (L5314-L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5314-L5317)

```diff
-     function Fr(xx, Hx) {
-       const Ox = xx => xx.replace(/\s+/g, ""),
-         rx = new RegExp(`function ${Hx.name}\\s*\\([^)]*\\)\\s*\\{`).exec(xx);
-       return !!rx && Ox(Hx.code).includes(Ox(xx.slice(rx.index, rx.index + 200)).slice(0, 60))
+     function Qe(ee) {
+       let {
+         text: Me
+       } = ee;
+       const Pe = [];
+       let Qe = "";
+       return (0, fe.xc)(Me).forEach(((ee, Me) => {
+         if ("string" === typeof ee || !(0, Ee.h)(ee.icon)) return void(Qe += "string" === typeof ee ? ee : ee.icon);
+         const fe = Math.max(0, Qe.trimEnd().search(/\S{1,12}$/));
+         Pe.push((0, Ne.jsxs)(Be.Fragment, {
+           children: [Qe.slice(0, fe), (0, Ne.jsxs)("span", {
+             className: "InlineIconTextGlue",
+             children: [Qe.slice(fe), (0, Ne.jsx)("span", {
+               className: "InlineIconTextIcon",
+               role: "img",
+               "aria-label": ee.icon,
+ ... (10 more added lines; see GitHub link above)
```

#### 157. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5320-L5347` → after: `L19368-L19369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R19368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L19368-L19369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L19368-L19369) · [Before (L5320-L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5320-L5347)

```diff
-     function ur(xx) {
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Set;
-       if (!wO(xx)) return {
-         text: xx,
-         added: []
-       };
-       let Ox = xx;
-       const rx = [];
-       for (let Kx = 0; Kx < 4; Kx++) {
-         const xx = LO(Ox),
-           Kx = [...VO(Ox)].filter((rx => {
-             const Kx = zr(rx);
-             return null !== Kx && !Hx.has(rx) && (!xx.has(rx) || Fr(Ox, Kx))
-           }));
-         let hx = !1;
-         for (const Hx of Yr(Kx)) {
- ... (12 more removed lines; see GitHub link above)
+     function Ue() {
+       return ge += 1, ge
```

#### 158. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5351-L5354` → after: `L19373-L19378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R19373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L19373-L19378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L19373-L19378) · [Before (L5351-L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5351-L5354)

```diff
-       const Ox = [...LO(Hx.code)].filter((xx => "CONFIG" !== xx && !NO(xx)));
-       if (0 === Ox.length) return xx.includes(Hx.code.trim().slice(0, 80));
-       const rx = wO(xx) ? LO(xx) : new Set;
-       return 2 * Ox.filter((xx => rx.has(xx))).length >= Ox.length
+       let Pe = 0;
+       for (const Be of ee) "ingredient" !== Be.kind && Be.dN === Me && (Pe += Be.amount);
+       return Pe > 0 ? {
+         idx: Me,
+         amount: Pe
+       } : null
```

#### 159. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5358-L5369` → after: `L19382-L19429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R19382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L19382-L19429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L19382-L19429) · [Before (L5358-L5369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5358-L5369)

```diff
-       const Hx = /^const CONFIG = \{\n([\s\S]*?)\n\}/m.exec(xx.code);
-       return Hx ? Hx[1].split("\n").flatMap((xx => {
-         const Hx = /^\t(\w+): (.+?), \/\/ (.*)$/.exec(xx);
-         if (!Hx) return [];
-         const [, Ox, rx, Kx] = Hx;
-         return [{
-           key: Ox,
-           kind: /^-?\d/.test(rx) ? "number" : "true" === rx || "false" === rx ? "boolean" : rx.startsWith("[") ? "list" : "string",
-           value: rx,
-           about: Kx
-         }]
-       })) : []
+       var Me, Pe;
+       let {
+         anim: fe,
+         onComplete: ge
+       } = ee;
+       const Ue = null !== (Me = fe.delayMs) && void 0 !== Me ? Me : 0,
+         Ke = null !== (Pe = fe.durationMs) && void 0 !== Pe ? Pe : Fe,
+         [ke, ie] = (0, Be.useState)(fe.from),
+         [de, me] = (0, Be.useState)(0 === Ue),
+         [Oe, Re] = (0, Be.useState)(!1),
+         ue = (0, Be.useRef)(!1);
+       return (0, Be.useEffect)((() => {
+         let ee, Me;
+         const Pe = () => {
+             ue.current = !0, me(!0), ee = requestAnimationFrame((() => {
+               Me = requestAnimationFrame((() => {
+ ... (32 more added lines; see GitHub link above)
```

#### 160. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5373-L5377` → after: `L19459-L19552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R19459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L19459-L19552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L19459-L19552) · [Before (L5373-L5377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5373-L5377)

```diff
-       const Hx = new Set(xx.settings.map((xx => xx.key))),
-         Ox = new Map;
-       for (const rx of Yr(VO(xx.code)))
-         for (const xx of Gr(rx)) Hx.has(xx.key) || Ox.set(xx.key, xx);
-       return [...Ox.values()]
+       var Me, Pe, Ee, Ne;
+       let {
+         slotIdx: Fe
+       } = ee;
+       const Ke = (0, Ze.e)("hotbar", (ee => {
+           var Me;
+           return null !== (Me = ee.items[Fe]) && void 0 !== Me ? Me : null
+         })),
+         ie = (0, Ze.e)("hotbar", (ee => ee.ammo)),
+         [de, Oe] = (0, Be.useState)(!1),
+         Re = (0, Be.useRef)(null),
+         [De, be] = (0, Be.useState)(null),
+         [ve, ne] = (0, Be.useState)(null),
+         Ae = (0, Qe.k)("maxAuraLevel"),
+         ae = (0, ge.b)(),
+         oe = (0, fe.c)(),
+ ... (78 more added lines; see GitHub link above)
```

#### 161. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5380-L5400` → after: `L19565-L19589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R19565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L19565-L19589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L19565-L19589) · [Before (L5380-L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5380-L5400)

```diff
-     function Mr(xx, Hx, Ox, rx) {
-       const Kx = br(Hx),
-         hx = function(xx, Hx, Ox) {
-           const rx = new Map,
-             Kx = [],
-             hx = [],
-             cx = new Map(xx.settings.map((xx => [xx.key.toLowerCase(), xx])));
-           for (const [Jx, tx] of Nr(Hx)) {
-             const Hx = cx.get(Jx.toLowerCase());
-             if (!Hx) {
-               Kx.push(`${xx.name} has no setting ${Jx}`);
-               continue
-             }
-             if (/^CONFIG\.\w+$/.test(tx.trim())) continue;
-             const Sx = Ar(Hx, tx, Ox);
-             "problem" in Sx ? Kx.push(Sx.problem) : (rx.set(Hx.key, Sx.value), Sx.fixed && hx.push(Sx.fixed))
- ... (5 more removed lines; see GitHub link above)
+     function Ge() {
+       return parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--touch-hotbar-ends-spare")) >= 0
+     }
+     var Ve = Pe(10371),
+       ye = Pe(1721),
+       Le = Pe(36157),
+       Ce = Pe(36127);
+     const We = (0, Be.memo)((function() {
+       const [ee, Me] = (0, Be.useState)(0), Pe = (0, Qe.k)("useFullInventory"), Ne = (0, Qe.k)("highlightedHotbarSlots"), {
+         isTouchScreen: Fe,
+         openInGameMenuName: ge
+       } = (0, ve.o)(["isTouchScreen", "openInGameMenuName"]), Ue = null !== ge && "inventory" !== ge, ie = (0, Ze.h)("fullInventory") && "inventory" === ge, de = function() {
+         const ee = (0, Je.p)(((ee, Me) => `${ee}:${(0,Xe.d)(ee,Me)?"portrait":"landscape"}`)),
+           [Me, Pe] = (0, Be.useState)(Ge);
+         return (0, Be.useLayoutEffect)((() => {
+           Pe(Ge())
+ ... (9 more added lines; see GitHub link above)
```

#### 162. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5402-L5413` → after: `L19591-L19638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R19591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L19591-L19638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L19591-L19638) · [Before (L5402-L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5402-L5413)

```diff
-         }({
-           ...Hx,
-           settings: [...Hx.settings, ...Kx]
-         }, Ox, rx),
-         cx = Kx.filter((xx => hx.values.has(xx.key))),
-         Jx = qO(xx, Wr({
-           ...Hx,
-           settings: [...Hx.settings, ...cx]
-         }, hx.values), {
-           owner: Hx.name,
-           overrides: new Set(hx.values.keys()),
-           heading: "" === xx.trim() ? void 0 : `// ---- ${Hx.title} (ready-made) ----`
+         }), [ee, Me, Pe])
+       }(Fe, Oe, Pe);
+       const [ue, Se] = (0, Ee.c)("changedHotbarUsingNumkeys", !0), re = (0, Ze.e)("hotbar", (ee => ee.selectedSlot)), ae = null !== re && void 0 !== re ? re : ee, Ve = (0, fe.c)(), ye = (0, Be.useRef)(null), Le = (0, ke.i)("pointerLockUpdate", Boolean(document.pointerLockElement) … [truncated]
+       (0, ke.h)("inventoryDraggedItemUpdated", (ee => {
+         ye.current = ee, Ve()
+       })), (0, Ze.b)("hotbarScrolled", (ee => {
+         null === re && We(ee)
+       })), (0, Ze.b)("hotbarSlotRequested", (ee => {
+         Ce(ee), Se(!1)
+       })), (0, Ze.b)("numberKeyPressed", (() => {
+         Se(!1)
+       })), (0, Ze.b)("hotbarDropRequested", (ee => {
+         const Me = ne.gameBridge.latest("hotbar").items[ae];
+         if (Me) {
+           var Pe;
+           const Be = ee && null !== (Pe = Me.amount) && void 0 !== Pe ? Pe : 1;
+ ... (32 more added lines; see GitHub link above)
```

#### 163. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5415-L5425` → after: `L19640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R19640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L19640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L19640) · [Before (L5415-L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5415-L5425)

```diff
-       if (!Jx) return {
-         error: wO(xx) ? "The prefab couldn't be fitted into the code around it without breaking it. Put it into an empty file instead." : "The code around it doesn't parse (a bracket is likely missing), so the prefab couldn't be fitted in. Fix the code first."
-       };
-       const tx = ur(Jx.text);
-       return {
-         prefab: Hx,
-         text: tx.text,
-         problems: hx.problems,
-         fixed: hx.fixed,
-         chained: Jx.chained,
-         helpers: tx.added
+         qe = ee.draggedInfo, pe = ee.specialItemInfo, ce = ee.setHovered, je = ee.pointerDown, se = ee.pointerUp, He = ee.variation, he = null !== (te = ee.craftFlyAnims) && void 0 !== te ? te : []
```

#### 164. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5427` → after: `L19642-L19704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R19642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L19642-L19704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L19642-L19704) · [Before (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5427)

```diff
-     }
+       return (0, Ie.jsxs)("div", {
+         className: me()("HotBarContainer", {
+           Touch: Fe,
+           PopupOpen: Fe && Ue,
+           KeysAbove: Oe
+         }),
+         children: [(0, Ie.jsxs)("div", {
+           className: me()("HotBar", {
+             HoverDisabled: Le
+           }),
+           children: [Fe && (0, Ie.jsxs)(Ie.Fragment, {
+             children: [(0, Ie.jsx)(Te, {
+               useFullInventory: Pe,
+               inventoryOpen: ie
+             }), (0, Ie.jsx)(Ye, {
+               direction: "Previous",
+ ... (47 more added lines; see GitHub link above)
```

#### 165. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5430` → after: `L19707-L19719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R19707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L19707-L19719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L19707-L19719) · [Before (L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5430)

```diff
-       return `- ${xx.name}: ${xx.summary}. Settings: ${xx.settings.map((xx=>xx.key)).join(", ")}`
+       let {
+         direction: Me,
+         onPress: Pe
+       } = ee;
+       return (0, Ie.jsx)("div", {
+         className: me()("HotBarArrow", Me),
+         ...ye.f,
+         children: (0, Ie.jsx)(Ne.b, {
+           icon: "Previous" === Me ? "caret-left" : "caret-right",
+           touchPressOn: "pointerdown",
+           onClick: Pe
+         })
+       })
```

#### 166. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5434-L5447` → after: `L19793-L19796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R19793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L19793-L19796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L19793-L19796) · [Before (L5434-L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5434-L5447)

```diff
-       var Hx;
-       const Ox = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.trim().toLowerCase()) && void 0 !== Hx ? Hx : "",
-         rx = [...Tr.keys()].find((xx => xx === Ox)),
-         Kx = rx ? fr.filter((xx => xx.category === rx)) : fr,
-         hx = rx ? Dr.filter((xx => xx.category === rx)) : [];
-       return `${rx?`Prefabs for ${Tr.get(rx)}:`:""===Ox||"all"===Ox?"Every prefab:":`There is no category ${xx}. Every prefab:`}\n${Kx.length>0?Kx.map(Qr).join("\n"):"(none yet)"}${hx.length>0?`\nReady-made functions for it (call them; their code is added by itself):\n${hx.map((x … [truncated]
-     }
- 
-     function sr(xx, Hx) {
-       var Ox;
-       const rx = [...xx.settings, ...br(xx)].map((xx => `- ${xx.key} (${xx.kind}, default ${xx.value}): ${xx.about}`)).join("\n"),
-         Kx = null !== (Ox = xx.changeable) && void 0 !== Ox && Ox.length ? `\nFunctions to replace by name for a game of their own:\n${xx.changeable.map((xx=>`- ${xx.name}: ${xx.about}`)).join("\n")}` : "",
-         hx = Hx ? `\nIts code, as it goes in with the default settings:\n${Wr(xx)}` : "";
-       return `${xx.name} (${xx.title}): ${xx.summary}.\nHow it plays: ${xx.howItPlays}\nSettings:\n${rx}${Kx}${xx.setup?`\nThe creator sets up: ${xx.setup}`:""}${hx}`
+       let {
+         player: Me
+       } = ee;
+       return Me.some((ee => null !== ee && Ue.Tc.includes(ee.name)))
```

#### 167. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5451-L5464` → after: `L19800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R19800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L19800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L19800) · [Before (L5451-L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5451-L5464)

```diff
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4;
-       const Ox = function(xx) {
-           return new Set(xx.toLowerCase().split(/[^a-z0-9]+/).filter((xx => xx.length > 1)))
-         }(xx),
-         rx = ` ${xx.toLowerCase().replace(/[^a-z0-9]+/g," ")} `;
-       return fr.map((xx => {
-         const Hx = xx.keywords.map((xx => xx.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim())).filter((xx => xx.includes(" ") ? rx.includes(` ${xx} `) : Ox.has(xx))),
-           Kx = Math.min(...Hx.map((xx => rx.indexOf(` ${xx} `))));
-         return {
-           prefab: xx,
-           score: Hx.length,
-           first: Kx
-         }
-       })).filter((xx => xx.score > 0)).sort(((xx, Hx) => Hx.score - xx.score || xx.first - Hx.first)).slice(0, Hx).map((xx => xx.prefab))
+       ee.creative || ie.k.getItem("LogInInventoryRedDotTutorialComplete") || (He(ee) ? (Ke.i.cU("RedDotOpenInventoryIcon", !0), Ke.i.cU("TouchTutorialOpenInventoryIcon", !0)) : (Ke.i.cU("RedDotOpenInventoryIcon", !1), Ke.i.cU("TouchTutorialOpenInventoryIcon", !1)))
```

#### 168. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5466` → after: `L19802-L20026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R19802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L19802-L20026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L19802-L20026) · [Before (L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5466)

```diff
-     const lr = /\byour\s+(?:real\s+|full\s+|first\s+|last\s+)?(?:name|age|school|address|email|phone|birthday)\b|\bhow old\b|\bwhere (?:do )?you live\b|\be-?mail\b|\bphone number\b|\bpassword\b/i;
+     const ze = (0, Be.memo)((function(ee) {
+       let {
+         touchKey: Me = !1
+       } = ee;
+       (0, Be.useEffect)((() => {
+         qe(ne.gameBridge.latest("inventory"))
+       }), []), (0, Ze.b)("inventory", qe);
+       const Pe = (0, ae.h)();
+       return (0, ke.h)("toggleMenu", (ee => {
+         Pe.shown && (null !== ee && void 0 !== ee && ee.startsWith("inventory") && He(ne.gameBridge.latest("inventory")) ? (ie.k.setItem("LogInInventoryRedDotTutorialComplete", !0), Ke.i.cU("RedDotOpenInventoryIcon", !1), Ke.i.cU("TouchTutorialOpenInventoryIcon", !1)) : "shop" == … [truncated]
+       })), Me ? (0, Ie.jsx)(Ne.b, {
+         icon: "backpack",
+         noaAction: "OpenInventory",
+         touchPressOn: "pointerdown",
+         onClick: () => {
+           Ke.i.cU("toggleMenu", "inventory")
+ ... (209 more added lines; see GitHub link above)
```

#### 169. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5468-L5489` → after: `L20028-L20047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20028-L20047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20028-L20047) · [Before (L5468-L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5468-L5489)

```diff
-     function er(xx) {
-       var Hx, Ox, rx, Kx, hx, cx;
-       const Jx = function(xx) {
-           var Hx, Ox;
-           const rx = null === (Hx = xx.questions) || void 0 === Hx ? void 0 : Hx.trim();
-           if (null !== (Ox = xx.question) && void 0 !== Ox && Ox.trim() || !rx) return xx;
-           const Kx = {
-             ...xx,
-             question: rx
-           };
-           if (!/^[[{]/.test(rx)) return Kx;
-           try {
-             const Hx = JSON.parse(rx),
-               Ox = Array.isArray(Hx) ? Hx[0] : Hx;
-             if ("string" === typeof Ox) {
-               const rx = Array.isArray(Hx) ? Hx.slice(1).filter((xx => "string" === typeof xx)) : [];
- ... (6 more removed lines; see GitHub link above)
+             function Re(ee, Pe) {
+               if (ge[ee] && void 0 !== ge[ee][Pe]) {
+                 if ("name" === Pe) {
+                   const {
+                     name: Be,
+                     cosmetics: fe
+                   } = Me.byId[ee];
+                   return (0, be.jsxs)("div", {
+                     className: "PlayerPfpAndName",
+                     children: [fe && (0, be.jsx)(Ze.c, {
+                       cosmetics: fe
+                     }), " ", (0, be.jsx)(Ee.e, {
+                       text: ge[ee][Pe],
+                       friendBadgeFor: (0, ue.g)(Be, Qe) ? Be : void 0
+                     })]
+                   })
+ ... (4 more added lines; see GitHub link above)
```

#### 170. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5492-L5505` → after: `L20051-L20150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20051-L20150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20051-L20150) · [Before (L5492-L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5492-L5505)

```diff
-             if ("object" !== typeof Ox || null === Ox) return Kx;
-             const hx = Ox,
-               cx = xx => "string" === typeof xx ? xx : "boolean" === typeof xx ? String(xx) : Array.isArray(xx) ? xx.filter((xx => "string" === typeof xx)).join("\n") : void 0,
-               Jx = {
-                 question: cx(hx.question),
-                 choices: cx(hx.choices),
-                 allow_other: cx(hx.allow_other)
-               };
-             return {
-               ...xx,
-               ...Object.fromEntries(Object.entries(Jx).filter((xx => {
-                 let [, Hx] = xx;
-                 return void 0 !== Hx
-               })))
+             const Ie = Object.keys(ee).filter((Me => !0 !== ee[Me].hidden)).map((Me => {
+               var Pe;
+               return {
+                 key: Me,
+                 header: (0, be.jsx)("div", {
+                   className: "LobbyLeaderboardHeaderText",
+                   children: (0, be.jsx)(Ee.e, {
+                     text: null !== (Pe = ee[Me].displayName) && void 0 !== Pe ? Pe : ""
+                   })
+                 })
+               }
+             }));
+             return (0, be.jsx)("div", {
+               ref: Fe,
+               className: "LobbyLeaderboard",
+               children: (0, be.jsx)(re.c, {
+ ... (84 more added lines; see GitHub link above)
```

#### 171. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5507-L5519` → after: `L20152-L20162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20152-L20162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20152-L20162) · [Before (L5507-L5519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5507-L5519)

```diff
-           } catch {
-             return rx.startsWith("[") ? Kx : xx
-           }
-         }(xx),
-         tx = null !== (Hx = null === (Ox = Jx.question) || void 0 === Ox ? void 0 : Ox.replace(/\s+/g, " ").trim()) && void 0 !== Hx ? Hx : "",
-         Sx = (null !== (rx = Jx.choices) && void 0 !== rx ? rx : "").includes("\n") ? (null !== (Kx = Jx.choices) && void 0 !== Kx ? Kx : "").split("\n") : (null !== (hx = Jx.choices) && void 0 !== hx ? hx : "").split("|"),
-         Dx = [...new Set(Sx.map((xx => xx.replace(/^\s*(?:[-*\u2022]|\d+[.)])\s*/, "").trim())).filter(Boolean))].slice(0, 4),
-         ox = "false" !== (null === (cx = Jx.allow_other) || void 0 === cx ? void 0 : cx.trim().toLowerCase());
-       return "" === tx || lr.test(tx) || Dx.length < 2 && !ox ? null : {
-         question: tx,
-         choices: Dx,
-         allowOther: ox
-       }
+           })]
+         }, ee))), fe && !Ee && (0, be.jsx)(Ue.b, {
+           className: "LobbyLeaderboardRowFloatingActions",
+           triggerElementRef: Ze,
+           options: [{
+             icon: Se.icon,
+             text: Se.text,
+             onPointerDown: Se.onClick
+           }, ...null === Pe || De.featureFlags.useSocialFeatures ? [] : (0, me.d)(null, Pe)]
+         })]
+       })
```

#### 172. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5521-L5523` → after: `L20164-L20177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20164-L20177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20164-L20177) · [Before (L5521-L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5521-L5523)

```diff
-     const pr = /^\s*(?:\.\.\.|\u2026)\s*$/,
-       Er = /\b(?:clear(?:s|ed|ing)?|(?:delet|remov|eras|wip)(?:e|es|ed|ing))\s+(?:out\s+)?(?:all\s+(?:of\s+)?(?:the\s+|your\s+)?(?:current\s+|existing\s+)?(?:code|world code|script)|everything|the\s+(?:whole|entire)\s+(?:file|code|script))(?:\s+(?:from|in)\s+(?:the|your|this)\s+( … [truncated]
-       Rr = /^[ \t]*(?:\/\/|\/\*)[ \t]*(?:(?:\.\.\.|\u2026)[ \t]*(?:\*\/)?[ \t]*$|(?:\.\.\.|\u2026)?[ \t]*(?:existing code|rest of (?:the |your )?(?:code|file)))/im;
+   },
+   39091: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Ke
+     });
+     var Be = Pe(2293),
+       fe = Pe(3538),
+       Ee = Pe(39093),
+       Ne = Pe(39100);
+     const Qe = {
+       kick: "lobbyManageEntry:kicked",
+       ban: "lobbyManageEntry:banned",
+       unban: "lobbyManageEntry:unbanned"
+     };
```

#### 173. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5526-L5542` → after: `L20180-L20197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20180-L20197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20180-L20197) · [Before (L5526-L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5526-L5542)

```diff
-       if (pr.test(xx)) return !0;
-       const Ox = new Set(Hx.split("\n").map((xx => xx.trim())));
-       return xx.split("\n").some((xx => Rr.test(xx) && !Ox.has(xx.trim())))
-     }
- 
-     function qr(xx) {
-       return xx.split("\n").map((xx => xx.trim())).filter((xx => "" !== xx && !/^(?:\/\/|\/\*|\*)/.test(xx)))
-     }
-     const Lr = /```(?:js|javascript|ts|typescript)?\n([\s\S]*?)```/g,
-       Vr = String.raw`on[A-Z]\w*|tick|playerCommand`,
-       wr = new RegExp(String.raw`^(?:(?:async\s+)?function\s+(?:${Vr})\s*\(|(?:${Vr})\s*=\s*(?:async\s+)?(?:function\b|\())`, "m"),
-       Br = new RegExp(`^(?:${Vr})$`),
-       Zr = new RegExp(String.raw`^(${Vr})(\s*\([^()\n]*\)\s*\{)`, "gm"),
-       gr = new RegExp(String.raw`\bapi\.|\bfunction\s+(?:${Vr})\b|\buse_?prefab\s*\(`, "i");
- 
-     function Cr(xx) {
- ... (1 more removed lines; see GitHub link above)
+       return async () => function(ee, Me, Pe) {
+         return null === Me ? {
+           message: {
+             key: "lobbyManageEntry:noAnswer"
+           },
+           next: null
+         } : Me.ok ? {
+           message: {
+             key: Qe[ee.type]
+           },
+           next: Pe
+         } : {
+           message: {
+             fromServer: Me.message
+           },
+           next: null
+ ... (2 more added lines; see GitHub link above)
```

#### 174. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5546-L5560` → after: `L20201-L20230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20201-L20230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20201-L20230) · [Before (L5546-L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5546-L5560)

```diff
-       return Cr(xx).replace(/\s*$/, "\n")
-     }
- 
-     function yr(xx, Hx) {
-       switch (xx) {
-         case "view_file":
-           return void 0 === Hx.path ? Hx : {
-             path: vr(Hx.path)
-           };
-         case "fetch_url":
-           return void 0 === Hx.url ? Hx : {
-             url: zx(Hx.url)
-           };
-         default:
-           return Hx
+       return {
+         kind: "act",
+         icon: "gavel",
+         text: "lobbyManageEntry:ban",
+         destructive: !0,
+         confirm: "lobbyManageEntry:banConfirm",
+         analyticsClick: {
+           id: "lobby_manage.ban",
+           value: "profile_card"
+         },
+         run: Fe({
+           type: "ban",
+           name: ee
+         }, (() => function(ee) {
+           return {
+             kind: "act",
+ ... (14 more added lines; see GitHub link above)
```

#### 175. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5564-L5565` → after: `L20234-L20271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20234-L20271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20234-L20271) · [Before (L5564-L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5564-L5565)

```diff
-     function vr(xx) {
-       return xx.trim().replace(/^\.?\//, "")
+     function Ue(ee, Me) {
+       if (null === ee) return [];
+       const Pe = [],
+         Be = function(ee, Me) {
+           var Pe, Be;
+           return null !== (Pe = null !== (Be = ee.here.find((ee => ee.name === Me))) && void 0 !== Be ? Be : ee.away.find((ee => ee.name === Me))) && void 0 !== Pe ? Pe : null
+         }(ee, Me);
+       var Ee, Qe;
+       null !== Be && void 0 !== Be && Be.can.kick && Pe.push((Ee = Me, Qe = Be.can.ban, {
+         kind: "act",
+         icon: "person-falling-burst",
+         text: "lobbyManageEntry:kick",
+         destructive: !1,
+         confirm: null,
+         analyticsClick: {
+           id: "lobby_manage.kick",
+ ... (22 more added lines; see GitHub link above)
```

#### 176. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5569` → after: `L20275-L20276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20275-L20276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20275-L20276) · [Before (L5569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5569)

```diff
-       return xx.replace(Zr, "function $1$2")
+       var Me;
+       return Ue(null !== (Me = Be.e.get("lobbyManage")) && void 0 !== Me ? Me : null, ee)
```

#### 177. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5573-L5594` → after: `L20291-L20309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20291-L20309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20291-L20309) · [Before (L5573-L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5573-L5594)

```diff
-       return xx.replace(/\bif\s*\(\s*(\/\*(?:(?!\*\/)[^])*\*\/)\s*\)/g, "if (false $1)")
-     }
- 
-     function OK(xx, Hx, Ox, rx) {
-       let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : [],
-         hx = arguments.length > 5 ? arguments[5] : void 0,
-         cx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "offer",
-         Jx = arguments.length > 7 ? arguments[7] : void 0,
-         tx = arguments.length > 8 ? arguments[8] : void 0;
-       const Sx = {
-           ...Ox
-         },
-         Dx = new Set,
-         ox = [];
-       let ix;
-       const Xx = (xx, Hx, Ox, rx) => {
- ... (6 more removed lines; see GitHub link above)
+       const Me = ++Qe;
+       return new Promise((Pe => {
+         const Qe = Me => {
+             Fe(), clearTimeout(ge), !1 === (null === Me || void 0 === Me ? void 0 : Me.ok) && (0, Be.reportAnalyticsClick)({
+               id: "lobby_manage.refused",
+               value: ee.type
+             }), Pe(Me)
+           },
+           Fe = fe.e.subscribe("lobbyManage", (ee => {
+             const Pe = function(ee, Me) {
+               var Pe;
+               return null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.results.find((ee => ee.requestId === Me))) && void 0 !== Pe ? Pe : null
+             }(ee, Me);
+             null !== Pe && Qe(Pe)
+           })),
+           ge = setTimeout((() => {
+ ... (3 more added lines; see GitHub link above)
```

#### 178. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5596-L5598` → after: `L20311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20311) · [Before (L5596-L5598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5596-L5598)

```diff
-           ...ix ? {
-             call: ix
-           } : {}
+           requestId: Me
```

#### 179. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5600-L5836` → after: `L20313-L20321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20313-L20321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20313-L20321) · [Before (L5600-L5836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5600-L5836)

```diff
-       };
-       let Ix = xx;
-       const Nx = Object.keys(Ox).some(jx.f),
-         Ax = xx => null !== xx && Nx && (0, jx.f)(xx),
-         fx = xx => Ax(xx) ? `${jx.k}${(0,jx.g)(xx)}` : null !== hx && void 0 !== hx ? hx : vr(xx),
-         Tx = xx => void 0 === hx || Ax(xx),
-         ax = xx => void 0 !== Jx && !Jx.has(xx),
-         Px = new Set,
-         zx = xx => JSON.stringify({
-           name: xx.name,
-           args: xx.args
-         }),
-         Wx = xx => {
-           const Hx = Ax(xx) ? {
-               name: "view_world_code",
-               args: {}
- ... (221 more removed lines; see GitHub link above)
+       }))
+     }
+     const ge = [{
+       translationKey: "lobbyManageEntry:noAnswer"
+     }];
+     class Ue {
+       constructor(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fe;
+         this.onChange = ee, this.sendAction = Me, this.pending = new Map, this.statuses = new Map
```

#### 180. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5838` → after: `L20323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20323) · [Before (L5838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5838)

```diff
-       for (const jx of Dx) {
+       send(ee, Me, Pe) {
```

#### 181. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5840` → after: `L20325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20325) · [Before (L5840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5840)

```diff
-         if (Tx(jx)) {
+         return this.statuses.delete(Me), this.pending.set(Me, (null !== (Be = this.pending.get(Me)) && void 0 !== Be ? Be : 0) + 1), this.sendAction(ee).then((ee => {
```

#### 182. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5842-L5849` → after: `L20327-L20340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20327-L20340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20327-L20340) · [Before (L5842-L5849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5842-L5849)

```diff
-           const xx = Object.values(Sx).some((xx => /\brequire\s*\(/.test(xx)));
-           Sx[jx] = tr(Jr(xx ? Sx[jx] : Sx[jx].replace(/^module\.exports\s*=\s*(?:\{[\s\w$,:]*\}|[\w$]+)\s*;?[ \t]*(?:\n|$)/gm, "")), null !== (bH = Ox[jx]) && void 0 !== bH ? bH : "");
-           const Hx = new Set(Object.keys(Sx).filter((xx => xx !== jx && Tx(xx))).flatMap((xx => [...LO(Sx[xx])]))),
-             rx = ur(Sx[jx], Hx);
-           Sx[jx] = rx.text, qx.push(...rx.added)
-         }
-         const xx = fH(HK(xK(Sx[jx])), Tx(jx) ? Kx : [], null !== (GH = Ox[jx]) && void 0 !== GH ? GH : "");
-         Sx[jx] = xx.code, Gx.push(...xx.renames)
+           const fe = null !== ee && void 0 !== ee ? ee : {
+               requestId: -1,
+               ok: !1,
+               message: ge
+             },
+             Ee = (null !== (Be = this.pending.get(Me)) && void 0 !== Be ? Be : 1) - 1;
+           Ee > 0 ? this.pending.set(Me, Ee) : this.pending.delete(Me);
+           const Ne = !fe.ok || fe.message.length > 0 ? fe.message : null === Pe ? null : [Pe];
+           return null !== Ne && this.statuses.set(Me, {
+             ok: fe.ok,
+             text: Ne,
+             until: Date.now() + 4e3
+           }), this.onChange(), fe
+         }))
```

#### 183. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5851-L5854` → after: `L20342-L20346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20342-L20346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20342-L20346) · [Before (L5851-L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5851-L5854)

```diff
-       for (const jx of Rx) {
-         const xx = jx.problems.length > 0 ? ` Kept as it was: ${jx.problems.join("; ")}.` : "",
-           Hx = jx.fixed.length > 0 ? ` Names changed to real ones: ${jx.fixed.join(", ")}.` : "";
-         Ix += `\n\nThis uses the ready-made ${jx.title}.${Hx}${xx}${jx.setup?` ${jx.setup}`:""}`
+       show(ee, Me) {
+         this.statuses.set(ee, {
+           ...Me,
+           until: Date.now() + 4e3
+         }), this.onChange()
```

#### 184. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5856-L5858` → after: `L20348-L20355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20348-L20355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20348-L20355) · [Before (L5856-L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5856-L5858)

```diff
-       for (const {
-           from: jx,
-           to: bx
+       expire(ee) {
+         for (const [Me, Pe] of this.statuses) Pe.until <= ee && this.statuses.delete(Me)
+       }
+       nextDeadline() {
+         let ee = null;
+         for (const Pe of this.statuses.values()) {
+           var Me;
+           ee = Math.min(null !== (Me = ee) && void 0 !== Me ? Me : 1 / 0, Pe.until)
```

#### 185. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5860-L5877` → after: `L20357-L20363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20357-L20363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20357-L20363) · [Before (L5860-L5877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5860-L5877)

```diff
-         of Gx) Ix += `\n\nI renamed \`${jx}\` to \`${bx}\`, the name World Code calls.`;
-       const MH = [];
-       for (const jx of Dx) {
-         var mH;
-         const xx = null !== (mH = Ox[jx]) && void 0 !== mH ? mH : "";
-         if (Sx[jx] !== xx) {
-           const Hx = Mx.get(jx);
-           MH.push(Hx ? {
-             path: jx,
-             before: xx,
-             after: Sx[jx],
-             why: Hx,
-             parts: lx.get(jx)
-           } : {
-             path: jx,
-             before: xx,
- ... (2 more removed lines; see GitHub link above)
+         return ee
+       }
+       statusOf(ee, Me) {
+         const Pe = this.statuses.get(ee);
+         return !Pe || Pe.until <= Me ? null : {
+           ok: Pe.ok,
+           text: Pe.text
```

#### 186. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5880-L5895` → after: `L20366-L20367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20366-L20367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20366-L20367) · [Before (L5880-L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5880-L5895)

```diff
-       const sH = "direct" === cx && MH.length > 0,
-         nH = MH.length > 0 || ux.length > 0;
-       return {
-         text: Ix.replace(/\n{3,}/g, "\n\n").trim(),
-         changes: MH,
-         failedEdits: ox,
-         renamedCallbacks: Gx,
-         worldCode: ux,
-         inPlace: sH,
-         actions: dx,
-         question: nH ? null : Lx,
-         notes: wx,
-         plan: nH ? [] : Bx,
-         lookups: nH ? Yx.filter((xx => Px.has(zx(xx)))) : null !== Lx || Bx.length > 0 ? [] : Yx,
-         prefabs: Rx,
-         helpersAdded: [...new Set(qx)]
+       isPending(ee) {
+         return this.pending.has(ee)
```

#### 187. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5898-L5944` → after: `L20370-L20381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20370-L20381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20370-L20381) · [Before (L5898-L5944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5898-L5944)

```diff
- 
-     function rK(xx, Hx) {
-       const Ox = "" === xx ? [] : xx.replace(/\n$/, "").split("\n"),
-         rx = "" === Hx ? [] : Hx.replace(/\n$/, "").split("\n");
-       let Kx = 0;
-       for (; Kx < Ox.length && Kx < rx.length && Ox[Kx] === rx[Kx];) Kx++;
-       let hx = Ox.length,
-         cx = rx.length;
-       for (; hx > Kx && cx > Kx && Ox[hx - 1] === rx[cx - 1];) hx--, cx--;
-       const Jx = Ox.slice(Kx, hx),
-         tx = rx.slice(Kx, cx),
-         Sx = Array.from({
-           length: Jx.length + 1
-         }, (() => new Array(tx.length + 1).fill(0)));
-       for (let Xx = Jx.length - 1; Xx >= 0; Xx--)
-         for (let xx = tx.length - 1; xx >= 0; xx--) Sx[Xx][xx] = Jx[Xx] === tx[xx] ? Sx[Xx + 1][xx + 1] + 1 : Math.max(Sx[Xx + 1][xx], Sx[Xx][xx + 1]);
- ... (31 more removed lines; see GitHub link above)
+   },
+   39100: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Qe,
+       f: () => Ke,
+       i: () => Ue,
+       j: () => ge,
+       l: () => Ne,
+       m: () => Be,
+       p: () => Ee
+     });
+     const Be = 2;
```

#### 188. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5947` → after: `L20384-L20387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20384-L20387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20384-L20387) · [Before (L5947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5947)

```diff
-       return xO[xx].formatCall(Hx, Ox)
+       const Be = ee.filter((ee => ee.name !== Me)),
+         fe = Be.filter((ee => "none" === ee.role)).sort(((ee, Me) => Me.at - ee.at)),
+         Ee = Be.filter((ee => "none" !== ee.role)).sort(((ee, Me) => Pe.indexOf(ee.role) - Pe.indexOf(Me.role) || Me.at - ee.at));
+       return [...ee.some((ee => ee.name === Me)) && null !== Me ? [Me] : [], ...[...fe, ...Ee].map((ee => ee.name))]
```

#### 189. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5950-L5951` → after: `L20390-L20397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20390-L20397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20390-L20397) · [Before (L5950-L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5950-L5951)

```diff
-     function tK(xx, Hx, Ox, rx) {
-       return xO[Ox].declareTools(xx, Hx, rx)
+     function Ee(ee, Me) {
+       const Pe = ee.banned.map((ee => ee.name)),
+         Be = new Set(Pe);
+       return {
+         here: fe(ee.here, Me, ee.roles.map((ee => ee.role))),
+         away: ee.away.filter((ee => !Be.has(ee.name))).map((ee => ee.name)),
+         banned: Pe
+       }
```

#### 190. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5954-L5955` → after: `L20400-L20412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20400-L20412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20400-L20412) · [Before (L5954-L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5954-L5955)

```diff
-     function SK(xx) {
-       return xO[xx].callStyle
+     function Ne(ee, Me, Pe) {
+       const Be = new Set([...ee.here, ...ee.away, ...ee.banned]),
+         fe = Ee(Me, Pe),
+         Ne = Me => {
+           const Pe = fe[Me].filter((ee => !Be.has(ee)));
+           for (const ee of Pe) Be.add(ee);
+           return [...ee[Me], ...Pe]
+         };
+       return {
+         here: Ne("here"),
+         away: Ne("away"),
+         banned: Ne("banned")
+       }
```

#### 191. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5958-L5966` → after: `L20415-L20432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20415-L20432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20415-L20432) · [Before (L5958-L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5958-L5966)

```diff
-     function DK(xx) {
-       const Hx = null === xx.path ? xx.tool : `${xx.tool} ${xx.path}`;
-       var Ox;
-       if ("prefab" === xx.reason) return `${Hx}: ${null!==(Ox=xx.detail)&&void 0!==Ox?Ox:"the prefab couldn't go in."} Nothing changed.`;
-       if ("missingArgs" === xx.reason) return `${Hx}: the call was missing an argument it needs, so nothing changed.`;
-       if ("placeholder" === xx.reason) return "write_file" === xx.tool ? `${Hx}: the content was only "..." or had a line standing in for the rest, so nothing changed. Send the whole file, every line of it.` : `${Hx}: the code had a line standing in for code left out ("// ... exi … [truncated]
-       if ("unread" === xx.reason) return `${Hx}: you hadn't seen this code, so writing it whole could have lost what it has, and nothing changed. Make the change from its code, which ${null!==xx.path&&(0,jx.f)(xx.path)?"view_world_code":"view_file"} shows.`;
-       if ("brokenCode" === xx.reason) return `${Hx}: the code around that function doesn't parse (a bracket is likely missing), so where it ends isn't clear and nothing changed. Send the whole fixed file with write_file instead.`;
-       return `${Hx}: search matched nothing in the file, so nothing changed. ${xx.closest?`The closest lines (${xx.closest.line}-${xx.closest.lastLine}) are:\n${xx.closest.text}`:"No lines in the file are like it."}\nCopy the lines exactly${xx.functions.length>0?`, or use replace … [truncated]
+     function Qe(ee, Me) {
+       const Pe = ee.here.find((ee => ee.name === Me));
+       if (Pe) return {
+         section: "here",
+         player: Pe
+       };
+       const Be = ee.banned.find((ee => ee.name === Me));
+       if (Be) return {
+         section: "banned",
+         bannedAt: Be.at
+       };
+       const fe = ee.away.find((ee => ee.name === Me));
+       return fe ? {
+         section: "away",
+         player: fe
+       } : {
+ ... (2 more added lines; see GitHub link above)
```

#### 192. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5969-L5974` → after: `L20435-L20441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20435-L20441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20435-L20441) · [Before (L5969-L5974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5969-L5974)

```diff
-         offer: "matched",
-         list: "matched",
-         categories: !1,
-         helperIndex: !0
-       },
-       iK = /\b(?:game|minigame|mini-game|gamemode|game mode|map|server)\b/i;
+       gamemode: !1,
+       roles: [],
+       fixedRole: null,
+       kick: !1,
+       ban: !1,
+       unban: !1
+     };
```

#### 193. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5977` → after: `L20444-L20445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20444-L20445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20444-L20445) · [Before (L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5977)

```diff
-       return Object.values(xx).some((xx => "" !== xx.trim()))
+       const Me = ee.can.roles.filter((Me => "none" !== Me || "none" !== ee.role));
+       return Me.some((Me => Me !== ee.role)) ? Me : []
```

#### 194. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5997-L6059` → after: `L20448-L20453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20448-L20453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20448-L20453) · [Before (L5997-L6059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L5997-L6059)

```diff
-     function PK(xx, Hx, Ox, rx) {
-       var Kx, hx, cx, Jx;
-       let {
-         hasWorldCodeFiles: tx,
-         hasLookedUp: Sx,
-         movesToWorldCode: Dx,
-         listedPrefabs: ox,
-         guidesToPrefabs: ix,
-         callStyle: Xx = SK(Ox),
-         fencesCalls: Ix = !1,
-         entryPath: Nx = "index.js"
-       } = rx;
-       const fx = Hx ? jx.d : Nx,
-         Tx = Hx ? `${jx.k}index.js` : fx,
-         ax = (xx, Hx) => JK(Ox, xx, Hx),
-         Px = Hx => xx.some((xx => xx.name === Hx)),
- ... (47 more removed lines; see GitHub link above)
+     function Ue(ee, Me) {
+       if ("banned" === ee.section) return {
+         ...Fe,
+         unban: !0
+       };
+       if ("gone" === ee.section) return Fe;
```

#### 195. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6061-L6070` → after: `L20455-L20456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20455-L20456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20455-L20456) · [Before (L6061-L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6061-L6070)

```diff
-         files: rx,
-         activePath: Kx
-       } = xx, hx = !0 === xx.codeBlock, cx = zK(rx, Kx, hx);
-       if (0 === cx.length || cx.every((xx => "" === rx[xx].trim()))) return hx ? "There is no code yet: the code block is empty." : cx.includes("index.ts") ? "There is no code yet: index.ts is empty. Write it in index.ts." : "There is no code yet: index.js is empty.";
-       const Jx = null !== (Ox = WK(rx, Kx, hx)) && void 0 !== Ox ? Ox : cx[0];
-       return `${cx.length>1?`Their files:\n${cx.map((xx=>{const Hx=""===(Ox=rx[xx])?0:Ox.replace(/\n$/,"").split("\n").length;var Ox;return`- ${xx}: ${1===Hx?"1 line":`${Hx} lines`}${xx===Jx?" (open in the editor, its code below)":""}`})).join("\n")}\n${hx?"":FK(cx)}\n`:""}${func … [truncated]
-     }
- 
-     function dK(xx) {
-       var Hx, Ox, rx, Kx, hx, cx;
+         player: Pe
+       } = ee, Be = "here" === ee.section, fe = ge(Pe), Ee = Be && Me && null !== Pe.gamemode && Pe.can.gamemode;
```

#### 196. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6072-L6438` → after: `L20458-L20463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20458-L20463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20458-L20463) · [Before (L6072-L6438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6072-L6438)

```diff
-         codeBlock: !0 === xx.codeBlock,
-         hasCode: "" !== (null !== (Hx = xx.files[null !== (Ox = xx.activePath) && void 0 !== Ox ? Ox : ""]) && void 0 !== Hx ? Hx : "").trim(),
-         hasBigFile: Object.values(xx.files).some((xx => xx.length > 6e3)),
-         wantsExport: hK(xx.request),
-         canAsk: !0 === xx.canAsk,
-         canRemember: !0 === (null === (rx = xx.about) || void 0 === rx ? void 0 : rx.canRemember),
-         isBigRequest: XH(xx.request),
-         canLookUp: !0 === xx.canLookUp,
-         hasOtherFiles: Object.keys(xx.files).length > 1,
-         hasErrors: xx.errors.length > 0,
-         canChangeWorldCode: !0 === xx.canChangeWorldCode,
-         hasWorldCodeFiles: Object.keys(xx.files).some(jx.f),
-         addsToEntryFile: !0 === xx.addsToEntryFile,
-         offersPrefabs: (Kx = xx.request, hx = xx.files, cx = GK(xx), "never" !== cx.offer && ("always" === cx.offer || nr(Kx, 1).length > 0 || XH(Kx) || !XK(hx) && iK.test(Kx))),
-         listsPrefabs: GK(xx).categories,
-         looksUpDocs: !0 === xx.looksUpDocs
- ... (351 more removed lines; see GitHub link above)
+         gamemode: Ee,
+         roles: fe,
+         fixedRole: 0 !== fe.length || "none" === Pe.role && !Ee ? null : Pe.role,
+         kick: Be && Pe.can.kick,
+         ban: Pe.can.ban,
+         unban: !1
```

#### 197. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6448-L6453` → after: `L20467-L20468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20467-L20468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20467-L20468) · [Before (L6448-L6453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6448-L6453)

```diff
-     function ch(xx) {
-       return Math.ceil(xx.length / 4)
-     }
- 
-     function Jh(xx) {
-       return "number" === typeof xx && Number.isInteger(xx) && xx >= 0
+     function Ke(ee, Me) {
+       return ee.here.filter((ee => ee.name !== Me && "none" === ee.role && ee.can.kick)).length
```

#### 198. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6456-L6480` → after: `L20488-L20502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20488-L20502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20488-L20502) · [Before (L6456-L6480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6456-L6480)

```diff
-     function th(xx, Hx, Ox) {
-       var rx;
-       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       ! function(xx) {
-         if ("undefined" === typeof window) return;
-         if (rh.push(xx), rh.length >= 40) return void Dh();
-         Sh()
-       }(null !== (rx = function(xx) {
-         if (null === xx || "object" !== typeof xx) return null;
-         const {
-           prompt_tokens: Hx,
-           completion_tokens: Ox,
-           prompt_tokens_details: rx
-         } = xx;
-         if (!Jh(Hx) || !Jh(Ox)) return null;
-         const Kx = null !== rx && "object" === typeof rx ? rx.cached_tokens : void 0;
- ... (9 more removed lines; see GitHub link above)
+     function ie(ee) {
+       var Me, Pe;
+       let {
+         BK: Be,
+         group: fe
+       } = ee;
+       const Ee = null === (Me = Be.teamLabels) || void 0 === Me ? void 0 : Me[fe.team];
+       return (0, ke.jsxs)("span", {
+         className: "PostMatchTeamName SmallTextBold",
+         style: {
+           "--teamColour": null !== (Pe = fe.colour) && void 0 !== Pe ? Pe : void 0
+         },
+         children: [void 0 !== Ee && (0, ke.jsx)(ge.e, {
+           text: Ee
+         }), void 0 === Ee && fe.team]
```

#### 199. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6484-L6543` → after: `L20506-L20516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20506-L20516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20506-L20516) · [Before (L6484-L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6484-L6543)

```diff
-     function Sh() {
-       hh ??= setTimeout((() => {
-         Dh()
-       }), 15e3)
-     }
-     async function Dh() {
-       null !== hh && (clearTimeout(hh), hh = null);
-       const xx = rh.slice(0, 40);
-       rh = rh.slice(40), rh.length > 0 && (hh = setTimeout((() => {
-         Dh()
-       }), 15e3));
-       const Hx = Kh;
-       if (Kh = 0, 0 !== xx.length || 0 !== Hx) try {
-         await (0, Oh.postToGameServer)("/ai-helper/usage", {
-           calls: xx,
-           pastes: Hx
- ... (44 more removed lines; see GitHub link above)
+     function de(ee) {
+       let {
+         row: Me
+       } = ee;
+       const {
+         t: Pe
+       } = (0, Ee.A)();
+       return Me.isMvp || Me.isSvp ? (0, ke.jsx)("span", {
+         className: fe()("PostMatchTag", Me.isMvp ? "Tag-mvp" : "Tag-svp"),
+         children: Pe(Me.isMvp ? "postMatch:mvp" : "postMatch:svp")
+       }) : null
```

#### 200. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6546-L6549` → after: `L20519-L20529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20519-L20529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20519-L20529) · [Before (L6546-L6549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6546-L6549)

```diff
-     function Ih(xx, Hx) {
-       var Ox;
-       const rx = null === (Ox = xx.headers.get(Hx)) || void 0 === Ox ? void 0 : Ox.trim();
-       return void 0 !== rx && /^\d+$/.test(rx) ? Number(rx) : null
+     function me(ee) {
+       let {
+         view: Me
+       } = ee;
+       return (0, ke.jsx)("div", {
+         className: "PostMatchScoreboard",
+         children: Me.groups.map((ee => (0, ke.jsx)(Oe, {
+           view: Me,
+           group: ee
+         }, ee.team)))
+       })
```

#### 201. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6552-L6555` → after: `L20532-L20605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20532-L20605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20532-L20605) · [Before (L6552-L6555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6552-L6555)

```diff
-     function jh(xx) {
-       var Hx;
-       const Ox = null !== (Hx = Ih(xx, "retry-after")) && void 0 !== Hx ? Hx : Ih(xx, "ratelimit-reset");
-       return null === Ox ? null : 1e3 * Ox
+     function Oe(ee) {
+       var Me;
+       let {
+         view: Pe,
+         group: Be
+       } = ee;
+       const {
+         t: ge
+       } = (0, Ee.A)(), me = (0, Ne.h)("players"), {
+         columns: Oe
+       } = Pe.BK, Re = !Pe.BK.teams;
+       return (0, ke.jsxs)("table", {
+         className: fe()("PostMatchTable", {
+           Won: Be.won
+         }),
+         style: {
+ ... (58 more added lines; see GitHub link above)
```

#### 202. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6558-L6561` → after: `L20617-L20631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20617-L20631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20617-L20631) · [Before (L6558-L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6558-L6561)

```diff
-     function Nh(xx, Hx) {
-       var Ox;
-       const rx = null !== (Ox = jh(Hx)) && void 0 !== Ox ? Ox : 0;
-       (429 === Hx.status || Xh(rx) && 0 === Ih(Hx, "ratelimit-remaining")) && ih.markFull(xx, Date.now(), rx)
+     function Qe(ee) {
+       let {
+         column: Me
+       } = ee;
+       const Pe = Me.icon;
+       return void 0 === Pe ? null : "item" in Pe ? (0, Ne.jsx)("span", {
+         className: "PostMatchStatIcon PostMatchItemIcon",
+         children: (0, Ne.jsx)(fe.d, {
+           itemName: Pe.item,
+           amount: 0
+         })
+       }) : (0, Ne.jsx)(Be.c, {
+         className: "PostMatchStatIcon",
+         name: Pe.icon
+       })
```

#### 203. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6564-L6567` → after: `L20634-L20648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20634-L20648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20634-L20648) · [Before (L6564-L6567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6564-L6567)

```diff
-     function Ah(xx) {
-       const Hx = Date.now(),
-         Ox = ih.freeAt(xx, Hx) - Hx;
-       return Ox <= 0 ? null : Xh(Ox) ? "unavailable" : "busy"
+     function Fe(ee) {
+       let {
+         column: Me
+       } = ee;
+       return (0, Ne.jsxs)("span", {
+         className: "PostMatchStatLabel",
+         children: [(0, Ne.jsx)(Qe, {
+           column: Me
+         }), (0, Ne.jsx)("span", {
+           className: "PostMatchStatName",
+           children: (0, Ne.jsx)(Ee.e, {
+             text: Me.label
+           })
+         })]
+       })
```

#### 204. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6570-L6586` → after: `L20670-L20678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20670-L20678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20670-L20678) · [Before (L6570-L6586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6570-L6586)

```diff
-     function fh(xx, Hx) {
-       return `${function(xx){var Hx;if("string"===typeof xx)return xx;if(429!==xx.status)return`http-${xx.status}`;if(Xh(null!==(Hx=jh(xx))&&void 0!==Hx?Hx:0))return"yearly-limit";const Ox=Ih(xx,"retry-after");return null===Ox?"busy":`busy-ra${Ox}`}(Hx)}__${xx.replace(/[^A-Za-z0- … [truncated]
-     }
-     const Th = new class {
-         constructor(xx) {
-           this.loadReporter = xx, this.reportedCodes = new Set
-         }
-         bo(xx, Hx) {
-           const Ox = fh(xx, Hx);
-           "undefined" === typeof window || this.reportedCodes.has(Ox) || this.reportedCodes.size >= 2 || (this.reportedCodes.add(Ox), this.loadReporter().then((Hx => {
-             let {
-               reportCappedWasmFailure: rx
-             } = Hx;
-             rx("ai_helper_failed", `World Code AI: ${xx} failed`, Ox)
-           })).catch((xx => {
-             console.error("World Code AI: couldn't report a failure", xx)
- ... (1 more removed lines; see GitHub link above)
+     function Oe(ee) {
+       const Me = ++ie;
+       return (0, Ne.e)("post_match_screen_v1", {
+         maxAgeMs: ee
+       }).catch((ee => (console.warn("Couldn't read the post-match screen's live flag", ee), null))).then((ee => {
+         if (null !== ee && Me > de) {
+           de = Me;
+           const Pe = Ke !== ee;
+           Ke = ee, Pe && Ee.d.cU(Ue, !ee, !0)
```

#### 205. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6588-L6627` → after: `L20680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20680) · [Before (L6588-L6627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6588-L6627)

```diff
-       }((() => Ox.e(221).then((() => Ox(35785))))),
-       ah = /\n{3,}/,
-       Ph = /<tool_call\b|<function=/;
- 
-     function zh(xx) {
-       const Hx = xx.trimStart(),
-         Ox = ah.exec(Hx),
-         rx = Ph.exec(Hx);
-       if (null === Ox || null !== rx && rx.index < Ox.index) return null;
-       const Kx = Hx.slice(Ox.index + Ox[0].length);
-       return "" === Kx.trim() ? null : Kx
-     }
-     const Wh = [{
-       name: "Qwen3.8-27B",
-       temperature: .6,
-       nativeTools: !0,
- ... (24 more removed lines; see GitHub link above)
+       }))
```

#### 206. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6630-L6632` → after: `L20683-L20684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20683-L20684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20683-L20684) · [Before (L6630-L6632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6630-L6632)

```diff
-     function uh(xx) {
-       var Hx, Ox;
-       return null !== (Hx = null === (Ox = Fh(xx)) || void 0 === Ox ? void 0 : Ox.callFormat) && void 0 !== Hx ? Hx : "simple"
+     function Re() {
+       Be && Oe(null === ue ? me : 0)
```

#### 207. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6635-L6640` → after: `L20688-L20694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20688-L20694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20688-L20694) · [Before (L6635-L6640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6635-L6640)

```diff
-     function dh(xx) {
-       var Hx;
-       return {
-         format: null !== (Hx = xx.callFormat) && void 0 !== Hx ? Hx : "simple",
-         nativeTools: !0 === xx.nativeTools
-       }
+     function Ze(ee) {
+       var Me;
+       return (null === (Me = ue) || void 0 === Me ? void 0 : Me.matchKey) !== ee && (ue = {
+         matchKey: ee,
+         off: Ke,
+         noted: !1
+       }), ue
```

#### 208. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6643-L6653` → after: `L20697-L20701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20697-L20701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20697-L20701) · [Before (L6643-L6653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6643-L6653)

```diff
-     function Gh(xx, Hx) {
-       return "function" === typeof xx ? xx(Hx) : xx
-     }
-     const bh = "TOO_COMPLEX",
-       Mh = `\n\nYou are the quick helper: answer only small requests yourself, and pass everything else to a bigger model by replying with exactly ${bh} and nothing else.\nAnswer yourself only when the whole change is a few lines doing one or two simple things, such as giving an  … [truncated]
-       Qh = 24e4,
-       mh = ["tooLarge", "busy", "timeout", "turnedAway", "failed", "unavailable"];
-     class sh extends Error {
-       constructor(xx) {
-         super(`World Code AI ${xx}`), this.reason = xx
-       }
+     function Se(ee) {
+       if (ke) return !0;
+       if (!Be || "results" !== fe.c.post_match_screen_v1) return !1;
+       const Me = null === ee ? Ke : Ze(ee).off;
+       return void 0 === Me ? void 0 : !Me
```

#### 209. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6656-L6662` → after: `L20704-L20708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20704-L20708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20704-L20708) · [Before (L6656-L6662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6656-L6662)

```diff
-     function nh(xx, Hx) {
-       var Ox, rx, Kx, hx, cx;
-       const Jx = xx[null !== (Ox = Hx.index) && void 0 !== Ox ? Ox : 0] ??= {
-         name: "",
-         args: ""
-       };
-       Jx.name += null !== (rx = null === (Kx = Hx.function) || void 0 === Kx ? void 0 : Kx.name) && void 0 !== rx ? rx : "", Jx.args += null !== (hx = null === (cx = Hx.function) || void 0 === cx ? void 0 : cx.arguments) && void 0 !== hx ? hx : ""
+     function re() {
+       var ee, Me;
+       const Pe = null !== (ee = null === (Me = (0, ge.k)("postMatchReport")) || void 0 === Me ? void 0 : Me.matchKey) && void 0 !== ee ? ee : null,
+         Be = (0, Fe.c)();
+       return (0, Qe.h)(Ue, Be), Se(Pe)
```

#### 210. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6665-L6666` → after: `L20711-L20712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20711-L20712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20711-L20712) · [Before (L6665-L6666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6665-L6666)

```diff
-     function lh(xx) {
-       return "mcp" === xx ? "simple" : xx
+     function Ie(ee) {
+       ee.off || (0, fe.k)("post_match_screen_v1")
```

#### 211. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6669-L6671` → after: `L20715-L20723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20715-L20723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20715-L20723) · [Before (L6669-L6671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6669-L6671)

```diff
-     function eh(xx, Hx, Ox, rx) {
-       let Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-       return ph(xx, Hx, Ox, lh(rx), Kx).answer
+     function De(ee) {
+       if (!Be) return;
+       const Me = Ze(ee);
+       Me.noted || (Me.noted = !0, void 0 === Me.off ? Oe(me).then((() => {
+         var Pe;
+         ue === Me && (Me.off = null !== (Pe = Ke) && void 0 !== Pe && Pe, Ie(Me), Ee.d.cU(Ue, !0 === Se(ee), !0))
+       })).catch((ee => {
+         console.warn("Couldn't apply the post-match screen's live flag", ee)
+       })) : Ie(Me))
```

#### 212. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6674-L6692` → after: `L20739-L20740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20739-L20740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20739-L20740) · [Before (L6674-L6692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6674-L6692)

```diff
-     function ph(xx, Hx, Ox, rx, Kx) {
-       const hx = Ox.flatMap((xx => {
-         const Hx = iO(xx.name, xx.args);
-         return null === Hx ? [] : [JK(rO(rx), Hx.name, Hx.args)]
-       }));
-       let cx = !1;
-       return 0 !== hx.length || 0 !== IO(xx, rx).length || xx.includes("```") || (hx.push(...Kx ? [] : function(xx, Hx) {
-         let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         const rx = new Map;
-         for (const Jx of XO(xx, Hx)) {
-           const xx = Object.values(Jx.args).some((xx => void 0 !== xx && Ox.includes(xx.trim())));
-           var Kx, hx, cx;
-           "export_game" === Jx.name || "switch_to_world_code" === Jx.name || YH(Jx.name) || xx || rx.set(`${Jx.name} ${null!==(Kx=Jx.args.path)&&void 0!==Kx?Kx:""} ${null!==(hx=Jx.args.search)&&void 0!==hx?hx:""} ${null!==(cx=Jx.args.name)&&void 0!==cx?cx:""}`, Jx.source)
-         }
-         return [...new Set(rx.values())]
-       }(Hx, rx, TK)), cx = hx.length > 0), {
- ... (3 more removed lines; see GitHub link above)
+     function Ne(ee) {
+       return Math.min(ee.winners.length, Ee)
```

#### 213. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6694-L6717` → after: `L20742-L20756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20742-L20756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20742-L20756) · [Before (L6694-L6717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6694-L6717)

```diff
-     async function Eh(xx, Hx) {
-       const Ox = xx.getReader(),
-         rx = new TextDecoder;
-       let Kx = "";
-       for (;;) {
-         const {
-           done: xx,
-           value: hx
-         } = await Ox.read();
-         if (xx) break;
-         Kx += rx.decode(hx, {
-           stream: !0
-         });
-         let cx = Kx.indexOf("\n");
-         for (; - 1 !== cx;) {
-           const xx = Kx.slice(0, cx).trim();
- ... (8 more removed lines; see GitHub link above)
+ 
+     function Qe(ee, Me) {
+       var Pe;
+       const fe = new Set(ee.winnerIndices),
+         Ee = new Set(ee.svpIndices),
+         Ne = ee.players.map(((Pe, Ne) => {
+           var Qe;
+           return {
+             ...Pe,
+             index: Ne,
+             isLocal: null !== Me && Pe.id === Me,
+             won: fe.has(Ne),
+             isMvp: ee.mvpIndex === Ne,
+             isSvp: Ee.has(Ne),
+             colour: ee.teams && null !== Pe.team && null !== (Qe = (0, Be.ob)(Pe.team)) && void 0 !== Qe ? Qe : null
```

#### 214. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6719-L6720` → after: `L20758-L20788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20758-L20788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20758-L20788) · [Before (L6719-L6720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6719-L6720)

```diff
-           Hx(rx)
-         }
+         })),
+         Qe = null !== (Pe = Ne.find((ee => ee.isLocal))) && void 0 !== Pe ? Pe : null,
+         ge = ee.teams ? function(ee) {
+           const Me = new Map;
+           for (const Be of ee) {
+             var Pe;
+             const ee = null !== (Pe = Be.team) && void 0 !== Pe ? Pe : "";
+             let fe = Me.get(ee);
+             void 0 === fe && (fe = {
+               team: ee,
+               colour: Be.colour,
+               won: !1,
+               rows: []
+             }, Me.set(ee, fe)), fe.won ||= Be.won, fe.rows.push(Be)
+           }
+           return [...Me.values()]
+ ... (15 more added lines; see GitHub link above)
```

#### 215. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6724-L6732` → after: `L20792-L20802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20792-L20802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20792-L20802) · [Before (L6724-L6732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6724-L6732)

```diff
-     function Rh(xx) {
-       return xx.map((xx => ({
-         type: "function",
-         function: {
-           name: xx.name,
-           description: xx.description,
-           parameters: xx.inputSchema
-         }
-       })))
+     function Fe(ee, Me) {
+       switch (ee.outcome) {
+         case "coop":
+           return "coop";
+         case "draw":
+           return "draw";
+         case "noWinner":
+           return "over";
+         case "teamWin":
+           return null === Me ? "over" : Me.won ? "victory" : "defeat"
+       }
```

#### 216. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6735-L6736` → after: `L20805-L20806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20805-L20806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20805-L20806) · [Before (L6735-L6736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6735-L6736)

```diff
-     function Uh(xx) {
-       return "object" === typeof xx
+     function ge(ee) {
+       return ee.players.some((ee => null !== ee.place))
```

#### 217. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6738-L6805` → after: `L20808-L20811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20808-L20811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20808-L20811) · [Before (L6738-L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6738-L6805)

```diff
-     async function qh(xx, Hx, Ox, rx) {
-       let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : [];
-       const hx = Ah(xx.name);
-       if (null !== hx) return hx;
-       ih.record(xx.name);
-       const cx = await fetch(UK, {
-         method: "POST",
-         headers: {
-           "Content-Type": "application/json"
-         },
-         body: JSON.stringify({
-           model: xx.name,
-           messages: Hx,
-           max_tokens: 16e3,
-           temperature: xx.temperature,
-           reasoning_effort: xx.reasoningEffort,
- ... (52 more removed lines; see GitHub link above)
+ 
+     function Ue(ee) {
+       var Me;
+       return null !== (Me = ee.place) && void 0 !== Me ? Me : ee.index + 1
```

#### 218. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6808-L6822` → after: `L20814-L20817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20814-L20817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20814-L20817) · [Before (L6808-L6822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6808-L6822)

```diff
-     function Lh(xx, Hx, Ox, rx, Kx) {
-       var hx;
-       let cx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Jx = Hx;
-       var tx;
-       xx.nativeTools && cx && (Jx = null !== (tx = zh(Jx)) && void 0 !== tx ? tx : Jx);
-       Jx = Jx.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
-       const Sx = ph(Jx, Ox, rx, null !== (hx = xx.callFormat) && void 0 !== hx ? hx : "simple", Kx);
-       return "" === Sx.answer ? null : {
-         model: xx.name,
-         answer: Sx.answer,
-         reasoning: Ox,
-         isCutShort: Kx,
-         hasCallsFromReasoning: Sx.hasCallsFromReasoning
-       }
+     function Ke(ee, Me) {
+       var Pe, Be;
+       const Ee = null === (Pe = Me[ee.id]) || void 0 === Pe ? void 0 : Pe.cosmetics;
+       return Ee ? Object.entries((0, fe.r)(Ee)) : null !== (Be = ee.cosmetics) && void 0 !== Be ? Be : []
```

#### 219. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6825-L6826` → after: `L20820-L20823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20820-L20823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20820-L20823) · [Before (L6825-L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6825-L6826)

```diff
-     function Vh(xx) {
-       return xx.replace(/<think>[\s\S]*?(<\/think>|$)/g, "")
+     function ke(ee, Me) {
+       var Pe;
+       const Be = null === (Pe = Me[ee.id]) || void 0 === Pe ? void 0 : Pe.cosmetics;
+       return Be || (void 0 !== ee.cosmetics ? Object.fromEntries(ee.cosmetics) : void 0)
```

#### 220. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6829-L6830` → after: `L20826-L20833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20826-L20833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20826-L20833) · [Before (L6829-L6830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6829-L6830)

```diff
-     function wh(xx) {
-       return Uh(xx) && !xx.isCutShort
+     function ie(ee, Me) {
+       return ee.advanced.map((ee => ({
+         ...ee,
+         columns: ee.columns.filter((ee => Me.some((Me => {
+           var Pe;
+           return 0 !== (null !== (Pe = Me.stats[ee.key]) && void 0 !== Pe ? Pe : 0)
+         }))))
+       }))).filter((ee => ee.columns.length > 0))
```

#### 221. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6832-L6871` → after: `L20835-L20856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20835-L20856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20835-L20856) · [Before (L6832-L6871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6832-L6871)

```diff
-     async function Bh(xx, Hx, Ox, rx, Kx) {
-       const hx = xx.map((() => new AbortController)),
-         cx = () => {
-           for (const xx of hx) xx.abort()
-         };
-       null !== Ox && void 0 !== Ox && Ox.aborted && cx(), null === Ox || void 0 === Ox || Ox.addEventListener("abort", cx, {
-         once: !0
-       });
-       const Jx = xx.map((() => {})),
-         tx = xx.map((() => {}));
-       let Sx = null;
-       const Dx = xx => void 0 !== xx && ("" !== Vh(xx.answer).trim() || !0 === xx.isCalling);
-       let ox = () => {};
-       xx.forEach(((xx, Ox) => {
-         const cx = (0, fx.b)(Qh, hx[Ox].signal);
-         qh(xx, Gh(Hx, xx), cx.signal, (xx => {
- ... (24 more removed lines; see GitHub link above)
+   },
+   5906: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ze,
+       d: () => ue
+     });
+     var Be = Pe(59),
+       fe = Pe(1697),
+       Ee = Pe(5913),
+       Ne = Pe(2242),
+       Qe = Pe(5919),
+       Fe = Pe(1456);
+     const ge = (0, Be.memo)((function(ee) {
+       let {
+         initialParameters: Me
+       } = ee;
+ ... (6 more added lines; see GitHub link above)
```

#### 222. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6873-L6877` → after: `L20858-L20872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20858-L20872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20858-L20872) · [Before (L6873-L6877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6873-L6877)

```diff
-           const xx = Jx.findIndex(((xx, Hx) => void 0 === xx && Dx(tx[Hx])));
-           if (-1 !== xx) {
-             Sx = xx;
-             const Hx = tx[xx];
-             Hx && (null === rx || void 0 === rx || rx(Hx))
+           scale: ke,
+           rotation: ie
+         } = null !== Me && void 0 !== Me ? Me : {},
+         de = (0, Qe.d)();
+       return (0, Be.useEffect)((() => {
+         const ee = de.onFrame((() => {
+           const ee = de.getState();
+           if (!ee.isActive || !Pe.current || !fe.current) return;
+           const Me = ee.state;
+           if (Pe.current.value = Me.progress, Me.clickCount > Ee.current) {
+             Ee.current = Me.clickCount;
+             const ee = fe.current;
+             ee.classList.add("pulse"), ge.current = setTimeout((() => {
+               ee.classList.remove("pulse")
+             }), 100)
```

#### 223. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6880-L6889` → after: `L20878-L21157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R20878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L20878-L21157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L20878-L21157) · [Before (L6880-L6889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6880-L6889)

```diff
-       };
-       try {
-         for (;;) {
-           if (null !== Ox && void 0 !== Ox && Ox.aborted) throw new DOMException("The World Code AI request was stopped", "AbortError");
-           const xx = ix();
-           if (xx) {
-             const Hx = Jx.filter((xx => "string" === typeof xx));
-             return {
-               reply: xx.reply,
-               failures: Hx
+       }), [de]), (0, Fe.jsx)(Fe.Fragment, {
+         children: (0, Fe.jsxs)("div", {
+           className: "QTEProgressBarWrapper",
+           style: {
+             ...null !== ke && {
+               "--scale": ke
+             },
+             ...null !== ie && {
+               "--rotation": `${ie}deg`
+             }
+           },
+           children: [(0, Fe.jsx)("progress", {
+             id: "catch",
+             max: 100,
+             className: "QTEProgressBar",
+             ref: Pe
+ ... (264 more added lines; see GitHub link above)
```

#### 224. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6891-L6936` → after: `L21159-L21168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21159-L21168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21159-L21168) · [Before (L6891-L6936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6891-L6936)

```diff
-           }
-           await new Promise((xx => {
-             ox = xx
-           }))
-         }
-       } finally {
-         null === Ox || void 0 === Ox || Ox.removeEventListener("abort", cx), cx()
-       }
-     }
- 
-     function Zh() {
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-       const Hx = ih.firstFreeAt(Wh.map((xx => xx.name)), xx);
-       return Xh(Hx - xx) ? xx : Hx
-     }
-     async function gh(xx) {
- ... (30 more removed lines; see GitHub link above)
+             Me.successes === ie.current && Me.misses === de.current || (ie.current = Me.successes, de.current = Me.misses, Ee((ee => {
+               const Pe = [...ee];
+               for (let Be = 0; Be < Me.TB; Be++) Pe[Be] = Be < Me.successes ? "success" : "pending";
+               return Pe
+             })), Ue((ee => {
+               if (0 === ee.length) return ee;
+               const Pe = [...ee];
+               for (let Be = 0; Be < Pe.length; Be++) Pe[Be] = Be < Me.misses ? "miss" : "pending";
+               return Pe
+             })))
```

#### 225. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6938-L6940` → after: `L21170-L21173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21170-L21173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21170-L21173) · [Before (L6938-L6940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6938-L6940)

```diff
-           return {
-             ...Kx && !1 !== Ox.canNudge ? await yh(Kx, Gh(xx, Kx), Hx.reply, Ox.signal, Ox.onProgress, Ox.tools) : Hx.reply,
-             ms: Date.now() - rx
+           return () => {
+             ee();
+             for (const ee of Oe.current) clearTimeout(ee);
+             Oe.current = []
```

#### 226. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6942-L6948` → after: `L21175-L21220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21175-L21220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21175-L21220) · [Before (L6942-L6948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6942-L6948)

```diff
-         }
-         cx.push(...Hx.failures)
-       }
-       const Jx = mh.find((xx => cx.includes(xx)));
-       throw new sh(null !== Jx && void 0 !== Jx ? Jx : "failed")
-     }
-     const Ch = "You said what you'd change but made no call, so nothing changed. Make the call now, with the code in full.";
+         }), [Re]), (0, Fe.jsxs)("div", {
+           className: "QTERhythmClickWrapper",
+           children: [(0, Fe.jsx)("div", {
+             className: "QTERhythmClickProgress",
+             children: fe.map(((ee, Me) => (0, Fe.jsx)("div", {
+               className: "QTERhythmClickDot" + ("success" === ee ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
+             }, Me)))
+           }), (0, Fe.jsxs)("div", {
+             className: "QTERhythmClickCircleContainer",
+             children: [(0, Fe.jsxs)("svg", {
+               className: "QTERhythmClickSvg",
+               viewBox: "0 0 200 200",
+               children: [(0, Fe.jsx)("circle", {
+                 className: "QTERhythmClickInnerCircle",
+                 cx: "100",
+                 cy: "100",
+ ... (30 more added lines; see GitHub link above)
```

#### 227. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6950-L6975` → after: `L21222-L21248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21222-L21248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21222-L21248) · [Before (L6950-L6975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6950-L6975)

```diff
-     function kh(xx) {
-       const Hx = xx.trim();
-       return Hx.length <= 400 && !/<tool_call|<function=|<\|channel\|>|```/.test(Hx) && !/^\s*(?:\d+[.)]|[-*\u2022])\s/m.test(Hx) && /^(?:I['\u2019]ll|I will|I['\u2019]m going to|We(?:['\u2019]ll| will| need to| should)|Let me(?! know)|Will|Need to)\s(?!not\b|never\b)[^.!?\n]*\b( … [truncated]
-     }
-     async function yh(xx, Hx, Ox, rx, Kx, hx) {
-       var cx;
-       let Jx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Qh;
-       if (! function(xx, Hx) {
-           return !xx.isCutShort && kh(xx.answer) && !xx.answer.includes("?") && 0 === IO(xx.answer, Hx).length
-         }(Ox, null !== (cx = xx.callFormat) && void 0 !== cx ? cx : "simple")) return Ox;
-       const tx = [...Hx, {
-           role: "assistant",
-           content: Ox.answer
-         }, {
-           role: "user",
-           content: Ch
- ... (10 more removed lines; see GitHub link above)
+     function ue(ee) {
+       let {
+         qte: Me
+       } = ee;
+       switch (Me.type) {
+         case "progressBar":
+           return (0, Fe.jsx)(ge, {
+             initialParameters: Me.parameters
+           });
+         case "timedClick":
+           return (0, Fe.jsx)(ie, {
+             initialParameters: Me.parameters
+           });
+         case "gravityBar":
+           return (0, Fe.jsx)(de, {
+             initialParameters: Me.parameters
+ ... (11 more added lines; see GitHub link above)
```

#### 228. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6979-L6981` → after: `L21283-L21284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21283-L21284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21283-L21284) · [Before (L6979-L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6979-L6981)

```diff
-     function vh(xx) {
-       const Hx = Vh(xx);
-       return /too_complex/i.test(Hx) || /^\W*too[\s_-]*complex\W*$/i.test(Hx.trim())
+     function Fe() {
+       return (0, Be.useContext)(Qe)
```

#### 229. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6985-L6986` → after: `L21301-L21334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21301-L21334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21301-L21334) · [Before (L6985-L6986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6985-L6986)

```diff
-       const Hx = Vh(xx).trim();
-       return Hx.length > 19 && !/^\W*too[\s_-]*complex/i.test(Hx)
+       let {
+         loading: Me,
+         schematics: Pe,
+         onSchematicPicked: Be,
+         selectedSchematicIdList: fe = [],
+         disableAutoExport: Fe
+       } = ee;
+       const {
+         t: Ue
+       } = (0, Ee.A)();
+       return (0, ge.jsxs)("div", {
+         className: "SchematicList",
+         children: [Me && (0, ge.jsx)(Ne.d, {}), !Me && 0 === Pe.length && (0, ge.jsx)("div", {
+           className: "NoSchematicsText",
+           children: Ue("worldBuilder:noSavedSchematic")
+         }), !Me && Pe.map((ee => (0, ge.jsx)(Qe.h, {
+ ... (18 more added lines; see GitHub link above)
```

#### 230. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6990-L7015` → after: `L21338-L21370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21338-L21370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21338-L21370) · [Before (L6990-L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L6990-L7015)

```diff
-       return xx.map(((xx, Hx) => 0 === Hx && "system" === xx.role ? {
-         ...xx,
-         content: xx.content + Mh
-       } : xx))
-     }
-     async function Oc(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       for (const rx of qK) {
-         const Ox = await rc(rx, [{
-           role: "user",
-           content: xx
-         }], Hx);
-         if (null !== Ox && "busy" !== Ox) return BK(Ox)
-       }
-       return Ox ? "unchecked" : "ok"
-     }
- ... (10 more removed lines; see GitHub link above)
+       let {
+         ownedSchematics: Me,
+         currentWorldSchematicId: Pe,
+         onClose: fe
+       } = ee;
+       const {
+         t: Ne
+       } = (0, Ee.A)(), [Qe, Ke] = (0, Be.useState)(null);
+       return (0, ge.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === Qe && (0, ge.jsxs)(ge.Fragment, {
+           children: [(0, ge.jsx)("h1", {
+             className: "SchematicPopupTitle",
+             children: Ne("worldBuilder:schematicList")
+           }), (0, ge.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+ ... (17 more added lines; see GitHub link above)
```

#### 231. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7017-L7039` → after: `L21372-L21376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R21372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L21372-L21376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/108.js#L21372-L21376) · [Before (L7017-L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/108.js#L7017-L7039)

```diff
-           body: JSON.stringify({
-             model: xx,
-             messages: Hx,
-             max_tokens: 40
-           }),
-           credentials: "omit",
-           referrerPolicy: "no-referrer",
-           signal: rx.signal
-         });
-         if (Nh(xx, Ox), 429 === Ox.status) return Th.bo(xx, Ox), "busy";
-         if (!Ox.ok) return Th.bo(xx, Ox), null;
-         const tx = await Ox.json(),
-           Sx = String(null !== (Kx = null === (hx = tx.choices) || void 0 === hx || null === (cx = hx[0]) || void 0 === cx || null === (Jx = cx.message) || void 0 === Jx ? void 0 : Jx.content) && void 0 !== Kx ? Kx : "");
-         return th(tx.usage, Hx, Sx),
-           function(xx) {
-             return /Safety:/.test(xx)
- ... (7 more removed lines; see GitHub link above)
+           onClose: () => {
+             Ke(null), fe()
+           }
+         })]
+       })
```
