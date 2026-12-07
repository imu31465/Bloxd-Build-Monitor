# Changed — Bundle Modifications Report (Part 009 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `9 / 82` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/160.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/160.js` (98 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786)

#### 24. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L136-L158` → after: `L417-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L417-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L417-L428) · [Before (L136-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L136-L158)

```diff
-       var Cs;
-       let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const os = null !== (Cs = Object.keys(ks.b).find((Cs => ks.b[Cs].code === ss))) && void 0 !== Cs ? Cs : null;
-       if (null === os) return {
-         code: ss,
-         name: os,
-         reason: null !== ts && void 0 !== ts ? ts : `${Es}\nCode: ${ss}`,
-         canReconnect: !1,
-         automaticallyReconnect: !1,
-         requiresRefresh: !1
-       };
-       const {
-         text: Ps,
-         canReconnect: zs = !1
-       } = ks.b[os], hs = ss === ks.b.outdatedVersion.code || ss === ks.b.loadRecaptchaError.code;
-       return {
- ... (7 more removed lines; see GitHub link above)
+       const [Lb, Qb] = (0, Yb.useState)(null);
+       return (0, Yb.useEffect)((() => {
+         if (!bb) return;
+         let Lb = !0;
+         return (0, Hb.E)().then((bb => {
+           Lb && Qb(bb)
+         })).catch((bb => {
+           console.error("Failed to get invite link:", bb)
+         })), () => {
+           Lb = !1
+         }
+       }), [bb]), Lb
```

#### 25. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L161` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L431) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L161)

```diff
-   39123: (ss, Cs, ts) => {
+   36778: (bb, Lb, Qb) => {
```

#### 26. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L163-L168` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L433) · [Before (L163-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L163-L168)

```diff
-       b: () => ks,
-       c: () => ps,
-       g: () => Ps,
-       k: () => os,
-       n: () => Os,
-       o: () => hs
+       c: () => mb
```

#### 27. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L170-L173` → after: `L435-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L435-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L435-L446) · [Before (L170-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L170-L173)

```diff
-     class ks extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
-       }
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(2476),
+       rb = Qb(1569);
+ 
+     function fb(bb) {
+       const Lb = Math.floor(bb / 3600),
+         Qb = Math.floor(bb % 3600 / 60),
+         Yb = Math.floor(bb % 60),
+         Vb = `${Qb.toString().padStart(2,"0")}:${Yb.toString().padStart(2,"0")}`;
+       return Lb > 0 ? `${Lb}:${Vb}` : Vb
```

#### 28. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L177` → after: `L485-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L485-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L485-L542) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L177)

```diff
-       return ss instanceof RangeError && /call stack/i.test(ss.message) || ss instanceof Error && "InternalError" === ss.name && /recursion/i.test(ss.message)
+       let {
+         tier: Lb,
+         state: Qb,
+         progress: Yb,
+         size: fb = "large"
+       } = bb;
+       const mb = Vb()("SeasonPassTierNode", {
+         SeasonPassTierNodeSmall: "small" === fb,
+         SeasonPassTierNodeLarge: "large" === fb,
+         SeasonPassTierNodeReached: "reached" === Qb,
+         SeasonPassTierNodeEarning: "earning" === Qb
+       });
+       if ("earning" !== Qb || "large" === fb) return (0, Hb.jsx)("span", {
+         className: mb,
+         children: (0, Hb.jsx)("span", {
+           className: "SeasonPassTierNodeNumber",
+ ... (42 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L179` → after: `L544-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L544-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L544-L553) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L179)

```diff
-     const Es = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+   },
+   36673: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => fb
+     });
+     var Yb = Qb(5872),
+       Vb = Qb(1477),
+       Hb = Qb(4687),
+       Sb = Qb(1811),
+       rb = Qb(1569);
```

#### 30. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L182-L183` → after: `L556-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L556-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L556-L583) · [Before (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L182-L183)

```diff
-       var Cs;
-       return ss instanceof WebAssembly.RuntimeError || ss instanceof ks || os(ss) && Es.test(null !== (Cs = ss.stack) && void 0 !== Cs ? Cs : "")
+       let {
+         text: Lb,
+         shareLabel: Qb
+       } = bb;
+       const {
+         t: fb
+       } = (0, Vb.F)(), [mb, Ab] = (0, Hb.k)(), Fb = void 0 !== Qb && (0, Hb.c)();
+       return (0, rb.jsxs)("div", {
+         className: "CopyTextRow",
+         children: [(0, rb.jsx)("div", {
+           className: "CopyTextRowText",
+           children: Lb
+         }), (0, rb.jsx)(Sb.e, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+             Fb ? (0, Hb.g)(Lb, {
+ ... (12 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L187-L188` → after: `L593-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L593-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L593-L606) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L187-L188)

```diff
-       if (Ps(ss)) throw ss;
-       console.error(Cs, ss)
+       (0, Yb.useLayoutEffect)((() => {
+         let Lb, Qb;
+         const Yb = requestAnimationFrame((() => {
+           Qb = setTimeout((() => {
+             Qb = void 0;
+             const Yb = bb();
+             Lb = "function" === typeof Yb ? Yb : void 0
+           }), 0)
+         }));
+         return () => {
+           var bb;
+           cancelAnimationFrame(Yb), clearTimeout(Qb), null === (bb = Lb) || void 0 === bb || bb()
+         }
+       }), Lb)
```

#### 32. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L191-L192` → after: `L616-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L616-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L616-L621) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L191-L192)

```diff
-     function zs(ss, Cs, ts, os, Es) {
-       if (Cs % os !== 0 || Cs + ts > ss.byteLength) throw new ks(`${Es}: ${ts} bytes at ${Cs}, ${os}-aligned, outside ${ss.byteLength} bytes of memory`)
+     function Hb(bb, Lb) {
+       var Qb;
+       const [Hb, Sb] = (0, Yb.useState)(null !== (Qb = Vb.j.getItem(bb)) && void 0 !== Qb ? Qb : Lb);
+       return [Hb, Lb => {
+         Vb.j.setItem(bb, Lb), Sb(Lb)
+       }]
```

#### 33. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L195-L196` → after: `L637-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L637-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L637-L639) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L195-L196)

```diff
-     function hs(ss, Cs, ts, ks, os) {
-       return 0 === ts ? null : (zs(Cs, ts, ks * ss.BYTES_PER_ELEMENT, ss.BYTES_PER_ELEMENT, os), new ss(Cs, ts, ks))
+     function Ab(bb, Lb) {
+       const Qb = (0, rb.t)(bb, (bb => (0, Sb.c)(Lb, bb, (0, Yb.d)(bb, null))));
+       JSON.stringify(Qb) !== JSON.stringify(mb) && (mb = Qb, Vb.i.YF(fb, Qb, !0))
```

#### 34. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L199-L200` → after: `L642-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L642-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L642-L643) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L199-L200)

```diff
-     function ps(ss, Cs, ts, ks, os) {
-       return 0 === Cs ? null : (zs(ss, Cs, ts, ks, os), new DataView(ss, Cs, ts))
+     function Fb() {
+       return (0, Hb.h)(fb, mb)
```

#### 35. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L203` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L646) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L203)

```diff
-   39044: (ss, Cs, ts) => {
+   36835: (bb, Lb, Qb) => {
```

#### 36. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L221-L223` → after: `L650-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L650-L651) · [Before (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L221-L223)

```diff
-       gb: () => Ls,
-       j: () => lC,
-       jb: () => gs,
+       h: () => fb,
+       i: () => Xb,
```

#### 37. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L229-L230` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L657) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L229-L230)

```diff
-       v: () => OC,
-       y: () => CC
+       v: () => Fb
```

#### 38. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L232-L262` → after: `L659-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L659-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L659-L668) · [Before (L232-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L232-L262)

```diff
-     var ks = ts(392),
-       os = ts(866),
-       Es = ts(870),
-       Ps = ts(12),
-       Os = ts(4391),
-       zs = ts(1034),
-       hs = ts(5955),
-       ps = ts(4533),
-       xs = ts(4562),
-       Ds = ts(91),
-       qs = ts(763),
-       fs = ts(957),
-       Hs = ts(21),
-       Ts = ts(955),
-       Ms = ts(746),
-       ws = ts(978),
- ... (15 more removed lines; see GitHub link above)
+     var Yb = Qb(36843),
+       Vb = Qb(36826);
+     const Hb = {
+         columns: 6,
+         maxRows: 3
+       },
+       Sb = {
+         columns: 4,
+         maxRows: 4
+       };
```

#### 39. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L265-L280` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L671) · [Before (L265-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L265-L280)

```diff
-       return ss.includes("Web page caused context loss and was blocked")
-     }
- 
-     function Ls() {
-       const ss = document.createElement("canvas");
-       let Cs = "";
-       ss.addEventListener("webglcontextcreationerror", (ss => {
-         Cs = ss.statusMessage
-       }));
-       try {
-         var ts, ks;
-         null === (ts = ss.getContext("webgl")) || void 0 === ts || null === (ks = ts.getExtension("WEBGL_lose_context")) || void 0 === ks || ks.loseContext()
-       } catch (os) {
-         return String(os)
-       }
-       return Cs
+       return Object.keys(bb).some((Lb => !!bb[Lb].bedwars))
```

#### 40. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L284-L287` → after: `L675-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L675-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L675-L684) · [Before (L284-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L284-L287)

```diff
-       let Cs;
-       try {
-         Cs = ss.getContext("webgl", {
-           powerPreference: Ss.d
+       const Lb = [],
+         Qb = [];
+       for (const Yb of (0, Vb.j)(bb)) {
+         const Vb = bb[Yb].bedwars;
+         Vb ? Lb.push({
+           categoryKey: Yb,
+           tab: Vb.tab
+         }) : Qb.push({
+           categoryKey: Yb,
+           tab: null
```

#### 41. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L300-L319` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L687) · [Before (L300-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L300-L319)

```diff
-       try {
-         var ks;
-         null === (ks = Cs.getExtension("WEBGL_lose_context")) || void 0 === ks || ks.loseContext()
-       } catch {}
-       return ts
-     }
-     const Us = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);
- 
-     function ys() {
-       return "ios" === (0, Ds.getOperatingSystem)() ? "ios" : "other"
-     }
-     const Ws = "mali_valhall",
-       is = "mali_bifrost";
-     const rs = new Set(["nvidia_pre_turing"]),
-       Zs = new Set(["intel_gen7_8"]),
-       Qs = new Set(["intel_gen11"]);
- ... (4 more removed lines; see GitHub link above)
+       return [...Lb, ...Qb]
```

#### 42. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L323-L334` → after: `L691-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L691-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L691-L695) · [Before (L323-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L323-L334)

```diff
-       return function(ss) {
-         try {
-           return ss()
-         } catch {
-           return null
-         }
-       }((() => {
-         var Cs, ts, ks, Ps;
-         const Os = null !== (Cs = null === (ts = ss.info) || void 0 === ts ? void 0 : ts.vendor) && void 0 !== Cs ? Cs : "";
-         return "windows" === (0, Ds.getOperatingSystem)() && "" !== Os && "intel" !== (0, Ds.normaliseGpuVendor)(Os) ? null : ((0, Ds.seedGpuVendor)(Os), (0, Xs.f)() ? "webgl_default" : Ys((0, os.f)(), function(ss, Cs, ts) {
-           return ts !== is || "" !== ss && !(0, Es.k)(ss, is) ? (0, Es.d)(ss, Cs) : is
-         }(Os, null !== (ks = null === (Ps = ss.info) || void 0 === Ps ? void 0 : Ps.architecture) && void 0 !== ks ? ks : "", (0, Es.o)()), qs.siteUsed))
+       return fb(bb).map((bb => {
+         let {
+           categoryKey: Lb
+         } = bb;
+         return Lb
```

#### 43. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L338-L415` → after: `L699-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L699-L701) · [Before (L338-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L338-L415)

```diff
-     function es() {
-       var ss;
-       return {
-         gpu: null !== (ss = navigator.gpu) && void 0 !== ss ? ss : null,
-         webgl2: Fs.h,
-         webgl1: () => function(ss) {
-           let Cs, ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vs.e;
-           try {
-             Cs = ss.getContext("webgl")
-           } catch {
-             Cs = null
-           }
-           if (null === Cs) return [cs];
-           const ks = [];
-           try {
-             for (const os of ts.extensions) null === Cs.getExtension(os) && ks.push(os);
- ... (62 more removed lines; see GitHub link above)
+     function Ab(bb, Lb) {
+       var Qb, Yb;
+       return null !== (Qb = null === (Yb = fb(bb).find((bb => bb.tab === Lb))) || void 0 === Yb ? void 0 : Yb.categoryKey) && void 0 !== Qb ? Qb : null
```

#### 44. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L418-L432` → after: `L704-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L704-L706) · [Before (L418-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L418-L432)

```diff
-     function Ns() {
-       let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       if ((0, Os.p)("render") && "webgl1" === (0, Os.l)("renderer")) return "webgl1";
-       const Cs = [() => new URLSearchParams(window.location.search).get(ps.d), () => Hs.i.getItem(ps.e), () => {
-         const Cs = localStorage.getItem(bs);
-         return null !== Cs && ss && localStorage.removeItem(bs), "1" === Cs ? "webgl2" : null
-       }];
-       for (const ts of Cs) {
-         let ss = null;
-         try {
-           ss = sC(ts())
-         } catch {}
-         if (null !== ss) return ss
-       }
-       return null
+     function Fb(bb, Lb) {
+       const Qb = bb.bedwars;
+       return null !== Qb && void 0 !== Qb && Qb.lost ? "lost" : !1 === bb.canBuy || null !== Qb && void 0 !== Qb && Qb.tiers && Qb.tiers.owned >= Qb.tiers.total ? "done" : Lb ? "buy" : "short"
```

#### 45. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L436-L440` → after: `L710-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L710-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L710-L713) · [Before (L436-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L436-L440)

```diff
-       try {
-         return ss()
-       } catch {
-         return !1
-       }
+       return (0, Vb.j)(bb).filter((Lb => {
+         var Qb;
+         return !(null !== (Qb = bb[Lb].bedwars) && void 0 !== Qb && Qb.board)
+       }))
```

#### 46. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L444-L478` → after: `L717-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L717-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L717-L724) · [Before (L444-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L444-L478)

```diff
-       return "lite" === ss ? "webgpu" : "webgl2" === ss || "babylon" === ss ? "webgl" : null
-     }
- 
-     function CC(ss) {
-       return "none" === ss || "compatibility_mode" === ss
-     }
-     async function tC() {
-       let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : es();
-       const Cs = await async function(ss) {
-         const Cs = oC(ss),
-           {
-             source: ts
-           } = Cs,
-           ks = !Cs.asked,
-           os = "gpu" in Cs && Cs.heldBack,
-           Ps = function(ss) {
- ... (19 more removed lines; see GitHub link above)
+       const Lb = [];
+       for (const Vb of Yb.h)
+         for (const Yb in bb) {
+           var Qb;
+           (null === (Qb = bb[Yb].bedwars) || void 0 === Qb ? void 0 : Qb.board) === Vb && Lb.push({
+             stat: Vb,
+             itemKey: Yb
+           })
```

#### 47. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L480-L521` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L726) · [Before (L480-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L480-L521)

```diff
-         if ("string" === typeof Os) return Ps(Os);
-         const {
-           adapter: zs,
-           compatibility: hs
-         } = Os, ps = (0, us.d)(zs);
-         if ((0, us.k)(zs)) return Ps("software_adapter", ps);
-         const xs = ss.windows() && function(ss) {
-           return rs.has((0, Es.d)(ss.vendor, ss.architecture))
-         }(ps);
-         if (ss.storeHoldbackSpared(xs), os && !xs) return Ps("webgl_holdback");
-         const Ds = ss.intelGen9(zs);
-         ss.storeIntelGen9Verdict(Ds);
-         const qs = Ds ? null : ss.gpuClassWebGlArm(zs);
-         ss.storeGpuClassVerdict(null !== qs && void 0 !== qs && qs);
-         const fs = ss.webGlDefaultFamily(ps);
-         if (ss.storeWebGlDefaultFamilyVerdict(fs), ks && ss.oldIntelDriver(zs)) return Ps("old_intel_driver", ps);
- ... (26 more removed lines; see GitHub link above)
+       return Lb
```

#### 48. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L526-L612` → after: `L731-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L731-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L731-L741) · [Before (L526-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L526-L612)

```diff
-         source: ts,
-         asked: ks
-       } = Cs;
-       return ks || "default" === ts ? (0, as.e)(ks, ss.defaultCompatibility) : void 0
-     }
- 
-     function oC(ss) {
-       const Cs = ss.override(),
-         ts = ss.webGpuSetting(),
-         ks = null === Cs && !0 !== ts && ss.Wf(),
-         os = null !== Cs || null !== ts || ks ? null : ss.claimed(),
-         Es = null !== Cs ? "override" : !0 === ts ? "setting" : ks ? "pack" : !1 === ts ? "setting" : null !== os ? "claim" : "default",
-         Ps = function(ss) {
-           return "override" === ss || "setting" === ss
-         }(Es);
-       if ("webgl" === Cs || "webgl1" === Cs || "webgl" === os || "setting" === Es && !1 === ts) return {
- ... (71 more removed lines; see GitHub link above)
+         columns: Qb
+       } = Lb, Yb = 1;
+       for (const {
+           categoryKey: Vb,
+           tab: Hb
+         }
+         of fb(bb)) {
+         if (null === Hb) continue;
+         const Lb = bb[Vb].items,
+           Sb = Math.ceil(wb(Lb).length / Qb);
+         Yb = Math.max(Yb, Xb(Lb).length > 0 ? Sb + 1 : Sb)
```

#### 49. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L614-L646` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L743) · [Before (L614-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L614-L646)

```diff
-     }
- 
-     function hC(ss, Cs, ts) {
-       let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ds.pageOperatingSystem)();
-       if ("webgpu" !== ss.backend) return !1;
-       const os = MC(ss, Cs, "terrainFetch", "texture", "storage");
-       return null !== os ? os : null !== ss.adapter && ((0, Ms.t)(ss.adapter, ts) || (0, Ms.r)(ss.adapter, ks))
-     }
- 
-     function pC(ss, Cs) {
-       if ("webgpu" !== ss.backend) return !1;
-       const ts = MC(ss, Cs, "skyOrder", "early", "last");
-       return null !== ts ? ts : null !== ss.adapter && (0, Es.d)(ss.adapter.vendor, ss.adapter.architecture) === Ws
-     }
- 
-     function xC(ss, Cs) {
- ... (17 more removed lines; see GitHub link above)
+       return Yb
```

#### 50. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L650-L661` → after: `L747-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L747-L748) · [Before (L650-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L650-L661)

```diff
-       return "webgpu" !== ss.backend || Cs && (null === ss.adapter || !(0, Ts.P)(ss.adapter))
-     }
- 
-     function TC(ss, Cs, ts, ks) {
-       const os = new URLSearchParams(Cs).get(ts),
-         Es = null !== os && void 0 !== os ? os : null === ss ? null : (0, zs.g)(ts);
-       return null !== Es && ks(Es) ? (PC ||= null === os && "webgpu" === (null === ss || void 0 === ss ? void 0 : ss.backend), Es) : null
-     }
- 
-     function MC(ss, Cs, ts, ks, os) {
-       const Es = TC(ss, Cs, ts, (ss => ss === ks || ss === os));
-       return null === Es ? null : Es === ks
+       const Qb = Ab(bb, "quickBuy");
+       return null !== Qb && Object.values(bb[Qb].items).some(Lb)
```

#### 51. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L690-L742` → after: `L752-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L752-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L752-L758) · [Before (L690-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L690-L742)

```diff
-       const ts = TC("webgpu" === (null === Cs || void 0 === Cs ? void 0 : Cs.backend) ? Cs : null, ss, AC, (ss => /^\d{1,9}$/.test(ss)));
-       return null === ts ? void 0 : Number(ts)
-     }
- 
-     function uC() {
-       let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
-       try {
-         return "webgpu" === sC(new URLSearchParams(ss).get(ps.d))
-       } catch {
-         return !1
-       }
-     }
- 
-     function nC(ss) {
-       return !!vC(ss) || ss instanceof Error && !(ss instanceof WebAssembly.RuntimeError) && ss.message.startsWith(`${ns.l.RenderSurfaceUnusable}:`)
-     }
- ... (37 more removed lines; see GitHub link above)
+       if (!rb(bb)) return null;
+       const Qb = function(bb) {
+         return null !== Ab(bb, "quickBuy") ? "quickBuy" : null !== Ab(bb, "upgrades") ? "upgrades" : null
+       }(bb);
+       return {
+         opens: Qb && Ab(bb, Qb),
+         goldDot: Tb(bb, Lb)
```

#### 52. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L752` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L762) · [Before (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L752)

```diff
-   39222: (ss, Cs, ts) => {
+   36691: (bb, Lb, Qb) => {
```

#### 53. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L756-L767` → after: `L767-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L767-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L767-L768) · [Before (L756-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L756-L767)

```diff
-     const ks = {
-       destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
-       destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
-       destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
-       destroy_stage_3: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAASUlEQVQYlW2PwQ3AMAjEfFXXYv+x3A+pSNqT+IBPMlEDkEQ6awdwMaJGzYTfVJUL4GydUFW5AbM5j2o+DrMEcE+g5dKzf/FrDjw47TfQdOS/BAAAAABJRU5ErkJggg==",
-       destroy_stage_4: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATklEQVQYlYWPsRHDQAzDQF/W4u8/lZEmn5PtwuwkETwqagCSyE97B3AwpEbNNH8A1lpn2wvwN824tqpp6yN2G+dRzaPDhLgPm56peXvzC7EqSTSAXQcxAAAAAElFTkSuQmCC",
-       destroy_stage_5: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATElEQVQYlW2PwREAMQgCIX1p/1Xd3idmNBN/iotowJJkG+2q2WkARwRD2LUkKTO/m44I7mWVyxDrxIsEvCqg7ZOhAyNx0d3Vrzc7+AM+lEvjLYgPSwAAAABJRU5ErkJggg==",
-       destroy_stage_6: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAT0lEQVQYlW2PyQ2AQAwDx9tXtv+qGD4ERQt+RY7lI2oAksiD5gBWH1WlGjUtTuIC2HtfHHi5qvJ0mRxt27nzqWZ1VhJnuU/Js8u77m/mFNyVEDqzHRw/iwAAAABJRU5ErkJggg==",
-       destroy_stage_7: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAJklEQVQYlWNgQAK2trb/GXABXJIsuCThYsiSMDZBq7AqoEw3Pp0AAAYX+aJ4oVQAAAAASUVORK5CYII=",
-       destroy_stage_8: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUUlEQVQYlV2PwQ3AMAwCoepazvDJXr1+apWEl40BYQHWh6pCAcACDLiq6DlFtySNMZ4kt6RcOiW5LdI2eZxzXmpBurPLVqjda60/Ob84uwB+AVXlTrnZ3+XVAAAAAElFTkSuQmCC",
-       destroy_stage_9: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUElEQVQYlW2OyQ3AMAgEhyhtQfF2X9m8IKvIvBDMHkgKSQGQmcJGUtBAZsr3hm6Aqnr4zUBOt4vfJh8gIuTPtdZFK1ztXUbtcXvvz/nU3F1eyBpW2eqlL9QAAAAASUVORK5CYII="
-     }
+     const Yb = "image/jpeg",
+       Vb = "jpg"
```

#### 54. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L769` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L770) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L769)

```diff
-   39099: (ss, Cs, ts) => {
+   36700: (bb, Lb, Qb) => {
```

#### 55. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L771` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L772) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L771)

```diff
-       b: () => fs,
+       c: () => fb,
```

#### 56. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L773-L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L774) · [Before (L773-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L773-L774)

```diff
-       g: () => Ds,
-       i: () => xs
+       f: () => Ab
```

#### 57. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L776-L809` → after: `L776-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L776-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L776-L780) · [Before (L776-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L776-L809)

```diff
-     const ks = 2e3,
-       os = "unavailable";
-     let Es = () => Promise.resolve().then((() => ts(2133))),
-       Ps = null,
-       Os = null,
-       zs = hs();
- 
-     function hs() {
-       let ss = () => {};
-       return {
-         promise: new Promise((Cs => {
-           ss = () => {
-             Cs(null)
-           }
-         })),
-         resolve: ss
- ... (18 more removed lines; see GitHub link above)
+     var Yb = Qb(2113),
+       Vb = Qb(5281),
+       Hb = Qb(111),
+       Sb = Qb(2184),
+       rb = Qb(36691);
```

#### 58. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L812-L1111` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L783) · [Before (L812-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L812-L1111)

```diff
-       zs.resolve()
-     }
- 
-     function qs(ss, Cs, ts, ks) {
-       if (null === ss) return {
-         errorKind: Cs,
-         fingerprint: os,
-         dedupe: `${Cs}|${ks}`
-       };
-       const {
-         fingerprint: Es
-       } = ss.clientErrorKey(Cs, ts, ks);
-       return {
-         errorKind: Cs,
-         fingerprint: Es,
-         dedupe: Es
- ... (284 more removed lines; see GitHub link above)
+       return !(0, Hb.isMobileApp)() || Yb.appBridge.supports("photos")
```

#### 59. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L1113-L1114` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L785) · [Before (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L1113-L1114)

```diff
- 
-     function yC(ss) {
+     async function mb(bb) {
```

#### 60. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L1116-L1209` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L787) · [Before (L1116-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L1116-L1209)

```diff
-       const {
-         kind: os,
-         code: Es,
-         site: Ps,
-         fatal: Os,
-         message: hs,
-         error: ps
-       } = ss, xs = !1 !== ss.toTransport && !GC.has(os), Ds = !Os && xs && !aC.has(os), qs = {
-         kind: os,
-         code: Es,
-         site: Ps,
-         fatal: Os,
-         message: hs,
-         details: null !== (Cs = ss.details) && void 0 !== Cs ? Cs : {}
-       }, fs = `${Es}@${Ps}${void 0===ss.instance?"":`#${ss.instance}`}${Os?"!":""}`, Hs = (null !== (ks = cC.get(fs)) && void 0 !== ks ? ks : 0) + 1;
-       if (cC.set(fs, Hs), 1 === Hs && (FC(os) || QC((() => {
- ... (78 more removed lines; see GitHub link above)
+       if ((0, Hb.isMobileApp)()) {
```

#### 61. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L1211-L1247` → after: `L789-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L789-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L789-L794) · [Before (L1211-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L1211-L1247)

```diff
-           reportClientError: Cs
-         } = await Promise.resolve().then((() => ts(2126)));
-         Cs(ss.errorKind, ss.error, ss.code, !0, void 0, ss.fields)
-       })))
-     }
- 
-     function ZC(ss, Cs) {
-       JC("render_lost", (async () => {
-         const [{
-           reportClientError: ks
-         }, {
-           CAPPED_COUNTS_VISIT_CAP: os
-         }] = await Promise.all([Promise.resolve().then((() => ts(2126))), ts.e(236).then((() => ts(36312)))]);
-         ks("render_lost", Cs, ss, !0, os)
-       }))
-     }
- ... (21 more removed lines; see GitHub link above)
+           saved: Lb
+         } = await Yb.appBridge.request("photos.save", {
+           data: await (0, Vb.d)(bb),
+           mimeType: rb.d
+         });
+         return Lb ? "saved" : "denied"
```

#### 62. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L1251-L4115` → after: `L801-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L801-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L801-L808) · [Before (L1251-L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L1251-L4115)

```diff
-       let Cs;
-       (0, Ds.g)();
-       const ts = new Promise((ts => {
-         Cs = setTimeout(ts, ss)
-       }));
-       await Promise.race([YC(), ts]), clearTimeout(Cs)
-     }
-     async function YC() {
-       if (await Promise.allSettled([...gC]), BC) try {
-         const {
-           flushClientAnalyticsEvents: ss
-         } = await Promise.resolve().then((() => ts(1815)));
-         await ss()
-       } catch (ss) {
-         console.warn(`${Zs} could not send the counts`, ss)
-       }
- ... (2849 more removed lines; see GitHub link above)
+       try {
+         return await navigator.share({
+           files: [bb]
+         }), "shared"
+       } catch (Lb) {
+         if (Lb instanceof DOMException && "AbortError" === Lb.name) return "Hb";
+         if (Lb instanceof DOMException && "NotAllowedError" === Lb.name) return "needsTap";
+         throw Lb
```

#### 63. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4119` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L812) · [Before (L4119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4119)

```diff
-   36444: (ss, Cs, ts) => {
+   36677: (bb, Lb, Qb) => {
```

#### 64. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4123` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L816-L817) · [Before (L4123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4123)

```diff
-       e: () => hs
+       h: () => kb,
+       k: () => ib
```

#### 65. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4125-L4145` → after: `L819-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L819-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L819-L824) · [Before (L4125-L4145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4125-L4145)

```diff
-     var ks = ts(870),
-       os = ts(91),
-       Es = ts(752),
-       Ps = ts(978);
-     const Os = new Set(["mali_bifrost"]);
- 
-     function zs() {
-       if (Ps.f) return;
-       const ss = (0, os.pageOperatingSystem)();
-       if ("android" !== ss && "windows" !== ss) return;
-       if ("windows" === ss) {
-         if ((0, Ps.b)("webgl_default")) return;
-         return ss => "qualcomm" === (0, os.normaliseGpuVendor)((0, Es.d)(ss).vendor)
-       }
-       const Cs = (0, ks.o)();
-       return null !== Cs && Os.has(Cs) && !(0, Ps.b)("bifrost_webgl2") ? ss => (0, ks.k)((0, Es.d)(ss).vendor, Cs) : void 0
- ... (5 more removed lines; see GitHub link above)
+     var Yb = Qb(23),
+       Vb = Qb(36647),
+       Hb = Qb(2025),
+       Sb = Qb(36682);
+     const rb = 64,
+       fb = 8;
```

#### 66. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4148-L4153` → after: `L827-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L827-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L827-L830) · [Before (L4148-L4153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4148-L4153)

```diff
-         const Cs = hs(ss, zs),
-           ts = navigator.gpu;
-         if (void 0 === Cs || void 0 === ts) return !1;
-         const ks = await (0, Es.p)(ts, {
-           seed: !1,
-           compatibility: Cs
+         const Lb = await createImageBitmap(bb, {
+           resizeWidth: rb,
+           resizeHeight: rb,
+           resizeQuality: "high"
```

#### 67. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4155` → after: `L832-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L832-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L832-L846) · [Before (L4155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4155)

```diff
-         return "string" !== typeof ks && ks.compatibility && !(0, Es.k)(ks.adapter)
+         try {
+           const bb = document.createElement("canvas");
+           bb.width = rb, bb.height = rb;
+           const Qb = bb.getContext("2d", {
+             willReadFrequently: !0
+           });
+           return Qb.drawImage(Lb, 0, 0, rb, rb),
+             function(bb) {
+               for (let Lb = 0; Lb < bb.length; Lb += 4)
+                 if (bb[Lb] > fb || bb[Lb + 1] > fb || bb[Lb + 2] > fb) return !1;
+               return !0
+             }(Qb.getImageData(0, 0, rb, rb).data)
+         } finally {
+           Lb.close()
+         }
```

#### 68. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4157` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L848) · [Before (L4157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4157)

```diff
-         return console.error("WebGPU compatibility-mode adapter request failed.", Cs), !1
+         return console.warn("Screenshot mode: couldn't check whether a photo is blank", Lb), !1
```

#### 69. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4160-L4171` → after: `L851-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L851-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L851-L858) · [Before (L4160-L4171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4160-L4171)

```diff
-   },
-   39110: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => zs,
-       c: () => hs
-     });
-     var ks = ts(91),
-       os = ts(5809);
-     const Es = "webgpuPipeline";
- 
-     function Ps(ss) {
-       return ss.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
+     var Ab = Qb(36691);
+     const Fb = 8294400,
+       wb = .92,
+       Xb = 3;
+     class Gb extends Error {
+       constructor(bb) {
+         super(`The photo came out blank ${bb} times`), this.name = "BlankPhotoError"
+       }
```

#### 70. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4176-L4182` → after: `L862-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L862-L864) · [Before (L4176-L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4176-L4182)

```diff
-       if (null === Os) try {
-         ss = (0, ks.getBrowserName)(), Cs = (0, ks.getBrowserVersion)(), ts = (0, ks.getOperatingSystem)(), os = (0, ks.getOperatingSystemVersion)(), Os = `${ss.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===Cs?"unknown":Ps(Cs)}-${ts}${void 0===os?"":`_${Ps(os)}`}`
-       } catch (Es) {
-         console.warn("The user agent couldn't be read for its browser code", Es), Os = "unknown"
-       }
-       var ss, Cs, ts, os;
-       return Os
+       (0, Hb.f)(), Yb.c.set({
+         screenshotMode: !0
+       })
```

#### 71. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4186-L4188` → after: `L868-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L868-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L868-L899) · [Before (L4186-L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4186-L4188)

```diff
-       let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
-       const Cs = `WGPU-${zs()}`,
-         ks = (ss, ks) => {
+       Yb.c.set({
+         screenshotMode: !1
+       })
+     }
+     async function ib() {
+       const bb = performance.now(),
+         Lb = await async function(bb, Lb) {
+           let Qb = 0;
+           for (; Qb < Xb;) {
+             let Vb;
+             try {
+               Vb = await bb()
+             } catch (Yb) {
+               if (0 === Qb) throw Yb;
+               return {
+                 outcome: "failed",
+ ... (16 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4190-L4225` → after: `L901-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L901-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L901-L928) · [Before (L4190-L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4190-L4225)

```diff
-             reason: Ps,
-             message: Os
-           } = ks, zs = String(Os);
-           if ((0, os.s)(Ps, zs)) return;
-           const hs = {
-             pipeline: null !== ss && void 0 !== ss ? ss : "",
-             reason: String(Ps),
-             browserMessage: zs
-           };
-           Promise.resolve().then((() => ts(39095))).then((ss => {
-             let {
-               reportCrash: ts
-             } = ss;
-             ts({
-               kind: "coreError",
-               code: Cs,
- ... (20 more removed lines; see GitHub link above)
+             width: bb,
+             height: Lb,
+             scale: Qb
+           } = function(bb, Lb, Qb) {
+             const Yb = Math.max(1, bb),
+               Vb = Math.max(1, Lb),
+               Hb = Math.min(Math.max(1, Qb), Math.sqrt(Fb / (Yb * Vb)));
+             return {
+               width: Math.round(Yb * Hb),
+               height: Math.round(Vb * Hb),
+               scale: Hb
+             }
+           }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
+           return (await Vb.devTools.capturePhoto(bb, Lb, {
+             scale: Qb,
+             type: Ab.d,
+ ... (12 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4230` → after: `L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L948) · [Before (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4230)

```diff
-   39064: (ss, Cs, ts) => {
+   36826: (bb, Lb, Qb) => {
```

#### 74. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4232-L4233` → after: `L950-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L950-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L950-L954) · [Before (L4232-L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4232-L4233)

```diff
-       d: () => Os,
-       h: () => zs
+       b: () => rb,
+       c: () => Hb,
+       e: () => Vb,
+       f: () => fb,
+       j: () => Sb
```

#### 75. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4235-L4250` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L956) · [Before (L4235-L4250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4235-L4250)

```diff
-     var ks = ts(758);
-     let os = !1;
- 
-     function Es() {
-       let ss = null;
-       try {
-         return ss = document.createElement("canvas").getContext("webgl2"), null !== ss
-       } catch {
-         return !1
-       } finally {
-         try {
-           var Cs, ts;
-           null === (Cs = ss) || void 0 === Cs || null === (ts = Cs.getExtension("WEBGL_lose_context")) || void 0 === ts || ts.loseContext()
-         } catch {}
-       }
-     }
+     var Yb = Qb(745);
```

#### 76. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4252-L4253` → after: `L958-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L958-L959) · [Before (L4252-L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4252-L4253)

```diff
-     function Ps() {
-       "hidden" === document.visibilityState && (os = !1, document.removeEventListener("visibilitychange", Ps))
+     function Vb(bb, Lb) {
+       return !(0, Yb.I)(Lb) && !(0, Yb.I)(bb) && Lb in bb
```

#### 77. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4256-L4257` → after: `L962-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L962-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L962-L964) · [Before (L4256-L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4256-L4257)

```diff
-     function Os() {
-       os || "visible" !== document.visibilityState || !(0, ks.p)() && !Es() || (os = !0, document.addEventListener("visibilitychange", Ps))
+     function Hb(bb, Lb, Qb) {
+       var Vb, Hb;
+       return (isNaN(Qb) || (0, Yb.I)(Lb.currency) || !(0, Yb.I)(bb) && Lb.currency in bb && Qb <= bb[Lb.currency].amount) && (null === (Vb = Lb.canBuy) || void 0 === Vb || Vb) && !(null !== (Hb = Lb.hidden) && void 0 !== Hb && Hb)
```

#### 78. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4260-L4261` → after: `L967-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L967-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L967-L972) · [Before (L4260-L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4260-L4261)

```diff
-     function zs() {
-       return os || Es()
+     function Sb(bb) {
+       return bb ? Object.keys(bb).sort(((Lb, Qb) => {
+         var Yb, Vb, Hb, Sb;
+         const rb = (null !== (Yb = null === (Vb = bb[Qb]) || void 0 === Vb ? void 0 : Vb.sortPriority) && void 0 !== Yb ? Yb : 0) - (null !== (Hb = null === (Sb = bb[Lb]) || void 0 === Sb ? void 0 : Sb.sortPriority) && void 0 !== Hb ? Hb : 0);
+         return 0 !== rb ? rb : Lb.localeCompare(Qb)
+       })) : []
```

#### 79. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4264` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L977) · [Before (L4264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4264)

```diff
-   8570: (ss, Cs, ts) => {
+   36893: (bb, Lb, Qb) => {
```

#### 80. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4266-L4269` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L979) · [Before (L4266-L4269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4266-L4269)

```diff
-       b: () => Gs,
-       d: () => as,
-       e: () => vs,
-       i: () => ns
+       c: () => Hb
```

#### 81. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4271-L4300` → after: `L981-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L981-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L981-L1020) · [Before (L4271-L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4271-L4300)

```diff
-     var ks = ts(8576);
-     const os = 8,
-       Es = 3,
-       Ps = 1,
-       Os = 2,
-       zs = 4,
-       hs = 8,
-       ps = 16,
-       xs = 32,
-       Ds = 64,
-       qs = 128,
-       fs = 256,
-       Hs = 512,
-       Ts = 1024,
-       Ms = 2048,
-       ws = 16384,
- ... (14 more removed lines; see GitHub link above)
+     const Yb = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       Vb = {
+         ...Yb,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+       Hb = {
+         player: Yb,
+         store: Vb,
+         showcase: {
+           ...Vb,
+ ... (24 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4305` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L1076) · [Before (L4305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4305)

```diff
-       const Cs = ks.e.length;
+       var Lb;
```

#### 83. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4307-L4308` → after: `L1078-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L1078-L1079) · [Before (L4307-L4308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4307-L4308)

```diff
-         strict: ss >= Cs,
-         program: ks.e[ss % Cs]
+         ...Vb.c.store,
+         yaw: Vb.c.store.yaw + (null !== (Lb = Yb.d[bb].previewYaw) && void 0 !== Lb ? Lb : 0)
```

#### 84. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4312-L4317` → after: `L1083-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L1083-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L1083-L1086) · [Before (L4312-L4317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4312-L4317)

```diff
-     function vs(ss) {
-       return Number(ss.strict) * ks.e.length + ks.e.indexOf(ss.program)
-     }
- 
-     function ls(ss) {
-       return "" === ss ? [] : ss.split(" ")
+     function Sb(bb, Lb) {
+       bb instanceof Promise ? bb.then(Lb).catch((bb => {
+         console.error("Couldn't open the preview", bb)
+       })) : Lb(bb)
```

#### 85. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4319-L4324` → after: `L1088-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L1088-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L1088-L1108) · [Before (L4319-L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4319-L4324)

```diff
- 
-     function Vs(ss) {
-       if (null === ss) return 0;
-       if (ss === ks.m) return fs;
-       if (ss === ks.l) return Hs;
-       throw new Error(`"${ss}" is not what bloxdSky calls`)
+     class rb {
+       constructor(bb) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, Sb(bb, (bb => {
+           this.closed ? bb.close() : (this.opened = bb, null !== this.size && bb.resize(this.size.width, this.size.height), null !== this.view && bb.show(this.view))
+         }))
+       }
+       show(bb) {
+         var Lb;
+         this.view = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.show(bb)
+       }
+       resize(bb, Lb) {
+         var Qb;
+         this.size = {
+           width: bb,
+           height: Lb
+         }, null === (Qb = this.opened) || void 0 === Qb || Qb.resize(bb, Lb)
+ ... (5 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4326-L4337` → after: `L1110-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L1110-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L1110-L1119) · [Before (L4326-L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4326-L4337)

```diff
- 
-     function Gs(ss) {
-       const Cs = {
-         variantFlags: new Uint16Array(os),
-         hooks: new Uint8Array(os * Es),
-         moduleCodes: Array(os).fill(""),
-         reads: Array(2 * os).fill("")
-       };
-       for (const ts of ss) {
-         const ss = vs(ts.key),
-           ks = (ss, Cs) => null === ts.hooks.surface || ts.reads.fragment.includes(ss) ? 0 : Cs;
-         Cs.variantFlags[ss] = (ts.sceneDepth ? Ps : 0) | (ts.movesVertices ? Os : 0) | (ts.sunShadow ? zs : 0) | (ts.airShadow ? hs : 0) | (ts.discards ? ps : 0) | ks("localPosition", xs) | ks("enchantSpeed", Ds) | ks("enchantTier", qs) | Vs(ts.sky) | (ts.noise ? Ts : 0) | (ts.st … [truncated]
+     class fb {
+       constructor(bb) {
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(bb).then((bb => bb.ready)), Sb(bb, (bb => {
+           if (this.closed) bb.close();
+           else {
+             this.opened = bb, null !== this.size && bb.resize(...this.size);
+             for (const [Lb, Qb] of this.cosmetics) bb.setCosmetic(Lb, Qb);
+             null !== this.armour && bb.setArmour(this.armour), this.still && bb.setStill(!0), this.parked && bb.setParked(!0)
+           }
+         }))
```

#### 87. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4339-L4342` → after: `L1121-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L1121-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L1121-L1170) · [Before (L4339-L4342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4339-L4342)

```diff
-       if (ss.some((ss => void 0 !== ss.retryModuleCode))) {
-         const ts = Array(os).fill("");
-         for (const Cs of ss) ts[vs(Cs.key)] = Cs.retryModuleCode ?? "";
-         Cs.moduleCodes.push(...ts)
+       get dev() {
+         return this.opened.dev
+       }
+       isReady() {
+         var bb, Lb;
+         return null !== (bb = null === (Lb = this.opened) || void 0 === Lb ? void 0 : Lb.isReady()) && void 0 !== bb && bb
+       }
+       setCosmetic(bb, Lb) {
+         var Qb;
+         this.cosmetics.set(bb, Lb), null === (Qb = this.opened) || void 0 === Qb || Qb.setCosmetic(bb, Lb)
+       }
+       setNametag(bb) {
+         var Lb;
+         null === (Lb = this.opened) || void 0 === Lb || Lb.setNametag(bb)
+       }
+       playEmote(bb) {
+ ... (34 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4346-L4381` → after: `L1173-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L1173-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L1173-L1186) · [Before (L4346-L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4346-L4381)

```diff
- 
-     function as(ss) {
-       const {
-         hooks: Cs,
-         moduleCodes: ts,
-         reads: xs
-       } = ss;
-       return Array.from(ss.variantFlags, ((ss, Ds) => {
-         const qs = Ds * Es,
-           As = ts[os + Ds];
-         return {
-           key: ns(Ds),
-           hooks: {
-             vertex: us(Cs[qs]),
-             surface: us(Cs[qs + 1]),
-             light: us(Cs[qs + 2])
- ... (20 more removed lines; see GitHub link above)
+     const mb = new class {
+       constructor() {
+         this.host = null, this.makeDefault = null
+       }
+       setHost(bb) {
+         this.host = bb
+       }
+       setDefaultHost(bb) {
+         this.makeDefault = bb
+       }
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
```

#### 89. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4383` → after: `L1188-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L1188-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L1188-L1207) · [Before (L4383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4383)

```diff
-       }))
+         return this.host
+       }
+       openMob(bb) {
+         return new rb(this.current().openMob(bb))
+       }
+       openPet(bb) {
+         return new rb(this.current().openPet(bb))
+       }
+       openMobLineup(bb) {
+         return new rb(this.current().openMobLineup(bb))
+       }
+       client() {
+         return this.current().client
+       }
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
+ ... (4 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4386` → after: `L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L1210) · [Before (L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4386)

```diff
-   39193: (ss, Cs, ts) => {
+   36881: (bb, Lb, Qb) => {
```

#### 91. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4388-L4403` → after: `L1212-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L1212-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L1212-L1213) · [Before (L4388-L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4388-L4403)

```diff
-       A: () => Ts,
-       E: () => Ms,
-       I: () => ws,
-       b: () => os,
-       e: () => ks,
-       f: () => Hs,
-       g: () => qs,
-       h: () => As,
-       i: () => ps,
-       k: () => xs,
-       n: () => Es,
-       p: () => hs,
-       q: () => Os,
-       s: () => zs,
-       t: () => Ps,
-       w: () => Xs
+       c: () => Yb.e,
+       e: () => Yb.f
```

#### 92. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4405-L4477` → after: `L1215-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L1215-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L1215-L1223) · [Before (L4405-L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4405-L4477)

```diff
-     const ks = 3,
-       os = 0,
-       Es = 1,
-       Ps = 2,
-       Os = {
-         uniform: 3,
-         Xq: 4,
-         special: 5,
-         volume: 6,
-         sampler: 7,
-         entities: 8,
-         entityGrids: 9
-       },
-       zs = 10,
-       hs = {
-         uniform: 11,
- ... (57 more removed lines; see GitHub link above)
+     var Yb = Qb(36889);
+     class Vb {
+       constructor(bb) {
+         this.load = bb, this.loaded = null, this.loading = null
+       }
+       run(bb) {
+         return null !== this.loaded ? bb(this.loaded) : (this.loading ??= this.load().then((bb => (this.loaded = bb, bb)), (bb => {
+           throw this.loading = null, bb
+         })), this.loading.then(bb))
```

#### 93. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4499-L4502` → after: `L1226-L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L1226-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L1226-L1241) · [Before (L4499-L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4499-L4502)

```diff
-     const As = {
-       off: 0,
-       strict: 1,
-       allow: 2
+     class Hb {
+       constructor() {
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Vb((() => Promise.all([Qb.e(93), Qb.e(126), Qb.e(298), Qb.e(297), Qb.e(322), Qb.e(323), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(320), Qb.e(95), Qb.e(96), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Q … [truncated]
+       }
+       openMob(bb) {
+         return this.mobScene.run((Lb => Lb.openMobPreview(bb)))
+       }
+       openPet(bb) {
+         return this.mobScene.run((Lb => Lb.openPetPreview(bb)))
+       }
+       openMobLineup(bb) {
+         return this.mobScene.run((Lb => Lb.openMobLineupPreview(bb)))
+       }
+       openCharacter(bb, Lb) {
+         return this.characterScene.run((Qb => Qb.openCharacterPreview(bb, Lb)))
+       }
```

#### 94. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4505` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L1245) · [Before (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4505)

```diff
-   8576: (ss, Cs, ts) => {
+   36682: (bb, Lb, Qb) => {
```

#### 95. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4507-L4514` → after: `L1247-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L1247-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L1247-L1248) · [Before (L4507-L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4507-L4514)

```diff
-       e: () => ks,
-       h: () => Es,
-       l: () => Ps,
-       m: () => os,
-       o: () => hs,
-       p: () => ps,
-       t: () => Os,
-       x: () => zs
+       b: () => Hb,
+       d: () => Vb
```

#### 96. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4516-L4519` → after: `L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L1250) · [Before (L4516-L4519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4516-L4519)

```diff
-     const ks = ["terrain", "liquid", "model", "sky"],
-       os = "bloxdSkyLight",
-       Es = "bloxdSky",
-       Ps = "bloxdDefaultSkyLight";
+     let Yb = null;
```

#### 97. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4522-L4536` → after: `L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L1253) · [Before (L4522-L4536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4522-L4536)

```diff
-       const ss = [];
-       for (const Cs of [!1, !0])
-         for (const ts of ks) ss.push({
-           strict: Cs,
-           program: ts
-         });
-       return ss
-     }
- 
-     function zs(ss) {
-       return `${ss.strict?"strict":"allow"}.${ss.program}`
-     }
- 
-     function hs(ss) {
-       return !ss.hooks.vertex && !ss.hooks.surface && !ss.hooks.light
+       Yb = performance.now()
```

#### 98. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4539-L4540` → after: `L1256-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L1256-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/160.js#L1256-L1257) · [Before (L4539-L4540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/160.js#L4539-L4540)

```diff
-     function ps(ss, Cs) {
-       return "off" !== Cs && (null === ss || ss.some((ss => ss.key.strict === ("strict" === Cs) && !hs(ss))))
+     function Hb() {
+       return Yb
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/161.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/161.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907)

#### 1. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161];
+ export const ids = [161, 162, 167];
```

#### 2. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L4-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/161.js#L4-L68) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/161.js#L4)

```diff
-   8570: (ss, Cs, ts) => {
+   8678: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       SHADER_PACK_PRESETS: () => rb,
+       isShaderPackPreset: () => fb,
+       loadShaderPackPreset: () => mb,
+       toStoredPreset: () => Ab,
+       turnOffFailedPreset: () => wb,
+       withCurrentPreset: () => Fb
+     });
+     var Yb = Qb(8628),
+       Vb = Qb(8682),
+       Hb = Qb(4886),
+       Sb = Qb(1080);
+     const rb = ["low", "high", "ultra"];
+ 
+     function fb(bb) {
+ ... (49 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L6-L7` → after: `L70-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L70-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/161.js#L70-L376) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/161.js#L6-L7)

```diff
-       b: () => Gs,
-       d: () => as,
+       d: () => mb,
+       g: () => Ab
+     });
+     var Yb = Qb(4877),
+       Vb = Qb(4869),
+       Hb = Qb(5238);
+     const Sb = 33554432,
+       rb = 1024,
+       fb = 65536;
+     async function mb(bb) {
+       const Lb = (0, Hb.r)(bb);
+       if (Lb) {
+         if (Lb.size > Sb) throw new Hb.e("shaderPack:loadZipTooBig", {
+           megabytes: String(Sb / 1048576)
+         });
+         return async function(bb) {
+ ... (291 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L9` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/161.js#L378) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/161.js#L9)

```diff
-       i: () => ns
+       g: () => Fb
```

#### 5. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L11-L45` → after: `L380-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L380-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/161.js#L380-L479) · [Before (L11-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/161.js#L11-L45)

```diff
-     var ks = ts(8576);
-     const os = 8,
-       Es = 3,
-       Ps = 1,
-       Os = 2,
-       zs = 4,
-       hs = 8,
-       ps = 16,
-       xs = 32,
-       Ds = 64,
-       qs = 128,
-       fs = 256,
-       Hs = 512,
-       Ts = 1024,
-       Ms = 2048,
-       ws = 16384,
- ... (19 more removed lines; see GitHub link above)
+     var Yb = Qb(8678),
+       Vb = Qb(8682),
+       Hb = Qb(4895),
+       Sb = Qb(5125),
+       rb = Qb(789);
+     const fb = 100,
+       mb = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function Ab(bb) {
+       var Lb;
+       const Qb = null !== (Lb = bb.warnings) && void 0 !== Lb ? Lb : [],
+         Yb = bb.errors.length > 0 && 0 === bb.moreErrors && bb.errors.every((bb => null !== bb.file && mb.some((Lb => bb.message.includes(Lb))) && Qb.some((Lb => Lb.file === bb.file && Lb.line === bb.line))));
+       return Yb ? {
+         forWarnings: Yb,
+         errors: Qb,
+         warnings: []
+ ... (84 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L47-L313` → after: `L481-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L481-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/161.js#L481-L488) · [Before (L47-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/161.js#L47-L313)

```diff
-         strict: ss >= Cs,
-         program: ks.e[ss % Cs]
-       }
-     }
- 
-     function vs(ss) {
-       return Number(ss.strict) * ks.e.length + ks.e.indexOf(ss.program)
-     }
- 
-     function ls(ss) {
-       return "" === ss ? [] : ss.split(" ")
-     }
- 
-     function Vs(ss) {
-       if (null === ss) return 0;
-       if (ss === ks.m) return fs;
- ... (251 more removed lines; see GitHub link above)
+         headerVersion: (0, Vb.pageShaderPackValidationVersion)(bb),
+         ok: 0 === Lb.length,
+         errors: Lb.slice(0, fb),
+         moreErrors: Math.max(0, Lb.length - fb),
+         offInStrict: Qb.offInStrict,
+         warnings: Qb.warnings
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/162.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/162.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e)

#### 1. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162];
+ export const ids = [162, 167];
```

#### 2. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L4-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/162.js#L4-L206) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/162.js#L4)

```diff
-   8592: (ss, Cs, ts) => {
+   8678: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       SHADER_PACK_PRESETS: () => rb,
+       isShaderPackPreset: () => fb,
+       loadShaderPackPreset: () => mb,
+       toStoredPreset: () => Ab,
+       turnOffFailedPreset: () => wb,
+       withCurrentPreset: () => Fb
+     });
+     var Yb = Qb(8628),
+       Vb = Qb(8682),
+       Hb = Qb(4886),
+       Sb = Qb(1080);
+     const rb = ["low", "high", "ultra"];
+ 
+     function fb(bb) {
+ ... (187 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L8` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/162.js#L210) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/162.js#L8)

```diff
-       isOtherApiVersion: () => as,
+       isOtherApiVersion: () => Kb,
```

#### 4. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L24-L30` → after: `L226-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L226-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/162.js#L226-L232) · [Before (L24-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/162.js#L24-L30)

```diff
-     var ks = ts(4560),
-       os = ts(4557),
-       Es = ts(21),
-       Ps = ts(1121),
-       Os = ts(4573),
-       zs = ts(4570),
-       hs = ts(4579);
+     var Yb = Qb(4877),
+       Vb = Qb(4869),
+       Hb = Qb(40),
+       Sb = Qb(1179),
+       rb = Qb(4892),
+       fb = Qb(4886),
+       mb = Qb(4895);
```

#### 5. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L37` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/162.js#L239) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/162.js#L37)

```diff
-         files: (0, ks.x)(ss.files),
+         files: (0, Yb.p)(bb.files),
```

#### 6. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L67` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/162.js#L269) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/162.js#L67)

```diff
-         const ts = await (0, zs.g)(!0);
+         const Qb = await (0, fb.f)(!0);
```

#### 7. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L75` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/162.js#L277) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/162.js#L75)

```diff
-         const ts = null !== (Cs = await Es.f.getItem(ps)) && void 0 !== Cs ? Cs : null;
+         const Qb = null !== (Lb = await Hb.f.getItem(Ab)) && void 0 !== Lb ? Lb : null;
```

#### 8. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L81` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/162.js#L283) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/162.js#L81)

```diff
-       return null !== (ss = await Es.f.getItem(ps)) && void 0 !== ss ? ss : null
+       return null !== (bb = await Hb.f.getItem(Ab)) && void 0 !== bb ? bb : null
```

#### 9. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L91` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/162.js#L293) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/162.js#L91)

```diff
-       return Hs((async () => null === await (0, zs.g)(!0) && ns(ss, Cs)))
+       return Tb((async () => null === await (0, fb.f)(!0) && zb(bb, Lb)))
```

#### 10. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L95` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/162.js#L297) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/162.js#L95)

```diff
-       return Hs((async () => JSON.stringify(await (0, zs.g)()) === JSON.stringify(ss) && (null === Cs ? (await vs(), !0) : ns(Cs, ts))))
+       return Tb((async () => JSON.stringify(await (0, fb.f)()) === JSON.stringify(bb) && (null === Lb ? (await Pb(), !0) : zb(Lb, Qb))))
```

#### 11. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L98` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/162.js#L300) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/162.js#L98)

```diff
-       const ts = await Es.f.setItem(zs.e, ss);
+       const Qb = await Hb.f.setItem(fb.c, bb);
```

#### 12. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L102` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/162.js#L304) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/162.js#L102)

```diff
-       await Es.f.removeItem(zs.e), Es.i.removeItem(Ps.d)
+       await Hb.f.removeItem(fb.c), Hb.j.removeItem(Sb.e)
```

#### 13. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L119` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/162.js#L321) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/162.js#L119)

```diff
-       if (as(ss)) return {
+       if (Kb(bb)) return {
```

#### 14. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L143-L148` → after: `L345-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L345-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/162.js#L345-L350) · [Before (L143-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/162.js#L143-L148)

```diff
-     function as(ss) {
-       return !(0, os.g)(ss.manifest.apiVersion)
-     }
- 
-     function Fs(ss) {
-       return xs ??= ss.EY((0, hs.shaderPackTextures)()), xs
+     function Kb(bb) {
+       return !(0, Vb.h)(bb.manifest.apiVersion)
+     }
+ 
+     function pb(bb) {
+       return Fb ??= bb.o4((0, mb.shaderPackTextures)()), Fb
```

#### 15. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L158` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/162.js#L360) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/162.js#L158)

```diff
-         Ks(await (0, zs.g)(!0), ss)
+         Ib(await (0, fb.f)(!0), bb)
```

#### 16. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L164-L169` → after: `L366-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L366-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/162.js#L366-L371) · [Before (L164-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/162.js#L164-L169)

```diff
-         Es.i.removeItem(Ps.d)
-       }))
-     }
- 
-     function Ks(ss, Cs) {
-       null !== ss && Vs(ss, Cs) && !(0, Os.shaderPackPresetTestStopsForcing)(ss) ? Es.i.setItem(Ps.d, !0) : Es.i.removeItem(Ps.d)
+         Hb.j.removeItem(Sb.e)
+       }))
+     }
+ 
+     function Ib(bb, Lb) {
+       null !== bb && Jb(bb, Lb) && !(0, rb.shaderPackPresetTestStopsForcing)(bb) ? Hb.j.setItem(Sb.e, !0) : Hb.j.removeItem(Sb.e)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/163.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/163.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838)

#### 1. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L4-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/163.js#L4-L612) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/163.js#L4)

```diff
-   8610: (ss, Cs, ts) => {
+   8637: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       loadPageShaderPackCompiler: () => GL
+     });
+     var Yb = {};
+     Qb.r(Yb), Qb.d(Yb, {
+       arb: () => Vb,
+       f4: () => Hb,
+       default: () => Wb,
+       lrb: () => Sb,
+       Nrb: () => rb,
+       initSync: () => yb,
+       Or: () => fb,
+       srb: () => mb,
+       xrb: () => Ab,
+       zrb: () => Fb,
+ ... (593 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L6` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/163.js#L614) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/163.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => os
+       c: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L8-L11` → after: `L616-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L616-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/163.js#L616-L791) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/163.js#L8-L11)

```diff
-     var ks = ts(2908);
- 
-     function os(ss) {
-       return ks.p.toBuffer(ss)
+     var Yb = Qb(2979),
+       Vb = Qb(6668),
+       Hb = Qb(6655);
+ 
+     function Sb(bb, Lb) {
+       const Qb = Object.prototype.hasOwnProperty.call(Vb.c, bb) ? Vb.c[bb]() : void 0;
+       if (void 0 !== Qb) return {
+         sha256: Qb,
+         onMismatch: () => {
+           (0, Hb.z)(bb, Lb)
+         },
+         onReloaded: () => {
+           (0, Hb.z)(bb, "reload")
+         }
+       };
+       throw new Yb.i(`${bb} has no release digest, so this build refuses it`)
+ ... (160 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/164.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/164.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711)

#### 1. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L4-L8` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/164.js#L4-L11) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/164.js#L4-L8)

```diff
-   8634: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       BloxdDiscordSDK: () => Ts,
-       DiscordLoginCancelledError: () => Hs,
-       discordPopupTimeoutMs: () => fs
+   39127: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => vb,
+       h: () => LL,
+       k: () => Ub,
+       o: () => db,
+       s: () => Zb,
+       v: () => nb
```

#### 2. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L10-L22` → after: `L13-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L13-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/164.js#L13-L42) · [Before (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/164.js#L10-L22)

```diff
-     var ks = ts(692),
-       os = ts(389),
-       Es = ts(1350),
-       Ps = ts(1366),
-       Os = ts.n(Ps),
-       zs = ts(1438),
-       hs = ts(21),
-       ps = ts(707),
-       xs = ts(2212),
-       Ds = ts(1636),
-       qs = ts(1440);
-     const fs = 6e5;
-     class Hs extends Error {
+     var Yb = Qb(2975),
+       Vb = Qb(2997),
+       Hb = Qb(8640),
+       Sb = Qb(6655),
+       rb = Qb(2988),
+       fb = Qb(2979),
+       mb = Qb(39132),
+       Ab = Qb(39135);
+     const Fb = Reflect.apply,
+       wb = "undefined" === typeof Worker ? void 0 : Worker,
+       Xb = wb?.prototype.postMessage,
+       Gb = wb?.prototype.terminate,
+       Tb = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
+       kb = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
+       ib = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
+       ab = function() {
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L24` → after: `L44-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L44-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/164.js#L44-L59) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/164.js#L24)

```diff
-         super(...arguments), this.name = Es.discordLoginCancelledErrorName
+         if (Nb()) try {
+           this.worker = zb(), Fb(Tb, this.worker, ["error", () => {
+             this.failed = !0
+           }])
+         } catch {
+           this.stop()
+         }
+       }
+       take() {
+         const bb = this.worker;
+         if (this.worker = null, null !== bb && this.failed) throw Fb(Gb, bb, []), new Error("it did not run");
+         return bb
+       }
+       stop() {
+         const bb = this.worker;
+         this.worker = null, null !== bb && Fb(Gb, bb, [])
```

#### 4. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L28-L97` → after: `L63-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L63-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/164.js#L63-L142) · [Before (L28-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/164.js#L28-L97)

```diff
-       constructor() {
-         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
-         const ss = new URL(this.discordRedirectUrl).origin;
-         window.addEventListener("message", (Cs => {
-           var ts;
-           if (Cs.origin !== ss || "oauth_authentication_discord" !== (null === (ts = Cs.data) || void 0 === ts ? void 0 : ts.type)) return;
-           if ("string" !== typeof Cs.data.code || !Cs.data.code) return void this.failPopup(new Hs("Discord authentication was cancelled on Discord"));
-           const ks = this.popupWindowPromiseResolve;
-           this.resetPopupState(), null === ks || void 0 === ks || ks(Cs.data.code)
-         }))
-       }
-       resetPopupState() {
-         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
-       }
-       failPopup(ss) {
-         var Cs;
- ... (54 more removed lines; see GitHub link above)
+       decoded;
+       worker;
+       reject;
+       constructor(bb, Lb, Qb, Yb, Hb) {
+         try {
+           this.worker = Hb?.take() ?? zb()
+         } catch (mb) {
+           throw lb = !0, new Error(`The zstd decoder's worker did not start: ${(0,rb.d)(mb)}`)
+         }
+         const Sb = this.worker;
+         this.decoded = (0, Vb.j)(((Lb, Vb) => {
+           this.reject = Vb;
+           const Hb = (bb, Lb) => {
+             Fb(Tb, Sb, [bb, Lb])
+           };
+           Hb("message", (bb => {
+ ... (64 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L99-L101` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/164.js#L144) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/164.js#L99-L101)

```diff
-           retries: 0
-         }, Cs.getMetricsCookies()).catch(xs.g)), {
-           retries: 3
+           __proto__: null
```

#### 6. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L103-L111` → after: `L146-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L146-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/164.js#L146-L220) · [Before (L103-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/164.js#L103-L111)

```diff
-         return hs.b.setItem(this.bloxdDiscordRefreshTokenKey, ks), ts
-       }
-       hasCurrentUser() {
-         const ss = hs.b.getItem(this.bloxdDiscordRefreshTokenKey);
-         return !(0, ps.N)(ss)
-       }
-       async getCurrentUser(ss) {
-         const Cs = hs.b.getItem(this.bloxdDiscordRefreshTokenKey);
-         if (!Cs) return null;
+         return bb
+       }(),
+       pb = function() {
+         try {
+           return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== Kb && (0, Sb.l)(Jb, "Response", !0) && (0, Sb.l)(eb, "ReadableStream", !0) && (0, Sb.l)(Kb.enqueue, "enqueue") && (0, Sb.l)(Kb.close, "close") && (0, Sb.l)(Kb.e … [truncated]
+         } catch {
+           return !1
+         }
+       }();
+     async function Mb(bb, Lb, Qb, Yb, Hb, Sb, mb) {
+       const Ab = new gb(Lb),
+         {
+           controller: Fb,
+           compiled: wb
+         } = function(bb) {
+           try {
+ ... (59 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L114` → after: `L223-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L223-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/164.js#L223-L314) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/164.js#L114)

```diff
-           const ks = await Os()((async () => {
+           Sb = await fetch(bb, {
+             signal: Qb
+           })
+         } catch (Mb) {
+           throw new Error(`Fetching ${bb} failed: ${(0,rb.d)(Mb)}`)
+         }
+         const {
+           ok: mb,
+           status: Ab,
+           body: Fb
+         } = function(bb, Lb) {
+           try {
+             const {
+               ok: bb,
+               status: Qb
+             } = Lb;
+ ... (76 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L116-L120` → after: `L316-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L316-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/164.js#L316-L599) · [Before (L116-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/164.js#L116-L120)

```diff
-               return await (0, Es.postJsonWithMetricsCookiesAndJsonResponse)(`${zs.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
-                 refreshToken: Cs
-               }, {
-                 retries: 0
-               }, ss.getMetricsCookies())
+               const Qb = fetch(bb.href, {
+                   cache: "only-if-cached",
+                   mode: "same-origin",
+                   signal: Lb.signal
+                 }),
+                 Hb = await (0, Vb.q)([Qb, Yb]);
+               return !!Hb?.ok && ((0, fb.U)(Hb.body.cancel()), !0)
+             } catch {
+               return !1
+             } finally {
+               clearTimeout(Qb)
+             }
+           }(bb.url())) return Hb?.stop(), await async function(bb, Lb, Qb, Yb) {
+           let Vb = !1;
+           const Hb = Qb && {
+             sha256: Qb.sha256,
+ ... (268 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L122-L144` → after: `L601-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L601-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/164.js#L601-L679) · [Before (L122-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/164.js#L122-L144)

```diff
-               if (Ms(ts)) throw new(Os().AbortError)(ts);
-               (0, xs.g)(ts)
-             }
-           }), {
-             retries: 3
-           });
-           ts = ks.accessToken, hs.b.setItem(this.bloxdDiscordRefreshTokenKey, ks.refreshToken)
-         } catch (ks) {
-           if (Ms(ks)) return hs.b.removeItem(this.bloxdDiscordRefreshTokenKey), null;
-           if ((0, xs.c)(ks)) throw ks;
-           return console.error("Failed to refresh Discord access token:", ks), null
-         }
-         return {
-           accessToken: ts
-         }
-       }
- ... (7 more removed lines; see GitHub link above)
+               console.warn(`Bloxd wasm: ${Qb} didn't download for the HTTP cache: its next load takes its copy again: ${(0,Yb.d)(Lb)}`), bb.failed++;
+               continue
+             }
+             Sb.delete(Qb), (0, Hb.m)(rb, fb), bb.downloaded++
+           } return bb
+       }().finally((() => {
+         rb = null
+       })), rb
+     }
+   },
+   39135: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Fb,
+       i: () => Tb,
+       j: () => Xb,
+       k: () => wb,
+ ... (63 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 1. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4-L2438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4-L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L4-L2438) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L4)

```diff
-   8643: (ss, Cs, ts) => {
+   36592: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => rb,
+       e: () => Sb
+     });
+     var Yb = Qb(954),
+       Vb = Qb(802),
+       Hb = Qb(36601);
+ 
+     function Sb() {
+       var bb, Lb, Qb;
+       return null !== (bb = (0, Yb.m)(null !== (Lb = null === (Qb = (0, Vb.n)()) || void 0 === Qb ? void 0 : Qb.renderer) && void 0 !== Lb ? Lb : null, (0, Vb.j)())) && void 0 !== bb ? bb : "unknown"
+     }
+ 
+     function rb(bb, Lb, Qb, Yb, Vb) {
+       const Sb = null === Lb ? "untimed" : `${Math.round(Lb)} ms`;
+ ... (2419 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L7` → after: `L2441-L3279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR2441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L2441-L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L2441-L3279) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L7)

```diff
-       d: () => Os
+       g: () => Hb,
+       h: () => Sb,
+       l: () => Vb,
+       n: () => Xb,
+       q: () => Ab,
+       r: () => fb,
+       v: () => wb,
+       w: () => Fb,
+       z: () => rb
+     });
+     var Yb = Qb(2273);
+     const Vb = new Uint8Array([12]),
+       Hb = 2e3,
+       Sb = 257;
+ 
+     function rb(bb) {
+ ... (823 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L9-L11` → after: `L3281-L3298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR3281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L3281-L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L3281-L3298) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L9-L11)

```diff
-     var ks = ts(91);
-     const os = "AW-16469618203",
-       Es = !(0, ks.isMobileApp)();
+     var Yb = Qb(1024),
+       Vb = Qb(1037);
+     let Hb;
+ 
+     function Sb(bb) {
+       var Lb;
+       const Qb = Hb;
+       return Hb = void 0, null !== (Lb = fb(bb)) && void 0 !== Lb ? Lb : Qb
+     }
+ 
+     function rb(bb) {
+       try {
+         const Lb = fb(bb);
+         void 0 !== Lb && (Hb = Lb, (0, Vb.f)((0, Yb.s)(Lb.reason, Lb.message)))
+       } catch (Lb) {
+         console.warn("Couldn't keep the WebGPU loss's cause", Lb)
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L13-L14` → after: `L3300-L3306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR3300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L3300-L3306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L3300-L3306) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L13-L14)

```diff
-     function Ps() {
-       Es && window.gtag("config", os)
+     function fb(bb) {
+       var Lb;
+       const Qb = null === bb || void 0 === bb || null === (Lb = bb.nrb) || void 0 === Lb ? void 0 : Lb.call(bb),
+         Yb = null === bb || void 0 === bb ? void 0 : bb.Zrb();
+       if (void 0 === Yb) return;
+       const Vb = new Error(Yb);
+       return void 0 !== Qb && (Vb.reason = Qb), Vb
```

#### 5. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L17-L20` → after: `L3309-L3314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR3309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L3309-L3314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L3309-L3314) · [Before (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L17-L20)

```diff
-     function Os() {
-       Es && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${os}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
+     function mb(bb) {
+       return bb instanceof Error ? bb : void 0
+     }
+ 
+     function Ab(bb, Lb) {
+       return "lost" !== bb && "frames_refused" !== bb ? {} : (0, Yb.s)("frames_refused" === bb ? bb : null === Lb || void 0 === Lb ? void 0 : Lb.reason, null === Lb || void 0 === Lb ? void 0 : Lb.message)
```

#### 6. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L23-L33` → after: `L3317-L3440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR3317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L3317-L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L3317-L3440) · [Before (L23-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L23-L33)

```diff
-   8636: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       BloxdFirebaseSdk: () => qs
-     });
-     var ks = ts(1419),
-       os = ts(4686),
-       Es = ts(8643),
-       Ps = ts(100),
-       Os = ts(91),
-       zs = ts(2030),
-       hs = ts(2528);
+   39425: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       C: () => Eb,
+       D: () => Bb,
+       e: () => ob,
+       i: () => eb,
+       l: () => Jb,
+       n: () => gb,
+       p: () => lb,
+       r: () => ab,
+       v: () => Mb,
+       y: () => Ob
+     });
+     var Yb = Qb(6817),
+       Vb = Qb(39429),
+       Hb = Qb(36601);
+ ... (108 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L35-L40` → after: `L3442-L3447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR3442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L3442-L3447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L3442-L3447) · [Before (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L35-L40)

```diff
-       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-       authDomain: "bloxd-ee1aa.firebaseapp.com",
-       projectId: "bloxd-ee1aa",
-       storageBucket: "bloxd-ee1aa.appspot.com",
-       messagingSenderId: "758847442742",
-       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
+       1280: "invalid enum",
+       1281: "invalid value",
+       1282: "invalid operation",
+       1285: "out of memory",
+       1286: "invalid framebuffer operation",
+       37442: "context lost"
```

#### 8. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L42-L65` → after: `L3449-L3463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR3449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L3449-L3463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L3449-L3463) · [Before (L42-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L42-L65)

```diff
-     var xs = ts(2126),
-       Ds = ts(2057);
-     class qs {
-       constructor() {}
-       static async setup() {
-         try {
-           return await qs.setupInternal()
-         } catch (ss) {
-           return console.error("Failed to setup Firebase SDK:", ss), null
-         }
-       }
-       static async setupInternal() {
-         const ss = await Promise.all([ts.e(330), ts.e(329)]).then((() => ts(44065))),
-           Cs = await Promise.all([ts.e(330), ts.e(331)]).then((() => ts(44088))),
-           fs = await Promise.all([ts.e(330), ts.e(332)]).then((() => ts(44095))),
-           Hs = ss.initializeApp({
- ... (8 more removed lines; see GitHub link above)
+ 
+     function pb(bb, Lb) {
+       var Qb;
+       return null !== (Qb = bb[Lb]) && void 0 !== Qb ? Qb : (0, Hb.b)(Lb)
+     }
+ 
+     function Mb() {
+       return (0, Hb.b)((0, Vb.d)())
+     }
+ 
+     function ob(bb, Lb) {
+       switch (bb) {
+         case Yb.n.RenderSceneRowNotDrawn:
+           return {
+             words: ` ${pb(Nb,Lb)}`, instance: String(Lb), group: String(bb)
```

#### 9. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L67-L97` → after: `L3465-L3490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR3465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L3465-L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L3465-L3490) · [Before (L67-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L67-L97)

```diff
-         Cs.setUserProperties(Ts, Ms);
-         const ws = fs.initializeAuth(Hs, {
-           persistence: [fs.indexedDBLocalPersistence, fs.browserLocalPersistence, fs.browserSessionPersistence],
-           popupRedirectResolver: (0, Os.isMobileApp)() ? void 0 : fs.browserPopupRedirectResolver
-         });
-         fs.useDeviceLanguage(ws);
-         const Xs = new fs.GoogleAuthProvider;
-         Xs.setCustomParameters({
-           prompt: "select_account"
-         });
-         const As = new fs.OAuthProvider(ks.j[ks.d.APPLE]),
-           Ss = new fs.OAuthProvider(ks.j[ks.d.MICROSOFT]);
-         Ss.setCustomParameters({
-           prompt: "select_account",
-           tenant: "consumers"
-         });
- ... (15 more removed lines; see GitHub link above)
+         case Yb.n.RenderChunkMeshNotDrawn: {
+           const Qb = 0 === (128 & Lb) ? "" : " shortage",
+             Yb = Lb >>> 8;
+           return {
+             words: ` ${pb(sb,127&Lb)}${Qb}${0===Yb?"":` kind ${(0,Hb.b)(Yb)}`}`,
+             instance: String(Lb),
+             group: String(bb)
+           }
+         }
+         case Yb.n.RenderInternal: {
+           const Qb = pb(ib, 255 & Lb),
+             Yb = Lb >>> 8 & 255;
+           if (0 === Yb) {
+             const Yb = ab(bb, Lb);
+             return null !== Yb ? {
+               words: ` ${Qb}`,
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L99-L100` → after: `L3492-L3501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR3492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L3492-L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L3492-L3501) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L99-L100)

```diff
-           onIdTokenChanged(ss) {
-             fs.onIdTokenChanged(ws, ss)
+           const Vb = pb(Xb, Yb),
+             Sb = Lb >>> 16;
+           return {
+             words: ` ${Qb} ${Vb} program ${(0,Hb.b)(Sb)}`,
+             instance: `${Qb} ${Vb} ${Sb}`,
+             group: Gb(Yb, Vb, Qb),
+             gpuDetails: {
+               programFailure: Vb,
+               program: String(Sb)
+             }
```

#### 11. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L102-L103` → after: `L3503-L3518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR3503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L3503-L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L3503-L3518) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L102-L103)

```diff
-           canSignIn() {
-             return !0
+         }
+         case Yb.n.RenderSerialLinks: {
+           if (eb(bb, Lb)) {
+             const bb = function(bb) {
+               const Lb = (Lb, Qb) => (0, Hb.b)(bb >>> Lb & (1 << Qb) - 1),
+                 Qb = bb >>> 30 & 1 ? " restored" : "";
+               return `link census ${Pb[15&bb]} linked ${Lb(22,8)} failed ${Lb(4,6)} retried ${Lb(10,6)} fallback ${Lb(16,6)}${Qb}`
+             }(Lb);
+             return {
+               words: ` ${bb}`,
+               instance: String(15 & Lb),
+               group: "link census",
+               gpuDetails: {
+                 linkCensus: bb
+               }
+             }
```

#### 12. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L105-L108` → after: `L3520-L3527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR3520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L3520-L3527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L3520-L3527) · [Before (L105-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L105-L108)

```diff
-           async signInWithPopup(ss) {
-             var Cs;
-             const ts = await fs.signInWithPopup(ws, us[ss]);
-             return null !== (Cs = null === ts || void 0 === ts ? void 0 : ts.user) && void 0 !== Cs ? Cs : null
+           const Qb = pb(zb, Lb);
+           return {
+             words: ` ${Qb}`,
+             instance: String(Lb),
+             group: String(bb),
+             gpuDetails: {
+               serialLinks: Qb
+             }
```

#### 13. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L110-L116` → after: `L3529-L3543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR3529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L3529-L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L3529-L3543) · [Before (L110-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L110-L116)

```diff
-           async getCurrentUser(ss) {
-             const Cs = ws.currentUser;
-             if (!Cs) return null;
-             const {
-               signInProvider: ts
-             } = await Cs.getIdTokenResult(!1);
-             return ts === ks.j[ss] ? Cs : null
+         }
+         case Yb.n.RenderGlErrorAfterRestore: {
+           const Qb = pb(Kb, 65535 & Lb),
+             Yb = Lb >>> 16,
+             Vb = 65535 !== Yb;
+           return {
+             words: ` ${Qb}${Vb?` program ${(0,Hb.b)(Yb)}`:""}`,
+             instance: String(Lb),
+             group: String(bb),
+             gpuDetails: Vb ? {
+               glError: Qb,
+               program: String(Yb)
+             } : {
+               glError: Qb
+             }
```

#### 14. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L118-L119` → after: `L3545-L3594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR3545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L3545-L3594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L3545-L3594) · [Before (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L118-L119)

```diff
-           async signOut(ss) {
-             null !== await this.getCurrentUser(ss) && await fs.signOut(ws)
+         }
+         default:
+           return null
+       }
+     }
+     const jb = 2,
+       Ib = new Map;
+ 
+     function Eb(bb) {
+       let {
+         group: Lb,
+         instance: Qb
+       } = bb, Yb = Ib.get(Lb);
+       return void 0 === Yb && (Yb = [], Ib.set(Lb, Yb)), !Yb.includes(Qb) && (Yb.length >= jb || (Yb.push(Qb), !1))
+     }
+ 
+ ... (34 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L122-L128` → after: `L3634-L3718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR3634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L3634-L3718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L3634-L3718) · [Before (L122-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L122-L128)

```diff
-         async function vs(ss, Cs) {
-           const ts = await zs.appBridge.request(`${ss}.${Cs}`, {});
-           if (null === ts) return null;
-           const ks = "google" === ss ? fs.GoogleAuthProvider.credential(ts.idToken) : As.credential({
-             idToken: ts.idToken
-           });
-           return (await fs.signInWithCredential(ws, ks)).user
+       }(), rb
+     }
+ 
+     function mb(bb) {
+       const Lb = (0, Vb.pageOperatingSystem)();
+       return null === Lb ? null : function(bb, Lb, Qb) {
+         const Vb = "software_adapter" === bb.reason ? null : bb.adapter,
+           Hb = null === Vb || "" === Vb.vendor ? null : (0, Yb.i)(Vb.vendor, Vb.architecture);
+         return null !== Hb && "other_intel" !== Hb ? Hb : Sb.has(Lb) ? null : Qb()
+       }(bb, Lb, fb)
+     }
+   },
+   39514: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => kb,
+       f: () => sb
+ ... (69 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L130-L132` → after: `L3720-L3733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR3720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L3720-L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L3720-L3733) · [Before (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L130-L132)

```diff
-         class ls extends qs {
-           setUserProperties(ss) {
-             Cs.setUserProperties(Ts, ss)
+         return this.refused || this.failedPolicies.has(Lb) ? Tb : null
+       }
+       runsInJoinedGame() {
+         return this.joined && !this.offInThisGame
+       }
+       reachInJoinedGame() {
+         var bb;
+         return this.runsInJoinedGame() && "active" === (null === (bb = this.loaded) || void 0 === bb ? void 0 : bb.status) ? function(bb, Lb) {
+           const Qb = bb.filter((bb => (0, Yb.o)([bb], Lb))),
+             Vb = bb => Qb.some((Lb => Lb[bb]));
+           return {
+             sceneDepth: Vb("sceneDepth"),
+             sunShadow: Vb("sunShadow"),
+             airShadow: Vb("airShadow")
```

#### 17. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L134-L135` → after: `L3735-L3745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR3735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L3735-L3745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L3735-L3745) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L134-L135)

```diff
-           onIdTokenChanged(ss) {
-             fs.onIdTokenChanged(ws, ss)
+         }(this.loaded.pack.variants, this.policy) : null
+       }
+       couldntRunInJoinedGame() {
+         return this.couldntRun
+       }
+       playable() {
+         if (this.joined && !this.playing)
+           if (this.playing = !0, this.failedWhileJoining) this.fail(Tb);
+           else {
+             null !== this.couldntRun ? this.notify(Hb.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
+             for (const [bb, Lb] of this.fallbackPolicies) Lb.has(this.policy) && this.notifyFallback(bb)
```

#### 18. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L137-L138` → after: `L3747-L3754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR3747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L3747-L3754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L3747-L3754) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L137-L138)

```diff
-           canSignIn(ss) {
-             return null !== (0, hs.b)(ss)
+       }
+       leave() {
+         this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
+       }
+       coreErrors(bb) {
+         for (const {
+             code: Lb,
+             detail: Qb
```

#### 19. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L140-L147` → after: `L3756-L3771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR3756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L3756-L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L3756-L3771) · [Before (L140-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L140-L147)

```diff
-           async signInWithPopup(ss) {
-             const Cs = (0, hs.b)(ss);
-             if (null === Cs) return console.warn(`The app can't sign in with ${ss}; check canSignIn first`), null;
-             try {
-               return await vs(Cs, "signIn")
-             } catch (ts) {
-               if (ts instanceof Ds.e && "timeout" === ts.code) return null;
-               throw (0, xs.reportClientError)("login_failed", ts, `app_${Cs}`), ts
+           of bb) {
+           if (Lb !== Sb.n.RenderShaderPackNotRun) continue;
+           const bb = 255 & Qb;
+           switch (bb) {
+             case Fb:
+               this.refused = !0, this.failed();
+               break;
+             case wb:
+               this.failedPolicies.add(this.policy), this.failed();
+               break;
+             case Xb:
+             case Gb: {
+               const Lb = bb === Gb ? "sky" : "model";
+               let Qb = this.fallbackPolicies.get(Lb);
+               Qb || (Qb = new Set, this.fallbackPolicies.set(Lb, Qb)), Qb.add(this.policy), this.playing && this.notifyFallback(Lb);
+               break
```

#### 20. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L150-L163` → after: `L3774-L3996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR3774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L3774-L3996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L3774-L3996) · [Before (L150-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L150-L163)

```diff
-           async getCurrentUser(ss) {
-             const Cs = ws.currentUser;
-             if (Cs) {
-               const {
-                 signInProvider: ts
-               } = await Cs.getIdTokenResult(!1);
-               if (ts === ks.j[ss]) return Cs
-             }
-             const ts = (0, hs.b)(ss);
-             if (null === ts) return null;
-             try {
-               return await vs(ts, "getCurrentUser")
-             } catch (os) {
-               return console.error(`Failed to get the current ${ss} user from the app:`, os), null
+         }
+       }
+       failed() {
+         this.joined && !this.offInThisGame && (this.playing ? this.fail(Tb) : this.failedWhileJoining = !0)
+       }
+       fail(bb) {
+         const Lb = this.replayGame !== this.game;
+         this.leave(), this.deps.failInGame(bb, Lb)
+       }
+       notifyFallback(bb) {
+         this.notified.has(bb) || (this.notified.add(bb), this.notify(Hb.j[bb].notice))
+       }
+       notify(bb, Lb) {
+         const Qb = this.game;
+         this.deps.notify(bb, (() => Qb === this.game && this.joined), Lb)
+       }
+ ... (207 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L166-L176` → after: `L4005-L4060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4005-L4060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L4005-L4060) · [Before (L166-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L166-L176)

```diff
-           async signOut(ss) {
-             const Cs = (0, hs.b)(ss);
-             null !== Cs && zs.appBridge.request(`${Cs}.signOut`, {}).catch((Cs => {
-               console.error(`Failed to sign out of ${ss} in the app:`, Cs)
-             }));
-             const ts = ws.currentUser;
-             if (ts) {
-               const {
-                 signInProvider: Cs
-               } = await ts.getIdTokenResult(!1);
-               Cs === ks.j[ss] && await fs.signOut(ws)
+         }))),
+         Sb = Vb.filter((bb => null !== bb)),
+         rb = new Uint32Array(2 * Sb.length);
+       Sb.forEach(((bb, Lb) => {
+         let {
+           texture: Qb
+         } = bb;
+         rb[2 * Lb] = Qb.width, rb[2 * Lb + 1] = Qb.height
+       }));
+       return {
+         handOver: {
+           names: Sb.map((bb => {
+             let {
+               name: Lb
+             } = bb;
+             return Lb
+ ... (40 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L180` → after: `L4437-L4531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4437-L4531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/165.js#L4437-L4531) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/165.js#L180)

```diff
-         return (0, Os.isMobileApp)() ? (await zs.appBridge.ready, new ls) : new ns
+       }))
+     }
+   },
+   39531: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       B: () => fb,
+       F: () => Sb,
+       I: () => lb,
+       M: () => kb,
+       Q: () => ib,
+       S: () => ab,
+       d: () => Vb,
+       h: () => Yb,
+       i: () => Tb,
+       m: () => Xb,
+       n: () => Nb,
+ ... (79 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/166.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/166.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122)

#### 1. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/166.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/166.js#L4-L6)

```diff
-   8646: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       BloxdDiscordActivitySdk: () => ns
+   8654: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => eb,
+       f: () => Kb,
+       i: () => Pb,
+       k: () => zb
```

#### 2. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L8-L49` → after: `L11-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L11-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/166.js#L11-L164) · [Before (L8-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/166.js#L8-L49)

```diff
-     var ks = ts(8651),
-       os = ts(389),
-       Es = ts(707),
-       Ps = ts(2083),
-       Os = ts(1619),
-       zs = ts(12),
-       hs = ts(1440),
-       ps = ts(108),
-       xs = ts(1428),
-       Ds = ts(1464),
-       qs = ts(3730);
-     const fs = {
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
- ... (26 more removed lines; see GitHub link above)
+     var Yb = Qb(8663);
+     const Vb = 8,
+       Hb = 3,
+       Sb = 1,
+       rb = 2,
+       fb = 4,
+       mb = 8,
+       Ab = 16,
+       Fb = 32,
+       wb = 64,
+       Xb = 128,
+       Gb = 256,
+       Tb = 512,
+       kb = 1024,
+       ib = 2048,
+       ab = 16384,
+ ... (138 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L52-L89` → after: `L167-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L167-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/166.js#L167-L217) · [Before (L52-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/166.js#L52-L89)

```diff
-         goalRush: "Playing",
-         heroesvbrainrots: "Battling",
-         hideseek: "Playing",
-         bingo: "Playing"
-       };
-     async function Ts() {
-       const ss = (0, Os.b)(),
-         {
-           verb: Cs,
-           title: ts
-         } = await async function(ss) {
-           var Cs;
-           const ts = "Playing";
-           if ((0, Es.N)(ss)) return {
-             verb: ts,
-             title: "Bloxd"
- ... (22 more removed lines; see GitHub link above)
+         texture: 14,
+         sampler: 15
+       },
+       Fb = 256,
+       wb = "BloxdPackInputs",
+       Xb = "bloxdPackInputs",
+       Gb = [{
+         name: "seconds",
+         type: "f32",
+         offset: 0
+       }, {
+         name: "lit",
+         type: "u32",
+         offset: 4
+       }, {
+         name: "renderOffset",
+ ... (35 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L91-L151` → after: `L219-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L219-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/166.js#L219-L266) · [Before (L91-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/166.js#L91-L151)

```diff
-     }
-     var Ms = ts(233);
-     class ws {
-       constructor(ss, Cs, ts) {
-         this.fetchCount = ss, this.subscribeToCount = Cs, this.onChange = ts, this.count = null
-       }
-       async start() {
-         this.subscribeToCount((ss => {
-           this.set(ss)
-         })).catch((ss => {
-           console.error("Failed to follow the Discord Activity's participants:", ss)
-         }));
-         try {
-           const ss = await this.fetchCount();
-           null === this.count && (this.count = ss)
-         } catch (ss) {
- ... (45 more removed lines; see GitHub link above)
+       return bb
+     }
+ 
+     function ab(bb, Lb) {
+       const Qb = new DataView(bb, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Tb),
+         [Yb, Vb, Hb, Sb, rb, fb] = Gb;
+       Qb.setFloat32(Yb.offset, Lb.seconds, !0), Qb.setUint32(Vb.offset, Lb.lit ? 1 : 0, !0);
+       for (let mb = 0; mb < 3; mb++) Qb.setInt32(Hb.offset + 4 * mb, Lb.renderOffset[mb], !0), Qb.setFloat32(Sb.offset + 4 * mb, Lb.sunDirection[mb], !0), Qb.setFloat32(rb.offset + 4 * mb, Lb.eyePosition[mb], !0), Qb.setFloat32(fb.offset + 4 * mb, Lb.shadowDirection[mb], !0)
+     }
+ 
+     function lb(bb) {
+       const Lb = new Uint32Array(Math.max(1, bb.length));
+       return bb.forEach(((bb, Qb) => {
+         let {
+           id: Yb,
+           rotation: Vb
+ ... (32 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L153-L347` → after: `L268-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L268-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/166.js#L268-L313) · [Before (L153-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/166.js#L153-L347)

```diff
-         let Cs = !1;
-         setTimeout((() => {
-           Cs || (console.warn("Discord SDK took too long to initialize"), (0, Ps.reloadBloxd)())
-         }), 15e3), await ss.ready(), Cs = !0;
-         const ts = new ns(ss);
-         return ts.isMobilePlatform() ? (ts.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
-           ts.applyDiscordSafeAreaNotch()
-         }))) : await ts.encourageHardwareAcceleration(), ts
-       }
-       async encourageHardwareAcceleration() {
-         try {
-           const {
-             enabled: ss
-           } = await As("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
-           ss || console.warn("Hardware acceleration not enabled in the Discord client")
-         } catch (ss) {
- ... (179 more removed lines; see GitHub link above)
+       return bb
+     }
+ 
+     function fb(bb) {
+       return `${bb.strict?"strict":"allow"}.${bb.program}`
+     }
+ 
+     function mb(bb) {
+       return !bb.hooks.vertex && !bb.hooks.surface && !bb.hooks.light
+     }
+ 
+     function Ab(bb, Lb) {
+       return "off" !== Lb && (null === bb || bb.some((bb => bb.key.strict === ("strict" === Lb) && !mb(bb))))
+     }
+   },
+   56716: (bb, Lb, Qb) => {
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/167.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/167.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9)

#### 1. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4-L3979` → after: `L4-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L4-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L4-L32) · [Before (L4-L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L4-L3979)

```diff
-   8651: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => WE,
-       d: () => Ck,
-       g: () => mt
-     });
-     var ks = {};
-     ts.r(ks), ts.d(ks, {
-       b: () => ik,
-       e: () => Qk,
-       d: () => Zk,
-       g: () => Bk,
-       i: () => Fk,
-       m: () => qo,
-       s: () => Rk,
-       q: () => Lk,
- ... (3960 more removed lines; see GitHub link above)
+   8682: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       forgetOwnShaderPack: () => Nb,
+       forgetShaderPackActiveHint: () => jb,
+       isOtherApiVersion: () => Kb,
+       isShaderPackActive: () => Jb,
+       loadOwnShaderPack: () => lb,
+       pageShaderPackValidationVersion: () => pb,
+       reconcileStoredShaderPackHint: () => ob,
+       removeShaderPack: () => gb,
+       replaceShaderPack: () => xb,
+       restoreOwnShaderPack: () => ab,
+       saveShaderPack: () => kb,
+       saveShaderPackIfNone: () => sb,
+       shaderPackNeedsCheck: () => Mb,
+       storedPackOutcome: () => eb,
+ ... (13 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L3982-L3986` → after: `L35-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L35-L41) · [Before (L3982-L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L3982-L3986)

```diff
-       let ks = 0;
-       for (let os = 0; os < ts; os++) {
-         const ts = ss[Cs + os];
-         if (void 0 === ts) break;
-         ks += ts * 16 ** os
+       return {
+         manifest: bb.manifest,
+         files: (0, Yb.p)(bb.files),
+         validation: Lb,
+         ...Qb && {
+           listing: Qb
+         }
```

#### 3. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L3992-L4054` → after: `L46-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L46-L49) · [Before (L3992-L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L3992-L4054)

```diff
-       const Cs = [];
-       for (let ts = 0; ts < ss.length; ts++) {
-         let ks = Number(ss[ts]);
-         for (let ss = 0; ks || ss < Cs.length; ss++) ks += 10 * (Cs[ss] || 0), Cs[ss] = ks % 16, ks = (ks - Cs[ss]) / 16
-       }
-       return Cs
-     }
-     class rt {
-       static fromString(ss) {
-         return new rt(function(ss) {
-           const Cs = it(ss),
-             ts = Array(4);
-           for (let ks = 0; ks < 4; ks++) ts[3 - ks] = Wt(Cs, 4 * ks, 4);
-           return ts
-         }(ss), ss)
-       }
- ... (47 more removed lines; see GitHub link above)
+       return Object.keys(bb.files).map((Lb => ({
+         path: Lb,
+         source: bb.files[Lb]
+       })))
```

#### 4. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4056-L4190` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L51) · [Before (L4056-L4190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L4056-L4190)

```diff
-     const Zt = function() {
-       try {
-         return BigInt, !0
-       } catch (ss) {
-         return !1
-       }
-     }();
-     Zt && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
-       return this.toString()
-     });
-     const Qt = {},
-       Jt = Zt ? function(ss) {
-         return BigInt(ss)
-       } : function(ss) {
-         return ss instanceof rt ? ss : ("number" === typeof ss && (ss = ss.toString()), null != Qt[ss] || (Qt[ss] = rt.fromString(ss)), Qt[ss])
-       },
- ... (119 more removed lines; see GitHub link above)
+     let Gb = Promise.resolve();
```

#### 5. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4193-L4200` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L54-L55) · [Before (L4193-L4200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L4193-L4200)

```diff
-       return Bt((Cs => {
-         var ts;
-         const [ks] = null !== (ts = Object.entries(ss).find((ss => {
-           let [, ts] = ss;
-           return ts === Cs
-         }))) && void 0 !== ts ? ts : [];
-         return null != Cs && void 0 === ks ? ss.UNHANDLED : Cs
-       }), NC().or(mC()))
+       const Lb = Gb.then(bb);
+       return Gb = Lb.catch((() => {})), Lb
```

#### 6. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4203-L4208` → after: `L58-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L58-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L58-L62) · [Before (L4203-L4208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L4203-L4208)

```diff
-     function Ek(ss) {
-       const Cs = YC().transform((Cs => {
-         const ts = ss.safeParse(Cs);
-         return ts.success ? ts.data : ss._def.defaultValue()
-       }));
-       return Cs.overlayType = ss, Cs
+     function kb(bb, Lb) {
+       return Tb((async () => {
+         const Qb = await zb(bb, Lb);
+         return Qb && void 0 === bb.preset && await Hb.f.removeItem(Ab), Qb
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L5167-L5243` → after: `L65-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L65-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L65-L69) · [Before (L5167-L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L5167-L5243)

```diff
-     function Yo(ss) {
-       let {
-         cmd: Cs,
-         data: ts
-       } = ss;
-       switch (Cs) {
-         case Bk.AUTHORIZE:
-           return Vo.parse(ts);
-         case Bk.CAPTURE_SHORTCUT:
-           return Ro.parse(ts);
-         case Bk.ENCOURAGE_HW_ACCELERATION:
-           return ro.parse(ts);
-         case Bk.GET_CHANNEL:
-           return Fo.parse(ts);
-         case Bk.GET_CHANNELS:
-           return Bo.parse(ts);
- ... (61 more removed lines; see GitHub link above)
+     function ib(bb, Lb) {
+       return Tb((async () => {
+         const Qb = await (0, fb.f)(!0);
+         return !(null !== Qb && void 0 === Qb.preset && !await Hb.f.setItem(Ab, Qb)) && (null === bb ? (await Pb(), !0) : zb(bb, Lb))
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L5266-L5275` → after: `L73-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L73-L77) · [Before (L5266-L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L5266-L5275)

```diff
-       const Cs = No.parse(ss);
-       return null != Cs.evt ? Cs.evt === Mo ? Ao.parse(Cs) : function(ss) {
-         const Cs = ss.evt;
-         if (!(Cs in wo)) throw new Error(`Unrecognized event type ${ss.evt}`);
-         return no[Cs].payload.parse(ss)
-       }(uo.parse(Cs)) : function(ss) {
-         return Object.assign(Object.assign({}, ss), {
-           data: Yo(ss)
-         })
-       }(Io.passthrough().parse(Cs))
+       return Tb((async () => {
+         var Lb;
+         const Qb = null !== (Lb = await Hb.f.getItem(Ab)) && void 0 !== Lb ? Lb : null;
+         return null !== Qb && await zb(Qb, bb) ? (await Hb.f.removeItem(Ab), Qb) : null
+       }))
```

#### 9. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L5277-L5291` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L79-L81) · [Before (L5277-L5291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L5277-L5291)

```diff
- 
-     function jo(ss, Cs, ts) {
-       let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
-       const os = bk.extend({
-         cmd: ut(Cs),
-         data: ts
-       });
-       return async ts => {
-         const Es = await ss({
-           cmd: Cs,
-           args: ts,
-           transfer: ks(ts)
-         });
-         return os.parse(Es).data
-       }
+     async function lb() {
+       var bb;
+       return null !== (bb = await Hb.f.getItem(Ab)) && void 0 !== bb ? bb : null
```

#### 10. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L5294-L5308` → after: `L84-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L84-L87) · [Before (L5294-L5308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L5294-L5308)

```diff
-     function sE(ss) {
-       let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
-       const ts = ak[ss].response,
-         ks = bk.extend({
-           cmd: ut(ss),
-           data: ts
-         });
-       return ts => async os => {
-         const Es = await ts({
-           cmd: ss,
-           args: os,
-           transfer: Cs(os)
-         });
-         return ks.parse(Es).data
-       }
+     function Nb() {
+       return Tb((async () => {
+         await Hb.f.removeItem(Ab)
+       }))
```

#### 11. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L5310-L5399` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L89-L91) · [Before (L5310-L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L5310-L5399)

```diff
-     const CE = ss => jo(ss, Bk.AUTHORIZE, Vo),
-       tE = ss => jo(ss, Bk.CAPTURE_LOG, vo),
-       kE = ss => jo(ss, Bk.ENCOURAGE_HW_ACCELERATION, ro),
-       oE = ss => jo(ss, Bk.GET_CHANNEL, Fo),
-       EE = ss => jo(ss, Bk.GET_ENTITLEMENTS_EMBEDDED, Uo),
-       PE = ss => jo(ss, Bk.GET_SKUS_EMBEDDED, go),
-       OE = ss => jo(ss, Bk.GET_CHANNEL_PERMISSIONS, Zo),
-       zE = ss => jo(ss, Bk.GET_PLATFORM_BEHAVIORS, Jo),
-       hE = ss => jo(ss, Bk.OPEN_EXTERNAL_LINK, Qo),
-       pE = ss => jo(ss, Bk.OPEN_INVITE_DIALOG, vo);
-     ik.Uq({
-       state: !0,
-       state_url: !0,
-       details: !0,
-       details_url: !0,
-       timestamps: !0,
- ... (74 more removed lines; see GitHub link above)
+ 
+     function sb(bb, Lb) {
+       return Tb((async () => null === await (0, fb.f)(!0) && zb(bb, Lb)))
```

#### 12. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L5411-L5424` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L95) · [Before (L5411-L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L5411-L5424)

```diff
-       if (cE.randomUUID && !Cs && !ss) return cE.randomUUID();
-       const ks = (ss = ss || {}).random ?? ss.rng?.() ?? function() {
-         if (!KE) {
-           if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
-           KE = crypto.getRandomValues.bind(crypto)
-         }
-         return KE(RE)
-       }();
-       if (ks.length < 16) throw new Error("Random bytes length must be >= 16");
-       return ks[6] = 15 & ks[6] | 64, ks[8] = 63 & ks[8] | 128,
-         function(ss) {
-           let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           return (LE[ss[Cs + 0]] + LE[ss[Cs + 1]] + LE[ss[Cs + 2]] + LE[ss[Cs + 3]] + "-" + LE[ss[Cs + 4]] + LE[ss[Cs + 5]] + "-" + LE[ss[Cs + 6]] + LE[ss[Cs + 7]] + "-" + LE[ss[Cs + 8]] + LE[ss[Cs + 9]] + "-" + LE[ss[Cs + 10]] + LE[ss[Cs + 11]] + LE[ss[Cs + 12]] + LE[ss[Cs + 13] … [truncated]
-         }(ks)
+       return Tb((async () => JSON.stringify(await (0, fb.f)()) === JSON.stringify(bb) && (null === Lb ? (await Pb(), !0) : zb(Lb, Qb))))
```

#### 13. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L5426-L5623` → after: `L97-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L97-L99) · [Before (L5426-L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L5426-L5623)

```diff
-     var UE;
-     ! function(ss) {
-       ss[ss.HANDSHAKE = 0] = "HANDSHAKE", ss[ss.FRAME = 1] = "FRAME", ss[ss.CLOSE = 2] = "CLOSE", ss[ss.HELLO = 3] = "HELLO"
-     }(UE || (UE = {}));
-     const yE = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.c … [truncated]
-     class WE {
-       getTransfer(ss) {
-         var Cs;
-         switch (ss.cmd) {
-           case Bk.SUBSCRIBE:
-           case Bk.UNSUBSCRIBE:
-             return;
-           default:
-             return null !== (Cs = ss.transfer) && void 0 !== Cs ? Cs : void 0
-         }
-       }
- ... (182 more removed lines; see GitHub link above)
+     async function zb(bb, Lb) {
+       const Qb = await Hb.f.setItem(fb.c, bb);
+       return Qb && Ib(bb, Lb), Qb
```

#### 14. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L5625-L5648` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L101-L102) · [Before (L5625-L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L5625-L5648)

```diff
-     var iE, rE = 1e9,
-       ZE = !0,
-       QE = "[DecimalError] ",
-       JE = QE + "Invalid argument: ",
-       IE = QE + "Exponent out of range: ",
-       YE = Math.floor,
-       dE = Math.pow,
-       eE = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
-       NE = 1e7,
-       mE = 9007199254740991,
-       jE = YE(1286742750677284.5),
-       sP = {};
- 
-     function CP(ss, Cs) {
-       var ts, ks, os, Es, Ps, Os, zs, hs, ps = ss.constructor,
-         xs = ps.precision;
- ... (8 more removed lines; see GitHub link above)
+     async function Pb() {
+       await Hb.f.removeItem(fb.c), Hb.j.removeItem(Sb.e)
```

#### 15. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L5651-L5652` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L105-L106) · [Before (L5651-L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L5651-L5652)

```diff
-     function tP(ss, Cs, ts) {
-       if (ss !== ~~ss || ss < Cs || ss > ts) throw Error(JE + ss)
+     function gb() {
+       return Tb(Pb)
```

#### 16. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L5655-L5664` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L109-L110) · [Before (L5655-L5664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L5655-L5664)

```diff
-     function kP(ss) {
-       var Cs, ts, ks, os = ss.length - 1,
-         Es = "",
-         Ps = ss[0];
-       if (os > 0) {
-         for (Es += Ps, Cs = 1; Cs < os; Cs++)(ts = 7 - (ks = ss[Cs] + "").length) && (Es += zP(ts)), Es += ks;
-         (ts = 7 - (ks = (Ps = ss[Cs]) + "").length) && (Es += zP(ts))
-       } else if (0 === Ps) return "0";
-       for (; Ps % 10 === 0;) Ps /= 10;
-       return Es + Ps
+     function Jb(bb, Lb) {
+       return "active" === eb(bb, Lb).kind
```

#### 17. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L5870-L5882` → after: `L114-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L114-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L114-L139) · [Before (L5870-L5882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L5870-L5882)

```diff
-       var ts, ks, os, Es, Ps, Os = 0,
-         zs = 0,
-         hs = ss.constructor,
-         ps = hs.precision;
-       if (PP(ss) > 16) throw Error(IE + PP(ss));
-       if (!ss.s) return new hs(iE);
-       for (null == Cs ? (ZE = !1, Ps = ps) : Ps = Cs, Es = new hs(.03125); ss.abs().gte(.1);) ss = ss.times(Es), zs += 5;
-       for (Ps += Math.log(dE(2, zs)) / Math.LN10 * 2 + 5 | 0, ts = ks = os = new hs(iE), hs.precision = Ps;;) {
-         if (ks = xP(ks.times(ss), Ps), ts = ts.times(++Os), kP((Es = os.plus(oP(ks, ts, Ps))).d).slice(0, Ps) === kP(os.d).slice(0, Ps)) {
-           for (; zs--;) os = xP(os.times(os), Ps);
-           return hs.precision = ps, null == Cs ? (ZE = !0, xP(os, ps)) : os
-         }
-         os = Es
+       var Qb;
+       if (null === bb) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if (Kb(bb)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (Qb = bb.validation) || void 0 === Qb ? void 0 : Qb.ok) && (bb.validation.failedInGame || !bb.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === Lb) return {
+         kind: "none",
+         reason: "noCompiler"
+ ... (10 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L5887-L5893` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L144) · [Before (L5887-L5893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L5887-L5893)

```diff
-       for (var Cs = 7 * ss.e, ts = ss.d[0]; ts >= 10; ts /= 10) Cs++;
-       return Cs
-     }
- 
-     function OP(ss, Cs, ts) {
-       if (Cs > ss.LN10.sd()) throw ZE = !0, ts && (ss.precision = ts), Error(QE + "LN10 precision limit exceeded");
-       return xP(new ss(ss.LN10), Cs)
+       return !(0, Vb.h)(bb.manifest.apiVersion)
```

#### 19. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L5897-L5915` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L148) · [Before (L5897-L5915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L5897-L5915)

```diff
-       for (var Cs = ""; ss--;) Cs += "0";
-       return Cs
-     }
- 
-     function hP(ss, Cs) {
-       var ts, ks, os, Es, Ps, Os, zs, hs, ps, xs = 1,
-         Ds = ss,
-         qs = Ds.d,
-         fs = Ds.constructor,
-         Hs = fs.precision;
-       if (Ds.s < 1) throw Error(QE + (Ds.s ? "NaN" : "-Infinity"));
-       if (Ds.eq(iE)) return new fs(0);
-       if (null == Cs ? (ZE = !1, hs = Hs) : hs = Cs, Ds.eq(10)) return null == Cs && (ZE = !0), OP(fs, hs);
-       if (hs += 10, fs.precision = hs, ks = (ts = kP(qs)).charAt(0), Es = PP(Ds), !(Math.abs(Es) < 15e14)) return zs = OP(fs, hs + 2, Hs).times(Es + ""), Ds = hP(new fs(ks + "." + ts.slice(1)), hs - 10).plus(zs), fs.precision = Hs, null == Cs ? (ZE = !0, xP(Ds, Hs)) : Ds;
-       for (; ks < 7 && 1 != ks || 1 == ks && ts.charAt(1) > 3;) ks = (ts = kP((Ds = Ds.times(ss)).d)).charAt(0), xs++;
-       for (Es = PP(Ds), ks > 1 ? (Ds = new fs("0." + ts), Es++) : Ds = new fs(ks + "." + ts.slice(1)), Os = Ps = Ds = oP(Ds.minus(iE), Ds.plus(iE), hs), ps = xP(Ds.times(Ds), hs), os = 3;;) {
- ... (3 more removed lines; see GitHub link above)
+       return Fb ??= bb.o4((0, mb.shaderPackTextures)()), Fb
```

#### 20. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L5919-L5954` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L152-L153) · [Before (L5919-L5954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L5919-L5954)

```diff
-       var ts, ks, os;
-       for ((ts = Cs.indexOf(".")) > -1 && (Cs = Cs.replace(".", "")), (ks = Cs.search(/e/i)) > 0 ? (ts < 0 && (ts = ks), ts += +Cs.slice(ks + 1), Cs = Cs.substring(0, ks)) : ts < 0 && (ts = Cs.length), ks = 0; 48 === Cs.charCodeAt(ks);) ++ks;
-       for (os = Cs.length; 48 === Cs.charCodeAt(os - 1);) --os;
-       if (Cs = Cs.slice(ks, os)) {
-         if (os -= ks, ts = ts - ks - 1, ss.e = YE(ts / 7), ss.d = [], ks = (ts + 1) % 7, ts < 0 && (ks += 7), ks < os) {
-           for (ks && ss.d.push(+Cs.slice(0, ks)), os -= 7; ks < os;) ss.d.push(+Cs.slice(ks, ks += 7));
-           ks = 7 - (Cs = Cs.slice(ks)).length
-         } else ks -= os;
-         for (; ks--;) Cs += "0";
-         if (ss.d.push(+Cs), ZE && (ss.e > jE || ss.e < -jE)) throw Error(IE + ts)
-       } else ss.s = 0, ss.e = 0, ss.d = [0];
-       return ss
-     }
- 
-     function xP(ss, Cs, ts) {
-       var ks, os, Es, Ps, Os, zs, hs, ps, xs = ss.d;
- ... (20 more removed lines; see GitHub link above)
+       var Qb;
+       return (null === (Qb = bb.validation) || void 0 === Qb ? void 0 : Qb.headerVersion) !== pb(Lb)
```

#### 21. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L5957-L5981` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L156-L159) · [Before (L5957-L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L5957-L5981)

```diff
-     function DP(ss, Cs) {
-       var ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds = ss.constructor,
-         qs = Ds.precision;
-       if (!ss.s || !Cs.s) return Cs.s ? Cs.s = -Cs.s : Cs = new Ds(ss), ZE ? xP(Cs, qs) : Cs;
-       if (zs = ss.d, xs = Cs.d, ks = Cs.e, hs = ss.e, zs = zs.slice(), Ps = hs - ks) {
-         for ((ps = Ps < 0) ? (ts = zs, Ps = -Ps, Os = xs.length) : (ts = xs, ks = hs, Os = zs.length), Ps > (os = Math.max(Math.ceil(qs / 7), Os) + 2) && (Ps = os, ts.length = 1), ts.reverse(), os = Ps; os--;) ts.push(0);
-         ts.reverse()
-       } else {
-         for ((ps = (os = zs.length) < (Os = xs.length)) && (Os = os), os = 0; os < Os; os++)
-           if (zs[os] != xs[os]) {
-             ps = zs[os] < xs[os];
-             break
-           } Ps = 0
-       }
-       for (ps && (ts = zs, zs = xs, xs = ts, Cs.s = -Cs.s), Os = zs.length, os = xs.length - Os; os > 0; --os) zs[Os++] = 0;
-       for (os = xs.length; os > Ps;) {
- ... (9 more removed lines; see GitHub link above)
+     function ob(bb) {
+       return Tb((async () => {
+         Ib(await (0, fb.f)(!0), bb)
+       }))
```

#### 22. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L5984-L5988` → after: `L162-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L162-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L162-L165) · [Before (L5984-L5988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L5984-L5988)

```diff
-     function qP(ss, Cs, ts) {
-       var ks, os = PP(ss),
-         Es = kP(ss.d),
-         Ps = Es.length;
-       return Cs ? (ts && (ks = ts - Ps) > 0 ? Es = Es.charAt(0) + "." + Es.slice(1) + zP(ks) : Ps > 1 && (Es = Es.charAt(0) + "." + Es.slice(1)), Es = Es + (os < 0 ? "e" : "e+") + os) : os < 0 ? (Es = "0." + zP(-os - 1) + Es, ts && (ks = ts - Ps) > 0 && (Es += zP(ks))) : os >= Ps … [truncated]
+     function jb() {
+       return Tb((async () => {
+         Hb.j.removeItem(Sb.e)
+       }))
```

#### 23. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L5992-L6006` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/167.js#L169) · [Before (L5992-L6006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/167.js#L5992-L6006)

```diff
-       if (ss.length > Cs) return ss.length = Cs, !0
-     }
- 
-     function HP(ss) {
-       if (!ss || "object" !== typeof ss) throw Error(QE + "Object expected");
-       var Cs, ts, ks, os = ["precision", 1, rE, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-       for (Cs = 0; Cs < os.length; Cs += 3)
-         if (void 0 !== (ks = ss[ts = os[Cs]])) {
-           if (!(YE(ks) === ks && ks >= os[Cs + 1] && ks <= os[Cs + 2])) throw Error(JE + ts + ": " + ks);
-           this[ts] = ks
-         } if (void 0 !== (ks = ss[ts = "LN10"])) {
-         if (ks != Math.LN10) throw Error(JE + ts + ": " + ks);
-         this[ts] = new this(ks)
-       }
-       return this
+       null !== bb && Jb(bb, Lb) && !(0, rb.shaderPackPresetTestStopsForcing)(bb) ? Hb.j.setItem(Sb.e, !0) : Hb.j.removeItem(Sb.e)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/168.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/168.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf)

#### 1. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/168.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/168.js#L4-L7)

```diff
-   8655: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       BloxdMsnAccountSdk: () => xs,
-       MsnSdkAdaptor: () => Hs
+   8703: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       encodeBinaryMessageWithMetricsCookies: () => Vb
```

#### 2. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L9-L184` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/168.js#L8) · [Before (L9-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/168.js#L9-L184)

```diff
-     var ks = ts(1614),
-       os = ts(1407),
-       Es = ts(5424),
-       Ps = ts(707),
-       Os = ts(2070);
-     const zs = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let hs = null;
- 
-     function ps() {
-       return hs ??= async function() {
-         await (0, os.d)(zs, {}, !1);
-         for (let ss = 0; ss < 50 && !window.$msstart; ss++) await (0, Ps.S)(100)
-       }(), hs
-     }
-     class xs {
-       constructor() {}
- ... (160 more removed lines; see GitHub link above)
+     var Yb = Qb(3067);
```

#### 3. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L187-L209` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/168.js#L11) · [Before (L187-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/168.js#L187-L209)

```diff
-       let Cs, ts;
-       switch (ss.placement) {
-         case "top":
-           Cs = (window.innerWidth - ss.width) / 2, ts = Ds;
-           break;
-         case "right":
-           Cs = window.innerWidth - ss.width - Ds, ts = window.innerHeight / 2 - ss.height / 2 - 10;
-           break;
-         case "left":
-           Cs = Ds, ts = window.innerHeight / 2 - ss.height / 2 - 10
-       }
-       return {
-         x1: Cs,
-         y1: ts,
-         x2: Cs + ss.width,
-         y2: ts + ss.height
- ... (7 more removed lines; see GitHub link above)
+       return Yb.p.toBuffer(bb)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/169.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/169.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2)

#### 1. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/169.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/169.js#L4)

```diff
-   8657: (ss, Cs, ts) => {
+   8724: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/169.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/169.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => Es
+       BloxdDiscordSDK: () => kb,
+       DiscordLoginCancelledError: () => Tb,
+       discordPopupTimeoutMs: () => Gb
```

#### 3. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L8-L12` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/169.js#L10-L24) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/169.js#L8-L12)

```diff
-     var ks = ts(1614),
-       os = ts(1407);
-     class Es extends ks.e {
-       constructor(ss) {
-         super(), this.setOnEndCb = ss, this.name = "gamedistribution"
+     var Yb = Qb(725),
+       Vb = Qb(427),
+       Hb = Qb(1403),
+       Sb = Qb(1420),
+       rb = Qb.n(Sb),
+       fb = Qb(1484),
+       mb = Qb(40),
+       Ab = Qb(745),
+       Fb = Qb(2304),
+       wb = Qb(1694),
+       Xb = Qb(1489);
+     const Gb = 6e5;
+     class Tb extends Error {
+       constructor() {
+         super(...arguments), this.name = Hb.discordLoginCancelledErrorName
```

#### 4. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L14-L52` → after: `L26-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/169.js#L26-L36) · [Before (L14-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/169.js#L14-L52)

```diff
-       static async setup() {
-         let ss;
-         let Cs;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: ts => {
-             const ks = () => {
-               Cs && (window.adCompleteSoResume(), Cs = !1), ss && (ss(), ss = null)
-             };
-             switch (ts.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), Cs = !1, ss ? (ss(), ss = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
- ... (23 more removed lines; see GitHub link above)
+     }
+     class kb {
+       constructor() {
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         const bb = new URL(this.discordRedirectUrl).origin;
+         window.addEventListener("message", (Lb => {
+           var Qb;
+           if (Lb.origin !== bb || "oauth_authentication_discord" !== (null === (Qb = Lb.data) || void 0 === Qb ? void 0 : Qb.type)) return;
+           if ("string" !== typeof Lb.data.code || !Lb.data.code) return void this.failPopup(new Tb("Discord authentication was cancelled on Discord"));
+           const Yb = this.popupWindowPromiseResolve;
+           this.resetPopupState(), null === Yb || void 0 === Yb || Yb(Lb.data.code)
```

#### 5. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L55-L56` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/169.js#L39-L40) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/169.js#L55-L56)

```diff
-       playVideoAd(ss, Cs) {
-         this.setOnEndCb(ss), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L58-L59` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/169.js#L42-L45) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/169.js#L58-L59)

```diff
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
+       failPopup(bb) {
+         var Lb;
+         const Qb = this.popupWindowPromiseReject;
+         null === (Lb = this.popupWindow) || void 0 === Lb || Lb.close(), this.resetPopupState(), null === Qb || void 0 === Qb || Qb(bb)
```

#### 7. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L61-L64` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/169.js#L47-L49) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/169.js#L61-L64)

```diff
-       renderBanner(ss) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(ss.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, ss.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: ss.divId
-         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((ss => console.info(ss)))) : console.error("window.gdsdk.AdType.Display is undefined")
+       openDiscordOAuthWindow() {
+         const bb = Xb.b.discordClientID;
+         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${bb}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/170.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/170.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251)

#### 1. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/170.js#L4-L23) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/170.js#L4)

```diff
-   8659: (ss, Cs, ts) => {
+   8732: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb,
+       d: () => rb
+     });
+     var Yb = Qb(111);
+     const Vb = "AW-16469618203",
+       Hb = !(0, Yb.isMobileApp)();
+ 
+     function Sb() {
+       Hb && window.gtag("config", Vb)
+     }
+ 
+     function rb() {
+       Hb && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${Vb}/ipUBCJKWoJUZEJvcqa09`
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L6` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/170.js#L25) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/170.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => Es
+       BloxdFirebaseSdk: () => Xb
```

#### 3. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L8-L25` → after: `L27-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L27-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/170.js#L27-L45) · [Before (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/170.js#L8-L25)

```diff
-     var ks = ts(1614),
-       os = ts(1407);
-     class Es extends ks.e {
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const ss = document.getElementsByClassName("ads-popup");
-         for (const Cs of ss) Cs instanceof HTMLElement && (Cs.style.position = "fixed")
-       }
-       doAdBreakComplete() {
- ... (2 more removed lines; see GitHub link above)
+     var Yb = Qb(1464),
+       Vb = Qb(5003),
+       Hb = Qb(8732),
+       Sb = Qb(116),
+       rb = Qb(111),
+       fb = Qb(2113),
+       mb = Qb(2588);
+     const Ab = {
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
+     };
+     var Fb = Qb(2219),
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L40-L42` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/170.js#L48-L50) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/170.js#L40-L42)

```diff
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
+           return await Xb.setupInternal()
+         } catch (bb) {
+           return console.error("Failed to setup Firebase SDK:", bb), null
```

#### 5. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L45-L50` → after: `L53-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L53-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/170.js#L53-L120) · [Before (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/170.js#L45-L50)

```diff
-       onGameplayStop() {}
-       onGameEntered() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
+       static async setupInternal() {
+         const bb = await Promise.all([Qb.e(337), Qb.e(336)]).then((() => Qb(44693))),
+           Lb = await Promise.all([Qb.e(337), Qb.e(338)]).then((() => Qb(44720))),
+           Gb = await Promise.all([Qb.e(337), Qb.e(339)]).then((() => Qb(44728))),
+           Tb = bb.initializeApp({
+             ...Ab,
+             measurementId: Vb.bloxdGa4MeasurementId
+           });
+         (0, Vb.setUpGtag)(), window.gtag("config", Vb.bloxdGa4MeasurementId), (0, Vb.markBloxdGa4Configured)(), (0, Hb.c)();
+         const kb = Lb.getAnalytics(Tb),
+           ib = {
+             portal: Sb.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         Lb.setUserProperties(kb, ib);
+         const ab = Gb.initializeAuth(Tb, {
+ ... (52 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/171.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/171.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d)

#### 1. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/171.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/171.js#L4)

```diff
-   8664: (ss, Cs, ts) => {
+   8738: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/171.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/171.js#L6)

```diff
-       AdMobSdkAdaptor: () => ns
+       BloxdDiscordActivitySdk: () => zb
```

#### 3. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L8-L26` → after: `L8-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L8-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/171.js#L8-L346) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/171.js#L8-L26)

```diff
-     var ks = ts(1614),
-       os = ts(12),
-       Es = ts(2030),
-       Ps = ts(2057),
-       Os = ts(818),
-       zs = ts(1808),
-       hs = ts(1815),
-       ps = ts(1813);
- 
-     function xs(ss, Cs, ts) {
-       try {
-         (0, hs.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: ss,
-           durationMs: (0, ps.b)(Cs, Os.Z),
-           ...void 0 !== ts && {
- ... (3 more removed lines; see GitHub link above)
+     var Yb = Qb(8743),
+       Vb = Qb(427),
+       Hb = Qb(745),
+       Sb = Qb(2169),
+       rb = Qb(1676),
+       fb = Qb(23),
+       mb = Qb(1489),
+       Ab = Qb(127),
+       Fb = Qb(1477),
+       wb = Qb(1518),
+       Xb = Qb(3769);
+     const Gb = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+         Escape: "Escaping",
+         Parkour: "Parkouring",
+ ... (323 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L28-L49` → after: `L348-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L348-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/171.js#L348-L379) · [Before (L28-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/171.js#L28-L49)

```diff
-       } catch (ks) {
-         console.error("App ad milestones failed:", ks)
-       }
-     }
-     const Ds = new Set(["busy", "unsupported", "notInApp"]);
-     const qs = [];
-     let fs = !1;
- 
-     function Hs(ss) {
-       const Cs = qs.find((Cs => Cs.requestName === ss));
-       void 0 === Cs || Cs.opened || (Cs.opened = !0, xs("app_ad_opened", performance.now() - Cs.requestedAtMs))
-     }
- 
-     function Ts(ss, Cs, ts, ks, os) {
-       const Os = performance.now();
-       queueMicrotask((() => {
- ... (6 more removed lines; see GitHub link above)
+       }
+       getDiscordContextFromGuildId(bb) {
+         const Lb = this.guildNameCache[bb];
+         return (0, Hb.I)(Lb) ? null : Vb.h.from({
+           type: Vb.d.GUILD,
+           guildId: bb,
+           guildName: Lb
+         })
+       }
+       async getCurrentDiscordContext() {
+         const {
+           channelId: bb,
+           guildId: Lb
+         } = this.getCurrentChannelAndGuild();
+         return null !== Lb ? this.getDiscordContextFromGuildId(Lb) : null !== bb ? this.getDiscordContextFromChannelId(bb) : null
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L51-L182` → after: `L381-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L381-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/171.js#L381-L387) · [Before (L51-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/171.js#L51-L182)

```diff
-           qs.push(zs);
-           let hs = !1;
-           const ps = () => {
-             !hs && document.hidden && (hs = !0, xs("app_ad_hidden_proxy", performance.now() - ts))
-           };
-           document.addEventListener("visibilitychange", ps);
-           let Ts = "error";
-           ks.then((ss => {
-             Ts = Os(ss), Ms(zs, ps)
-           }), (ss => {
-             Ts = function(ss) {
-               return ss instanceof Ps.e ? "timeout" === ss.code ? "timeout" : Ds.has(ss.code) ? "refused" : "error" : "error"
-             }(ss), Ms(zs, ps)
-           })), os.finally((() => {
-             xs("app_ad_closed", performance.now() - ts, Ts)
-           }))
- ... (116 more removed lines; see GitHub link above)
+         fb.c.set({
+           notchSize: {
+             top: Lb("top", window.innerHeight),
+             right: Math.max(Lb("right", window.innerWidth), 7),
+             bottom: 0,
+             left: Lb("left", window.innerWidth)
+           }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/172.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/172.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413)

#### 1. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/172.js#L4-L11) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/172.js#L4)

```diff
-   8667: (ss, Cs, ts) => {
+   8743: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => IH,
+       f: () => RQ,
+       g: () => TS,
+       k: () => ZQ
+     });
+     var Yb = {};
```

#### 2. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L6` → after: `L13-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L13-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/172.js#L13-L32) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/172.js#L6)

```diff
-       AdinPlaySdkAdaptor: () => ps
+       c: () => BY,
+       f: () => CY,
+       d: () => tY,
+       j: () => JY,
+       n: () => gY,
+       o: () => mV,
+       s: () => MY,
+       q: () => oY,
+       u: () => wV,
+       x: () => YV,
+       B: () => FV,
+       F: () => eY,
+       I: () => KY,
+       L: () => HV,
+       N: () => fV,
+       O: () => AV,
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L8-L12` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/172.js#L34) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/172.js#L8-L12)

```diff
-     var ks = ts(1614),
-       os = ts(1407),
-       Es = ts(836),
-       Ps = ts(4686),
-       Os = ts(4692);
+     var Vb = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};
```

#### 4. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L15-L27` → after: `L37-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L37-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/172.js#L37-L141) · [Before (L15-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/172.js#L15-L27)

```diff
-       let Cs = 0;
-       ss("addEventListener", 2, ((ss, ts) => {
-         if (!ts) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
-         !1 === ss.gdprApplies && (0, Ps.noteNoGdprChoiceComing)();
-         const ks = function(ss) {
-           const Cs = "useractioncomplete" === ss.eventStatus || "tcloaded" === ss.eventStatus && !!ss.tcString;
-           return ss.gdprApplies && Cs ? Os.c.every((Cs => !0 === ss.purpose.consents[Cs])) : null
-         }(ss);
-         if (null === ks) return;
-         const os = ++Cs;
-         if (!ks) return void(0, Ps.updateAnalyticsConsent)(!1);
-         const Es = window.__tcfapi;
-         Es ? Es("getNonIABVendorConsents", 2, ((ss, ts) => {
+       return bb && bb.__esModule && Object.prototype.hasOwnProperty.call(bb, "default") ? bb.default : bb
+     }
+     var Sb, rb = {
+       exports: {}
+     };
+     var fb, mb, Ab = (Sb || (Sb = 1, function(bb) {
+         var Lb = Object.prototype.hasOwnProperty,
+           Qb = "~";
+ 
+         function Yb() {}
+ 
+         function Vb(bb, Lb, Qb) {
+           this.AF = bb, this.context = Lb, this.once = Qb || !1
+         }
+ 
+         function Hb(bb, Lb, Yb, Hb, Sb) {
+ ... (89 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L29-L31` → after: `L143-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L143-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/172.js#L143-L372) · [Before (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/172.js#L29-L31)

```diff
-           os === Cs && (0, Ps.updateAnalyticsConsent)(ts && !0 === (null === (ks = ss.nonIabVendorConsents) || void 0 === ks ? void 0 : ks[5]))
-         })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
-       }))
+           return bb ? (Lb = Qb ? Qb + bb : bb, this._events[Lb] && Sb(this, Lb)) : (this._events = new Yb, this._eventsCount = 0), this
+         }, rb.prototype.off = rb.prototype.removeListener, rb.prototype.addListener = rb.prototype.on, rb.prefixed = Qb, rb.EventEmitter = rb, bb.exports = rb
+       }(rb)), rb.exports),
+       Fb = Hb(Ab);
+     ! function(bb) {
+       bb.assertEqual = bb => bb, bb.assertIs = function(bb) {}, bb.assertNever = function(bb) {
+         throw new Error
+       }, bb.arrayToEnum = bb => {
+         const Lb = {};
+         for (const Qb of bb) Lb[Qb] = Qb;
+         return Lb
+       }, bb.getValidEnumValues = Lb => {
+         const Qb = bb.objectKeys(Lb).filter((bb => "number" !== typeof Lb[Lb[bb]])),
+           Yb = {};
+         for (const bb of Qb) Yb[bb] = Lb[bb];
+         return bb.objectValues(Yb)
+ ... (214 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L33-L34` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/172.js#L374) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/172.js#L33-L34)

```diff
-     const hs = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
-     class ps extends ks.e {
+     class sb {
```

#### 7. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L36-L63` → after: `L376-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L376-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/172.js#L376-L379) · [Before (L36-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/172.js#L36-L63)

```diff
-         super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = hs
-       }
-       static async setup() {
-         return (0, Es.canonicaliseZonesWhenIdle)(hs), (0, Ps.setUpGtag)({
-             tcfCmp: !0
-           }), await (0, os.d)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
-           function() {
-             if (window.__tcfapi) return void zs(window.__tcfapi);
-             let ss = 0;
-             const Cs = window.setInterval((() => {
-               ss++;
-               const ts = window.__tcfapi;
-               ts ? (window.clearInterval(Cs), zs(ts)) : ss >= 150 && window.clearInterval(Cs)
-             }), 200)
-           }(), new ps
-       }
- ... (12 more removed lines; see GitHub link above)
+         this.value = "valid"
+       }
+       hG() {
+         "valid" === this.value && (this.value = "hG")
```

#### 8. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L65-L68` → after: `L381-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L381-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/172.js#L381-L402) · [Before (L65-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/172.js#L65-L68)

```diff
-       playVideoAd(ss, Cs) {
-         "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (Cs ? ` (alias: ${Cs})` : "")), window.aiptag.cmd.player.push((function() {
-           window.aiptag.adplayer.startPreRoll({
-             alias: Cs
+       abort() {
+         "aborted" !== this.value && (this.value = "aborted")
+       }
+       static mergeArray(bb, Lb) {
+         const Qb = [];
+         for (const Yb of Lb) {
+           if ("aborted" === Yb.status) return xb;
+           "hG" === Yb.status && bb.hG(), Qb.push(Yb.value)
+         }
+         return {
+           status: bb.value,
+           value: Qb
+         }
+       }
+       static async mergeObjectAsync(bb, Lb) {
+         const Qb = [];
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L70` → after: `L404-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L404-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/172.js#L404-L1136) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/172.js#L70)

```diff
-         })), window.adStartSoPause(ss)) : (ss(), console.error("AIP ad lib not loaded, no ad playing"))
+         }
+         return sb.mergeObjectSync(bb, Qb)
+       }
+       static mergeObjectSync(bb, Lb) {
+         const Qb = {};
+         for (const Yb of Lb) {
+           const {
+             key: Lb,
+             value: Vb
+           } = Yb;
+           if ("aborted" === Lb.status) return xb;
+           if ("aborted" === Vb.status) return xb;
+           "hG" === Lb.status && bb.hG(), "hG" === Vb.status && bb.hG(), "__proto__" === Lb.value || "undefined" === typeof Vb.value && !Yb.alwaysSet || (Qb[Lb.value] = Vb.value)
+         }
+         return {
+           status: bb.value,
+ ... (717 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L72-L73` → after: `L1138-L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1138-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/172.js#L1138-L1609) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/172.js#L72-L73)

```diff
-       willRequestBanner() {
-         return "undefined" !== typeof window.aiptag.adplayer
+     }
+ 
+     function YL(bb, Lb) {
+       const Qb = (bb.toString().split(".")[1] || "").length,
+         Yb = (Lb.toString().split(".")[1] || "").length,
+         Vb = Qb > Yb ? Qb : Yb;
+       return parseInt(bb.toFixed(Vb).replace(".", "")) % parseInt(Lb.toFixed(Vb).replace(".", "")) / Math.pow(10, Vb)
+     }
+     QL.create = bb => {
+       var Lb;
+       return new QL({
+         checks: [],
+         typeName: UL.ZodString,
+         coerce: null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.coerce) && void 0 !== Lb && Lb,
+         ...Bb(bb)
+       })
+ ... (456 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L75-L76` → after: `L1611-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1611-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/172.js#L1611-L1663) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/172.js#L75-L76)

```diff
-       renderBanner(ss) {
-         if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
+       _parse(bb) {
+         return Pb(bb.data)
+       }
+     }
+     FL.create = bb => new FL({
+       typeName: UL.ZodAny,
+       ...Bb(bb)
+     });
+     class wL extends hb {
+       constructor() {
+         super(...arguments), this._unknown = !0
+       }
+       _parse(bb) {
+         return Pb(bb.data)
+       }
+     }
+ ... (37 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L78-L84` → after: `L1665-L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1665-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/172.js#L1665-L1891) · [Before (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/172.js#L78-L84)

```diff
-           divId: Cs,
-           alias: ts
-         } = ss;
-         window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.display({
-             adUnitName: Cs,
-             alias: ts
+           ctx: Lb,
+           status: Qb
+         } = this._processInputParams(bb), Yb = this._def;
+         if (Lb.parsedType !== wb.array) return Nb(Lb, {
+           code: Gb.invalid_type,
+           expected: wb.array,
+           received: Lb.parsedType
+         }), xb;
+         if (null !== Yb.exactLength) {
+           const bb = Lb.data.length > Yb.exactLength.value,
+             Vb = Lb.data.length < Yb.exactLength.value;
+           (bb || Vb) && (Nb(Lb, {
+             code: bb ? Gb.too_big : Gb.too_small,
+             minimum: Vb ? Yb.exactLength.value : void 0,
+             maximum: bb ? Yb.exactLength.value : void 0,
+             type: "array",
+ ... (211 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L86` → after: `L1893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/172.js#L1893) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/172.js#L86)

```diff
-         })), console.log("AD: Requested aip banner", document.getElementById(ss.divId), ts ? `(alias: ${ts})` : "")
+         })
```

#### 14. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L88-L91` → after: `L1895-L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1895-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/172.js#L1895-L1904) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/172.js#L88-L91)

```diff
-       clearBanner(ss) {
-         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.destroy(ss.divId)
-         })), console.log(`AD: Clearing aip banner ad ${ss.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
+       merge(bb) {
+         return new iL({
+           unknownKeys: bb._def.unknownKeys,
+           catchall: bb._def.catchall,
+           shape: () => ({
+             ...this._def.shape(),
+             ...bb._def.shape()
+           }),
+           typeName: UL.ZodObject
+         })
```

#### 15. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L93-L96` → after: `L1906-L1909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1906-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/172.js#L1906-L1909) · [Before (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/172.js#L93-L96)

```diff
-       setBannerAutoRefreshEnabled(ss, Cs) {
-         window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.setAutoRefresh(ss.divId, Cs)
-         }))
+       setKey(bb, Lb) {
+         return this.augment({
+           [bb]: Lb
+         })
```

#### 16. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L98-L103` → after: `L1911-L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1911-L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/172.js#L1911-L1963) · [Before (L98-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/172.js#L98-L103)

```diff
-       newPageSession() {
-         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
-           window.__VM.push((function(ss, Cs) {
-             Cs.Instances.pageManager.newPageSession(!1)
-           }))
-         }))
+       catchall(bb) {
+         return new iL({
+           ...this._def,
+           catchall: bb
+         })
+       }
+       wX(bb) {
+         const Lb = {};
+         return fb.objectKeys(bb).forEach((Qb => {
+           bb[Qb] && this.shape[Qb] && (Lb[Qb] = this.shape[Qb])
+         })), new iL({
+           ...this._def,
+           shape: () => Lb
+         })
+       }
+       omit(bb) {
+ ... (37 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/173.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/173.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e)

#### 1. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/173.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/173.js#L4)

```diff
-   8673: (ss, Cs, ts) => {
+   8751: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/173.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/173.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => Es
+       BloxdMsnAccountSdk: () => Fb,
+       MsnSdkAdaptor: () => Tb
```

#### 3. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L8-L9` → after: `L9-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L9-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/173.js#L9-L102) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/173.js#L8-L9)

```diff
-     var ks = ts(1614),
-       os = ts(1407);
+     var Yb = Qb(1669),
+       Vb = Qb(1452),
+       Hb = Qb(5567),
+       Sb = Qb(745),
+       rb = Qb(2161);
+     const fb = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let mb = null;
+ 
+     function Ab() {
+       return mb ??= async function() {
+         await (0, Vb.b)(fb, {}, !1);
+         for (let bb = 0; bb < 50 && !window.$msstart; bb++) await (0, Sb.S)(100)
+       }(), mb
+     }
+     class Fb {
+       constructor() {}
+ ... (78 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L12` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/173.js#L105) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/173.js#L12)

```diff
-         super(), this.name = "adsense"
+         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
```

#### 5. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L15-L21` → after: `L108-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L108-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/173.js#L108-L147) · [Before (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/173.js#L15-L21)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(ss) {
-           window.adsbygoogle.push(ss)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
+         return await Ab(), new Tb
+       }
+       playVideoAd(bb, Lb) {
+         this.playVideoOrRewarded("video", bb, bb)
+       }
+       playRewarded(bb, Lb) {
+         this.playVideoOrRewarded("rewarded", bb, Lb)
+       }
+       canShowBloxdAd(bb) {
+         for (const Lb in Gb)
+           if (bb.adId in Gb[Lb]) return !1;
+         return !0
+       }
+       async renderBanner(bb) {
+         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Hb.c)(bb)}: msn placement is already showing so not requesting`);
+         const Lb = Gb[bb.adType][bb.adId];
+ ... (24 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L23-L50` → after: `L149-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L149-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/173.js#L149-L209) · [Before (L23-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/173.js#L23-L50)

```diff
-         }), await (0, os.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new Es
-       }
-       playVideoAd(ss, Cs) {
-         console.log("playPreroll requested");
-         let ts = !1;
-         const ks = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), ts = !0, ss()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === Cs ? "start" : "next",
-           name: Cs,
-           beforeAd: () => {
- ... (12 more removed lines; see GitHub link above)
+         } else console.warn(`AD ${(0,Hb.c)(bb)}: couldn't find an msn unit that fit screen size`)
+       }
+       async clearBanner(bb) {
+         null !== this.currentlyShowingBannerPlacement && (0, Hb.c)(bb) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Hb.c)(bb)}: Attempting to clear msn banner ads for banner`, bb), await this.clearAllBannerAds())
+       }
+       async clearAllBannerAds() {
+         try {
+           if (this.isCurrentlyClearingAllBanners) return;
+           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
+         } catch (bb) {
+           console.log("AD: Error while clearing all msn banner ads", bb)
+         } finally {
+           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+         }
+       }
+       playVideoOrRewarded(bb, Lb, Qb) {
+ ... (45 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/174.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/174.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045)

#### 1. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/174.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/174.js#L4)

```diff
-   8677: (ss, Cs, ts) => {
+   8760: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/174.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/174.js#L6)

```diff
-       AditudeSdkAdaptor: () => Ps
+       GameDistributionSdkAdaptor: () => Hb
```

#### 3. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L8-L13` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/174.js#L8-L9) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/174.js#L8-L13)

```diff
-     var ks = ts(1614),
-       os = ts(1407);
-     const Es = {
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
-     };
+     var Yb = Qb(1669),
+       Vb = Qb(1452);
```

#### 4. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L15-L16` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/174.js#L11-L12) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/174.js#L15-L16)

```diff
-       constructor() {
-         super(), this.name = "aditude"
+       constructor(bb) {
+         super(), this.setOnEndCb = bb, this.name = "gamedistribution"
```

#### 5. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L19-L21` → after: `L15-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L15-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/174.js#L15-L53) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/174.js#L19-L21)

```diff
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, os.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Ps
+         let bb;
+         let Lb;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: Qb => {
+             const Yb = () => {
+               Lb && (window.adCompleteSoResume(), Lb = !1), bb && (bb(), bb = null)
+             };
+             switch (Qb.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), Lb = !1, bb ? (bb(), bb = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
+                   preventMovement: !0
+                 }), Lb = !0;
+ ... (23 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L24` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/174.js#L56) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/174.js#L24)

```diff
-         this.playVideoOrRewarded("video", ss, ss)
+         this.setOnEndCb(bb), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 7. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L26-L27` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/174.js#L58-L59) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/174.js#L26-L27)

```diff
-       playRewarded(ss, Cs) {
-         this.playVideoOrRewarded("rewarded", ss, Cs)
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
```

#### 8. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L30-L78` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/174.js#L62-L64) · [Before (L30-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/174.js#L30-L78)

```diff
-         const Cs = this.getBaseDivId(ss.adId, ss.width, ss.height);
-         window.tude.cmd.push((function() {
-           window.tude.refreshAdsViaDivMappings([{
-             divId: ss.divId,
-             baseDivId: Cs
-           }])
-         }))
-       }
-       getBaseDivId(ss, Cs, ts) {
-         return `pb-slot-bloxdio-${Cs}-${ts}${ss>1?`-${ss}`:""}`
-       }
-       playVideoOrRewarded(ss, Cs, ts) {
-         var ks;
-         let os = !1;
-         const Ps = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", os = !0
- ... (33 more removed lines; see GitHub link above)
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(bb.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, bb.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: bb.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((bb => console.info(bb)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/175.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/175.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9)

#### 1. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L5-L2986` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/175.js#L4-L54) · [Before (L5-L2986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/175.js#L5-L2986)

```diff
-   8710: (ss, Cs, ts) => {
-     var ks = ts(8712);
-     Cs.b = {
-       prefix: ks.prefix,
-       iconName: ks.iconName,
-       icon: [ks.width, ks.height, ks.aliases, ks.unicode, ks.svgPathData]
-     }, Cs.e = Cs.b, ks.prefix, ks.iconName, ks.width, ks.height, ks.aliases, ks.unicode, ks.svgPathData, ks.aliases
-   },
-   8718: (ss, Cs) => {
-     var ts = "alarm-clock",
-       ks = [9200],
-       os = "f34e",
-       Es = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     Cs.c = {
-       prefix: "fas",
-       iconName: ts,
- ... (2966 more removed lines; see GitHub link above)
+   8764: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       CoolMathGamesSdkAdaptor: () => Hb
+     });
+     var Yb = Qb(1669),
+       Vb = Qb(1452);
+     class Hb extends Yb.e {
+       constructor() {
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+       }
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+ ... (35 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/176.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/176.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c)

#### 1. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/176.js#L4-L6) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/176.js#L4-L28)

```diff
-   10318: (ss, Cs) => {
-     var ts = "youtube",
-       ks = [61802],
-       os = "f167",
-       Es = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     Cs.c = {
-       prefix: "fab",
-       iconName: ts,
-       icon: [576, 512, ks, os, Es]
-     }, Cs.g = Cs.c
-   },
-   38928: (ss, Cs) => {
-     var ts = "anchor",
-       ks = [9875],
-       os = "f13d",
-       Es = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
- ... (9 more removed lines; see GitHub link above)
+   8768: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       AdMobSdkAdaptor: () => Pb
```

#### 2. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L30-L281` → after: `L8-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L8-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/176.js#L8-L196) · [Before (L30-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/176.js#L30-L281)

```diff
-     var ts = "bolt",
-       ks = [9889, "zap"],
-       os = "f0e7",
-       Es = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     Cs.definition = {
-       prefix: "fas",
-       iconName: ts,
-       icon: [448, 512, ks, os, Es]
-     }, Cs.faBolt = Cs.definition, Cs.prefix = "fas", Cs.iconName = ts, Cs.width = 448, Cs.height = 512, Cs.ligatures = ks, Cs.unicode = os, Cs.svgPathData = Es, Cs.aliases = ks
-   },
-   8952: (ss, Cs) => {
-     var ts = "circle",
-       ks = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       os = "f111",
-       Es = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     Cs.d = {
- ... (236 more removed lines; see GitHub link above)
+     var Yb = Qb(1669),
+       Vb = Qb(23),
+       Hb = Qb(6271),
+       Sb = Qb(2113),
+       rb = Qb(2151),
+       fb = Qb(885),
+       mb = Qb(1854),
+       Ab = Qb(1862),
+       Fb = Qb(1858);
+ 
+     function wb(bb, Lb, Qb) {
+       try {
+         (0, Ab.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: bb,
+           durationMs: (0, Fb.b)(Lb, fb.R),
+ ... (173 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/177.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/177.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046)

#### 1. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L5-L18` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/177.js#L4-L6) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/177.js#L5-L18)

```diff
-   38928: (ss, Cs) => {
-     var ts = "anchor",
-       ks = [9875],
-       os = "f13d",
-       Es = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     Cs.b = {
-       prefix: "fas",
-       iconName: ts,
-       icon: [576, 512, ks, os, Es]
-     }, Cs.d = Cs.b
-   },
-   8860: (ss, Cs) => {
-     Object.defineProperty(Cs, "__esModule", {
-       value: !0
+   8774: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       AdsenseForGamesSdkAdaptor: () => Hb
```

#### 2. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L20-L200` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/177.js#L8-L12) · [Before (L20-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/177.js#L20-L200)

```diff
-     var ts = "bolt",
-       ks = [9889, "zap"],
-       os = "f0e7",
-       Es = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     Cs.definition = {
-       prefix: "fas",
-       iconName: ts,
-       icon: [448, 512, ks, os, Es]
-     }, Cs.faBolt = Cs.definition, Cs.prefix = "fas", Cs.iconName = ts, Cs.width = 448, Cs.height = 512, Cs.ligatures = ks, Cs.unicode = os, Cs.svgPathData = Es, Cs.aliases = ks
-   },
-   8952: (ss, Cs) => {
-     var ts = "circle",
-       ks = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       os = "f111",
-       Es = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     Cs.d = {
- ... (165 more removed lines; see GitHub link above)
+     var Yb = Qb(1669),
+       Vb = Qb(1452);
+     class Hb extends Yb.e {
+       constructor() {
+         super(), this.name = "adsense"
```

#### 3. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L202-L204` → after: `L14-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L14-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/177.js#L14-L50) · [Before (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/177.js#L202-L204)

```diff
-       if ("number" === typeof ss) return Ps[ss];
-       var ts, Es = String(ss);
-       return (ts = ks[Es.toLowerCase()]) ? ts : (ts = os[Es.toLowerCase()]) || (1 === Es.length ? Es.charCodeAt(0) : void 0)
+       static async setup() {
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(bb) {
+           window.adsbygoogle.push(bb)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
+           }
+         }), await (0, Vb.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+           "data-ad-client": "ca-pub-5991928098122027",
+           "data-ad-frequency-hint": "120s",
+           type: "text/javascript"
+         }), console.log("Loaded adsense for games"), new Hb
+       }
+       playVideoAd(bb, Lb) {
+ ... (21 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/178.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/178.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2)

#### 1. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L4-L87` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/178.js#L4-L6) · [Before (L4-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/178.js#L4-L87)

```diff
-   10026: (ss, Cs) => {
-     var ts = "trophy",
-       ks = [127942],
-       os = "f091",
-       Es = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
-     Cs.c = {
-       prefix: "fas",
-       iconName: ts,
-       icon: [512, 512, ks, os, Es]
-     }, Cs.d = Cs.c
-   },
-   42950: (ss, Cs, ts) => {
-     ss.exports = os;
-     var ks = ts(416);
- 
-     function os(ss, Cs) {
- ... (68 more removed lines; see GitHub link above)
+   8777: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       AditudeSdkAdaptor: () => Sb
```

#### 2. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L89-L255` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/178.js#L8-L12) · [Before (L89-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/178.js#L89-L255)

```diff
-     var ks = ts(3226);
-     let os = null;
- 
-     function Es(ss) {
-       return null !== os && ss === os
-     }
- 
-     function Ps() {
-       this.Hss = !1, this.stopPropagation = !1, this.Tss = !1, this.disabled = !1
-     }
-     class Os {
-       constructor(ss, Cs) {
-         this.version = "0.7.0";
-         var ts = Object.assign({}, new Ps, Cs || {});
-         this.element = ss || document, this.Hss = !!ts.Hss, this.stopPropagation = !!ts.stopPropagation, this.Tss = !!ts.Tss, this.disabled = !!ts.disabled, this.filterEvents = (ss, Cs) => !0, this.ignoreEvent = ss => !1, this.down = new ks.EventEmitter, this.up = new ks.EventEmi … [truncated]
-           dx: 0,
- ... (151 more removed lines; see GitHub link above)
+     var Yb = Qb(1669),
+       Vb = Qb(1452);
+     const Hb = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
```

#### 3. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L257-L324` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/178.js#L14) · [Before (L257-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/178.js#L257-L324)

```diff
- 
-     function us(ss, Cs) {
-       return !!ss[Ss[Cs]] || ("AltRight" === Cs || "ControlLeft" === Cs) && "function" === typeof ss.getModifierState && !0 === ss.getModifierState("AltGraph")
-     }
- 
-     function ns(ss, Cs) {
-       for (var ts in ss._modifiersHeldThroughBlur = {}, Ss) ss._keyStates[ts] && (ss._modifiersHeldThroughBlur[ts] = !0);
-       Cs && Cs.isTrusted && function() {
-         try {
-           return window.self !== window.top
-         } catch (ss) {
-           return !0
-         }
-       }() && (clearTimeout(ss._blurRelease), ss._blurRelease = setTimeout((function() {
-         if (!document.hasFocus())
-           for (var Cs in ss._modifiersHeldThroughBlur = {}, ss._keyStates) ss._keyStates[Cs] && !/^Mouse\d/.test(Cs) && ls(ss, Cs)
- ... (52 more removed lines; see GitHub link above)
+     class Sb extends Yb.e {
```

#### 4. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L326-L386` → after: `L16-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L16-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/178.js#L16-L64) · [Before (L326-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/178.js#L326-L386)

```diff
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
-         this.y_ = !1, this.i_ = !1, this.zM = 30, this.v_ = 0, this.r_ = 100, this.bM = !1, this.fullscreen = !1, this.VV = function(ss) {}, this.Q_ = function(ss, Cs, ts) {}, this.PD = function() {}, this.lV = function() {}, this.J_ = function() {}, this.onFullscreenChanged = fu … [truncated]
-           function(ss) {
-             if ("loading" === document.readyState) {
-               var Cs = () => {
-                 document.removeEventListener("readystatechange", Cs), ss()
-               };
-               document.addEventListener("readystatechange", Cs)
-             } else setTimeout(ss, 0)
-           }((() => {
-             ! function(ss) {
-               var Cs = ss._data,
-                 ts = Cs.nowObject.now();
-               Cs.lastTickStarted = ts, Cs.lastFrameStarted = ts, Cs.lastRenderStarted = ts, Cs.frameCB = () => function(ss) {
-                 var Cs = ss._data;
- ... (45 more removed lines; see GitHub link above)
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, Vb.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Sb
+       }
+       playVideoAd(bb, Lb) {
+         this.playVideoOrRewarded("video", bb, bb)
+       }
+       playRewarded(bb, Lb) {
+         this.playVideoOrRewarded("rewarded", bb, Lb)
+       }
+       renderBanner(bb) {
+         const Lb = this.getBaseDivId(bb.adId, bb.width, bb.height);
+         window.tude.cmd.push((function() {
+ ... (33 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L388-L473` → after: `L66-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L66-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/178.js#L66-L74) · [Before (L388-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/178.js#L388-L473)

```diff
-               var Ps = () => ss.lV();
-               if (window.ResizeObserver) {
-                 new ResizeObserver(Ps).observe(Cs)
-               } else window.addEventListener("resize", Ps)
-             }(this, ss), this.PD()
-           }))
-       }
-     }
- 
-     function os() {
-       let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
-       this.nowObject = performance || Date, this.pollTime = ss, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
-     }
-     var Es = 3,
-       Ps = 20;
- 
- ... (70 more removed lines; see GitHub link above)
+               const Yb = bb => {
+                 setTimeout((() => {
+                   Vb || Qb.setVideoVolume(.5)
+                 }), bb)
+               };
+               Yb(500), Yb(1e3), Yb(1500), Yb(2e3)
+             })).catch((bb => {
+               rb("Error occurred while requesting instream player", bb)
+             }))
```

#### 6. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L475-L517` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/178.js#L76) · [Before (L475-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/178.js#L475-L517)

```diff
-             ks.e.Warn(zs.message)
-           }
-         }
-       }
-     }
-   },
-   41907: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => os,
-       g: () => Es,
-       j: () => Ps,
-       m: () => Os
-     });
-     var ks = ts(40282);
-     class os {
-       constructor(ss, Cs, ts) {
- ... (27 more removed lines; see GitHub link above)
+             rb("Failed to request instream player", Qb)
```

#### 7. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L519-L962` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/178.js#L78) · [Before (L519-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/178.js#L519-L962)

```diff
-         }
-         const ks = Cs.length - 1;
-         ts(Cs[ks], Cs[ks], 1)
-       }
-     }
-   },
-   41872: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => ks
-     });
-     class ks {
-       static _CheckLimit(ss, Cs) {
-         let ts = ks._LogLimitOutputs[ss];
-         return ts ? ts.current++ : (ts = {
-           limit: Cs,
-           current: 1
- ... (428 more removed lines; see GitHub link above)
+         }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/179.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/179.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14)

#### 1. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4-L6` → after: `L5-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L5-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/179.js#L5-L56) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/179.js#L4-L6)

```diff
-   11076: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Os
+   8807: (bb, Lb, Qb) => {
+     var Yb = Qb(8813);
+     Lb.c = {
+       prefix: Yb.prefix,
+       iconName: Yb.iconName,
+       icon: [Yb.width, Yb.height, Yb.aliases, Yb.unicode, Yb.svgPathData]
+     }, Lb.f = Lb.c, Yb.prefix, Yb.iconName, Yb.width, Yb.height, Yb.aliases, Yb.unicode, Yb.svgPathData, Yb.aliases
+   },
+   8820: (bb, Lb) => {
+     var Qb = "alarm-clock",
+       Yb = [9200],
+       Vb = "f34e",
+       Hb = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     Lb.e = {
+       prefix: "fas",
+       iconName: Qb,
+ ... (36 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L8-L38` → after: `L58-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L58-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/179.js#L58-L136) · [Before (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/179.js#L8-L38)

```diff
-     var ks = ts(12),
-       os = ts(1428),
-       Es = ts(6876),
-       Ps = ts(1516);
- 
-     function Os(ss) {
-       let {
-         note: Cs
-       } = ss;
-       const {
-         t: ts
-       } = (0, os.F)(), {
-         clientEscMenuOptions: Os
-       } = (0, ks.j)(["clientEscMenuOptions"]);
-       return (0, Ps.jsx)(Es.d, {
-         label: ts("touchSettings:actionButtons"),
- ... (15 more removed lines; see GitHub link above)
+     var Qb = "angles-up",
+       Yb = ["angle-double-up"],
+       Vb = "f102",
+       Hb = "M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 109.3 329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160zm160 352l-160-160c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0 … [truncated]
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [384, 512, Yb, Vb, Hb]
+     }, Lb.faAnglesUp = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 384, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
+   },
+   8854: (bb, Lb) => {
+     var Qb = "archway",
+       Yb = [],
+       Vb = "f557",
+       Hb = "M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l448 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 32zm0 384c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0 0-128c0-53 43-96 96-96s96 43 96 96l0 128 128 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-272-448 0 0 272z";
+     Lb.b = {
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L40-L277` → after: `L138-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L138-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/179.js#L138-L166) · [Before (L40-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/179.js#L40-L277)

```diff
-     var ks = ts(1428),
-       os = ts(49),
-       Es = ts(2312),
-       Ps = ts(2324),
-       Os = ts(1325),
-       zs = ts.n(Os),
-       hs = ts(1766),
-       ps = ts(12),
-       xs = ts(91),
-       Ds = ts(740),
-       qs = ts(6876),
-       fs = ts(3846),
-       Hs = ts(881),
-       Ts = ts(2328),
-       Ms = ts(2335),
-       ws = ts(11072),
- ... (222 more removed lines; see GitHub link above)
+     var Qb = "arrow-up-right-from-square",
+       Yb = ["external-link"],
+       Vb = "f08e",
+       Hb = "M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35. … [truncated]
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.faArrowUpRightFromSquare = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 512, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
+   },
+   8878: (bb, Lb, Qb) => {
+     var Yb = Qb(8882);
+     Lb.d = {
+       prefix: Yb.prefix,
+       iconName: Yb.iconName,
+       icon: [Yb.width, Yb.height, Yb.aliases, Yb.unicode, Yb.svgPathData]
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L279-L3264` → after: `L168-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L168-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/179.js#L168-L180) · [Before (L279-L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/179.js#L279-L3264)

```diff
- 
-     function EC(ss) {
-       let {
-         id: Cs,
-         slot: ts,
-         icon: ks,
-         label: Es,
-         hidden: Ps,
-         className: Os,
-         face: hs
-       } = ss;
-       const ps = (0, os.useRef)(null);
-       return (0, os.useLayoutEffect)((() => {
-         hs && ps.current && (0, kC.i)(ps.current, hs)
-       }), [hs]), (0, Ss.jsxs)("div", {
-         className: zs()("TouchKeyHit", `TouchSlot${ts}`, Os, {
- ... (2970 more removed lines; see GitHub link above)
+     var Qb = "arrows-left-right",
+       Yb = ["arrows-h"],
+       Vb = "f07e",
+       Hb = "M470.6 374.6l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l41.4 41.4-357.5 0 41.4-41.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-96 96c-6 6-9.4 14.1-9.4 22.6s3.4 16.6 9.4 22.6l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45. … [truncated]
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [576, 512, Yb, Vb, Hb]
+     }, Lb.faArrowsLeftRight = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 576, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
+   },
+   8900: (bb, Lb) => {
+     Object.defineProperty(Lb, "__esModule", {
+       value: !0
```

#### 5. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3266-L3304` → after: `L182-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L182-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/179.js#L182-L194) · [Before (L3266-L3304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/179.js#L3266-L3304)

```diff
-     var ks = ts(49),
-       os = ts(1679),
-       Es = ts(1516);
-     const Ps = (0, ks.forwardRef)((function(ss, Cs) {
-       let {
-         icon: ts,
-         title: ks,
-         sub: Ps,
-         expanded: Os,
-         onClick: zs
-       } = ss;
-       return (0, Es.jsxs)("button", {
-         ref: Cs,
-         type: "button",
-         className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
-         "aria-expanded": Os,
- ... (23 more removed lines; see GitHub link above)
+     var Qb = "arrows-rotate",
+       Yb = [128472, "refresh", "sync"],
+       Vb = "f021",
+       Hb = "M65.9 228.5c13.3-93 93.4-164.5 190.1-164.5 53 0 101 21.5 135.8 56.2 .2 .2 .4 .4 .6 .6l7.6 7.2-47.9 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32l0-128c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 53.4-11.3-10.7C390.5 28.6 326.5 0 256 0 127 0 20.3 95.4 2.6  … [truncated]
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.faArrowsRotate = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 512, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
+   },
+   8882: (bb, Lb) => {
+     Object.defineProperty(Lb, "__esModule", {
+       value: !0
```

#### 6. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3306-L3367` → after: `L196-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L196-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/179.js#L196-L240) · [Before (L3306-L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/179.js#L3306-L3367)

```diff
-     var ks = ts(1325),
-       os = ts.n(ks),
-       Es = ts(1516);
- 
-     function Ps(ss) {
-       let {
-         label: Cs,
-         value: ts,
-         swatches: ks,
-         customLabel: Ps,
-         onChange: Os
-       } = ss;
-       const zs = !ks.some((ss => ss.colour === ts));
-       return (0, Es.jsxs)("div", {
-         className: "SettingBox SettingsColourRow",
-         children: [(0, Es.jsx)("div", {
- ... (46 more removed lines; see GitHub link above)
+     var Qb = "arrows-up-down-left-right",
+       Yb = ["arrows"],
+       Vb = "f047",
+       Hb = "M278.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l9.4-9.4 0 114.7-114.7 0 9.4-9.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3l64 64c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 114.7  … [truncated]
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.faArrowsUpDownLeftRight = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 512, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
+   },
+   8909: (bb, Lb) => {
+     var Qb = "award",
+       Yb = [],
+       Vb = "f559",
+       Hb = "M245.9-25.9c-13.4-8.2-30.3-8.2-43.7 0-24.4 14.9-39.5 18.9-68.1 18.3-15.7-.4-30.3 8.1-37.9 21.9-13.7 25.1-24.8 36.2-49.9 49.9-13.8 7.5-22.2 22.2-21.9 37.9 .7 28.6-3.4 43.7-18.3 68.1-8.2 13.4-8.2 30.3 0 43.7 14.9 24.4 18.9 39.5 18.3 68.1-.4 15.7 8.1 30.3 21.9 37.9 22.1  … [truncated]
+     Lb.d = {
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3369-L3385` → after: `L242-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L242-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/179.js#L242-L318) · [Before (L3369-L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/179.js#L3369-L3385)

```diff
-     var ks = ts(49);
- 
-     function os(ss, Cs) {
-       (0, ks.useEffect)((() => {
-         var ts;
-         null === (ts = ss.current) || void 0 === ts || ts.toggleAttribute("inert", Cs)
-       }), [ss, Cs])
-     }
-   },
-   10861: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ms,
-       d: () => Ts,
-       h: () => ps,
-       i: () => ws,
-       l: () => Xs,
- ... (1 more removed lines; see GitHub link above)
+     var Qb = "bars",
+       Yb = ["navicon"],
+       Vb = "f0c9",
+       Hb = "M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-3 … [truncated]
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, Vb, Hb]
+     }, Lb.faBars = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 448, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
+   },
+   8925: (bb, Lb) => {
+     var Qb = [128716],
+       Yb = "f236",
+       Vb = "M32 32c17.7 0 32 14.3 32 32l0 224 224 0 0-128c0-17.7 14.3-32 32-32l160 0c53 0 96 43 96 96l0 224c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64-448 0 0 64c0 17.7-14.3 32-32 32S0 465.7 0 448L0 64C0 46.3 14.3 32 32 32zm80 160a64 64 0 1 1 128 0 64 64 0 1 1 -128 0z";
+     Lb.b = {
+       prefix: "fas",
+ ... (61 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3387-L3458` → after: `L320-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L320-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/179.js#L320-L328) · [Before (L3387-L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/179.js#L3387-L3458)

```diff
-     var ks = ts(2018),
-       os = ts(2086);
-     const Es = ss => ss >= 56320 && ss <= 57343,
-       Ps = ss => ss >= 55296 && ss <= 56319,
-       Os = (ss, Cs) => Cs >= 2 && Es(ss.charCodeAt(Cs - 1)) && Ps(ss.charCodeAt(Cs - 2)) ? Cs - 2 : Math.max(0, Cs - 1),
-       zs = (ss, Cs) => {
-         let ts;
-         var ks, os;
-         return ts = ss.start !== ss.end ? Cs < 0 ? ss.start : ss.end : Cs < 0 ? Os(ss.value, ss.start) : (ks = ss.value, (os = ss.start) + 1 < ks.length && Ps(ks.charCodeAt(os)) && Es(ks.charCodeAt(os + 1)) ? os + 2 : Math.min(ks.length, os + 1)), {
-           value: ss.value,
-           start: ts,
-           end: ts
-         }
-       },
-       hs = ["text", "search", "url", "email", "tel", "password", "number"],
-       ps = ss => !(!(0, os.e)(ss) || ss.isContentEditable || ss.hasAttribute("data-pad-no-osk")) && (ss instanceof HTMLTextAreaElement || ss instanceof HTMLInputElement && hs.includes(ss.type)),
- ... (56 more removed lines; see GitHub link above)
+     var Qb = "bolt",
+       Yb = [9889, "zap"],
+       Vb = "f0e7",
+       Hb = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, Vb, Hb]
+     }, Lb.faBolt = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 448, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
```

#### 9. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3460-L3462` → after: `L330-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L330-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/179.js#L330-L364) · [Before (L3460-L3462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/179.js#L3460-L3462)

```diff
-   11031: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => zs
+   8970: (bb, Lb) => {
+     var Qb = "boot",
+       Yb = [129406],
+       Vb = "f782",
+       Hb = "M0 32C0 14.3 14.3 0 32 0L288 0c17.7 0 32 14.3 32 32l0 48c0 17.7-14.3 32-32 32l-72 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l72 0 0 48-72 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l104 0c70.7 0 128 57.3 128 128L0 384 0 32zM0 432l448 0 0 28.7c0 12.4-4.5 24.4-12.7 33.8-9.7 11.1-2 … [truncated]
+     Lb.e = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, Vb, Hb]
+     }, Lb.g = Lb.e
+   },
+   8979: (bb, Lb) => {
+     var Qb = [],
+       Yb = "f188",
+       Vb = "M192 96c0-53 43-96 96-96s96 43 96 96l0 3.6c0 15.7-12.7 28.4-28.4 28.4l-135.1 0c-15.7 0-28.4-12.7-28.4-28.4l0-3.6zm345.6 12.8c10.6 14.1 7.7 34.2-6.4 44.8l-97.8 73.3c5.3 8.9 9.3 18.7 11.8 29.1l98.8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0 0 32c0 2.6-.1 5.3-.2 7.9l83. … [truncated]
+     Lb.d = {
+ ... (19 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3464-L3488` → after: `L366-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L366-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/179.js#L366-L441) · [Before (L3464-L3488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/179.js#L3464-L3488)

```diff
-     var ks = ts(12),
-       os = ts(2701),
-       Es = ts(1636),
-       Ps = ts(1705),
-       Os = ts(5625);
-     const zs = async () => {
-       if ((0, Ps.m)()) {
-         if (!0 !== await Es.NotificationProvider.showPromptPopup({
-             title: "controller:menusLeaveGameTitle",
-             confirmText: "controller:menusLeaveGameLeave",
-             cancelText: "controller:menusLeaveGameStay",
-             destructive: !0
-           }).getResult() || "inGame" !== ks.c.get("gameState")) return
-       }
-       const ss = await (0, Os.c)();
-       "stay" !== ss && "inGame" === ks.c.get("gameState") && ("save" === ss && (0, Os.k)(), (0, os.f)())
- ... (9 more removed lines; see GitHub link above)
+     var Qb = "camera",
+       Yb = [62258, "camera-alt"],
+       Vb = "f030",
+       Hb = "M149.1 64.8L138.7 96 64 96C28.7 96 0 124.7 0 160L0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64l-74.7 0-10.4-31.2C356.4 45.2 338.1 32 317.4 32L194.6 32c-20.7 0-39 13.2-45.5 32.8zM256 192a96 96 0 1 1 0 192 96 96 0 1 1 0-192z";
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.faCamera = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 512, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
+   },
+   8996: (bb, Lb, Qb) => {
+     var Yb = Qb(9002);
+     Lb.d = {
+       prefix: Yb.prefix,
+       iconName: Yb.iconName,
+       icon: [Yb.width, Yb.height, Yb.aliases, Yb.unicode, Yb.svgPathData]
+ ... (60 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3490-L3500` → after: `L443-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L443-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/179.js#L443-L451) · [Before (L3490-L3500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/179.js#L3490-L3500)

```diff
-     var ks = ts(2389);
-     const os = "controllerPadShopOpen",
-       Es = ss => ks.t.includes(ss),
-       Ps = ss => Object.values(ss).some((ss => !1 !== ss.canBuy && !ss.isRewardedAd)),
-       Os = (ss, Cs, ts) => {
-         var ks, os, Ps, Os;
-         const zs = ss.filter((ss => !Es(ss))),
-           hs = null !== Cs && ss.includes(Cs) ? Cs : null;
-         return null !== hs && !Es(hs) && ts(hs) ? hs : null !== (ks = null !== (os = null !== (Ps = null !== (Os = zs.find(ts)) && void 0 !== Os ? Os : zs[0]) && void 0 !== Ps ? Ps : hs) && void 0 !== os ? os : ss[0]) && void 0 !== ks ? ks : null
-       },
-       zs = ss => ss.userInput || ss.isRewardedAd || "boolean" === typeof ss.isSelected ? null : JSON.stringify([ss.image, ss.cost, ss.currency, ss.amount, ss.customTitle, ss.buyButtonText, ss.description, ss.canBuy])
+     var Qb = "cart-shopping",
+       Yb = [128722, "shopping-cart"],
+       Vb = "f07a",
+       Hb = "M24-16C10.7-16 0-5.3 0 8S10.7 32 24 32l45.3 0c3.9 0 7.2 2.8 7.9 6.6l52.1 286.3c6.2 34.2 36 59.1 70.8 59.1L456 384c13.3 0 24-10.7 24-24s-10.7-24-24-24l-255.9 0c-11.6 0-21.5-8.3-23.6-19.7l-5.1-28.3 303.6 0c30.8 0 57.2-21.9 62.9-52.2L568.9 69.9C572.6 50.2 557.5 32 537.4  … [truncated]
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [640, 512, Yb, Vb, Hb]
+     }, Lb.faCartShopping = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 640, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
```

#### 12. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3502-L3505` → after: `L453-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L453-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/179.js#L453-L521) · [Before (L3502-L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/179.js#L3502-L3505)

```diff
-   11072: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => hs,
-       f: () => ps
+   9034: (bb, Lb) => {
+     var Qb = "check",
+       Yb = [10003, 10004],
+       Vb = "f00c",
+       Hb = "M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z";
+     Lb.d = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, Vb, Hb]
+     }, Lb.h = Lb.d
+   },
+   9042: (bb, Lb) => {
+     var Qb = "chess-knight",
+       Yb = [9822],
+       Vb = "f441",
+       Hb = "M192-32c106 0 192 86 192 192l0 133.5c0 17-6.8 33.2-18.7 45.2L320 384 370.8 434.7c8.5 8.5 13.2 20 13.2 32 0 25-20.3 45.2-45.2 45.3L45.3 512c-25 0-45.2-20.3-45.2-45.3 0-12 4.8-23.5 13.2-32L64 384 64 349.4c0-18.7 8.2-36.4 22.3-48.6l89.7-76.8-48 0-12.1 12.1c-12.7 12.7-30  … [truncated]
+ ... (53 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3507-L3532` → after: `L523-L2975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L523-L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/179.js#L523-L2975) · [Before (L3507-L3532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/179.js#L3507-L3532)

```diff
-     var ks = ts(49),
-       os = ts(1762),
-       Es = ts(2344),
-       Ps = ts(1717),
-       Os = ts(1739),
-       zs = ts(1516);
-     const hs = () => {
-         const ss = (0, Ps.n)();
-         if ((0, ks.useEffect)((() => {
-             (0, Ps.h)()
-           }), []), !ss) return null;
-         const {
-           ControllerCategory: Cs
-         } = ss;
-         return (0, zs.jsx)(Os.b, {
-           children: (0, zs.jsx)(Cs, {})
- ... (10 more removed lines; see GitHub link above)
+     var Qb = "circle-info",
+       Yb = ["info-circle"],
+       Vb = "f05a",
+       Hb = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM224 160a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm-8 64l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z";
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.faCircleInfo = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 512, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
+   },
+   9082: (bb, Lb) => {
+     Object.defineProperty(Lb, "__esModule", {
+       value: !0
+     });
+     var Qb = "circle-plus",
+       Yb = ["plus-circle"],
+ ... (2437 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3534-L3549` → after: `L2977-L2978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R2977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L2977-L2978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/179.js#L2977-L2978) · [Before (L3534-L3549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/179.js#L3534-L3549)

```diff
-       A: () => vs,
-       E: () => hs,
-       G: () => Vs,
-       I: () => us,
-       M: () => ns,
-       N: () => Ts,
-       R: () => zs,
-       T: () => ps,
-       d: () => Ms,
-       f: () => ls,
-       j: () => Ss,
-       m: () => As,
-       q: () => fs,
-       t: () => Hs,
-       v: () => Ds,
-       x: () => qs
+       b: () => Vb,
+       c: () => Hb
```

#### 15. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3551-L3669` → after: `L2980-L2983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R2980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L2980-L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/179.js#L2980-L2983) · [Before (L3551-L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/179.js#L3551-L3669)

```diff
-     var ks = ts(14),
-       os = ts(2018),
-       Es = ts(10855),
-       Ps = ts(10861),
-       Os = ts(3755);
-     const zs = ss => (0, Ps.h)(ss),
-       hs = ss => {
-         const Cs = ss.getBoundingClientRect();
-         return {
-           x: Cs.left + Cs.width / 2,
-           y: Cs.top + Cs.height / 2
-         }
-       },
-       ps = (ss, Cs, ts) => ({
-         bubbles: !0,
-         cancelable: !0,
- ... (103 more removed lines; see GitHub link above)
+     var Yb = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3671-L3674` → after: `L2985-L2986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R2985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L2985-L2986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/179.js#L2985-L2986) · [Before (L3671-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/179.js#L3671-L3674)

```diff
-       Vs = ss => {
-         var Cs, ts, ks, os;
-         return null !== (Cs = null !== (ts = null !== (ks = ss.getAttribute("data-pad-key")) && void 0 !== ks ? ks : ss.getAttribute("href")) && void 0 !== ts ? ts : null === (os = ss.querySelector("a[href]")) || void 0 === os ? void 0 : os.getAttribute("href")) && void 0 !== Cs  … [truncated]
-       }
+       Vb = Yb,
+       Hb = Yb
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/180.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/180.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19)

#### 1. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L4-L313` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/180.js#L4-L13) · [Before (L4-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/180.js#L4-L313)

```diff
-   11118: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Rs,
-       c: () => gs
-     });
-     var ks = ts(49),
-       os = ts(14),
-       Es = ts(3959),
-       Ps = ts(5334),
-       Os = ts(1334),
-       zs = ts(11127);
-     const hs = 6,
-       ps = 4,
-       xs = ["HudMove-inventory", "HudLocked-inventory"];
- 
-     function Ds(ss) {
- ... (294 more removed lines; see GitHub link above)
+   10377: (bb, Lb) => {
+     var Qb = "youtube",
+       Yb = [61802],
+       Vb = "f167",
+       Hb = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     Lb.c = {
+       prefix: "fab",
+       iconName: Qb,
+       icon: [576, 512, Yb, Vb, Hb]
+     }, Lb.d = Lb.c
```

#### 2. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L315-L439` → after: `L15-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/180.js#L15-L24) · [Before (L315-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/180.js#L315-L439)

```diff
-   11127: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => xs,
-       c: () => Hs
-     });
-     var ks = ts(49),
-       os = ts(14),
-       Es = ts(11101),
-       Ps = ts(3959),
-       Os = ts(11114),
-       zs = ts(11105),
-       hs = ts(5334);
- 
-     function ps(ss) {
-       const Cs = ss.getBoundingClientRect();
-       return Cs.width > 0 && Cs.height > 0 ? (0, Es.j)(Cs) : null
- ... (109 more removed lines; see GitHub link above)
+   39226: (bb, Lb) => {
+     var Qb = "anchor",
+       Yb = [9875],
+       Vb = "f13d",
+       Hb = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     Lb.b = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [576, 512, Yb, Vb, Hb]
+     }, Lb.d = Lb.b
```

#### 3. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L441-L462` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/180.js#L26-L28) · [Before (L441-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/180.js#L441-L462)

```diff
-   11101: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       B: () => Ts,
-       D: () => xs,
-       G: () => zs,
-       J: () => Ds,
-       L: () => hs,
-       M: () => fs,
-       P: () => Es,
-       c: () => os,
-       g: () => Os,
-       j: () => ks,
-       m: () => Hs,
-       q: () => qs,
-       t: () => ps,
-       x: () => Ps
- ... (6 more removed lines; see GitHub link above)
+   8962: (bb, Lb) => {
+     Object.defineProperty(Lb, "__esModule", {
+       value: !0
```

#### 4. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L464-L585` → after: `L30-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L30-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/180.js#L30-L38) · [Before (L464-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/180.js#L464-L585)

```diff
- 
-     function os(ss) {
-       return {
-         x: (ss.left + ss.right) / 2,
-         y: (ss.top + ss.bottom) / 2
-       }
-     }
- 
-     function Es(ss) {
-       return 0 === ss.length ? null : ss.reduce(((ss, Cs) => ({
-         left: Math.min(ss.left, Cs.left),
-         top: Math.min(ss.top, Cs.top),
-         right: Math.max(ss.right, Cs.right),
-         bottom: Math.max(ss.bottom, Cs.bottom)
-       })))
-     }
- ... (106 more removed lines; see GitHub link above)
+     var Qb = "bolt",
+       Yb = [9889, "zap"],
+       Vb = "f0e7",
+       Hb = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, Vb, Hb]
+     }, Lb.faBolt = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 448, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
```

#### 5. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L587-L685` → after: `L40-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L40-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/180.js#L40-L49) · [Before (L587-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/180.js#L587-L685)

```diff
-   11098: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       A: () => hs,
-       E: () => qs,
-       H: () => Ds,
-       J: () => xs,
-       b: () => Os,
-       c: () => As,
-       f: () => Xs,
-       h: () => ws,
-       j: () => zs,
-       n: () => fs,
-       r: () => ps,
-       t: () => us,
-       x: () => Ss
-     });
- ... (83 more removed lines; see GitHub link above)
+   9065: (bb, Lb) => {
+     var Qb = "circle",
+       Yb = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       Vb = "f111",
+       Hb = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     Lb.c = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.f = Lb.c
```

#### 6. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L687-L788` → after: `L51-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L51-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/180.js#L51-L60) · [Before (L687-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/180.js#L687-L788)

```diff
-   11114: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Os,
-       c: () => Es,
-       e: () => os,
-       g: () => Ps,
-       i: () => Ds,
-       m: () => hs,
-       n: () => xs,
-       r: () => ps,
-       v: () => zs
-     });
-     var ks = ts(3892);
-     const os = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
-       Es = {
-         J: "jump",
- ... (86 more removed lines; see GitHub link above)
+   39231: (bb, Lb) => {
+     var Qb = "cloud",
+       Yb = [9729],
+       Vb = "f0c2",
+       Hb = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
+     Lb.c = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [576, 512, Yb, Vb, Hb]
+     }, Lb.d = Lb.c
```

#### 7. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L790-L834` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/180.js#L62-L71) · [Before (L790-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/180.js#L790-L834)

```diff
-   11105: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Os,
-       h: () => ps
-     });
-     var ks = ts(11101),
-       os = ts(11098),
-       Es = ts(3892),
-       Ps = ts(3952);
-     const Os = 2,
-       zs = new Set(["effects"]),
-       hs = (ss, Cs, ts) => {
-         const ks = (0, os.r)(Cs).includes(ss) ? ss : (0, os.r)(ss).includes(Cs) ? Cs : null;
-         if (null === ks || "joystick" === ks || "chat" === ks) return !1;
-         const Os = ks === ss ? Cs : ss;
-         if ("menu" === ks) return (0, Ps.w)(Os, ts.hudElements[Os]);
- ... (29 more removed lines; see GitHub link above)
+   39238: (bb, Lb) => {
+     var Qb = "club",
+       Yb = [9827],
+       Vb = "f327",
+       Hb = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
+     Lb.d = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.e = Lb.d
```

#### 8. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L836-L842` → after: `L73-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L73-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/180.js#L73-L82) · [Before (L836-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/180.js#L836-L842)

```diff
-   10855: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => os,
-       h: () => ks
-     });
-     const ks = "controllerOpenKeyboard",
-       os = "controllerKeyboardVisible"
+   39242: (bb, Lb) => {
+     var Qb = "diamond",
+       Yb = [9830],
+       Vb = "f219",
+       Hb = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
+     Lb.c = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.e = Lb.c
```

#### 9. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L844-L933` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/180.js#L84-L93) · [Before (L844-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/180.js#L844-L933)

```diff
-   10974: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ms,
-       h: () => Ss,
-       j: () => As,
-       l: () => Xs,
-       p: () => us,
-       s: () => ns
-     });
-     var ks = ts(404),
-       os = ts(49),
-       Es = ts(1762),
-       Ps = ts(1428),
-       Os = ts(14),
-       zs = ts(21),
-       hs = ts(10967);
- ... (74 more removed lines; see GitHub link above)
+   9416: (bb, Lb) => {
+     var Qb = "flag",
+       Yb = [127988, 61725],
+       Vb = "f024",
+       Hb = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
+     Lb.e = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, Vb, Hb]
+     }, Lb.f = Lb.e
```

#### 10. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L935-L961` → after: `L95-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L95-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/180.js#L95-L126) · [Before (L935-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/180.js#L935-L961)

```diff
-   10967: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Es,
-       f: () => ks,
-       g: () => os
-     });
-     const ks = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
-     const os = new class {
-         constructor() {
-           this.lastSendMs = -1 / 0
-         }
-         claim(ss) {
-           return !(ss - this.lastSendMs < 2e3) && (this.lastSendMs = ss, !0)
-         }
-         nextClaimMs() {
-           return this.lastSendMs + 2e3
- ... (11 more removed lines; see GitHub link above)
+   9551: (bb, Lb) => {
+     var Qb = "heart",
+       Yb = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
+       Vb = "f004",
+       Hb = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+     Lb.b = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.d = Lb.b
+   },
+   39251: (bb, Lb) => {
+     var Qb = "hexagon",
+       Yb = [11043],
+       Vb = "f312",
+       Hb = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L963-L966` → after: `L128-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L128-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/180.js#L128-L141) · [Before (L963-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/180.js#L963-L966)

```diff
-   11087: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Os,
-       e: () => zs
+   9848: (bb, Lb) => {
+     var Qb = "person-military-pointing",
+       Yb = [],
+       Vb = "e54a",
+       Hb = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
+     Lb.c = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.e = Lb.c
+   },
+   8813: (bb, Lb) => {
+     Object.defineProperty(Lb, "__esModule", {
+       value: !0
```

#### 12. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L968-L1041` → after: `L143-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L143-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/180.js#L143-L205) · [Before (L968-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/180.js#L968-L1041)

```diff
-     var ks = ts(12),
-       os = ts(1619),
-       Es = ts(91);
-     const Ps = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
-       },
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
-       },
-       damageTaken: {
-         pattern: [45],
- ... (58 more removed lines; see GitHub link above)
+     var Qb = "plus",
+       Yb = [10133, 61543, "add"],
+       Vb = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, "2b", Vb]
+     }, Lb.faPlus = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 448, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = "2b", Lb.svgPathData = Vb, Lb.aliases = Yb
+   },
+   9975: (bb, Lb) => {
+     var Qb = "snowflake",
+       Yb = [10052, 10054],
+       Vb = "f2dc",
+       Hb = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     Lb.c = {
+       prefix: "fas",
+ ... (47 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1043-L1048` → after: `L207-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L207-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/180.js#L207-L252) · [Before (L1043-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/180.js#L1043-L1048)

```diff
-   11079: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => os,
-       h: () => Ps,
-       i: () => Os,
-       l: () => zs
+   39261: (bb, Lb) => {
+     var Qb = [9728],
+       Yb = "f185",
+       Vb = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
+     Lb.b = {
+       prefix: "fas",
+       iconName: "sun",
+       icon: [576, 512, Qb, Yb, Vb]
+     }, Lb.f = Lb.b
+   },
+   39270: (bb, Lb) => {
+     var Qb = "triangle",
+       Yb = [9650],
+       Vb = "f2ec",
+       Hb = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
+     Lb.c = {
+ ... (30 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1050-L1064` → after: `L254-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L254-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/180.js#L254-L273) · [Before (L1050-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/180.js#L1050-L1064)

```diff
-     var ks = ts(14);
-     const os = "touchSprintChanged";
-     let Es = !0;
- 
-     function Ps() {
-       return Es
-     }
- 
-     function Os(ss) {
-       ss !== Es && (Es = ss, ks.j.vx(os, ss))
-     }
- 
-     function zs(ss, Cs) {
-       return null !== ss && null !== Cs && ss > Cs
-     }
+     var Qb = "wifi",
+       Yb = ["wifi-3", "wifi-strong"],
+       Vb = "f1eb",
+       Hb = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [576, 512, Yb, Vb, Hb]
+     }, Lb.faWifi = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 576, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
+   },
+   10254: (bb, Lb) => {
+     var Qb = "wrench",
+       Yb = [128295],
+       Vb = "f0ad",
+       Hb = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
+     Lb.e = {
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1066-L1095` → after: `L275-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L275-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/180.js#L275-L281) · [Before (L1066-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/180.js#L1066-L1095)

```diff
-   10961: (ss, Cs, ts) => {
-     function ks(ss, Cs) {
-       return !ss.hidden && (Cs || !ss.isRewardedAd)
-     }
- 
-     function os(ss) {
-       return "object" === typeof ss ? ss.option : ss
-     }
- 
-     function Es(ss, Cs) {
-       var ts;
-       if ("dropdown" === (null === (ts = ss.userInput) || void 0 === ts ? void 0 : ts.type) && "object" === typeof ss.userInput.dropdownOptions[0]) {
-         for (const ts of ss.userInput.dropdownOptions)
-           if (os(ts) === Cs) return "object" === typeof ts ? ts.cost : ss.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", ss, "input:", Cs)
-       }
- ... (14 more removed lines; see GitHub link above)
+   10273: (bb, Lb, Qb) => {
+     var Yb = Qb(8962);
+     Lb.b = {
+       prefix: Yb.prefix,
+       iconName: Yb.iconName,
+       icon: [Yb.width, Yb.height, Yb.aliases, Yb.unicode, Yb.svgPathData]
+     }, Lb.e = Lb.b, Yb.prefix, Yb.iconName, Yb.width, Yb.height, Yb.aliases, Yb.unicode, Yb.svgPathData, Yb.aliases
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/181.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/181.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8)

#### 1. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L4-L93` → after: `L5-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L5-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L5-L14) · [Before (L4-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L4-L93)

```diff
-   39694: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ts,
-       d: () => ws,
-       g: () => qs,
-       k: () => As,
-       o: () => Ds,
-       s: () => Xs,
-       u: () => Ms
-     });
-     var ks = ts(36505),
-       os = ts(3865),
-       Es = ts(3873),
-       Ps = ts(10901),
-       Os = ts(1762),
-       zs = ts(39702),
- ... (74 more removed lines; see GitHub link above)
+   39226: (bb, Lb) => {
+     var Qb = "anchor",
+       Yb = [9875],
+       Vb = "f13d",
+       Hb = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     Lb.b = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [576, 512, Yb, Vb, Hb]
+     }, Lb.d = Lb.b
```

#### 2. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L95-L98` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L16-L18) · [Before (L95-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L95-L98)

```diff
-   10901: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Es,
-       g: () => os
+   8962: (bb, Lb) => {
+     Object.defineProperty(Lb, "__esModule", {
+       value: !0
```

#### 3. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L100-L113` → after: `L20-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L20-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L20-L28) · [Before (L100-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L100-L113)

```diff
-     let ks = null;
-     const os = function(ss) {
-         const Cs = {
-           cycle: ss,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return ks = Cs, () => {
-           ks === Cs && (ks = null)
-         }
-       },
-       Es = () => {
-         var ss;
-         return null !== (ss = ks) && void 0 !== ss && ss.canCycle() ? ks.cycle : null
-       }
+     var Qb = "bolt",
+       Yb = [9889, "zap"],
+       Vb = "f0e7",
+       Hb = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, Vb, Hb]
+     }, Lb.faBolt = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 448, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
```

#### 4. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L115-L149` → after: `L30-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L30-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L30-L39) · [Before (L115-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L115-L149)

```diff
-   41828: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
-     });
-     var ks = ts(41826),
-       os = ts(1516);
-     const Es = 1.5;
- 
-     function Ps(ss) {
-       let {
-         zoom: Cs,
-         zoomInLabel: ts,
-         zoomOutLabel: Ps
-       } = ss;
-       return (0, os.jsxs)("div", {
-         className: "ClientGameMapZoomControls",
- ... (19 more removed lines; see GitHub link above)
+   9065: (bb, Lb) => {
+     var Qb = "circle",
+       Yb = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       Vb = "f111",
+       Hb = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     Lb.c = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.f = Lb.c
```

#### 5. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L151-L173` → after: `L41-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L41-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L41-L50) · [Before (L151-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L151-L173)

```diff
-   41683: (ss, Cs, ts) => {
-     function ks(ss, Cs, ts) {
-       var ks;
-       const {
-         width: os,
-         height: Es
-       } = ts, Ps = null !== (ks = ss.text) && void 0 !== ks ? ks : ss, Os = (Ps.x / 100 - .5) * os, zs = (Ps.y / 100 - .5) * Es, hs = os / 2 - Cs.x;
-       if (null !== ss.text && Math.abs(Os) <= hs && zs >= Cs.top - Es / 2 && zs <= Es / 2 - Cs.bottom) return {
-         x: Ps.x,
-         y: Ps.y
-       };
-       const ps = Math.min(0 === Os ? 1 / 0 : hs / Math.abs(Os), zs > 0 ? (Es / 2 - Cs.bottom) / zs : zs < 0 ? (Cs.top - Es / 2) / zs : 1 / 0);
-       return !Number.isFinite(ps) || ps < 0 ? {
-         x: 50,
-         y: 50
-       } : {
- ... (7 more removed lines; see GitHub link above)
+   39231: (bb, Lb) => {
+     var Qb = "cloud",
+       Yb = [9729],
+       Vb = "f0c2",
+       Hb = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
+     Lb.c = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [576, 512, Yb, Vb, Hb]
+     }, Lb.d = Lb.c
```

#### 6. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L175-L247` → after: `L52-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L52-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L52-L61) · [Before (L175-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L175-L247)

```diff
-   41826: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => os,
-       f: () => ks,
-       h: () => zs,
-       i: () => ps,
-       k: () => Ds,
-       n: () => xs
-     });
-     const ks = {
-         zoom: 1,
-         x: 0,
-         y: 0
-       },
-       os = 12,
-       Es = {
- ... (57 more removed lines; see GitHub link above)
+   39238: (bb, Lb) => {
+     var Qb = "club",
+       Yb = [9827],
+       Vb = "f327",
+       Hb = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
+     Lb.d = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.e = Lb.d
```

#### 7. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L249-L268` → after: `L63-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L63-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L63-L72) · [Before (L249-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L249-L268)

```diff
-   41718: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
-     });
-     var ks = ts(49),
-       os = ts(41689),
-       Es = ts(1516);
- 
-     function Ps(ss) {
-       let {
-         icon: Cs
-       } = ss;
-       const ts = (0, ks.useCallback)((ss => {
-         null === ss || void 0 === ss || ss.replaceChildren((0, os.c)(Cs))
-       }), [Cs]);
-       return (0, Es.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+   39242: (bb, Lb) => {
+     var Qb = "diamond",
+       Yb = [9830],
+       Vb = "f219",
+       Hb = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
+     Lb.c = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.e = Lb.c
```

#### 8. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L270-L419` → after: `L74-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L74-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L74-L83) · [Before (L270-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L270-L419)

```diff
-   41689: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => ns,
-       f: () => us
-     });
-     const ks = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoAD8h2L8Cqz6T4IxLsVwyZwTb+CYAZ9imCI5Gx+cisEK73/7jYLRFcKtxqcIwzPE+BymgXwAABikVOyJwpyoAAAAAElFTkSuQmCC",
-       os = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUUlEQVR4nGNgIAP8x4FRwH8w+OqOim+LYyiGSLzQR8G/DipgKgy2Vvqfc+INmEZm4zQRphCniTA3wRXeFseuECQIwlfbmMEYxsfqc2KChyAAANDbei83hMJpAAAAAElFTkSuQmCC",
-       Es = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVElEQVR4nGNgIAP8x4FRwH8QePfuFQq+dO44hmKwxOMHN1Hw4b3bMRW6unv/zznxBkwjs3GaCFOI00SYm2AKQWysCkGCILxm6TwwhvGx+pyY4CEIAG45h2BiJfmeAAAAAElFTkSuQmCC";
-     var Ps = ts(41695);
-     const Os = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIAP8J0bs//M750GCKPg5Qgyh8OT2Vf870vxR8MntqzAVysnL/wcBmCIQAIlhVQjCMIUwPobCjAC7/+XZSSgYJIZVoZGWKlwRiI1NISwosGHSAAAPvV+9cOwRMQAAAABJRU5ErkJggg==";
-     var zs = ts(41703);
-     var hs = ts(41708);
-     var ps = ts(41714);
-     const xs = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAf0lEQVR4nO3VsQkEIRCG0ek/MbwWbMXk4u1kOBi4bWANhA0U3oM/9zOZCAAAAAAm8lf/Nza+1+NiNym4BKfgEjxOCR6Th7ZPX9rsI2I3Q/AluAnugvOU4Fw8M6vnKnaTgkvwEFyC8/TgtniWZovdpOAS3AR3we2UYAAAAI … [truncated]
-     ts(49);
-     const Ds = ts.p + "static/media/quest_search.b4f00072d5f134fdf189ecb8a48edc99.svg";
- ... (134 more removed lines; see GitHub link above)
+   9416: (bb, Lb) => {
+     var Qb = "flag",
+       Yb = [127988, 61725],
+       Vb = "f024",
+       Hb = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
+     Lb.e = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, Vb, Hb]
+     }, Lb.f = Lb.e
```

#### 9. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L421-L429` → after: `L85-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L85-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L85-L94) · [Before (L421-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L421-L429)

```diff
-   41839: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => os
-     });
-     var ks = ts(39381);
- 
-     function os(ss, Cs) {
-       ss.playSound(Cs, (0, ks.f)("rpgHandleSmallLeather"), 1, 1), ss.playSound(Cs, "chestOpen", .6, 1)
-     }
+   9551: (bb, Lb) => {
+     var Qb = "heart",
+       Yb = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
+       Vb = "f004",
+       Hb = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+     Lb.b = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.d = Lb.b
```

#### 10. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L431-L509` → after: `L96-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L96-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L96-L105) · [Before (L431-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L431-L509)

```diff
-   41818: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Os
-     });
-     var ks = ts(49),
-       os = ts(41826);
-     const Es = 4,
-       Ps = .0015;
- 
-     function Os(ss, Cs, ts, Os) {
-       const [zs, hs] = (0, ks.useState)(os.f);
-       (0, ks.useEffect)((() => {
-         hs(os.f)
-       }), [ts]), (0, ks.useEffect)((() => {
-         const ts = ss.current;
-         if (!Cs || !ts) return;
- ... (63 more removed lines; see GitHub link above)
+   39251: (bb, Lb) => {
+     var Qb = "hexagon",
+       Yb = [11043],
+       Vb = "f312",
+       Hb = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
+     Lb.c = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [576, 512, Yb, Vb, Hb]
+     }, Lb.d = Lb.c
```

#### 11. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L511-L547` → after: `L107-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L107-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L107-L116) · [Before (L511-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L511-L547)

```diff
-   39702: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => os,
-       d: () => Es
-     });
-     var ks = ts(49);
-     class os {
-       constructor() {
-         this.value = null, this.listeners = new Set
-       }
-       set(ss) {
-         if (ss !== this.value) {
-           this.value = ss;
-           for (const ss of this.listeners) ss()
-         }
-       }
- ... (21 more removed lines; see GitHub link above)
+   9768: (bb, Lb) => {
+     var Qb = "moon",
+       Yb = [127769, 9214],
+       Vb = "f186",
+       Hb = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
+     Lb.e = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.i = Lb.e
```

#### 12. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L549-L552` → after: `L118-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L118-L120) · [Before (L549-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L549-L552)

```diff
-   36585: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => os,
-       i: () => Ps
+   8813: (bb, Lb) => {
+     Object.defineProperty(Lb, "__esModule", {
+       value: !0
```

#### 13. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L554-L798` → after: `L122-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L122-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L122-L129) · [Before (L554-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L554-L798)

```diff
-     const ks = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
-       threshold: 10n ** 171n,
-       suffix: "SQig"
-     }, {
-       threshold: 10n ** 168n,
-       suffix: "QiQig"
-     }, {
- ... (229 more removed lines; see GitHub link above)
+     var Qb = "plus",
+       Yb = [10133, 61543, "add"],
+       Vb = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, "2b", Vb]
+     }, Lb.faPlus = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 448, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = "2b", Lb.svgPathData = Vb, Lb.aliases = Yb
```

#### 14. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L800-L801` → after: `L131-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L131-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L131-L140) · [Before (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L800-L801)

```diff
-   22639: ss => {
-     ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
+   9975: (bb, Lb) => {
+     var Qb = "snowflake",
+       Yb = [10052, 10054],
+       Vb = "f2dc",
+       Hb = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     Lb.c = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.f = Lb.c
```

#### 15. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L803-L804` → after: `L142-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L142-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L142-L151) · [Before (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L803-L804)

```diff
-   25068: ss => {
-     ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
+   39253: (bb, Lb) => {
+     var Qb = "spade",
+       Yb = [9824],
+       Vb = "f2f4",
+       Hb = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
+     Lb.d = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.f = Lb.d
```

#### 16. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L806-L807` → after: `L153-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L153-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L153-L162) · [Before (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L806-L807)

```diff
-   26694: ss => {
-     ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
+   39255: (bb, Lb) => {
+     var Qb = "square",
+       Yb = [9632, 9723, 9724, 61590],
+       Vb = "f0c8",
+       Hb = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
+     Lb.d = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, Vb, Hb]
+     }, Lb.g = Lb.d
```

#### 17. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L809-L810` → after: `L164-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L164-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L164-L173) · [Before (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L809-L810)

```diff
-   28364: ss => {
-     ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
+   10004: (bb, Lb) => {
+     var Qb = "star",
+       Yb = [11088, 61446],
+       Vb = "f005",
+       Hb = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
+     Lb.e = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [576, 512, Yb, Vb, Hb]
+     }, Lb.f = Lb.e
```

#### 18. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L812-L813` → after: `L175-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L175-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L175-L183) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L812-L813)

```diff
-   28377: ss => {
-     ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAItJREFUGJVjYKAA/Ifh3nJb/Arv7E79X+Mp+p+BgeH/1EYX7Ir299n8v7M79f/+PhuYyQwMDAwMTOgqZXU1GR5fvs4gq6vJcGd3KswpDCzoCmGKHl++zrB3901UybBACwYGBob/NZ6icLfBMFSOgRHJbQwMDAwMjkVHGMICLRiRDVq1 … [truncated]
+   39261: (bb, Lb) => {
+     var Qb = [9728],
+       Yb = "f185",
+       Vb = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
+     Lb.b = {
+       prefix: "fas",
+       iconName: "sun",
+       icon: [576, 512, Qb, Yb, Vb]
+     }, Lb.f = Lb.b
```

#### 19. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L815-L816` → after: `L185-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L185-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L185-L194) · [Before (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L815-L816)

```diff
-   41695: ss => {
-     ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAASElEQVR4nGNgIAP8x4FRwP9sF+X/XVEGKDjbRRlDMVjww44uFHyyKw5TIUjC2n4BXBGIjVMh0SaSpHBBkC0Y41IIVkxM8BAEAGLKe3rsiWx2AAAAAElFTkSuQmCC"
+   39270: (bb, Lb) => {
+     var Qb = "triangle",
+       Yb = [9650],
+       Vb = "f2ec",
+       Hb = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
+     Lb.c = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.f = Lb.c
```

#### 20. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L818-L819` → after: `L196-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L196-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L196-L291) · [Before (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L818-L819)

```diff
-   41703: ss => {
-     ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
+   40009: (bb, Lb) => {
+     function Qb(bb) {
+       if (bb && "object" === typeof bb) {
+         var Lb = bb.which || bb.keyCode || bb.charCode;
+         Lb && (bb = Lb)
+       }
+       if ("number" === typeof bb) return Sb[bb];
+       var Qb, Hb = String(bb);
+       return (Qb = Yb[Hb.toLowerCase()]) ? Qb : (Qb = Vb[Hb.toLowerCase()]) || (1 === Hb.length ? Hb.charCodeAt(0) : void 0)
+     }
+     Qb.isEventKey = function(bb, Lb) {
+       if (bb && "object" === typeof bb) {
+         var Qb = bb.which || bb.keyCode || bb.charCode;
+         if (null === Qb || void 0 === Qb) return !1;
+         if ("string" === typeof Lb) {
+           var Hb;
+ ... (80 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L821-L822` → after: `L293-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L293-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L293-L317) · [Before (L821-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L821-L822)

```diff
-   41708: ss => {
-     ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
+   40248: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb
+     });
+     var Yb = Qb(73);
+     const Vb = Yb.useLayoutEffect;
+     const Hb = function(bb) {
+       var Lb = (0, Yb.useRef)(bb);
+       return Vb((function() {
+         Lb.current = bb
+       })), Lb
+     };
+     var Sb = function(bb) {
+       var Lb = Hb(bb);
+       (0, Yb.useEffect)((function() {
+         var bb = function(bb) {
+ ... (9 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L824-L825` → after: `L319-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L319-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/181.js#L319-L432) · [Before (L824-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/181.js#L824-L825)

```diff
-   41714: ss => {
-     ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAT0lEQVR4nGNgIAP8h2JcfDD4X2lg/D9RRhQmCWbnq6piKAYrRMf52BSCTHAU54QrArGRbEA18ev3X3CFIDZOq2GmwkzDqxAdY/U5DkwaAACgalVtqFSm5wAAAABJRU5ErkJggg=="
+   40153: bb => {
+     var Lb, Qb = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       Yb = /OS X/.test(Qb),
+       Vb = /Opera/.test(Qb),
+       Hb = !/like Gecko/.test(Qb) && !Vb,
+       Sb = bb.exports = {
+         0: Yb ? "<menu>" : "<UNK>",
+         1: "<mouse 1>",
+         2: "<mouse 2>",
+         3: "<break>",
+         4: "<mouse 3>",
+         5: "<mouse 4>",
+         6: "<mouse 5>",
+         8: "<backspace>",
+         9: "<tab>",
+         12: "<clear>",
+ ... (98 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/182.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/182.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa)

#### 1. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L4` → after: `L4-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L4-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/182.js#L4-L84) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/182.js#L4)

```diff
-   39694: (ss, Cs, ts) => {
+   10106: (bb, Lb) => {
+     var Qb = "trophy",
+       Yb = [127942],
+       Vb = "f091",
+       Hb = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+     Lb.c = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.d = Lb.c
+   },
+   43475: (bb, Lb, Qb) => {
+     bb.exports = Vb;
+     var Yb = Qb(453);
+ 
+     function Vb(bb, Lb) {
+ ... (65 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L6-L12` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/182.js#L86) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/182.js#L6-L12)

```diff
-       b: () => Ts,
-       d: () => ws,
-       g: () => qs,
-       k: () => As,
-       o: () => Ds,
-       s: () => Xs,
-       u: () => Ms
+       d: () => Yb
```

#### 3. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L14-L22` → after: `L88-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L88-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/182.js#L88-L159) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/182.js#L14-L22)

```diff
-     var ks = ts(36505),
-       os = ts(3865),
-       Es = ts(3873),
-       Ps = ts(10901),
-       Os = ts(1762),
-       zs = ts(39702),
-       hs = ts(49),
-       ps = ts(66),
-       xs = ts(1516);
+     class Yb {
+       constructor() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
+         this.Sbb = !1, this.rbb = !1, this.Uk = 30, this.W8 = 0, this.fbb = 100, this.fi = !1, this.fullscreen = !1, this.PJ = function(bb) {}, this.Abb = function(bb, Lb, Qb) {}, this.jF = function() {}, this.xJ = function() {}, this.Fbb = function() {}, this.onFullscreenChanged … [truncated]
+           function(bb) {
+             if ("loading" === document.readyState) {
+               var Lb = () => {
+                 document.removeEventListener("readystatechange", Lb), bb()
+               };
+               document.addEventListener("readystatechange", Lb)
+             } else setTimeout(bb, 0)
+           }((() => {
+             ! function(bb) {
+               var Lb = bb._data,
+                 Qb = Lb.nowObject.now();
+ ... (56 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L25-L29` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/182.js#L162-L166) · [Before (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/182.js#L25-L29)

```diff
-       var ss;
-       return (0, Os.g)(os.i, (0, os.E)()), (0, xs.jsx)(xs.Fragment, {
-         children: null === (ss = (0, os.E)()) || void 0 === ss ? void 0 : ss.content
-       })
-     }
+       let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
+       this.nowObject = performance || Date, this.pollTime = bb, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
+     }
+     var Hb = 3,
+       Sb = 20;
```

#### 5. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L32-L95` → after: `L169-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L169-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/182.js#L169-L479) · [Before (L32-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/182.js#L32-L95)

```diff
-       var Cs;
-       let {
-         show: ts
-       } = ss;
-       (0, Os.g)(os.i, (0, os.E)());
-       const zs = null === (Cs = (0, os.E)()) || void 0 === Cs ? void 0 : Cs.menu;
-       return (0, hs.useEffect)((() => {
-         var ss;
-         ts || (null === zs || void 0 === zs || null === (ss = zs.onClose) || void 0 === ss || ss.call(zs), (0, Es.p)())
-       }), [ts, zs]), (0, hs.useEffect)((() => ts ? (0, Ps.g)(Es.B, Es.f) : void 0), [ts]), (0, xs.jsx)(ks.b, {
-         showing: ts,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === zs || void 0 === zs ? void 0 : zs.content
-       })
-     }
-     const fs = new Map;
- ... (48 more removed lines; see GitHub link above)
+       for (var Lb = bb._data, Qb = 1e3 / bb.Uk, Yb = Lb.nowObject.now() + Sb, Vb = 0; Lb.nowObject.now() >= Lb.lastTickStarted + Qb && Lb.nowObject.now() < Yb && ++Vb <= Hb;) bb.PJ(Qb), Lb.lastTickStarted += Qb;
+       var rb = 5 * (Qb + 5),
+         fb = Lb.nowObject.now();
+       if (fb - Lb.lastTickStarted > rb)
+         for (; fb >= Lb.lastTickStarted + Qb;) Lb.lastTickStarted += Qb
+     }
+   },
+   42357: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Hb
+     });
+     var Yb = Qb(42366);
+     const Vb = (bb, Lb, Qb) => bb ? bb.getClassName && "Mesh" === bb.getClassName() ? null : !bb.getClassName || "SubMesh" !== bb.getClassName() && "PhysicsBody" !== bb.getClassName() ? bb.clone ? bb.clone() : Array.isArray(bb) ? bb.slice() : Qb && "object" === typeof bb ? {
+       ...bb
+     } : null : bb.clone(Lb) : null;
+     class Hb {
+ ... (295 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L99-L162` → after: `L483-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L483-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/182.js#L483-L508) · [Before (L99-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/182.js#L99-L162)

```diff
-     var ks = ts(5974),
-       os = ts(5982);
- 
-     function Es(ss) {
-       let {
-         children: Cs,
-         showing: ts,
-         globallyUniqueKey: Es,
-         alwaysMountChildren: Ps = !1,
-         doGameplayStartStopOnShow: Os = !0,
-         keepsMovement: zs = !1
-       } = ss;
-       return (0, os.e)(!0, ts, Es, zs), (0, ks.b)(Os, ts), ts || Ps ? Cs : null
-     }
-   },
-   10901: (ss, Cs, ts) => {
- ... (48 more removed lines; see GitHub link above)
+     const Yb = .5 * (Math.sqrt(3) - 1),
+       Vb = (3 - Math.sqrt(3)) / 6,
+       Hb = 1 / 3,
+       Sb = 1 / 6,
+       rb = (Math.sqrt(5) - 1) / 4,
+       fb = (5 - Math.sqrt(5)) / 20,
+       mb = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
+       Ab = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0,  … [truncated]
+     const Fb = class {
+       constructor() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
+         const Lb = "function" == typeof bb ? bb : function(bb) {
+           let Lb = 0,
+             Qb = 0,
+             Yb = 0,
+             Vb = 1;
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L164-L285` → after: `L510-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L510-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/182.js#L510-L701) · [Before (L164-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/182.js#L164-L285)

```diff
-           }), [ss]), Cs
-         }(Cs),
-         os = (0, xs.b)(),
-         {
-           openInGameMenuName: Es,
-           openEverythingMenuName: Ps
-         } = (0, Ds.j)(["openInGameMenuName", "openEverythingMenuName"]),
-         Hs = !os && null === Es && null === Ps;
-       (0, ks.useEffect)((() => {
-         Cs.setShowing(Hs)
-       }), [Cs, Hs]);
-       const Ms = Boolean(ts.path);
-       return (0, ks.useEffect)((() => {
-         if (Ms) return (0, hs.g)()
-       }), [Ms]), Hs ? (0, fs.jsxs)(fs.Fragment, {
-         children: [ts.path && (0, fs.jsx)(zs.d, {
- ... (106 more removed lines; see GitHub link above)
+           }();
+           Lb = Hb(" "), Qb = Hb(" "), Yb = Hb(" "), Lb -= Hb(bb), Lb < 0 && (Lb += 1);
+           Qb -= Hb(bb), Qb < 0 && (Qb += 1);
+           Yb -= Hb(bb), Yb < 0 && (Yb += 1);
+           return function() {
+             const bb = 2091639 * Lb + 2.3283064365386963e-10 * Vb;
+             return Lb = Qb, Qb = Yb, Yb = bb - (Vb = 0 | bb)
+           }
+         }(bb);
+         this.p = function(bb) {
+           const Lb = new Uint8Array(256);
+           for (let Qb = 0; Qb < 256; Qb++) Lb[Qb] = Qb;
+           for (let Qb = 0; Qb < 255; Qb++) {
+             const Yb = Qb + ~~(bb() * (256 - Qb)),
+               Vb = Lb[Qb];
+             Lb[Qb] = Lb[Yb], Lb[Yb] = Vb
+ ... (176 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/183.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/183.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad)

#### 1. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/183.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/183.js#L4)

```diff
-   10954: (ss, Cs, ts) => {
+   11056: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L8-L22` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/183.js#L8-L32) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/183.js#L8-L22)

```diff
-     var ks = ts(10961),
-       os = ts(707),
-       Es = ts(763);
- 
-     function Ps(ss) {
-       var Cs, ts;
-       if ((0, os.N)(ss)) return !0;
-       const Ps = null !== (Cs = null === (ts = Es.siteUsedData[Es.siteUsed]) || void 0 === ts ? void 0 : ts.adConfig.showRewardedAds) && void 0 !== Cs && Cs;
-       for (const os in ss) {
-         const Cs = ss[os];
-         if (null !== Cs && void 0 !== Cs && Cs.items)
-           for (const ss in Cs.items)
-             if ((0, ks.m)(Cs.items[ss], Ps)) return !1
-       }
-       return !0
+     var Yb = Qb(23),
+       Vb = Qb(1477),
+       Hb = Qb(7026),
+       Sb = Qb(1569);
+ 
+     function rb(bb) {
+       let {
+         note: Lb
+       } = bb;
+       const {
+         t: Qb
+       } = (0, Vb.F)(), {
+         clientEscMenuOptions: rb
+       } = (0, Yb.m)(["clientEscMenuOptions"]);
+       return (0, Sb.jsx)(Hb.c, {
+         label: Qb("touchSettings:actionButtons"),
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L25-L29` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/183.js#L35-L38) · [Before (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/183.js#L25-L29)

```diff
-   67117: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       getClientGameLeaderboardKey: () => ks.x,
-       getClientGameMapKey: () => ks.y,
-       shopIsEmpty: () => os.d
+   11046: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => uQ,
+       f: () => qQ
```

#### 4. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L31-L34` → after: `L40-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L40-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/183.js#L40-L220) · [Before (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/183.js#L31-L34)

```diff
-     var ks = ts(3865),
-       os = ts(10954)
-   },
-   10961: (ss, Cs, ts) => {
+     var Yb = Qb(1477),
+       Vb = Qb(73),
+       Hb = Qb(2383),
+       Sb = Qb(2395),
+       rb = Qb(1385),
+       fb = Qb.n(rb),
+       mb = Qb(1811),
+       Ab = Qb(23),
+       Fb = Qb(111),
+       wb = Qb(787),
+       Xb = Qb(7026),
+       Gb = Qb(3813),
+       Tb = Qb(967),
+       kb = Qb(2404),
+       ib = Qb(2407),
+       ab = Qb(11051),
+ ... (165 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L36` → after: `L222-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/183.js#L222-L225) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/183.js#L36)

```diff
-       return !ss.hidden && (Cs || !ss.isRewardedAd)
+       var Qb;
+       bb.contains(document.activeElement) && Lb.focus({
+         preventScroll: !0
+       }), null === (Qb = (0, Mb.d)()) || void 0 === Qb || Qb.handOverPadFocus(bb, Lb)
```

#### 6. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L40` → after: `L229-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/183.js#L229-L231) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/183.js#L40)

```diff
-       return "object" === typeof ss ? ss.option : ss
+       const Lb = bb.closest("[data-hud-row]"),
+         Qb = null === Lb || void 0 === Lb ? void 0 : Lb.querySelector(".HudElementRowName");
+       return !(!Lb || !Qb) && (tb(Lb, Qb), !0)
```

#### 7. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L45-L48` → after: `L973-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L973-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/183.js#L973-L1127) · [Before (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/183.js#L45-L48)

```diff
-       if ("dropdown" === (null === (ts = ss.userInput) || void 0 === ts ? void 0 : ts.type) && "object" === typeof ss.userInput.dropdownOptions[0]) {
-         for (const ts of ss.userInput.dropdownOptions)
-           if (os(ts) === Cs) return "object" === typeof ts ? ts.cost : ss.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", ss, "input:", Cs)
+       let {
+         selected: Qb,
+         layout: Vb,
+         actionButtons: Hb,
+         keyNames: Sb,
+         overlaps: rb,
+         scaleCaps: Ab,
+         joystickFixed: Fb,
+         onScale: wb,
+         onHidden: Xb,
+         onReset: Gb,
+         locked: Tb,
+         lockable: kb,
+         onLocked: ib,
+         extra: ab
+       } = bb;
+ ... (139 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L55-L56` → after: `L1708-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1708-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/183.js#L1708-L2196) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/183.js#L55-L56)

```diff
-       const os = null !== (ks = ts.excludedPlayers) && void 0 !== ks ? ks : [Cs];
-       return ss.filter((ss => !os.includes(ss)))
+       const {
+         layout: Qb,
+         orientation: Hb,
+         selected: Sb,
+         onSelect: rb,
+         onMove: mb,
+         canMove: Ab,
+         actionButtons: Fb,
+         joystickFixed: wb,
+         presence: Xb,
+         keyNames: Tb,
+         maxHeight: kb,
+         fill: ib = !1,
+         apiRef: ab
+       } = bb, {
+         t: lb
+ ... (473 more added lines; see GitHub link above)
```
