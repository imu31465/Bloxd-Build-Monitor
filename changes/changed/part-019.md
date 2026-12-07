# Changed — Bundle Modifications Report (Part 019 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `19 / 82` (**322** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 3. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/314.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/314.js#L6)

```diff
-       e: () => ks
+       e: () => rb,
+       f: () => Hb
```

#### 4. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L9-L19` → after: `L20-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L20-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/314.js#L20-L252) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/314.js#L9-L19)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? ks.ShadersRepository : ks.ShadersRepositoryWGSL
-       }
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? ks.ShadersStore : ks.ShadersStoreWGSL
-       }
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? ks.IncludesShadersStore : ks.IncludesShadersStoreWGSL
-       }
-     }
-     ks.ShadersRepository = "src/Shaders/", ks.ShadersStore = {}, ks.IncludesShadersStore = {}, ks.ShadersRepositoryWGSL = "src/ShadersWGSL/", ks.ShadersStoreWGSL = {}, ks.IncludesShadersStoreWGSL = {}
+       constructor(bb, Lb) {
+         this.version = "0.7.0";
+         var Qb = Object.assign({}, new Sb, Lb || {});
+         this.element = bb || document, this.rLb = !!Qb.rLb, this.stopPropagation = !!Qb.stopPropagation, this.fLb = !!Qb.fLb, this.disabled = !!Qb.disabled, this.filterEvents = (bb, Lb) => !0, this.ignoreEvent = bb => !1, this.down = new Yb.EventEmitter, this.up = new Yb.EventEmi … [truncated]
+           dx: 0,
+           dy: 0,
+           rHb: 0,
+           fHb: 0,
+           mHb: 0
+         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
+           lastX: 0,
+           lastY: 0,
+           currID: null
+         }, "loading" !== document.readyState ? mb(this) : document.addEventListener("DOMContentLoaded", (bb => {
+           mb(this)
+         }), {
+ ... (217 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L21-L32` → after: `L254-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L254-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/314.js#L254-L278) · [Before (L21-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/314.js#L21-L32)

```diff
-   67160: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       postprocessVertexShader: () => Ps
-     });
-     var ks = ts(43442);
-     const os = "postprocessVertexShader",
-       Es = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     ks.e.ShadersStore[os] || (ks.e.ShadersStore[os] = Es);
-     const Ps = {
-       name: os,
-       shader: Es
-     }
+   42678: (bb, Lb, Qb) => {
+     function Yb(bb, Lb, Qb, Yb, Vb) {
+       var Hb = {};
+       return Object.keys(Yb).forEach((function(bb) {
+         Hb[bb] = Yb[bb]
+       })), Hb.enumerable = !!Hb.enumerable, Hb.configurable = !!Hb.configurable, ("value" in Hb || Hb.initializer) && (Hb.writable = !0), Hb = Qb.slice().reverse().reduce((function(Qb, Yb) {
+         return Yb(bb, Lb, Qb) || Qb
+       }), Hb), Vb && void 0 !== Hb.initializer && (Hb.value = Hb.initializer ? Hb.initializer.call(Vb) : void 0, Hb.initializer = void 0), void 0 === Hb.initializer && (Object.defineProperty(bb, Lb, Hb), Hb = null), Hb
+     }
+     Qb.d(Lb, {
+       c: () => Yb
+     })
+   },
+   42673: (bb, Lb, Qb) => {
+     function Yb(bb, Lb, Qb, Yb) {
+       Qb && Object.defineProperty(bb, Lb, {
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/315.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/315.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b)

#### 1. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L4-L12)

```diff
-   43659: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ds,
-       f: () => xs,
-       i: () => zs,
-       k: () => qs,
-       o: () => hs,
-       q: () => Os,
-       r: () => ps
+   43443: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => sL
```

#### 2. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L14-L217` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L8-L22) · [Before (L14-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L14-L217)

```diff
-     var ks = ts(41872),
-       os = ts(43664);
- 
-     function Es(ss, Cs, ts, ks) {
-       switch (Cs) {
-         case 5120: {
-           let Cs = ss.getInt8(ts);
-           return ks && (Cs = Math.max(Cs / 127, -1)), Cs
-         }
-         case 5121: {
-           let Cs = ss.getUint8(ts);
-           return ks && (Cs /= 255), Cs
-         }
-         case 5122: {
-           let Cs = ss.getInt16(ts, !0);
-           return ks && (Cs = Math.max(Cs / 32767, -1)), Cs
- ... (188 more removed lines; see GitHub link above)
+     const Yb = 2.5,
+       Vb = 1500,
+       Hb = {
+         jingle: 3,
+         scatter: 2,
+         reindeer: 0,
+         mistletoe: 0
+       };
+     var Sb = Qb(73),
+       rb = Qb(3852),
+       fb = Qb(1385),
+       mb = Qb.n(fb),
+       Ab = Qb(40172),
+       Fb = Qb(1477),
+       wb = Qb(1804);
```

#### 3. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L220-L271` → after: `L25-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L25-L29) · [Before (L220-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L220-L271)

```diff
-       let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (Array.isArray(ss)) {
-         for (let os = 0; os < Cs; os++)
-           if (ss[ts + os] - ks > 65535) return !0;
-         return !1
-       }
-       return 4 === ss.BYTES_PER_ELEMENT
-     }
- 
-     function qs(ss) {
-       const Cs = ss.buffer;
-       if (Cs instanceof ArrayBuffer) return ss;
-       const ts = new ArrayBuffer(ss.byteLength);
-       return new Uint8Array(ts).set(new Uint8Array(Cs, ss.byteOffset, ss.byteLength)), ts
-     }
- ... (36 more removed lines; see GitHub link above)
+       (0, Sb.useLayoutEffect)((() => {
+         if (!Lb) return;
+         const Qb = document.documentElement.classList;
+         return Qb.add(bb), () => {
+           Qb.remove(bb)
```

#### 4. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L273-L275` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L31) · [Before (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L273-L275)

```diff
-         for (const os of this.children) ks += os.process(ss, Cs, ts);
-         return this.additionalDefineKey && (ss[this.additionalDefineKey] = this.additionalDefineValue || "true", ts[this.additionalDefineKey] = ss[this.additionalDefineKey]), ks
-       }
+       }), [bb, Lb])
```

#### 5. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L279-L293` → after: `L45-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L45-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L45-L101) · [Before (L279-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L279-L293)

```diff
-         this._lines = []
-       }
-       get currentLine() {
-         return this._lines[this.lineIndex]
-       }
-       get canRead() {
-         return this.lineIndex < this._lines.length - 1
-       }
-       set lines(ss) {
-         this._lines.length = 0;
-         for (const Cs of ss) {
-           if (!Cs || "\r" === Cs) continue;
-           if ("#" === Cs[0]) {
-             this._lines.push(Cs);
-             continue
+         this.round = {
+           wire: ["none"],
+           endsAt: 0
+         }, this.self = {
+           reloadEndsAt: 0,
+           reloadMs: 1,
+           frozenEndsAt: 0,
+           frozenMs: 1,
+           thawing: !1,
+           protectedEndsAt: 0,
+           frost: 0,
+           frostMax: 1
+         }, this.toasts = {
+           plate: null,
+           big: null,
+           intro: null
+ ... (41 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L295-L439` → after: `L103-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L103-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L103-L129) · [Before (L295-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L295-L439)

```diff
-           const ss = Cs.trim();
-           if (!ss) continue;
-           if (ss.startsWith("//")) {
-             this._lines.push(Cs);
-             continue
-           }
-           const ts = ss.indexOf(";");
-           if (-1 === ts) this._lines.push(ss);
-           else if (ts === ss.length - 1) ss.length > 1 && this._lines.push(ss);
-           else {
-             const ss = Cs.split(";");
-             for (let Cs = 0; Cs < ss.length; Cs++) {
-               let ts = ss[Cs];
-               ts && (ts = ts.trim(), ts && this._lines.push(ts + (Cs !== ss.length - 1 ? ";" : "")))
-             }
-           }
- ... (129 more removed lines; see GitHub link above)
+         }, Tb.i.YF(ab, this.toasts, !0)
+       }
+       receiveMarkers(bb) {
+         this.markers = bb, this.markersAt = performance.now(), Tb.i.YF(lb, this.markers, !0)
+       }
+       receiveRoundEnd(bb) {
+         const Lb = "roundEnd" === bb[0] ? performance.now() + bb[6] : 0;
+         this.roundEnd = {
+           wire: bb,
+           key: this.roundEnd.key + 1,
+           nextAt: Lb
+         }, Tb.i.YF(Nb, this.roundEnd, !0)
+       }
+       receiveItem(bb) {
+         let [Lb, Qb, Yb, Vb] = bb;
+         this.item = {
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L442-L451` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L132) · [Before (L442-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L442-L451)

```diff
-     var Ds = ts(43468),
-       qs = ts(43463);
-     const fs = /defined\s*?\((.+?)\)/g,
-       Hs = /defined\s*?\[(.+?)\]/g,
-       Ts = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
-       Ms = /__decl__/,
-       ws = /light\{X\}.(\w*)/g,
-       Xs = /\{X\}/g,
-       As = [],
-       Ss = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
+     var gb = Qb(1569);
```

#### 8. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L454-L486` → after: `L135-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L135-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L135-L161) · [Before (L454-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L454-L486)

```diff
-       ss.processor && ss.processor.initializeShaders && ss.processor.initializeShaders(ss.processingContext)
-     }
- 
-     function ns(ss, Cs, ts, ks) {
-       Cs.processor?.preProcessShaderCode && (ss = Cs.processor.preProcessShaderCode(ss, Cs.isFragment)), bs(ss, Cs, (ss => {
-         Cs.processCodeAfterIncludes && (ss = Cs.processCodeAfterIncludes(Cs.isFragment ? "fragment" : "vertex", ss, Cs.defines));
-         const os = function(ss, Cs, ts) {
-           let ks = function(ss, Cs) {
-             if (Cs.processor?.noPrecision) return ss;
-             const ts = Cs.shouldUseHighPrecisionShader; - 1 === ss.indexOf("precision highp float") ? ss = ts ? "precision highp float;\n" + ss : "precision mediump float;\n" + ss : ts || (ss = ss.replace("precision highp float", "precision mediump float"));
-             return ss
-           }(ss, Cs);
-           if (!Cs.processor) return ks;
-           if (0 === Cs.processor.shaderLanguage && -1 !== ks.indexOf("#version 3") && (ks = ks.replace("#version 300 es", ""), !Cs.processor.parseGLES3)) return ks;
-           const os = Cs.defines,
-             Es = Bs(Cs, ts);
- ... (17 more removed lines; see GitHub link above)
+       let {
+         className: Lb
+       } = bb;
+       return (0, gb.jsx)("svg", {
+         className: Lb,
+         viewBox: "-12 -12 24 24",
+         "aria-hidden": !0,
+         children: (0, gb.jsx)("g", {
+           stroke: "currentColor",
+           strokeWidth: "2.2",
+           strokeLinecap: "round",
+           fill: "none",
+           children: [0, 60, 120].map((bb => (0, gb.jsxs)("g", {
+             transform: `rotate(${bb})`,
+             children: [(0, gb.jsx)("line", {
+               x1: "0",
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L490-L500` → after: `L165-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L165-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L165-L208) · [Before (L490-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L490-L500)

```diff
-       const Cs = /defined\((.+)\)/.exec(ss);
-       if (Cs && Cs.length) return new zs(Cs[1].trim(), "!" === ss[0]);
-       const ts = ["==", "!=", ">=", "<=", "<", ">"];
-       let ks = "",
-         os = 0;
-       for (ks of ts)
-         if (os = ss.indexOf(ks), os > -1) break;
-       if (-1 === os) return new zs(ss);
-       const Es = ss.substring(0, os).trim(),
-         Ps = ss.substring(os + ks.length).trim();
-       return new xs(Es, ks, Ps)
+       let {
+         className: Lb
+       } = bb;
+       return (0, gb.jsxs)("svg", {
+         className: Lb,
+         viewBox: "0 0 24 28",
+         "aria-hidden": !0,
+         children: [(0, gb.jsx)("circle", {
+           cx: "12",
+           cy: "19",
+           r: "7.5",
+           fill: "currentColor"
+         }), (0, gb.jsx)("circle", {
+           cx: "12",
+           cy: "8.5",
+           r: "5",
+ ... (28 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L503-L522` → after: `L211-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L211-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L211-L241) · [Before (L503-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L503-L522)

```diff
-     function Vs(ss, Cs) {
-       const ts = new Ps,
-         ks = ss.substring(0, Cs);
-       let os = ss.substring(Cs);
-       return os = os.substring(0, (os.indexOf("//") + 1 || os.length + 1) - 1).trim(), ts.testExpression = "#ifdef" === ks ? new zs(os) : "#ifndef" === ks ? new zs(os, !0) : function(ss) {
-         ss = ss.replace(fs, "defined[$1]");
-         const Cs = Os.infixToPostfix(ss),
-           ts = [];
-         for (const os of Cs)
-           if ("||" !== os && "&&" !== os) ts.push(os);
-           else if (ts.length >= 2) {
-           let ss = ts[ts.length - 1],
-             Cs = ts[ts.length - 2];
-           ts.length -= 2;
-           const ks = "&&" == os ? new ps : new hs;
-           "string" === typeof ss && (ss = ss.replace(Hs, "defined($1)")), "string" === typeof Cs && (Cs = Cs.replace(Hs, "defined($1)")), ks.leftOperand = "string" === typeof Cs ? ls(Cs) : Cs, ks.rightOperand = "string" === typeof ss ? ls(ss) : ss, ts.push(ks)
- ... (4 more removed lines; see GitHub link above)
+     function Kb(bb) {
+       let {
+         className: Lb
+       } = bb;
+       return (0, gb.jsxs)("svg", {
+         className: Lb,
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: [(0, gb.jsx)("rect", {
+           x: "3",
+           y: "9",
+           width: "18",
+           height: "13",
+           fill: "#d7263d"
+         }), (0, gb.jsx)("rect", {
+           x: "2",
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L525-L538` → after: `L244-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L244-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L244-L259) · [Before (L525-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L525-L538)

```diff
-     function Gs(ss, Cs, ts, os) {
-       let Es;
-       for (; as(ss, ts, os);) {
-         Es = ss.currentLine;
-         const Ps = Es.substring(0, 5).toLowerCase();
-         if ("#else" === Ps) {
-           const ts = new ks;
-           return Cs.children.push(ts), void as(ss, ts, os)
-         }
-         if ("#elif" === Ps) {
-           const ss = Vs(Es, 5);
-           Cs.children.push(ss), ts = ss
-         }
-       }
+     function pb(bb) {
+       let {
+         className: Lb
+       } = bb;
+       return (0, gb.jsx)("svg", {
+         className: Lb,
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: (0, gb.jsx)("path", {
+           d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
+           fill: "#ffd23f",
+           stroke: "#12202e",
+           strokeWidth: "1.4",
+           strokeLinejoin: "round"
+         })
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L540-L582` → after: `L261-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L261-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L261-L537) · [Before (L540-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L540-L582)

```diff
- 
-     function as(ss, Cs, ts) {
-       for (; ss.canRead;) {
-         ss.lineIndex++;
-         const os = ss.currentLine;
-         if (os.indexOf("#") >= 0) {
-           const ks = Ss.exec(os);
-           if (ks && ks.length) {
-             switch (ks[0]) {
-               case "#ifdef": {
-                 const ks = new Es;
-                 Cs.children.push(ks);
-                 const Ps = Vs(os, 6);
-                 ks.children.push(Ps), Gs(ss, ks, Ps, ts);
-                 break
-               }
- ... (27 more removed lines; see GitHub link above)
+     const Mb = {
+       gift: {
+         Icon: Kb,
+         fill: "Gold"
+       },
+       crate: {
+         Icon: function(bb) {
+           let {
+             className: Lb
+           } = bb;
+           return (0, gb.jsxs)("svg", {
+             className: Lb,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, gb.jsx)("rect", {
+               x: "3",
+ ... (261 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L584-L591` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L539) · [Before (L584-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L584-L591)

```diff
-       return !1
-     }
- 
-     function Fs(ss, Cs, ts, Es) {
-       const Ps = new ks,
-         Os = new os;
-       return Os.lineIndex = -1, Os.lines = ss.split("\n"), as(Os, Ps, Es), Ps.process(Cs, ts, Es)
-     }
+     };
```

#### 14. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L593-L600` → after: `L541-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L541-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L541-L554) · [Before (L593-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L593-L600)

```diff
-     function Bs(ss, Cs) {
-       const ts = ss.defines,
-         ks = {};
-       for (const os of ts) {
-         const ss = os.replace("#define", "").replace(";", "").trim().split(" ");
-         ks[ss[0]] = ss.length > 1 ? ss[1] : ""
-       }
-       return 0 === ss.processor?.shaderLanguage && (ks.GL_ES = "true"), ks.__VERSION__ = ss.version, ks[ss.platformName] = "true", (0, qs.h)(ks, Cs?.isNDCHalfZRange, Cs?.hOs, Cs?.useExactSrgbConversions), ks
+     function ob(bb) {
+       let {
+         icon: Lb,
+         className: Qb
+       } = bb;
+       if (!Lb || !(Lb in Mb)) return null;
+       const {
+         Icon: Yb,
+         fill: Vb
+       } = Mb[Lb];
+       return (0, gb.jsx)("div", {
+         className: `FortsBadge Fill-${Vb}${Qb?` ${Qb}`:""}`,
+         children: (0, gb.jsx)(Yb, {})
+       })
```

#### 15. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L603-L622` → after: `L558-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L558-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L558-L569) · [Before (L603-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L603-L622)

```diff
-     function bs(ss, Cs, ts) {
-       let ks;
-       for (As.length = 0; null !== (ks = Ts.exec(ss));) As.push(ks);
-       let os = [ss],
-         Es = !1;
-       for (const Os of As) {
-         let ss = Os[1];
-         if (-1 !== ss.indexOf("__decl__") && (ss = ss.replace(Ms, ""), Cs.supportsUniformBuffers && (ss = ss.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), ss += "Declaration"), !Cs.includesShadersStore[ss]) {
-           const ks = Cs.shadersRepository + "ShadersInclude/" + ss + ".fx";
-           return void cs.loadFile(ks, (ks => {
-             Cs.includesShadersStore[ss] = ks, bs(os.join(""), Cs, ts)
-           }))
-         } {
-           let ts = Cs.includesShadersStore[ss];
-           if (Os[2]) {
-             const ss = Os[3].split(",");
- ... (4 more removed lines; see GitHub link above)
+     function Ib(bb) {
+       const [Lb, Qb] = (0, Sb.useState)(null);
+       return (0, Sb.useLayoutEffect)((() => {
+         if (!bb) return;
+         const Lb = [jb.h, jb.i].map((bb => document.querySelector(`.${bb}`))).filter((bb => null !== bb)),
+           Yb = () => {
+             const Yb = bb.getBoundingClientRect();
+             let Vb = null;
+             for (const bb of Lb) {
+               const Lb = bb.getBoundingClientRect();
+               var Hb;
+               if (Lb.width > 0 && Yb.left < Lb.right + jb.d && Yb.right > Lb.left - jb.d) Vb = Math.max(null !== (Hb = Vb) && void 0 !== Hb ? Hb : 0, Math.ceil(Lb.bottom) + jb.d / 2)
```

#### 16. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L624-L642` → after: `L571-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L571-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L571-L578) · [Before (L624-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L624-L642)

```diff
-           }
-           if (Os[4]) {
-             const ss = Os[5];
-             if (-1 !== ss.indexOf("..")) {
-               const ks = ss.split(".."),
-                 os = parseInt(ks[0]);
-               let Es = parseInt(ks[1]),
-                 Ps = ts.slice(0);
-               ts = "", isNaN(Es) && (Es = Cs.indexParameters[ks[1]]);
-               for (let ss = os; ss < Es; ss++) Cs.supportsUniformBuffers || (Ps = Ps.replace(ws, ((ss, Cs) => Cs + "{X}"))), ts += Ps.replace(Xs, ss.toString()) + "\n"
-             } else Cs.supportsUniformBuffers || (ts = ts.replace(ws, ((ss, Cs) => Cs + "{X}"))), ts = ts.replace(Xs, ss)
-           }
-           const ks = [];
-           for (const ss of os) {
-             const Cs = ss.split(Os[0]);
-             for (let ss = 0; ss < Cs.length - 1; ss++) ks.push(Cs[ss]), ks.push(ts);
- ... (3 more removed lines; see GitHub link above)
+             Qb(Vb)
+           };
+         Yb();
+         const Vb = new ResizeObserver(Yb);
+         Vb.observe(bb);
+         for (const bb of Lb) Vb.observe(bb);
+         return window.addEventListener("resize", Yb), () => {
+           Vb.disconnect(), window.removeEventListener("resize", Yb)
```

#### 17. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L644-L647` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L580) · [Before (L644-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L644-L647)

```diff
-       }
-       As.length = 0;
-       const Ps = os.join("");
-       Es ? bs(Ps.toString(), Cs, ts) : ts(Ps)
+       }), [bb]), Lb
```

#### 18. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L650-L668` → after: `L583-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L583-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L583-L596) · [Before (L650-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L650-L668)

```diff
-       loadFile: (ss, Cs, ts, ks, os, Es) => {
-         throw (0, Ds.j)("FileTools")
-       }
-     }
-   },
-   43463: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => os,
-       e: () => Es,
-       h: () => Os,
-       i: () => Ps,
-       m: () => zs
-     });
-     var ks = ts(43468);
-     const os = {};
- 
- ... (3 more removed lines; see GitHub link above)
+         victory: "snowballFortsHud:victory",
+         defeat: "snowballFortsHud:defeat",
+         draw: "snowballFortsHud:draw"
+       },
+       Ob = {
+         freezer: {
+           title: "snowballFortsHud:topFreezer",
+           count: "snowballFortsHud:freezes"
+         },
+         thawer: {
+           title: "snowballFortsHud:bestFriend",
+           count: "snowballFortsHud:thaws"
+         }
+       };
```

#### 19. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L670-L673` → after: `L598-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L598-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L598-L653) · [Before (L670-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L670-L673)

```diff
-     function Ps(ss, Cs, ts, Es, Ps, Os, zs) {
-       const hs = zs || os.loadFile;
-       if (!hs) throw (0, ks.j)("FileTools");
-       return hs(ss, Cs, ts, Es, Ps, Os)
+     function Bb(bb) {
+       let {
+         toast: Lb,
+         team: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, Fb.F)(), Vb = function(bb) {
+         const [, Lb] = (0, Sb.useState)(0);
+         return (0, Sb.useEffect)((() => {
+           const Qb = bb ? bb.until - performance.now() : 0;
+           if (Qb <= 0) return;
+           const Yb = window.setTimeout((() => {
+             Lb((bb => bb + 1))
+           }), Qb);
+           return () => {
+ ... (40 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L676-L681` → after: `L656-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L656-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L656-L669) · [Before (L676-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L676-L681)

```diff
-     function Os(ss, Cs, ts, ks) {
-       if (ss) return Cs ? ss.IS_NDC_HALF_ZRANGE = "" : delete ss.IS_NDC_HALF_ZRANGE, ts ? ss.USE_REVERSE_DEPTHBUFFER = "" : delete ss.USE_REVERSE_DEPTHBUFFER, void(ks ? ss.USE_EXACT_SRGB_CONVERSIONS = "" : delete ss.USE_EXACT_SRGB_CONVERSIONS);
-       {
-         let ss = "";
-         return Cs && (ss += "#define IS_NDC_HALF_ZRANGE"), ts && (ss && (ss += "\n"), ss += "#define USE_REVERSE_DEPTHBUFFER"), ks && (ss && (ss += "\n"), ss += "#define USE_EXACT_SRGB_CONVERSIONS"), ss
-       }
+     function hb(bb) {
+       let {
+         icon: Lb,
+         text: Qb
+       } = bb;
+       return (0, gb.jsxs)("div", {
+         className: "FortsStep",
+         children: [(0, gb.jsx)(ob, {
+           icon: Lb,
+           className: "FortsStepBadge"
+         }), (0, gb.jsx)("span", {
+           children: Qb
+         })]
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L684-L727` → after: `L748-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L748-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L748-L783) · [Before (L684-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L684-L727)

```diff
-     function zs(ss, Cs) {
-       let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         ks = arguments.length > 3 ? arguments[3] : void 0;
-       switch (ss) {
-         case 3: {
-           const ss = new Int8Array(Cs);
-           return ks && ss.set(new Int8Array(ks)), ss
-         }
-         case 0: {
-           const ss = new Uint8Array(Cs);
-           return ks && ss.set(new Uint8Array(ks)), ss
-         }
-         case 4: {
-           const ss = "number" !== typeof Cs ? new Int16Array(Cs) : new Int16Array(ts ? Cs / 2 : Cs);
-           return ks && ss.set(new Int16Array(ks)), ss
-         }
- ... (28 more removed lines; see GitHub link above)
+     function Cb(bb) {
+       let {
+         store: Lb
+       } = bb;
+       const {
+         t: Qb
+       } = (0, Fb.F)(), [Yb, Vb] = (0, wb.h)(zb, Lb.board);
+       return Yb || 0 !== Vb.length ? (0, gb.jsxs)("div", {
+         className: "FortsStarBoard",
+         children: [Yb && (0, gb.jsxs)("div", {
+           className: "FortsStarBoardNext",
+           children: [Qb("snowballFortsHud:nextMapLabel"), (0, gb.jsx)("b", {
+             children: Yb
+           })]
+         }), Vb.length > 0 && (0, gb.jsxs)("div", {
+           className: "FortsStarBoardTitle",
+ ... (20 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L729-L737` → after: `L785-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L785-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L785-L796) · [Before (L729-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L729-L737)

```diff
-   },
-   43468: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => hs,
-       g: () => ps,
-       i: () => zs,
-       j: () => os
-     });
-     const ks = {};
+     const qb = {
+         jingle: "snowballFortsHud:itemJingle",
+         reindeer: "snowballFortsHud:itemReindeer",
+         mistletoe: "snowballFortsHud:itemMistletoe",
+         scatter: "snowballFortsHud:itemScatter"
+       },
+       ub = {
+         jingle: "snowballFortsHud:itemJingleHint",
+         reindeer: "snowballFortsHud:itemReindeerHint",
+         mistletoe: "snowballFortsHud:itemMistletoeHint",
+         scatter: "snowballFortsHud:itemScatterHint"
+       };
```

#### 23. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L740` → after: `L799-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L799-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L799-L839) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L740)

```diff
-       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !ks[ss]) return ks[ss] = !0, `${ss} needs to be imported before as it contains a side-effect required by your code.`
+       let {
+         store: Lb
+       } = bb;
+       const {
+         t: Qb
+       } = (0, Fb.F)(), Yb = (0, wb.h)(xb, Lb.item), Vb = (0, Gb.g)(Yb.endsAt);
+       if (!Yb.item || Vb <= 0) return null;
+       const Sb = Hb[Yb.item];
+       return (0, gb.jsxs)("div", {
+         className: mb()("FortsItemChip", `Item-${Yb.item}`),
+         children: [(0, gb.jsx)(ob, {
+           icon: Yb.item,
+           className: "FortsItemBadge"
+         }), (0, gb.jsxs)("div", {
+           className: "FortsItemBody",
+           children: [(0, gb.jsxs)("div", {
+ ... (25 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L742-L752` → after: `L841-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L841-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L841-L867) · [Before (L742-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L742-L752)

```diff
-     const Es = {};
-     let Ps = !1,
-       Os = 0;
- 
-     function zs(ss, Cs) {
-       let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const ks = function() {
-         if ((ts || Ps) && 0 === Os) {
-           const ts = `${ss}.${Cs}`;
-           Es[ts] || (Es[ts] = !0, console.warn(`[Babylon.js] ${ts}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
-         }
+     const yb = (0, Sb.forwardRef)((function(bb, Lb) {
+         let {
+           item: Qb
+         } = bb;
+         const {
+           t: Yb
+         } = (0, Fb.F)(), {
+           Icon: Vb,
+           fill: Hb
+         } = Mb[Qb && Qb in Mb ? Qb : "crate"];
+         return (0, gb.jsxs)("div", {
+           ref: Lb,
+           className: "FortsMarker Kind-crate",
+           children: [(0, gb.jsx)("div", {
+             className: `FortsCrateBadge Fill-${Hb}`,
+             children: (0, gb.jsx)(Vb, {
+ ... (11 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L758` → after: `L871-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L871-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L871-L916) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L758)

```diff
-       return !!ss && !ss.__isSideEffectStub
+       let {
+         store: Lb,
+         reticle: Qb,
+         markers: Yb
+       } = bb;
+       const Vb = (0, wb.h)(kb, Lb.round),
+         Hb = (0, wb.h)(ib, Lb.self),
+         Sb = (0, wb.h)(ab, Lb.toasts),
+         rb = (0, wb.h)(lb, Lb.markers),
+         fb = (0, wb.h)(sb, Lb.frozenBy),
+         mb = "roundEnd" === (0, wb.h)(Nb, Lb.roundEnd).wire[0],
+         Fb = "round" === Vb.wire[0] ? Vb.wire[1] : null;
+       return (0, gb.jsxs)(gb.Fragment, {
+         children: [(0, gb.jsx)(bL, {
+           wire: rb,
+           markers: Yb
+ ... (30 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L760-L770` → after: `L918-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L918-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L918-L943) · [Before (L760-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L760-L770)

```diff
- 
-     function ps(ss, Cs) {
-       return {
-         get() {},
-         set(ss) {
-           Object.defineProperty(this, Cs, {
-             value: ss,
-             writable: !0,
-             configurable: !0,
-             enumerable: !0
-           })
+     const Zb = (0, Sb.memo)((function(bb) {
+       let {
+         round: Lb,
+         markers: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, Fb.F)(), [Vb, Hb] = (0, Sb.useState)(null), rb = Ib(Vb), fb = "round" === Lb.wire[0] ? Lb.wire[5] : null;
+       if ((0, Sb.useLayoutEffect)((() => {
+           if (!Vb) return;
+           const bb = Vb.querySelector(".FortsClock"),
+             Lb = () => {
+               Qb.setTopBarBottom((null !== bb && void 0 !== bb ? bb : Vb).getBoundingClientRect().bottom), Qb.refreshRootFont()
+             };
+           Lb();
+           const Yb = new ResizeObserver(Lb);
+ ... (10 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L772-L779` → after: `L945-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L945-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L945-L1006) · [Before (L772-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L772-L779)

```diff
-         configurable: !0,
-         enumerable: !0
-       }
-     }
-   },
-   43456: (ss, Cs, ts) => {
-     function ks() {
-       return "undefined" !== typeof window
+         children: [(0, gb.jsxs)("div", {
+           className: "FortsCrest Ice",
+           children: [(0, gb.jsx)(Jb, {
+             className: "FortsCrestIcon"
+           }), (0, gb.jsx)("span", {
+             children: Yb("snowballFortsHud:ice")
+           }), "Ice" === Ab && (0, gb.jsx)("em", {
+             children: Yb("snowballFortsHud:you")
+           })]
+         }), (0, gb.jsxs)("div", {
+           className: "FortsTrack",
+           children: [(0, gb.jsx)("div", {
+             className: "FortsTrackIce",
+             style: {
+               width: `${Tb}%`
+             }
+ ... (46 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L782-L783` → after: `L1042-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1042-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1042-L1069) · [Before (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L782-L783)

```diff
-     function os() {
-       return "undefined" !== typeof navigator
+     function Rb(bb) {
+       let {
+         self: Lb
+       } = bb;
+       const {
+         frost: Qb,
+         frostMax: Yb,
+         frozenEndsAt: Vb
+       } = Lb;
+       return Qb <= 0 || 0 !== Vb ? null : (0, gb.jsxs)(gb.Fragment, {
+         children: [(0, gb.jsx)("div", {
+           className: "FortsChill",
+           style: {
+             opacity: Qb / Yb
+           }
+         }), (0, gb.jsx)("div", {
+ ... (12 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L786-L787` → after: `L1072-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1072-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1072-L1125) · [Before (L786-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L786-L787)

```diff
-     function Es() {
-       return "undefined" !== typeof document
+     function db(bb) {
+       let {
+         self: Lb,
+         frozenByName: Qb,
+         markers: Yb
+       } = bb;
+       const {
+         t: Vb
+       } = (0, Fb.F)(), Hb = (0, Gb.g)(Lb.frozenEndsAt), Sb = 0 !== Lb.frozenEndsAt && Hb > 0, rb = (0, Gb.g)(Lb.protectedEndsAt) > 0 && 0 !== Lb.protectedEndsAt;
+       return Xb("FortsStateFrozen", Sb), Sb ? (0, gb.jsxs)("div", {
+         className: mb()("FortsFrozen", {
+           Thawing: Lb.thawing
+         }),
+         children: [(0, gb.jsx)("div", {
+           className: "FortsFrost"
+         }), (0, gb.jsxs)("div", {
+ ... (38 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L791-L794` → after: `L1228-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1228-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1228-L1272) · [Before (L791-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L791-L794)

```diff
-       let Cs = "",
-         ts = ss.firstChild;
-       for (; ts;) 3 === ts.nodeType && (Cs += ts.textContent), ts = ts.nextSibling;
-       return Cs
+       let {
+         toast: Lb,
+         className: Qb
+       } = bb;
+       const Yb = function(bb) {
+         const [, Lb] = (0, Sb.useState)(0);
+         (0, Sb.useEffect)((() => {
+           if (!bb) return;
+           const Qb = [bb.until, bb.until + LL].map((bb => window.setTimeout((() => {
+             Lb((bb => bb + 1))
+           }), Math.max(0, bb - performance.now()))));
+           return () => {
+             for (const bb of Qb) window.clearTimeout(bb)
+           }
+         }), [bb]);
+         const Qb = performance.now();
+ ... (29 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L796-L810` → after: `L1274-L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1274-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1274-L1275) · [Before (L796-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L796-L810)

```diff
-     ts.d(Cs, {
-       c: () => Ps,
-       d: () => Es,
-       e: () => os,
-       h: () => ks
-     })
-   },
-   43643: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => ks,
-       g: () => os,
-       k: () => Es
-     });
-     class ks extends Error {}
-     ks._setPrototypeOf = Object.setPrototypeOf || ((ss, Cs) => (ss.__proto__ = Cs, ss));
+     var YL = Qb(42103),
+       VL = Qb(42185);
```

#### 32. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L812-L818` → after: `L1277-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1277-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1277-L1280) · [Before (L812-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L812-L818)

```diff
-       MeshInvalidPositionsError: 0,
-       UnsupportedTextureError: 1e3,
-       GLTFLoaderUnexpectedMagicError: 2e3,
-       SceneLoaderError: 3e3,
-       LoadFileError: 4e3,
-       RequestFileError: 4001,
-       ReadFileError: 4002
+       frozenFriend: 0,
+       crate: 1,
+       present: 2,
+       streak: 3
```

#### 33. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L820` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1282) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L820)

```diff
-     class Es extends ks {
+     class SL {
```

#### 34. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L822-L992` → after: `L1284-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1284-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1284-L1334) · [Before (L822-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L822-L992)

```diff
-         super(ss), this.errorCode = Cs, this.innerError = ts, this.name = "RuntimeError", ks._setPrototypeOf(this, Es.prototype)
-       }
-     }
-   },
-   43632: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Bs,
-       i: () => Xs,
-       j: () => Vs,
-       l: () => as,
-       n: () => vs,
-       q: () => us,
-       r: () => ns,
-       u: () => Ls,
-       x: () => ls,
-       z: () => As
- ... (155 more removed lines; see GitHub link above)
+         this.api = bb, this.localPlayerId = Lb, this.store = Qb, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1 … [truncated]
+           width: window.innerWidth,
+           height: window.innerHeight
+         }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = rL(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = bb => {
+           this.bar = bb ? {
+             root: bb,
+             fill: bb.querySelector(".FortsThawBarFill"),
+             seconds: bb.querySelector(".FortsThawBarSeconds")
+           } : null, this.barShownPct = -1
+         }, this.bindRoot = bb => {
+           this.root = bb, this.shownSelfFrozen = !1
+         }, this.bindArrow = bb => {
+           this.arrow = bb, this.shownArrowDeg = NaN
+         }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.xJ = () => {
+           this.viewport = {
+             width: window.innerWidth,
+ ... (35 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L994-L1014` → after: `L1336-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1336-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1336-L1365) · [Before (L994-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L994-L1014)

```diff
-           ls = () => {
-             os && os.loadImage(Es, Hs)
-           };
-         if (!ws && !us && os && os.enableTexturesOffline) os.open(ls, ns);
-         else {
-           if (-1 !== Es.indexOf("file:")) {
-             const ss = decodeURIComponent(Es.substring(5).toLowerCase());
-             if (Ps.FilesToLoad[ss] && "undefined" !== typeof URL) {
-               try {
-                 let Cs;
-                 try {
-                   Cs = URL.createObjectURL(Ps.FilesToLoad[ss])
-                 } catch (Vs) {
-                   Cs = URL.createObjectURL(Ps.FilesToLoad[ss])
-                 }
-                 Hs.src = Cs, Ds = !0
- ... (5 more removed lines; see GitHub link above)
+           Vb = this.api.checkValid(this.localPlayerId) ? this.api.KJ(this.localPlayerId) : null,
+           Hb = performance.now(),
+           Sb = this.store.self.frozenEndsAt > Hb;
+         this.root && Sb !== this.shownSelfFrozen && (this.shownSelfFrozen = Sb, this.root.classList.toggle("SelfFrozen", Sb)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((bb => {
+           let [Lb] = bb;
+           return "frozenFriend" === Lb
+         })).length));
+         let rb = -1;
+         this.edgePlaced.length = 0, this.screenPlaced.length = 0;
+         const fb = (this.touch ? 3 : 2.5) * this.rootFontPx,
+           mb = this.store.markers.map(((bb, Lb) => Lb)).sort(((bb, Lb) => {
+             var Qb, Yb;
+             return (null !== (Qb = HL[this.store.markers[bb][0]]) && void 0 !== Qb ? Qb : 9) - (null !== (Yb = HL[this.store.markers[Lb][0]]) && void 0 !== Yb ? Yb : 9)
+           }));
+         for (const Ab of mb) {
+           const [Lb, mb, Fb, wb, Xb, Gb] = this.store.markers[Ab], Tb = this.markers.get(Ab);
+ ... (14 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1016-L1056` → after: `L1367-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1367-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1367-L1372) · [Before (L1016-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L1016-L1056)

```diff
-           ns()
-         }
-         return Hs
-       },
-       ns = (ss, Cs, ts, ks, os) => {
-         const Ps = new FileReader,
-           Os = {
-             onCompleteObservable: new Es.e,
-             abort: () => Ps.abort()
-           };
-         return Ps.onloadend = () => Os.onCompleteObservable.notifyObservers(Os), os && (Ps.onerror = () => {
-           os(new ws(`Unable to read ${ss.name}`, ss))
-         }), Ps.onload = ss => {
-           Cs(ss.target.result)
-         }, ts && (Ps.onprogress = ts), ks ? Ps.readAsArrayBuffer(ss) : Ps.readAsText(ss), Os
-       },
- ... (25 more removed lines; see GitHub link above)
+           lb || this.spreadOnScreen(ab);
+           const Nb = !lb && Math.hypot((ab.x - 50) / 100 * this.viewport.width, (ab.y - 50) / 100 * this.viewport.height) < fb;
+           if (this.showFlags(Ab, Tb.marker, lb, Nb), (0, YL.d)(Tb.marker, Math.round(100 * ab.x) / 100, Math.round(100 * ab.y) / 100), "frozenFriend" === Lb) {
+             const Lb = Vb && !Sb ? Math.hypot(Vb[0] - mb, Vb[2] - wb) : 1 / 0,
+               Qb = this.runThaw(Ab, Tb, Lb <= Yb, Xb, Gb, Hb);
+             Lb <= Yb && (rb = Math.max(rb, Qb)), this.drawRing(Ab, bb, mb, Fb, wb, Lb)
```

#### 37. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1062-L1140` → after: `L1375-L1399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1375-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1375-L1399) · [Before (L1062-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L1062-L1140)

```diff
-         return ls(ps, ((ss, ts) => {
-           Cs(ss, ts?.responseURL, ts?.getResponseHeader("content-type"))
-         }), ts, ks, os, zs ? ss => {
-           zs(ss.request, new Ts(ss.message, ss.request))
-         } : void 0, hs)
-       },
-       ls = (ss, Cs, ts, Ps, Os, zs, ps) => {
-         null !== Ps && (Ps ?? (Ps = hs.e.LastCreatedScene?.offlineProvider)), ss = Xs.CleanUrl(ss), ss = Xs.PreprocessUrl(ss);
-         const xs = Xs.BaseUrl + ss;
-         let qs = !1;
-         const fs = {
-             onCompleteObservable: new Es.e,
-             abort: () => qs = !0
-           },
-           Hs = () => {
-             let ss, Es = new ks.e,
- ... (63 more removed lines; see GitHub link above)
+         this.showBar(rb), this.turnArrow(bb.cameraHeading)
+       }
+       dispose() {
+         window.removeEventListener("resize", this.xJ), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this … [truncated]
+       }
+       runThaw(bb, Lb, Qb, Yb, Hb, Sb) {
+         let rb = this.thaw.get(bb);
+         rb || (rb = {
+           shownPct: 0,
+           enteredAt: 0,
+           inRange: !1,
+           seconds: ""
+         }, this.thaw.set(bb, rb)), Qb && !rb.inRange && (rb.enteredAt = Sb);
+         let fb = 0;
+         var mb;
+         (Hb && (fb = Yb + (Sb - this.store.markersAt) / Vb * 100), Qb && (fb = Math.max(fb, (Sb - rb.enteredAt) / Vb * 100)), fb = Qb || Hb ? Math.min(100, Math.max(fb, rb.shownPct)) : 0, Qb !== rb.inRange && (rb.inRange = Qb, Lb.marker.classList.toggle("InRange", Qb)), Math.roun … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1142-L1217` → after: `L1401-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1401-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1401-L1408) · [Before (L1142-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L1142-L1217)

```diff
-           match: Cs,
-           type: ts
-         } = Fs(ss);
-         if (Cs) return ts || void 0;
-         const ks = ss.lastIndexOf(".");
-         switch (ss.substring(ks + 1).toLowerCase()) {
-           case "glb":
-             return "model/gltf-binary";
-           case "bin":
-             return "application/octet-stream";
-           case "mJ":
-             return "model/gltf+json";
-           case "jpg":
-           case "jpeg":
-             return "image/jpeg";
-           case "png":
- ... (60 more removed lines; see GitHub link above)
+           width: Lb,
+           height: Qb
+         } = this.viewport;
+         for (let Yb = 0; Yb < 4; Yb++) {
+           const Yb = this.screenPlaced.find((Yb => Math.hypot((Yb.x - bb.x) / 100 * Lb, (Yb.y - bb.y) / 100 * Qb) < 52));
+           if (!Yb) break;
+           const Vb = bb.x >= Yb.x ? 1 : -1;
+           bb.x = Math.max(2, Math.min(98, Yb.x + Vb * (60 / Lb) * 100))
```

#### 39. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1219-L1224` → after: `L1410-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1410-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1410-L1422) · [Before (L1219-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L1219-L1224)

```diff
-       }), Object.defineProperty(cs, "PreprocessUrl", {
-         get: function() {
-           return ts.PreprocessUrl
-         },
-         set: function(ss) {
-           ts.PreprocessUrl = ss
+         this.screenPlaced.push({
+           x: bb.x,
+           y: bb.y
+         })
+       }
+       spreadOnEdge(bb) {
+         const {
+           width: Lb,
+           height: Qb
+         } = this.viewport, Yb = Math.abs(bb.x - 50) / 100 >= Math.abs(bb.y - 50) / 100 - .001 && (bb.x < 10 || bb.x > 90);
+         for (let Vb = 0; Vb < 6; Vb++) {
+           if (!this.edgePlaced.some((Yb => Math.hypot((Yb.x - bb.x) / 100 * Lb, (Yb.y - bb.y) / 100 * Qb) < 48))) break;
+           Yb ? bb.y = Math.min(90, bb.y + 48 / Qb * 100) : bb.x = Math.min(90, bb.x + 48 / Lb * 100)
```

#### 40. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1226-L1231` → after: `L1424-L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1424-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1424-L1457) · [Before (L1226-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L1226-L1231)

```diff
-       }), Object.defineProperty(cs, "CorsBehavior", {
-         get: function() {
-           return ts.CorsBehavior
-         },
-         set: function(ss) {
-           ts.CorsBehavior = ss
+         this.edgePlaced.push({
+           x: bb.x,
+           y: bb.y
+         })
+       }
+       showBar(bb) {
+         var Lb;
+         if (!this.bar) return;
+         const Qb = Math.round(bb);
+         if (Qb === this.barShownPct) return;
+         const Yb = Qb >= 0;
+         if (Yb !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", Yb), this.barShownPct = Qb, Qb < 0) return;
+         null === (Lb = this.bar.fill) || void 0 === Lb || Lb.style.setProperty("transform", `scaleX(${Qb/100})`);
+         const Vb = fL(bb);
+         this.bar.seconds && Vb !== this.barSeconds && (this.barSeconds = Vb, this.bar.seconds.textContent = Vb)
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1233-L1258` → after: `L1459-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1459-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1459-L1460) · [Before (L1233-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L1233-L1258)

```diff
-       })
-     };
-     let Rs = !1;
- 
-     function Ls() {
-       Rs || (Rs = !0, Ks(Bs, bs, Xs, as, Gs, vs, us, ns, ls, As), ps.b.loadFile = vs, ps.b.loadImage = us, xs.l.loadFile = vs)
-     }
-   },
-   43664: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Os,
-       h: () => Es,
-       j: () => Ps
-     });
-     let ks = null;
- 
- ... (10 more removed lines; see GitHub link above)
+         if ((null === (rb = fb.paths[0]) || void 0 === rb ? void 0 : rb.getAttribute("d")) !== Ab)
+           for (const Yb of fb.paths) Yb.setAttribute("d", Ab)
```

#### 42. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1260-L1267` → after: `L1462-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1462-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1462-L1467) · [Before (L1260-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L1260-L1267)

```diff
-       const Ps = new Uint32Array(2048),
-         Os = new Uint32Array(64),
-         zs = new Uint32Array(64);
-       for (let ks = 1; ks < 1024; ++ks) {
-         let ss = ks << 13,
-           Cs = 0;
-         for (; 0 === (8388608 & ss);) ss <<= 1, Cs -= 8388608;
-         ss &= -8388609, Cs += 947912704, Ps[ks] = ss | Cs
+       turnArrow(bb) {
+         const [Lb, Qb, Yb] = this.store.frozenBy;
+         if (!this.arrow || !Lb || !this.api.checkValid(this.localPlayerId)) return;
+         const Vb = this.api.KJ(this.localPlayerId),
+           Hb = Math.round(180 * (Math.atan2(Qb - Vb[0], Yb - Vb[2]) - bb) / Math.PI);
+         Hb !== this.shownArrowDeg && (this.shownArrowDeg = Hb, this.arrow.style.transform = `rotate(${Hb}deg)`)
```

#### 43. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1299-L1330` → after: `L1470-L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1470-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1470-L1472) · [Before (L1299-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L1299-L1330)

```diff
-   },
-   43652: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Es,
-       f: () => os,
-       i: () => ks
-     });
-     const ks = ss => {
-         const Cs = ArrayBuffer.isView(ss) ? new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength) : new Uint8Array(ss);
-         return "function" === typeof Cs.toBase64 ? Cs.toBase64() : function(ss) {
-           const Cs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
-           let ts, ks, os, Es, Ps, Os, zs, hs = "",
-             ps = 0;
-           for (; ps < ss.length;) ts = ss[ps++], ks = ps < ss.length ? ss[ps++] : Number.NaN, os = ps < ss.length ? ss[ps++] : Number.NaN, Es = ts >> 2, Ps = (3 & ts) << 4 | ks >> 4, Os = (15 & ks) << 2 | os >> 6, zs = 63 & os, isNaN(ks) ? Os = zs = 64 : isNaN(os) && (zs = 64), h … [truncated]
-           return hs
-         }(Cs)
- ... (16 more removed lines; see GitHub link above)
+     const rL = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
+       fL = bb => `${Math.max(0,(100-bb)/100*1.5).toFixed(1)}s`,
+       mL = "FortsHudActive";
```

#### 44. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1332-L1337` → after: `L1474-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1474-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1474-L1516) · [Before (L1332-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L1332-L1337)

```diff
-       static SetImmediate(ss) {
-         0 === ks.length && setTimeout((() => {
-           const ss = ks;
-           ks = [];
-           for (const Cs of ss) Cs()
-         }), 1), ks.push(ss)
+       constructor(bb, Lb, Qb) {
+         this.api = bb, this.localPlayerId = Lb, this.store = Qb, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = bb => {
+           this.element = bb, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
+         }, this.bindFrost = bb => {
+           this.frostElement = bb
+         }, document.body.classList.add(mL)
+       }
+       frame() {
+         const bb = this.element;
+         if (!bb) return;
+         const Lb = performance.now(),
+           {
+             reloadEndsAt: Qb,
+             reloadMs: Yb,
+             frozenEndsAt: Vb
+           } = this.store.self,
+ ... (27 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1339-L1345` → after: `L1518-L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1518-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1518-L1526) · [Before (L1339-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L1339-L1345)

```diff
-     }
- 
-     function Es(ss, Cs, ts) {
-       try {
-         if (ss()) return Cs(), !0
-       } catch (ks) {
-         return ts?.(ks), !0
+       dispose() {
+         for (const bb of this.timers.values()) window.clearTimeout(bb);
+         document.body.classList.remove(mL), this.element = null
+       }
+       flash(bb, Lb) {
+         const Qb = this.element;
+         Qb && (Qb.classList.remove(bb), Qb.offsetWidth, Qb.classList.add(bb), window.clearTimeout(this.timers.get(bb)), this.timers.set(bb, window.setTimeout((() => {
+           Qb.classList.remove(bb)
+         }), Lb)))
```

#### 46. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1359-L1363` → after: `L1529-L1542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1529-L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1529-L1542) · [Before (L1359-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L1359-L1363)

```diff
-   },
-   43640: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => ks
-     });
+     var FL = Qb(3524),
+       wL = Qb(111);
+     const XL = [22, 7, 22],
+       GL = [6, 8],
+       TL = .35,
+       kL = 1 / .6,
+       iL = {
+         light: 30,
+         heavy: 120
+       },
+       aL = {
+         light: 12,
+         heavy: 50
+       };
```

#### 47. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1365-L1375` → after: `L1544-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1544-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1544-L1600) · [Before (L1365-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L1365-L1375)

```diff
-       constructor() {
-         this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
-       }
-       static get IsCustomRequestAvailable() {
-         return Object.keys(ks.CustomRequestHeaders).length > 0 || ks.CustomRequestModifiers.length > 0
-       }
-       static _CleanUrl(ss) {
-         return ss = (ss = ss.replace("file:http:", "http:")).replace("file:https:", "https:")
-       }
-       static _ShouldSkipRequestModifications(ss) {
-         return ks.SkipRequestModificationForBabylonCDN && (ss.includes("preview.babylonjs.com") || ss.includes("cdn.babylonjs.com"))
+       constructor(bb) {
+         this.store = bb, this.tier = (0, wL.isMobile)() ? aL : iL, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
+       }
+       onAfterRender(bb, Lb) {
+         var Qb;
+         const Yb = performance.now(),
+           Vb = 0 === this.lastMs ? 0 : Math.min(Yb - this.lastMs, 250) / 1e3;
+         this.lastMs = Yb;
+         const Hb = this.perS();
+         if (Hb <= 0 || !bb.particlesEnabled()) return void(this.budget = 0);
+         this.budget = Math.min(this.budget + Hb * Vb, Hb / 4);
+         const Sb = Math.floor(this.budget);
+         if (Sb < 1) return;
+         this.budget -= Sb, this.at[0] = Lb[0], this.at[1] = Lb[1] + 10, this.at[2] = Lb[2];
+         const rb = null !== (Qb = this.system) && void 0 !== Qb ? Qb : this.create(bb);
+         rb.moveTo(this.at, XL), rb.emit(Sb)
+ ... (41 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1377-L1401` → after: `L1602-L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1602-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1602-L1612) · [Before (L1377-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L1377-L1401)

```diff
-       static _CollectCustomizations(ss) {
-         const Cs = {
-           ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
-         };
-         if (ks._ShouldSkipRequestModifications(ss)) return {
-           url: ss,
-           headers: Cs
-         };
-         for (const os in ks.CustomRequestHeaders) {
-           const ss = ks.CustomRequestHeaders[os];
-           ss && (Cs[os] = ss)
-         }
-         const ts = {
-           setRequestHeader: (ss, ts) => {
-             Cs[ss] = ts
-           }
- ... (9 more removed lines; see GitHub link above)
+     }
+     class NL {
+       constructor(bb) {
+         this.api = bb, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
+       }
+       add(bb, Lb, Qb) {
+         const Yb = document.createElement("div");
+         Yb.className = Qb ? "FortsSplat Froze" : "FortsSplat", Yb.hidden = !0;
+         for (let Vb = 0; Vb < 8; Vb++) {
+           const bb = document.createElement("i");
+           bb.style.rotate = 45 * Vb + "deg", Yb.append(bb)
```

#### 49. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1403-L1416` → after: `L1614-L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1614-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1614-L1616) · [Before (L1403-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L1403-L1416)

```diff
-       }
-       static async FetchAsync(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const ts = Cs.method ?? "GET";
-         if ("undefined" !== typeof fetch) {
-           const {
-             url: os,
-             headers: Es
-           } = ks._CollectCustomizations(ks._CleanUrl(ss), Cs.headers ?? {});
-           return await fetch(os, {
-             method: ts,
-             headers: Es,
-             body: Cs.body ?? void 0
-           })
+         if (Qb) {
+           const bb = document.createElement("b");
+           bb.textContent = "FROZEN!", Yb.append(bb)
```

#### 50. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1418-L1439` → after: `L1618-L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1618-L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1618-L1634) · [Before (L1418-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L1418-L1439)

```diff
-         return await new Promise(((os, Es) => {
-           const Ps = new ks;
-           Ps.responseType = "arraybuffer", Ps.addEventListener("readystatechange", (() => {
-             if (4 === Ps.readyState)
-               if (Ps.status >= 200 && Ps.status < 300) {
-                 const ss = "undefined" !== typeof Headers ? new Headers : void 0,
-                   Cs = Ps.getResponseHeader("Content-Type");
-                 Cs && ss && ss.set("Content-Type", Cs), "undefined" !== typeof Response ? os(new Response(Ps.response, {
-                   status: Ps.status,
-                   statusText: Ps.statusText,
-                   headers: ss
-                 })) : os({
-                   ok: !0,
-                   status: Ps.status,
-                   statusText: Ps.statusText,
-                   headers: {
- ... (6 more removed lines; see GitHub link above)
+         this.root.append(Yb), this.splats.push({
+           element: Yb,
+           victimId: bb,
+           feet: Lb,
+           until: performance.now() + (Qb ? 800 : 450)
+         })
+       }
+       frame(bb) {
+         if (0 === this.splats.length) return;
+         const Lb = performance.now();
+         this.splats = this.splats.filter((Qb => {
+           var Yb;
+           if (Lb >= Qb.until) return Qb.element.remove(), !1;
+           const Vb = null !== (Yb = this.api.getPositionView(Qb.victimId)) && void 0 !== Yb ? Yb : Qb.feet;
+           this.target[0] = Vb[0], this.target[1] = Vb[1] + 1.1, this.target[2] = Vb[2];
+           const Hb = bb.projectWorldPosToViewport(this.target);
+ ... (1 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1442-L1464` → after: `L1637-L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1637-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1637-L1638) · [Before (L1442-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L1442-L1464)

```diff
-       get requestURL() {
-         return this._requestURL
-       }
-       get onprogress() {
-         return this._xhr.onprogress
-       }
-       set onprogress(ss) {
-         this._xhr.onprogress = ss
-       }
-       get readyState() {
-         return this._xhr.readyState
-       }
-       get status() {
-         return this._xhr.status
-       }
-       get statusText() {
- ... (7 more removed lines; see GitHub link above)
+       dispose() {
+         this.root.remove(), this.splats = []
```

#### 52. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1466-L1505` → after: `L1640-L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1640-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/315.js#L1640-L1704) · [Before (L1466-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/315.js#L1466-L1505)

```diff
-       get responseText() {
-         return this._xhr.responseText
-       }
-       get responseType() {
-         return this._xhr.responseType
-       }
-       set responseType(ss) {
-         this._xhr.responseType = ss
-       }
-       get timeout() {
-         return this._xhr.timeout
-       }
-       set timeout(ss) {
-         this._xhr.timeout = ss
-       }
-       addEventListener(ss, Cs, ts) {
- ... (24 more removed lines; see GitHub link above)
+     }
+     const sL = function(bb, Lb, Qb, Yb) {
+       let {
+         localPlayerId: Vb
+       } = Yb;
+       const Hb = new Pb;
+       let fb = null,
+         mb = null,
+         Ab = null;
+       const Fb = new lL(Hb);
+       let wb = null,
+         Xb = null;
+       return {
+         onCreate: bb => {
+           wb = bb, fb = new AL(bb, Vb, Hb), mb = new SL(bb, Vb, Hb), Ab = new NL(bb), Xb = (0, rb.J)((0, Sb.createElement)(Ub, {
+             store: Hb,
+ ... (49 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/316.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/316.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064)

#### 1. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L4)

```diff
-   43689: (ss, Cs, ts) => {
+   43670: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L6-L26` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L6) · [Before (L6-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L6-L26)

```diff
-       c: () => Es
-     });
-     var ks = ts(41872),
-       os = ts(40220);
-     class Es {
-       static Instantiate(ss) {
-         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[ss]) return this.RegisteredExternalClasses[ss];
-         const Cs = (0, os.e)(ss);
-         if (Cs) return Cs;
-         ks.e.Warn(ss + " not found, you may have missed an import.");
-         const ts = ss.split(".");
-         let Es = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
-         for (let ks = 0, os = ts.length; ks < os; ks++) Es = Es[ts[ks]];
-         return "function" !== typeof Es ? null : Es
-       }
-     }
- ... (5 more removed lines; see GitHub link above)
+       e: () => mb
```

#### 3. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L28-L46` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L8-L9) · [Before (L28-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L28-L46)

```diff
-     var ks = ts(43456);
-     class os {
-       static get Now() {
-         return (0, ks.h)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
-       }
-     }
-   },
-   43524: (ss, Cs, ts) => {
-     function ks(ss) {
-       let Cs = 1;
-       do {
-         Cs *= 2
-       } while (Cs < ss);
-       return Cs === ss
-     }
- 
- ... (3 more removed lines; see GitHub link above)
+     var Yb = Qb(6334);
+     const Vb = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
```

#### 4. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L49-L51` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L12-L18) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L49-L51)

```diff
-       const Cs = Ps(ss),
-         ts = Os(ss);
-       return Cs - ss > ss - ts ? ts : Cs
+       return new Promise(((Lb, Qb) => {
+         bb.onsuccess = () => {
+           Lb(bb.result)
+         }, bb.onerror = () => {
+           Qb(bb.error)
+         }
+       }))
```

#### 5. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L55` → after: `L22-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L22-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L22-L31) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L55)

```diff
-       return ss--, ss |= ss >> 1, ss |= ss >> 2, ss |= ss >> 4, ss |= ss >> 8, ss |= ss >> 16, ++ss
+       return new Promise(((Lb, Qb) => {
+         bb.oncomplete = () => {
+           Lb()
+         }, bb.onerror = () => {
+           Qb(bb.error)
+         }, bb.onabort = () => {
+           var Lb;
+           Qb(null !== (Lb = bb.error) && void 0 !== Lb ? Lb : new Error("IndexedDB transaction aborted"))
+         }
+       }))
```

#### 6. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L59` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L35) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L59)

```diff
-       return ss |= ss >> 1, ss |= ss >> 2, ss |= ss >> 4, ss |= ss >> 8, (ss |= ss >> 16) - (ss >> 1)
+       return IDBKeyRange.bound([bb], [bb, []])
```

#### 7. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L63-L74` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L39) · [Before (L63-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L63-L74)

```diff
-       let ts;
-       switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
-         case 1:
-           ts = Os(ss);
-           break;
-         case 2:
-           ts = Es(ss);
-           break;
-         default:
-           ts = Ps(ss)
-       }
-       return Math.min(ts, Cs)
+       return IDBKeyRange.bound([bb, Lb], [bb, Lb, []])
```

#### 8. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L105-L191` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L42-L43) · [Before (L105-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L105-L191)

```diff
-       static get BaseUrl() {
-         return Ds.i.BaseUrl
-       }
-       static set BaseUrl(ss) {
-         Ds.i.BaseUrl = ss
-       }
-       static get CleanUrl() {
-         return Ds.i.CleanUrl
-       }
-       static set CleanUrl(ss) {
-         Ds.i.CleanUrl = ss
-       }
-       static IsAbsoluteUrl(ss) {
-         return 0 === ss.indexOf("//") || -1 !== ss.indexOf("://") && (-1 !== ss.indexOf(".") && (-1 !== ss.indexOf("/") && (!(ss.indexOf(":") > ss.indexOf("/")) && (ss.indexOf("://") < ss.indexOf(".") || (0 === ss.indexOf("data:") || 0 === ss.indexOf("blob:"))))))
-       }
-       static set ScriptBaseUrl(ss) {
- ... (71 more removed lines; see GitHub link above)
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
```

#### 9. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L193-L194` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L45-L46) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L193-L194)

```diff
-       static ToDegrees(ss) {
-         return 180 * ss / Math.PI
+       get working() {
+         return !this.failed
```

#### 10. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L196-L197` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L48-L53) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L196-L197)

```diff
-       static ToRadians(ss) {
-         return ss * Math.PI / 180
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
+         }
```

#### 11. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L199-L203` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L55-L58) · [Before (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L199-L203)

```diff
-       static SmoothAngleChange(ss, Cs) {
-         let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
-         const ks = this.ToRadians(ss),
-           os = this.ToRadians(Cs);
-         return this.ToDegrees(Math.atan2((1 - ts) * Math.sin(os) + ts * Math.sin(ks), (1 - ts) * Math.cos(os) + ts * Math.cos(ks)))
+       putRecording(bb) {
+         this.write(["recordings"], (Lb => {
+           Lb.objectStore("recordings").put(bb)
+         }))
```

#### 12. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L205-L206` → after: `L60-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L60-L67) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L205-L206)

```diff
-       static MakeArray(ss, Cs) {
-         return !0 === Cs || void 0 !== ss && null != ss ? Array.isArray(ss) ? ss : [ss] : null
+       putVideoSequence(bb, Lb, Qb) {
+         this.write(["recordings", "videoSequences"], (Yb => {
+           Yb.objectStore("recordings").put(bb), Yb.objectStore("videoSequences").put({
+             recordingId: bb.recordingId,
+             segmentId: Lb,
+             sequence: Qb
+           })
+         }))
```

#### 13. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L208-L209` → after: `L69-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L69-L74) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L208-L209)

```diff
-       static GetPointerPrefix(ss) {
-         return (0, Es.h)() && !window.PointerEvent ? "mouse" : "pointer"
+       appendVideo(bb, Lb) {
+         this.write(["videoHeaders", "videoChunks"], (Qb => {
+           Qb.objectStore("videoHeaders").put(bb);
+           const Yb = Qb.objectStore("videoChunks");
+           for (const bb of Lb) Yb.put(bb)
+         }))
```

#### 14. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L211-L212` → after: `L76-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L76-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L76-L85) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L211-L212)

```diff
-       static SetCorsBehavior(ss, Cs) {
-         (0, Ds.z)(ss, Cs)
+       putVideoProgress(bb, Lb) {
+         this.write(["videoProgress", "videoChunks"], (Qb => {
+           if (Qb.objectStore("videoProgress").put(bb), Lb > 0) {
+             const {
+               recordingId: Yb,
+               segmentId: Vb
+             } = bb;
+             Qb.objectStore("videoChunks").delete(IDBKeyRange.bound([Yb, Vb, 0], [Yb, Vb, Lb], !1, !0))
+           }
+         }))
```

#### 15. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L214-L215` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L87-L90) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L214-L215)

```diff
-       static SetReferrerPolicyBehavior(ss, Cs) {
-         Cs.referrerPolicy = ss
+       removeVideoChunks(bb, Lb) {
+         this.write(["videoChunks"], (Qb => {
+           Qb.objectStore("videoChunks").delete(fb(bb, Lb))
+         }))
```

#### 16. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L217-L218` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L92-L95) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L217-L218)

```diff
-       static get PreprocessUrl() {
-         return Ds.i.PreprocessUrl
+       removeVideo(bb, Lb) {
+         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Qb => {
+           Qb.objectStore("videoHeaders").delete([bb, Lb]), Qb.objectStore("videoChunks").delete(fb(bb, Lb)), Qb.objectStore("videoSequences").delete([bb, Lb]), Qb.objectStore("videoProgress").delete([bb, Lb])
+         }))
```

#### 17. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L220-L221` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L97-L100) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L220-L221)

```diff
-       static set PreprocessUrl(ss) {
-         Ds.i.PreprocessUrl = ss
+       putTelemetry(bb) {
+         this.write(["telemetry"], (Lb => {
+           Lb.objectStore("telemetry").put(bb)
+         }))
```

#### 18. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L223-L224` → after: `L102-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L102-L105) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L223-L224)

```diff
-       static LoadImage(ss, Cs, ts, ks, os, Es) {
-         return (0, Ds.q)(ss, Cs, ts, ks, os, Es)
+       removeTelemetry(bb, Lb) {
+         this.write(["telemetry"], (Qb => {
+           Qb.objectStore("telemetry").delete([bb, Lb])
+         }))
```

#### 19. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L226-L227` → after: `L107-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L107-L110) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L226-L227)

```diff
-       static LoadFile(ss, Cs, ts, ks, os, Es) {
-         return (0, Ds.n)(ss, Cs, ts, ks, os, Es)
+       putDom(bb) {
+         this.write(["dom"], (Lb => {
+           Lb.objectStore("dom").put(bb)
+         }))
```

#### 20. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L229-L235` → after: `L112-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L112-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L112-L117) · [Before (L229-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L229-L235)

```diff
-       static async LoadFileAsync(ss) {
-         let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         return await new Promise(((ts, ks) => {
-           (0, Ds.n)(ss, (ss => {
-             ts(ss)
-           }), void 0, void 0, Cs, ((ss, Cs) => {
-             ks(Cs)
+       queueDom(bb, Lb, Qb) {
+         this.write(["recordings", "dom", "domTail"], (Yb => {
+           Yb.objectStore("recordings").put(bb), Yb.objectStore("dom").put(Lb), Yb.objectStore("domTail").delete(fb(Lb.recordingId, Qb))
+         }), (Yb => {
+           console.warn(`Session replay couldn't journal page recording chunk ${Lb.sequence}; a closing tab may lose it.`, Yb), this.write(["recordings", "domTail"], (Yb => {
+             Yb.objectStore("recordings").put(bb), Yb.objectStore("domTail").delete(fb(Lb.recordingId, Qb))
```

#### 21. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L239-L245` → after: `L121-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L121-L124) · [Before (L239-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L239-L245)

```diff
-       static GetAssetUrl(ss) {
-         if (!ss) return "";
-         if (ks.AssetBaseUrl && ss.startsWith(ks._DefaultAssetsUrl)) {
-           const Cs = ks.AssetBaseUrl.endsWith("/") ? ks.AssetBaseUrl.slice(0, -1) : ks.AssetBaseUrl;
-           return ss.replace(ks._DefaultAssetsUrl, Cs)
-         }
-         return ss
+       putDomTail(bb) {
+         this.tailRecordings.add(bb.recordingId), this.write(["domTail"], (Lb => {
+           Lb.objectStore("domTail").put(bb)
+         }))
```

#### 22. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L247-L257` → after: `L126-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L126-L129) · [Before (L247-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L247-L257)

```diff
-       static GetBabylonScriptURL(ss, Cs) {
-         if (!ss) return "";
-         if (ss.startsWith(ks._DefaultCdnUrl))
-           if (ks.ScriptBaseUrl) {
-             const Cs = ks.ScriptBaseUrl.endsWith("/") ? ks.ScriptBaseUrl.slice(0, -1) : ks.ScriptBaseUrl;
-             ss = ss.replace(ks._DefaultCdnUrl, Cs)
-           } else if (ks._CdnVersion) {
-           const Cs = `${ks._DefaultCdnUrl}/v${ks._CdnVersion}`;
-           ss.startsWith(Cs) || (ss = ss.replace(ks._DefaultCdnUrl, Cs))
-         }
-         return ss = ks.ScriptPreprocessUrl(ss), Cs && !ks.IsAbsoluteUrl(ss) && (ss = ks.GetAbsoluteUrl(ss)), ss
+       removeDomTail(bb, Lb) {
+         this.write(["domTail"], (Qb => {
+           Qb.objectStore("domTail").delete(fb(bb, Lb))
+         }))
```

#### 23. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L259-L260` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L131-L134) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L259-L260)

```diff
-       static LoadBabylonScript(ss, Cs, ts, os) {
-         ss = ks.GetBabylonScriptURL(ss), ks.LoadScript(ss, Cs, ts)
+       removeDom(bb, Lb) {
+         this.write(["dom"], (Qb => {
+           Qb.objectStore("dom").delete([bb, Lb])
+         }))
```

#### 24. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L262-L263` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L136-L139) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L262-L263)

```diff
-       static async LoadBabylonScriptAsync(ss) {
-         return ss = ks.GetBabylonScriptURL(ss), await ks.LoadScriptAsync(ss)
+       putTimeline(bb) {
+         this.write(["timeline"], (Lb => {
+           Lb.objectStore("timeline").put(bb)
+         }))
```

#### 25. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L265-L275` → after: `L141-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L141-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L141-L168) · [Before (L265-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L265-L275)

```diff
-       static _LoadScriptNative(ss, Cs, ts, os) {
-         if (_native) {
-           if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
-             const ss = "Loading a script as an ES module is not supported in Babylon Native";
-             return void ts?.(ss, new Error(ss))
-           }
-           ks.LoadFile(ss, (ss => {
-             try {
-               Function(ss).apply(null), Cs && Cs()
-             } catch (ks) {
-               ts && ts("LoadScript Error", ks)
+       removeTimeline(bb, Lb) {
+         0 !== Lb.length && this.write(["timeline"], (Qb => {
+           const Yb = Qb.objectStore("timeline");
+           for (const Vb of Lb) Yb.delete([bb, Vb])
+         }))
+       }
+       async listRecordings() {
+         const bb = await this.open();
+         return await Hb(bb.transaction("recordings", "readonly").objectStore("recordings").getAll())
+       }
+       async read(bb) {
+         const Lb = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
+           Qb = rb(bb.recordingId),
+           Yb = bb => Hb(Lb.objectStore(bb).getAll(Qb)),
+           [Vb, Sb, fb, mb, Ab, Fb, wb, Xb] = await Promise.all([Yb("videoHeaders"), Yb("videoChunks"), Yb("videoSequences"), Yb("videoProgress"), Yb("telemetry"), Yb("dom"), Yb("domTail"), Yb("timeline")]);
+         return {
+ ... (12 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L282-L284` → after: `L173-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L173-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L173-L197) · [Before (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L282-L284)

```diff
-       static _LoadScriptWeb(ss, Cs, ts, ks) {
-         let os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if ("function" === typeof importScripts) {
+       async deleteRecording(bb) {
+         const Lb = (await this.open()).transaction([...Vb], "readwrite");
+         Lb.objectStore("recordings").delete(bb);
+         for (const Qb of Vb.slice(1)) Lb.objectStore(Qb).delete(rb(bb));
+         await Sb(Lb)
+       }
+       async forgetSent(bb, Lb) {
+         const Qb = (await this.open()).transaction([...Vb], "readwrite"),
+           {
+             recordingId: Yb
+           } = bb;
+         Qb.objectStore("recordings").put(bb);
+         for (const Vb of Lb.videoSegmentIds) Qb.objectStore("videoHeaders").delete([Yb, Vb]), Qb.objectStore("videoChunks").delete(fb(Yb, Vb)), Qb.objectStore("videoSequences").delete([Yb, Vb]), Qb.objectStore("videoProgress").delete([Yb, Vb]);
+         for (const Vb of Lb.telemetrySequences) Qb.objectStore("telemetry").delete([Yb, Vb]);
+         for (const Vb of Lb.domSequences) Qb.objectStore("dom").delete([Yb, Vb]);
+         for (const Vb of Lb.domTailChunks) Qb.objectStore("domTail").delete(fb(Yb, Vb));
+ ... (9 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L286` → after: `L199-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L199-L201) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L286)

```diff
-             importScripts(ss), Cs && Cs()
+             var Vb;
+             const Hb = Yb.transaction(bb, "readwrite");
+             Lb(Hb), null === (Vb = Hb.commit) || void 0 === Vb || Vb.call(Hb), Sb(Hb).catch(Qb)
```

#### 28. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L288` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L203) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L288)

```diff
-             ts?.(`Unable to load script '${ss}' in worker`, zs)
+             Qb(Hb)
```

#### 29. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L290-L385` → after: `L205-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L205-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L205-L222) · [Before (L290-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L290-L385)

```diff
-           return
-         }
-         if (!(0, Es.h)()) return void ts?.(`Cannot load script '${ss}' outside of a window or a worker`);
-         const Ps = document.getElementsByTagName("head")[0],
-           Os = document.createElement("script");
-         os ? (Os.setAttribute("type", "module"), Os.innerText = ss) : (Os.setAttribute("type", "text/javascript"), Os.setAttribute("src", ss)), ks && (Os.id = ks), Os.onload = () => {
-           Cs && Cs()
-         }, Os.onerror = Cs => {
-           ts && ts(`Unable to load script '${ss}'`, Cs)
-         }, Ps.appendChild(Os)
-       }
-       static async LoadScriptAsync(ss, Cs) {
-         return await new Promise(((ts, ks) => {
-           this.LoadScript(ss, (() => {
-             ts()
-           }), ((ss, Cs) => {
- ... (80 more removed lines; see GitHub link above)
+         };
+         null === this.db ? this.open().then(Yb, (bb => {
+           this.fail(bb)
+         })) : Yb(this.db)
+       }
+       fail(bb) {
+         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", bb), this.dropTails())
+       }
+       dropTails() {
+         if (null === this.db || 0 === this.tailRecordings.size) return;
+         const bb = bb => {
+           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", bb)
+         };
+         try {
+           const Lb = this.db.transaction(["domTail"], "readwrite");
+           for (const bb of this.tailRecordings) Lb.objectStore("domTail").delete(rb(bb));
+ ... (2 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L406-L423` → after: `L226-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L226-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L226-L260) · [Before (L406-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L406-L423)

```diff
-       static EncodeScreenshotCanvasData(ss, Cs) {
-         let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
-           os = arguments.length > 3 ? arguments[3] : void 0,
-           Es = arguments.length > 4 ? arguments[4] : void 0;
-         if ("string" !== typeof os && Cs) {
-           if (Cs) {
-             if (ks._IsOffScreenCanvas(ss)) return void ss.convertToBlob({
-               type: ts,
-               quality: Es
-             }).then((ss => {
-               const ts = new FileReader;
-               ts.readAsDataURL(ss), ts.onloadend = () => {
-                 const ss = ts.result;
-                 Cs(ss)
-               }
-             }));
- ... (2 more removed lines; see GitHub link above)
+       open() {
+         return this.opening ??= new Promise(((bb, Lb) => {
+           const Qb = indexedDB.open(Yb.i, 5);
+           Qb.onupgradeneeded = bb => {
+             const Lb = Qb.result;
+             bb.oldVersion < 1 && (Lb.createObjectStore("recordings", {
+               keyPath: "recordingId"
+             }), Lb.createObjectStore("videoHeaders", {
+               keyPath: ["recordingId", "segmentId"]
+             }), Lb.createObjectStore("videoChunks", {
+               keyPath: ["recordingId", "segmentId", "index"]
+             }), Lb.createObjectStore("videoSequences", {
+               keyPath: ["recordingId", "segmentId"]
+             }), Lb.createObjectStore("telemetry", {
+               keyPath: ["recordingId", "sequence"]
+             })), bb.oldVersion < 2 && Lb.createObjectStore("videoProgress", {
+ ... (19 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L425-L427` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L262) · [Before (L425-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L425-L427)

```diff
-         } else this.ToBlob(ss, (function(ss) {
-           ss && ks.DownloadBlob(ss, os), Cs && Cs("")
-         }), ts, Es)
+         })), this.opening
```

#### 32. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L429-L441` → after: `L264-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L264-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L264-L309) · [Before (L429-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L429-L441)

```diff
-       static Download(ss, Cs) {
-         if ("undefined" === typeof URL) return;
-         const ts = window.URL.createObjectURL(ss),
-           ks = document.createElement("a");
-         document.body.appendChild(ks), ks.style.display = "none", ks.href = ts, ks.download = Cs, ks.addEventListener("click", (() => {
-           ks.parentElement && ks.parentElement.removeChild(ks)
-         })), ks.click(), window.URL.revokeObjectURL(ts)
-       }
-       static BackCompatCameraNoPreventDefault(ss) {
-         return "boolean" === typeof ss[0] ? ss[0] : "boolean" === typeof ss[1] && ss[1]
-       }
-       static CreateScreenshot(ss, Cs, ts, ks) {
-         throw (0, hs.j)("ScreenshotTools")
+     }
+   },
+   43633: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => fb,
+       g: () => Hb,
+       k: () => rb
+     });
+     var Yb = Qb(43608);
+     const Vb = new TextEncoder;
+ 
+     function Hb(bb, Lb) {
+       return new Blob([Vb.encode(`${JSON.stringify(bb)}\n`), Lb], {
+         type: "text/plain"
+       })
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L443-L444` → after: `L311-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L311-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L311-L318) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L443-L444)

```diff
-       static async CreateScreenshotAsync(ss, Cs, ts) {
-         throw (0, hs.j)("ScreenshotTools")
+       beacon(bb, Lb, Qb, Yb) {
+         if (this.goesDirect(Lb, Qb)) return null;
+         const Vb = Hb({
+           token: this.token,
+           contentType: Qb,
+           target: bb
+         }, Lb);
+         return Yb.sendUploadBeacon(this.relay.url, Vb, Vb.size)
```

#### 34. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L446-L447` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L320-L321) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L446-L447)

```diff
-       static CreateScreenshotUsingRenderTarget(ss, Cs, ts, ks) {
-         throw (0, hs.j)("ScreenshotTools")
+       goesDirect(bb, Lb) {
+         return this.refused || this.nowMs() < this.skipUntilMs || bb.byteLength > this.relay.maxBytes || "video/mp4" === Lb
```

#### 35. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L449-L450` → after: `L323-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L323-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L323-L330) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L449-L450)

```diff
-       static async CreateScreenshotUsingRenderTargetAsync(ss, Cs, ts) {
-         throw (0, hs.j)("ScreenshotTools")
+     }
+ 
+     function rb(bb) {
+       return void 0 === (null === bb || void 0 === bb ? void 0 : bb.relay) ? null : new Sb(bb.token, bb.relay)
+     }
+     class fb {
+       constructor() {
+         this.relays = new Map
```

#### 36. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L452-L453` → after: `L332-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L332-L334) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L452-L453)

```diff
-       static RandomId() {
-         return (0, Hs.d)()
+       for (bb) {
+         let Lb = this.relays.get(bb.recordingId);
+         return void 0 === Lb && (Lb = rb(bb.partJoiner), this.relays.set(bb.recordingId, Lb)), Lb
```

#### 37. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L455-L456` → after: `L336-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L336-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L336-L361) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L455-L456)

```diff
-       static IsBase64(ss) {
-         return (0, Ds.l)(ss)
+     }
+   },
+   43647: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Gb,
+       e: () => Xb,
+       f: () => fb
+     });
+     var Yb = Qb(43608),
+       Vb = Qb(1497),
+       Hb = Qb(43642);
+     const Sb = 1024;
+ 
+     function rb(bb) {
+       return 6e4 + Math.ceil(bb / 16384 * 1e3)
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L458-L459` → after: `L363-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L363-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L363-L383) · [Before (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L458-L459)

```diff
-       static DecodeBase64(ss) {
-         return (0, Ds.e)(ss)
+     }
+ 
+     function mb(bb, Lb, Qb) {
+       return new Hb.d(`Segment ${bb} failed with ${Lb}${null===Qb?"":` (${Qb})`}`, Lb, Qb)
+     }
+ 
+     function Ab(bb) {
+       if (bb < 200 || bb > 299) throw mb("POST", bb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+     }
+ 
+     function Fb(bb, Lb) {
+       if ((bb < 200 || bb > 299) && (!Lb || 412 !== bb)) throw mb("PUT", bb, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     }
+     async function wb(bb) {
+       var Lb, Qb;
+       if (bb.ok) return null;
+ ... (5 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L461-L462` → after: `L385-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L385-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L385-L454) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L461-L462)

```diff
-       static get errorsCount() {
-         return Ps.e.errorsCount
+       return null !== (Lb = null === (Qb = /<Code>([^<]+)<\/Code>/.exec(Yb)) || void 0 === Qb ? void 0 : Qb[1]) && void 0 !== Lb ? Lb : null
+     }
+     class Xb {
+       constructor(bb) {
+         var Lb;
+         let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         this.segmentUploadUrl = bb, this.deadline = void 0, this.relay = void 0, this.deadline = Qb.deadline, this.relay = null !== (Lb = Qb.relay) && void 0 !== Lb ? Lb : null
+       }
+       requestPutUrl(bb) {
+         return this.presign(bb)
+       }
+       requestPostTargets(bb) {
+         return this.presign(bb)
+       }
+       async presign(bb) {
+         const Lb = await fetch(this.segmentUploadUrl, {
+ ... (54 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L464-L465` → after: `L456-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L456-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L456-L462) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L464-L465)

```diff
-       static Log(ss) {
-         Ps.e.Log(ss)
+     }
+     class Gb {
+       async requestPutUrl(bb) {
+         return {
+           uploadUrl: "",
+           ifNoneMatch: !1
+         }
```

#### 41. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L467-L468` → after: `L464-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L464-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L464-L473) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L467-L468)

```diff
-       static Warn(ss) {
-         Ps.e.Warn(ss)
+       async requestPostTargets(bb) {
+         return {
+           targets: Array.from({
+             length: bb.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
+         }
```

#### 42. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L470-L471` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L475-L476) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L470-L471)

```diff
-       static Error(ss) {
-         Ps.e.Error(ss)
+       put() {
+         return Promise.resolve()
```

#### 43. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L473-L474` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L478-L479) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L473-L474)

```diff
-       static get LogCache() {
-         return Ps.e.LogCache
+       post() {
+         return Promise.resolve()
```

#### 44. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L476-L477` → after: `L481-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L481-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L481-L513) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L476-L477)

```diff
-       static ClearLogCache() {
-         Ps.e.ClearLogCache()
+     }
+   },
+   43584: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb
+     });
+     var Yb = Qb(39088),
+       Vb = Qb.n(Yb);
+ 
+     function Hb() {
+       return Vb()('(()=>{var bb={16:(bb,Lb,Qb)=>{function Yb(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Vb(bb){return bb instanceof Uint8Array&&(!Yb()||!Buffer.isBuffer(bb))}function Hb(bb){return bb  … [truncated]
+     }
+     class Sb {
+       constructor() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = bb, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+ ... (17 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L479-L480` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L515-L516) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L479-L480)

```diff
-       static set LogLevels(ss) {
-         Ps.e.LogLevels = ss
+       forgetWaiting() {
+         this.waiting.clear(), this.stopWatchdog()
```

#### 46. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L482-L483` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L518-L519) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L482-L483)

```diff
-       static set PerformanceLogLevel(ss) {
-         (ss & ks.PerformanceUserMarkLogLevel) !== ks.PerformanceUserMarkLogLevel ? (ss & ks.PerformanceConsoleLogLevel) !== ks.PerformanceConsoleLogLevel ? (ks.StartPerformanceCounter = ks._StartPerformanceCounterDisabled, ks.EndPerformanceCounter = ks._EndPerformanceCounterDisab … [truncated]
+       close() {
+         this.fail(new Error("page recording packer closed"))
```

#### 47. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L485-L491` → after: `L521-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L521-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L521-L526) · [Before (L485-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L485-L491)

```diff
-       static _StartPerformanceCounterDisabled(ss, Cs) {}
-       static _EndPerformanceCounterDisabled(ss, Cs) {}
-       static _StartUserMark(ss) {
-         let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!ks._Performance) {
-           if (!(0, Es.h)()) return;
-           ks._Performance = window.performance
+       start() {
+         if (null !== this.failure) return null;
+         try {
+           this.worker = new Hb
+         } catch (bb) {
+           return this.broke(`didn't start: ${String(bb)}`), null
```

#### 48. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L493-L500` → after: `L528-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L528-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L528-L564) · [Before (L493-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L493-L500)

```diff
-         Cs && ks._Performance.mark && ks._Performance.mark(ss + "-Begin")
-       }
-       static _EndUserMark(ss) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && ks._Performance.mark && (ks._Performance.mark(ss + "-End"), ks._Performance.measure(ss, ss + "-Begin", ss + "-End"))
-       }
-       static _StartPerformanceConsole(ss) {
-         let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         Cs && (ks._StartUserMark(ss, Cs), console.time && console.time(ss))
+         return this.worker.onmessage = bb => {
+           const {
+             id: Lb,
+             bytes: Qb,
+             inflatedBytes: Yb
+           } = bb.data, Vb = this.waiting.get(Lb);
+           this.waiting.delete(Lb), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Vb || void 0 === Vb || Vb.resolve({
+             bytes: Qb,
+             inflatedBytes: Yb
+           })
+         }, this.worker.onerror = bb => {
+           this.broke(bb.message || "it didn't load")
+         }, this.worker.onmessageerror = () => {
+           this.broke("a reply couldn't be read")
+         }, this.worker
+       }
+ ... (21 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L502-L504` → after: `L566-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L566-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L566-L578) · [Before (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L502-L504)

```diff
-       static _EndPerformanceConsole(ss) {
-         let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         Cs && (ks._EndUserMark(ss, Cs), console.timeEnd(ss))
+     }
+   },
+   43557: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Vb
+     });
+     var Yb = Qb(43566);
+ 
+     function Vb(bb) {
+       const Lb = (new TextEncoder).encode(bb);
+       return {
+         bytes: (0, Yb.b)(Lb),
+         inflatedBytes: Lb.byteLength
```

#### 50. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L506-L512` → after: `L580-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L580-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L580-L611) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L506-L512)

```diff
-       static _StartMarkNative(ss) {
-         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
-           if (ks._NativePerformanceCounterHandles.has(ss)) ks.Warn(`Performance counter with name ${ss} is already started.`);
-           else {
-             const Cs = _native.startPerformanceCounter(ss);
-             ks._NativePerformanceCounterHandles.set(ss, Cs)
-           }
+     }
+   },
+   43589: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Hb
+     });
+     const Yb = 20;
+     let Vb = Date.now() - performance.now();
+ 
+     function Hb() {
+       const bb = performance.now(),
+         Lb = Date.now();
+       return Math.abs(Lb - (bb + Vb)) > Yb && (Vb = Lb - bb), bb + Vb
+     }
+   },
+   43593: (bb, Lb, Qb) => {
+ ... (16 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L514-L517` → after: `L613-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L613-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L613-L646) · [Before (L514-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L514-L517)

```diff
-       static _EndMarkNative(ss) {
-         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
-           const Cs = ks._NativePerformanceCounterHandles.get(ss);
-           Cs ? (_native.endPerformanceCounter(Cs), ks._NativePerformanceCounterHandles.delete(ss)) : ks.Warn(`Performance counter with name ${ss} was not started.`)
+     }
+   },
+   43608: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Vb,
+       i: () => Sb,
+       k: () => Hb
+     });
+     var Yb = Qb(2067);
+     const Vb = 32768;
+ 
+     function Hb(bb) {
+       return (new TextEncoder).encode(bb).byteLength
+     }
+     const Sb = new class {
+       constructor() {
+ ... (18 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L520-L521` → after: `L650-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L650-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L650-L652) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L520-L521)

```diff
-       static get Now() {
-         return zs.b.Now
+       isInFlight(bb) {
+         var Lb;
+         return (null !== (Lb = this.inFlightLabels.get(bb)) && void 0 !== Lb ? Lb : 0) > 0
```

#### 53. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L523-L533` → after: `L654-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L654-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L654-L658) · [Before (L523-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L523-L533)

```diff
-       static GetClassName(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           ts = null;
-         if (!Cs && ss.getClassName) ts = ss.getClassName();
-         else {
-           if (ss instanceof Object) {
-             ts = (Cs ? ss : Object.getPrototypeOf(ss)).constructor.__bjsclassName__
-           }
-           ts || (ts = typeof ss)
-         }
-         return ts
+       sendBeacon(bb, Lb) {
+         const Qb = Hb(Lb);
+         return !(this.inFlightBytes + Qb > 57344) && this.beaconSent(navigator.sendBeacon(bb, new Blob([Lb], {
+           type: "text/plain"
+         })), Qb)
```

#### 54. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L535-L552` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L660-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L660-L661) · [Before (L535-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L535-L552)

```diff
-       static First(ss, Cs) {
-         for (const ts of ss)
-           if (Cs(ts)) return ts;
-         return null
-       }
-       static getFullClassName(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           ts = null,
-           ks = null;
-         if (!Cs && ss.getClassName) ts = ss.getClassName();
-         else {
-           if (ss instanceof Object) {
-             const os = Cs ? ss : Object.getPrototypeOf(ss);
-             ts = os.constructor.__bjsclassName__, ks = os.constructor.__bjsmoduleName__
-           }
-           ts || (ts = typeof ss)
- ... (2 more removed lines; see GitHub link above)
+       sendUploadBeacon(bb, Lb, Qb) {
+         return !(this.inFlightBytes + Qb > 40960) && this.beaconSent(navigator.sendBeacon(bb, Lb), Qb)
```

#### 55. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L554-L559` → after: `L663-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L663-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L663-L670) · [Before (L554-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L554-L559)

```diff
-       static async DelayAsync(ss) {
-         await new Promise((Cs => {
-           setTimeout((() => {
-             Cs()
-           }), ss)
-         }))
+       countLabel(bb, Lb) {
+         var Qb;
+         void 0 !== bb && this.inFlightLabels.set(bb, (null !== (Qb = this.inFlightLabels.get(bb)) && void 0 !== Qb ? Qb : 0) + Lb)
+       }
+       beaconSent(bb, Lb) {
+         return bb && (this.inFlightBytes += Lb, setTimeout((() => {
+           this.inFlightBytes -= Lb
+         }), 1e4)), bb
```

#### 56. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L561-L562` → after: `L672-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L672-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L672-L698) · [Before (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L561-L562)

```diff
-       static IsSafari() {
-         return !!(0, Es.e)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
+     }
+   },
+   43617: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb
+     });
+     var Yb = Qb(43608),
+       Vb = Qb(1497);
+     const Hb = 6e4;
+     async function Sb(bb, Lb) {
+       const Qb = JSON.stringify(Lb);
+       try {
+         const Lb = await Yb.i.fetch(bb, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+ ... (11 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L567-L569` → after: `L713-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L713-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L713-L745) · [Before (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L567-L569)

```diff
-       return ts => {
-         ts.__bjsclassName__ = ss, ts.__bjsmoduleName__ = null != Cs ? Cs : null
-       }
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vb;
+       const {
+         domSegments: rb,
+         ...fb
+       } = bb.manifest, mb = () => ({
+         ...bb,
+         manifest: {
+           ...fb,
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), Ab = (0, Yb.k)(JSON.stringify(mb())), Fb = [];
+       let wb = {
+           request: mb(),
+ ... (17 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L571-L606` → after: `L747-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L747-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L747-L783) · [Before (L571-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L571-L606)

```diff
-     ks = Ms, Ms.AssetBaseUrl = "", Ms.UseCustomRequestHeaders = !1, Ms.CustomRequestHeaders = ps.e.CustomRequestHeaders, Ms.GetDOMTextContent = Es.c, Ms._DefaultCdnUrl = "https://cdn.babylonjs.com", Ms._CdnVersion = "9.28.0", Ms._DefaultAssetsUrl = "https://assets.babylonjs.com/c … [truncated]
-       const Cs = document.createElement("a");
-       return Cs.href = ss, Cs.href
-     } : "function" === typeof URL && "object" === typeof location ? ss => new URL(ss, location.origin).href : () => {
-       throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
-     }, Ms.NoneLogLevel = Ps.e.NoneLogLevel, Ms.MessageLogLevel = Ps.e.MessageLogLevel, Ms.WarningLogLevel = Ps.e.WarningLogLevel, Ms.ErrorLogLevel = Ps.e.ErrorLogLevel, Ms.AllLogLevel = Ps.e.AllLogLevel, Ms.IsWindowObjectExist = Es.h, Ms.PerformanceNoneLogLevel = 0, Ms.Performanc … [truncated]
-     class Xs {
-       constructor(ss, Cs, ts) {
-         let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.iterations = ss, this.index = ks - 1, this._done = !1, this._fn = Cs, this._successCallback = ts
-       }
-       executeNext() {
-         this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
-       }
-       breakLoop() {
-         this._done = !0, this._successCallback()
- ... (20 more removed lines; see GitHub link above)
+ 
+     function fb(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vb;
+       return rb(bb, function(bb) {
+         var Lb;
+         return [...bb.creatorGrants.map((bb => ({
+           list: "creatorGrants",
+           value: bb
+         }))), ...bb.manifest.games.map((bb => ({
+           list: "games",
+           value: bb
+         }))), ...bb.manifest.videoSegments.map((bb => ({
+           list: "videoSegments",
+           value: bb
+         }))), ...bb.manifest.telemetrySegments.map((bb => ({
+           list: "telemetrySegments",
+ ... (21 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L609` → after: `L786-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L786-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L786-L812) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L609)

```diff
-     let As = !1;
+   },
+   43606: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Vb,
+       h: () => Hb,
+       j: () => Sb,
+       k: () => rb,
+       n: () => Yb
+     });
+     const Yb = "/index/replay/timeline",
+       Vb = 102400,
+       Hb = 100,
+       Sb = 64,
+       rb = 32768
+   },
+   43597: (bb, Lb, Qb) => {
+ ... (11 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L611-L612` → after: `L814-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L814-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/316.js#L814-L818) · [Before (L611-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/316.js#L611-L612)

```diff
-     function Ss() {
-       As || (As = !0, Ms.Mix = Ts.i, Ms.IsExponentOfTwo = Ts.h, xs.e.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAE … [truncated]
+     function Sb(bb) {
+       return {
+         count: Math.ceil(bb.segmentDurationMs / bb.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * bb.bitrate / 8 * (bb.partDurationMs / 1e3)) + 32768
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/317.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/317.js` (88 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9)

#### 1. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L4)

```diff
-   43986: (ss, Cs, ts) => {
+   43697: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L6-L12` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L6-L7) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L6-L12)

```diff
-       b: () => ks
-     });
-     let ks = !1
-   },
-   43579: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => fs
+       c: () => im,
+       f: () => WX
```

#### 3. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L14-L35` → after: `L9-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L9-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L9-L219) · [Before (L14-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L14-L35)

```diff
-     var ks = ts(43585),
-       os = ts(43588),
-       Es = ts(40199),
-       Ps = ts(40170),
-       Os = ts(40194),
-       zs = ts(40984),
-       hs = ts(43601);
-     class ps {
-       get wrapU() {
-         return this._wrapU
-       }
-       set wrapU(ss) {
-         this._wrapU = ss
-       }
-       get wrapV() {
-         return this._wrapV
- ... (6 more removed lines; see GitHub link above)
+     const Yb = "0.9.4",
+       Vb = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: Yb
+       };
+     var Hb = Vb;
+     const Sb = "$early_access_features",
+       rb = "$active_feature_flags",
+       fb = "$feature_flag_details",
+       mb = "$feature_flag_errors",
+       Ab = "$feature_flag_evaluated_at",
+       Fb = "$feature_flag_request_id",
+       wb = "$minimal_flag_called_events",
+       Xb = "$enabled_feature_flags",
+ ... (195 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L37-L38` → after: `L221-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L221-L231) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L37-L38)

```diff
-       get isCube() {
-         return !!this._texture && this._texture.isCube
+     }
+     const tQ = [!0, "true", 1, "1", "yes"],
+       CQ = bb => wQ(tQ, bb),
+       qQ = [!1, "false", 0, "0", "no"];
+ 
+     function uQ(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+       try {
+         var rb = bb[Hb](Sb),
+           fb = rb.value
+       } catch (bb) {
+         return void Qb(bb)
```

#### 5. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L40-L41` → after: `L233-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L233-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L233-L251) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L40-L41)

```diff
-       set isCube(ss) {
-         this._texture && (this._texture.isCube = ss)
+       rb.done ? Lb(fb) : Promise.resolve(fb).then(Yb, Vb)
+     }
+ 
+     function cQ(bb) {
+       return function() {
+         var Lb = this,
+           Qb = arguments;
+         return new Promise((function(Yb, Vb) {
+           var Hb = bb.apply(Lb, Qb);
+ 
+           function Sb(bb) {
+             uQ(Hb, Yb, Vb, Sb, rb, "next", bb)
+           }
+ 
+           function rb(bb) {
+             uQ(Hb, Yb, Vb, Sb, rb, "throw", bb)
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L43-L44` → after: `L253-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L253-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L253-L279) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L43-L44)

```diff
-       get is3D() {
-         return !!this._texture && this._texture.is3D
+     }
+     const yQ = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       WQ = new Map,
+       DQ = function(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!bb) return !1;
+         const Qb = function(bb, Lb) {
+             let Qb = "";
+             for (let Yb = 0; Lb.length > Yb; Yb++) {
+               const bb = Lb[Yb];
+               Qb += bb.length + ":" + bb
+             }
+             return bb.length + ":" + bb + "|" + Lb.length + ":" + Qb
+           }(bb, Lb),
+           Yb = WQ.get(Qb);
+         if (void 0 !== Yb) return Yb;
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L46-L47` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L281-L283) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L46-L47)

```diff
-       set is3D(ss) {
-         this._texture && (this._texture.is3D = ss)
+       _applyRefill(bb, Lb) {
+         const Qb = Math.floor((Lb - bb.lastAccess) / this._refillInterval);
+         Qb > 0 && (bb.tokens = Math.min(bb.tokens + Qb * this._refillRate, this._bucketSize), bb.lastAccess = bb.lastAccess + Qb * this._refillInterval)
```

#### 8. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L49-L50` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L285-L293) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L49-L50)

```diff
-       get is2DArray() {
-         return !!this._texture && this._texture.is2DArray
+       consumeRateLimit(bb) {
+         var Lb;
+         const Qb = Date.now(),
+           Yb = String(bb);
+         let Vb = this._buckets[Yb];
+         return Vb ? this._applyRefill(Vb, Qb) : (Vb = {
+           tokens: this._bucketSize,
+           lastAccess: Qb
+         }, this._buckets[Yb] = Vb), 0 === Vb.tokens || (Vb.tokens--, 0 === Vb.tokens && (null === (Lb = this._onBucketRateLimited) || void 0 === Lb || Lb.call(this, bb)), 0 === Vb.tokens)
```

#### 9. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L52-L53` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L295-L296) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L52-L53)

```diff
-       set is2DArray(ss) {
-         this._texture && (this._texture.is2DArray = ss)
+       stop() {
+         this._buckets = {}
```

#### 10. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L55-L56` → after: `L298-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L298-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L298-L484) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L55-L56)

```diff
-       getClassName() {
-         return "ThinTexture"
+     };
+     const nQ = "Mobile",
+       vQ = "Android",
+       RQ = "Tablet",
+       dQ = "Android Tablet",
+       bY = "iPad",
+       LY = "Apple Watch",
+       QY = "Safari",
+       YY = "BlackBerry",
+       VY = "Samsung Internet",
+       HY = "Chrome",
+       SY = "Chrome iOS",
+       rY = "Internet Explorer",
+       fY = "Internet Explorer Mobile",
+       mY = "Opera",
+       AY = "Microsoft Edge",
+ ... (171 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L58-L59` → after: `L486-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L486-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L486-L495) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L58-L59)

```diff
-       static _IsRenderTargetWrapper(ss) {
-         return void 0 !== ss?.shareDepth
+       return Lb
+     }
+ 
+     function VV(bb, Lb) {
+       if (!Lb) return bb;
+       let Qb = [];
+       try {
+         Qb = Object.keys(Lb)
+       } catch (bb) {
+         Qb = []
```

#### 12. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L61-L62` → after: `L497-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L497-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L497-L509) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L61-L62)

```diff
-       constructor(ss) {
-         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = hs.c.Zero(), this._cachedBaseSize = hs.c.Zero(), this._initialSamplingMode = 2, this._texture = ps. … [truncated]
+       for (const Yb of Qb) {
+         let Qb;
+         try {
+           Qb = Lb[Yb]
+         } catch (bb) {
+           Qb = QV
+         }
+         Object.defineProperty(bb, Yb, {
+           value: Qb,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 13. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L64-L65` → after: `L511-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L511-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L511-L524) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L64-L65)

```diff
-       isReady() {
-         return 4 === this.delayLoadState ? (this.delayLoad(), !1) : !!this._texture && this._texture.isReady
+       return bb
+     }
+     Date, Date;
+     const HV = 3e5;
+     var SV = class {
+       record(bb) {
+         if ("too-large" === bb.kind) return;
+         if ("retry-later" !== bb.kind) return void this.reset();
+         if (!bb.retryAfterMs) return;
+         const Lb = this.isOpen(),
+           Qb = Date.now(),
+           Yb = Math.min(bb.retryAfterMs, HV);
+         if (!Lb) return this._installedAt = Qb, void(this._until = Qb + Yb);
+         this._until = Math.max(this._until, Math.min(Qb + Yb, this._installedAt + HV))
```

#### 14. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L67-L69` → after: `L526-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L526-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L526-L530) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L67-L69)

```diff
-       delayLoad() {}
-       getInternalTexture() {
-         return this._texture
+       remainingMs() {
+         const bb = Date.now();
+         if (this._installedAt - 5e3 > bb) return this.reset(), 0;
+         const Lb = Math.min(HV, Math.max(0, this._until - bb));
+         return 0 === Lb && this.reset(), Lb
```

#### 15. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L71-L76` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L532-L533) · [Before (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L71-L76)

```diff
-       getSize() {
-         if (this._texture) {
-           if (this._texture.width) return this._cachedSize.width = this._texture.width, this._cachedSize.height = this._texture.height, this._cachedSize;
-           if (this._texture._size) return this._cachedSize.width = this._texture._size, this._cachedSize.height = this._texture._size, this._cachedSize
-         }
-         return this._cachedSize
+       isOpen() {
+         return this.remainingMs() > 0
```

#### 16. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L78-L79` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L535-L536) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L78-L79)

```diff
-       getBaseSize() {
-         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
+       reset() {
+         this._until = 0, this._installedAt = 0
```

#### 17. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L81-L82` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L538-L539) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L81-L82)

```diff
-       get samplingMode() {
-         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 18. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L84-L86` → after: `L541-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L541-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L541-L570) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L84-L86)

```diff
-       updateSamplingMode(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this._texture && this._engine && this._engine.updateTextureSamplingMode(ss, this._texture, this._texture.generateMipMaps && Cs)
+     };
+     const rV = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
+ 
+     function fV(bb, Lb) {
+       return "string" == typeof(Qb = bb) && rV.test(Qb) ? bb : Lb();
+       var Qb
+     }
+ 
+     function mV(bb, Lb) {
+       const Qb = new Error(Lb);
+       try {
+         Object.defineProperty(Qb, "name", {
+           value: bb,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L88-L89` → after: `L572-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L572-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L572-L637) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L88-L89)

```diff
-       releaseInternalTexture() {
-         this._texture && (this._texture.dispose(), this._texture = null)
+     }
+ 
+     function wV(bb, Lb) {
+       const Qb = setTimeout(bb, Lb);
+       return null != Qb && Qb.unref && (null == Qb || Qb.unref()), Qb
+     }
+ 
+     function XV(bb, Lb, Qb) {
+       return GV.apply(this, arguments)
+     }
+ 
+     function GV() {
+       return (GV = cQ((function*(bb, Lb, Qb) {
+         let Yb;
+         try {
+           return yield Promise.race([bb, new Promise(((bb, Vb) => {
+ ... (50 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L91-L92` → after: `L639-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L639-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L639-L649) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L91-L92)

```diff
-       dispose() {
-         this._texture && (this.releaseInternalTexture(), this._engine = null)
+       return Qb
+     }
+ 
+     function aV(bb) {
+       for (var Lb = 1; arguments.length > Lb; Lb++) {
+         var Qb = null != arguments[Lb] ? arguments[Lb] : {};
+         Lb % 2 ? iV(Object(Qb), !0).forEach((function(Lb) {
+           kV(bb, Lb, Qb[Lb])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(bb, Object.getOwnPropertyDescriptors(Qb)) : iV(Object(Qb)).forEach((function(Lb) {
+           Object.defineProperty(bb, Lb, Object.getOwnPropertyDescriptor(Qb, Lb))
+         }))
```

#### 21. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L95-L97` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L653-L655) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L95-L97)

```diff
-     var xs, Ds = ts(43608),
-       qs = ts(43468);
-     let fs = (() => {
+     let lV, NV, sV, xV;
+ 
+     function zV(bb) {
```

#### 22. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L99-L206` → after: `L657-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L657-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L657-L791) · [Before (L99-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L99-L206)

```diff
-       let Cs, ts, hs, xs, qs, fs, Hs, Ts, Ms, ws, Xs, As, Ss, us, ns, vs, ls, Vs, Gs, as, Fs, Bs, bs, cs, Ks, Rs = ps,
-         Ls = [],
-         gs = [],
-         Us = [],
-         ys = [],
-         Ws = [],
-         is = [],
-         rs = [],
-         Zs = [],
-         Qs = [],
-         Is = [],
-         Ys = [],
-         ds = [],
-         es = [],
-         Ns = [],
-         ms = [],
- ... (92 more removed lines; see GitHub link above)
+       const Qb = globalThis._posthogChunkIds,
+         Yb = globalThis._debugIds;
+       if (!Qb && !Yb) return;
+       const Vb = Qb ? Object.keys(Qb) : [],
+         Hb = Yb ? Object.keys(Yb) : [];
+       if (xV && PV(Qb, Vb, NV) && PV(Yb, Hb, sV)) return xV;
+       NV = Qb ? aV({}, Qb) : void 0, sV = Yb ? aV({}, Yb) : void 0, xV = {}, null !== (Lb = lV) && void 0 !== Lb || (lV = {});
+       const Sb = (Lb, Qb) => {
+         for (const Vb of Lb) {
+           const Lb = Qb[Vb];
+           if (!Lb) continue;
+           const Hb = null == lV ? void 0 : lV[Vb];
+           if (Hb) {
+             xV[Hb] = Lb;
+             continue
+           }
+ ... (119 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L208-L209` → after: `L793-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L793-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L793-L918) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L208-L209)

```diff
-         get lodGenerationOffset() {
-           return this._texture ? this._texture._lodGenerationOffset : 0
+       }
+       getAggregateErrors(bb) {
+         try {
+           if (OQ(bb)) {
+             let Qb = Object.getPrototypeOf(bb);
+             for (let Yb = 0; Qb && 100 > Yb; Yb++) {
+               var Lb;
+               const Yb = null === (Lb = Object.getOwnPropertyDescriptor(Qb, "constructor")) || void 0 === Lb ? void 0 : Lb.value;
+               if ("function" == typeof Yb && "AggregateError" === Yb.name) {
+                 const Lb = bb.errors;
+                 return lQ(Lb) ? Lb : void 0
+               }
+               Qb = Object.getPrototypeOf(Qb)
+             }
+           }
+         } catch (bb) {}
+ ... (110 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L211-L212` → after: `L920-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L920-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L920-L927) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L211-L212)

```diff
-         set lodGenerationOffset(ss) {
-           this._texture && (this._texture._lodGenerationOffset = ss)
+         const Yb = jV.exec(bb);
+         if (Yb) {
+           if (Yb[2] && 0 === Yb[2].indexOf("eval")) {
+             const bb = IV.exec(Yb[2]);
+             bb && (Yb[2] = bb[1], Yb[3] = bb[2], Yb[4] = bb[3])
+           }
+           const [bb, Qb] = MV(Yb[1] || "?", Yb[2]);
+           return pV(Lb, Qb, bb, Yb[3] ? +Yb[3] : void 0, Yb[4] ? +Yb[4] : void 0)
```

#### 25. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L214-L215` → after: `L929-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L929-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L929-L941) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L214-L215)

```diff
-         get lodGenerationScale() {
-           return this._texture ? this._texture._lodGenerationScale : 0
+       },
+       OV = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
+       BV = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
+       hV = (bb, Lb) => {
+         const Qb = OV.exec(bb);
+         if (Qb) {
+           if (Qb[3] && Qb[3].indexOf(" > eval") > -1) {
+             const bb = BV.exec(Qb[3]);
+             bb && (Qb[1] = Qb[1] || "eval", Qb[3] = bb[1], Qb[4] = bb[2], Qb[5] = "")
+           }
+           let bb = Qb[3],
+             Yb = Qb[1] || "?";
+           return [Yb, bb] = MV(Yb, bb), pV(Lb, bb, Yb, Qb[4] ? +Qb[4] : void 0, Qb[5] ? +Qb[5] : void 0)
```

#### 26. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L217-L218` → after: `L943-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L943-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L943-L964) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L217-L218)

```diff
-         set lodGenerationScale(ss) {
-           this._texture && (this._texture._lodGenerationScale = ss)
+       },
+       tV = /\(error: (.*)\)/;
+ 
+     function CV(bb, Lb) {
+       return bb.filename === Lb.filename && bb.function === Lb.function && bb.module === Lb.module && bb.lineno === Lb.lineno && bb.colno === Lb.colno
+     }
+ 
+     function qV(bb) {
+       for (let Lb = 1; 10 >= Lb; Lb++) {
+         const Qb = bb.length - 2 * Lb;
+         if (0 > Qb) break;
+         let Yb = !0;
+         for (let Vb = 0; Lb > Vb; Vb++)
+           if (!CV(bb[Qb + Vb], bb[Qb + Lb + Vb])) {
+             Yb = !1;
+             break
+ ... (6 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L220-L221` → after: `L966-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L966-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L966-L1005) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L220-L221)

```diff
-         get linearSpecularLOD() {
-           return !!this._texture && this._texture._linearSpecularLOD
+       }
+     }
+ 
+     function uV(bb, Lb) {
+       const Qb = Lb.start + Lb.length,
+         Yb = yV(bb, Lb);
+       Yb && bb.splice(Qb + Yb === bb.length ? Qb : Lb.start, Yb)
+     }
+ 
+     function cV(bb, Lb) {
+       let Qb = Lb.start;
+       for (; Qb > 0 && CV(bb[Qb - 1], bb[Qb - 1 + Lb.length]);) Qb--;
+       return Lb.start - Qb
+     }
+ 
+     function yV(bb, Lb) {
+ ... (24 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L223-L224` → after: `L1007-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1007-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1007-L1015) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L223-L224)

```diff
-         set linearSpecularLOD(ss) {
-           this._texture && (this._texture._linearSpecularLOD = ss)
+         coerce(bb, Lb) {
+           const Qb = PQ(bb.stack);
+           return {
+             type: this.getType(bb),
+             value: this.getValue(bb),
+             stack: Qb ? bb.stack : void 0,
+             cause: bb.cause ? Lb.next(bb.cause) : void 0,
+             synthetic: !1
+           }
```

#### 29. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L226-L227` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1017-L1018) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L226-L227)

```diff
-         get irradianceTexture() {
-           return this._texture ? this._texture._irradianceTexture : null
+         getType(bb) {
+           return this.isDOMError(bb) ? "DOMError" : "DOMException"
```

#### 30. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L229-L230` → after: `L1020-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1020-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1020-L1022) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L229-L230)

```diff
-         set irradianceTexture(ss) {
-           this._texture && (this._texture._irradianceTexture = ss)
+         getValue(bb) {
+           const Lb = bb.name || (this.isDOMError(bb) ? "DOMError" : "DOMException");
+           return bb.message ? `${Lb}: ${bb.message}` : Lb
```

#### 31. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L232-L233` → after: `L1024-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1024-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1024-L1025) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L232-L233)

```diff
-         get uid() {
-           return this._uid || (this._uid = (0, zs.d)()), this._uid
+         isDOMException(bb) {
+           return EQ(bb, "DOMException")
```

#### 32. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L235-L236` → after: `L1027-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1027-L1028) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L235-L236)

```diff
-         toString() {
-           return this.name
+         isDOMError(bb) {
+           return EQ(bb, "DOMError")
```

#### 33. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L238-L239` → after: `L1030-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1030-L1033) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L238-L239)

```diff
-         getClassName() {
-           return "BaseTexture"
+       },
+       ZV = class {
+         match(bb) {
+           return OQ(bb)
```

#### 34. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L241-L242` → after: `L1035-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1035-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1035-L1046) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L241-L242)

```diff
-         set onDispose(ss) {
-           this._onDisposeObserver && this.mY.remove(this._onDisposeObserver), this._onDisposeObserver = this.mY.add(ss)
+         coerce(bb, Lb) {
+           var Qb;
+           const Yb = this.getStack(bb),
+             Vb = void 0 === Yb ? null === (Qb = Lb.syntheticException) || void 0 === Qb ? void 0 : Qb.stack : void 0,
+             Hb = !!Vb;
+           return {
+             type: this.getType(bb),
+             value: this.getMessage(bb, Lb),
+             stack: null != Yb ? Yb : Vb,
+             cause: bb.cause ? Lb.next(bb.cause) : void 0,
+             synthetic: Hb
+           }
```

#### 35. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L244-L245` → after: `L1048-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1048-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1048-L1049) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L244-L245)

```diff
-         get isBlocking() {
-           return !0
+         getType(bb) {
+           return bb.name || bb.constructor.name
```

#### 36. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L247-L248` → after: `L1051-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1051-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1051-L1053) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L247-L248)

```diff
-         get loadingError() {
-           return this._loadingError
+         getMessage(bb, Lb) {
+           const Qb = bb.message;
+           return String(Qb.error && "string" == typeof Qb.error.message ? Qb.error.message : Qb)
```

#### 37. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L250-L251` → after: `L1055-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1055-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1055-L1063) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L250-L251)

```diff
-         get errorObject() {
-           return this._errorObject
+         getStack(bb) {
+           try {
+             const Lb = bb.stacktrace;
+             if ("string" == typeof Lb && Lb.length > 0) return Lb;
+             const Qb = bb.stack;
+             return "string" == typeof Qb && Qb.length > 0 ? Qb : void 0
+           } catch (bb) {
+             return
+           }
```

#### 38. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L253-L255` → after: `L1065-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1065-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1065-L1068) · [Before (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L253-L255)

```diff
-         constructor(Cs) {
-           let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           super(null), this.uniqueId = ((0, ks.k)(this, Ls), (0, ks.k)(this, gs, void 0)), this.name = ((0, ks.k)(this, Us), (0, ks.k)(this, ys, void 0)), this.displayName = ((0, ks.k)(this, Ws), (0, ks.k)(this, is, void 0)), this.metadata = ((0, ks.k)(this, rs), (0, ks.k)(this,  … [truncated]
+       },
+       nV = class {
+         match(bb) {
+           return !!EQ(bb, "ErrorEvent") && (null != bb.error || this._hasUsableMessage(bb))
```

#### 39. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L257-L258` → after: `L1070-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1070-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1070-L1077) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L257-L258)

```diff
-         JY() {
-           return this._scene
+         coerce(bb, Lb) {
+           var Qb;
+           if (null != bb.error) return Lb.apply(bb.error);
+           const Yb = Lb.apply(bb.message);
+           return aV(aV({}, Yb), {}, {
+             stack: null !== (Qb = this._buildLocationStack(bb)) && void 0 !== Qb ? Qb : Yb.stack,
+             synthetic: !0
+           })
```

#### 40. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L260-L261` → after: `L1079-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1079-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1079-L1080) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L260-L261)

```diff
-         _getEngine() {
-           return this._engine
+         _hasUsableMessage(bb) {
+           return PQ(bb.message) && bb.message.length > 0
```

#### 41. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L263-L264` → after: `L1082-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1082-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1082-L1087) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L263-L264)

```diff
-         getTextureMatrix() {
-           return Ps.b.IdentityReadOnly
+         _buildLocationStack(bb) {
+           var Lb, Qb;
+           const Yb = bb,
+             Vb = null !== (Lb = Yb.lineno) && void 0 !== Lb ? Lb : 0,
+             Hb = null !== (Qb = Yb.colno) && void 0 !== Qb ? Qb : 0;
+           if (PQ(Yb.filename) && 0 !== Yb.filename.length && 0 !== Vb) return `Error\n    at ${Yb.filename}:${Vb}:${Hb}`
```

#### 42. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L266-L267` → after: `L1089-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1089-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1089-L1102) · [Before (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L266-L267)

```diff
-         getReflectionTextureMatrix() {
-           return Ps.b.IdentityReadOnly
+       };
+     const vV = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
+     var RV = class {
+       match(bb) {
+         return "string" == typeof bb
+       }
+       coerce(bb, Lb) {
+         var Qb;
+         const [Yb, Vb] = this.getInfos(bb);
+         return {
+           type: null != Yb ? Yb : "Error",
+           value: null != Vb ? Vb : bb,
+           stack: null === (Qb = Lb.syntheticException) || void 0 === Qb ? void 0 : Qb.stack,
+           synthetic: !0
```

#### 43. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L269-L270` → after: `L1104-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1104-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1104-L1126) · [Before (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L269-L270)

```diff
-         getRefractionTextureMatrix() {
-           return this.getReflectionTextureMatrix()
+       }
+       getInfos(bb) {
+         let Lb = "Error",
+           Qb = bb;
+         const Yb = bb.match(vV);
+         return Yb && (Lb = Yb[1], Qb = Yb[2]), [Lb, Qb]
+       }
+     };
+     const dV = ["fatal", "error", "warning", "log", "info", "debug"];
+ 
+     function bH(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const Qb = Object.keys(bb);
+       if (Qb.sort(), !Qb.length) return "[object has no keys]";
+       for (let Yb = Qb.length; Yb > 0; Yb--) {
+         const bb = Qb.slice(0, Yb).join(", ");
+ ... (7 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L272-L273` → after: `L1128-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1128-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1128-L1137) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L272-L273)

```diff
-         isReadyOrNotBlocking() {
-           return !this.isBlocking || this.isReady() || this.loadingError
+         coerce(bb, Lb) {
+           var Qb, Yb;
+           const Vb = this.getErrorPropertyFromObject(bb);
+           return Vb ? Lb.apply(Vb) : {
+             type: this.getType(bb),
+             value: this.getValue(bb),
+             stack: null !== (Qb = this.getStack(bb)) && void 0 !== Qb ? Qb : null === (Yb = Lb.syntheticException) || void 0 === Yb ? void 0 : Yb.stack,
+             level: this.isSeverityLevel(bb.level) ? bb.level : "error",
+             synthetic: !0
+           }
```

#### 45. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L275-L277` → after: `L1139-L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1139-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1139-L1142) · [Before (L275-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L275-L277)

```diff
-         scale(ss) {}
-         get canRescale() {
-           return !1
+         getType(bb) {
+           if (BQ(bb)) return bb.constructor.name;
+           const Lb = "name" in bb ? bb.name : void 0;
+           return PQ(Lb) && !gQ(Lb) ? Lb : "Error"
```

#### 46. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L279-L286` → after: `L1144-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1144-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1144-L1147) · [Before (L279-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L279-L286)

```diff
-         _getFromCache(ss, Cs, ts, ks, os, Es) {
-           const Ps = this._getEngine();
-           if (!Ps) return null;
-           const Os = Ps._getUseSRGBBuffer(!!os, Cs),
-             zs = Ps.getLoadedTexturesCache();
-           for (let hs = 0; hs < zs.length; hs++) {
-             const Ps = zs[hs];
-             if ((void 0 === os || Os === Ps._useSRGBBuffer) && (void 0 === ks || ks === Ps.invertY) && Ps.url === ss && Ps.generateMipMaps === !Cs && (!ts || ts === Ps.samplingMode) && (void 0 === Es || Es === Ps.isCube)) return Ps.incrementReferences(), Ps
+         getValue(bb) {
+           if ("name" in bb && "string" == typeof bb.name) {
+             let Lb = `'${bb.name}' captured as exception`;
+             return "message" in bb && "string" == typeof bb.message && (Lb += ` with message: '${bb.message}'`), Lb
```

#### 47. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L288` → after: `L1149-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1149-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1149-L1151) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L288)

```diff
-           return null
+           if ("message" in bb && "string" == typeof bb.message) return bb.message;
+           const Lb = this.getObjectClassName(bb);
+           return `${Lb&&"Object"!==Lb?`'${Lb}'`:"Object"} captured as exception with keys: ${bH(bb)}`
```

#### 48. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L290-L292` → after: `L1153-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1153-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1153-L1154) · [Before (L290-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L290-L292)

```diff
-         _rebuild() {}
-         clone() {
-           return null
+         isSeverityLevel(bb) {
+           return PQ(bb) && !gQ(bb) && dV.indexOf(bb) >= 0
```

#### 49. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L294-L320` → after: `L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1156) · [Before (L294-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L294-L320)

```diff
-         get textureType() {
-           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
-         }
-         get textureFormat() {
-           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
-         }
-         _markAllSubMeshesAsTexturesDirty() {
-           const ss = this.JY();
-           ss && ss.markAllMaterialsAsDirty(1)
-         }
-         readPixels() {
-           let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-             ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-             os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
- ... (11 more removed lines; see GitHub link above)
+         getStack(bb) {
```

#### 50. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L322` → after: `L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1158) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L322)

```diff
-             return this._texture.isCube || this._texture.is2DArray ? hs._readTexturePixels(this._texture, Os, zs, ss, Cs, ts, ks, os, Es, Ps) : hs._readTexturePixels(this._texture, Os, zs, -1, Cs, ts, ks, os, Es, Ps)
+             return PQ(bb.stacktrace) && bb.stacktrace.length > 0 ? bb.stacktrace : PQ(bb.stack) && bb.stack.length > 0 ? bb.stack : void 0
```

#### 51. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L324-L339` → after: `L1160-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1160-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1160-L1170) · [Before (L324-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L324-L339)

```diff
-             return null
-           }
-         }
-         _readPixelsSync() {
-           let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-             ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-             os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-           if (!this._texture) return null;
-           const Es = this.getSize();
-           let Ps = Es.width,
-             Os = Es.height;
-           const zs = this._getEngine();
-           if (!zs) return null;
-           0 != Cs && (Ps /= Math.pow(2, Cs), Os /= Math.pow(2, Cs), Ps = Math.round(Ps), Os = Math.round(Os));
+             return
+           }
+         }
+         getErrorPropertyFromObject(bb) {
+           for (const Lb in bb)
+             if ({}.hasOwnProperty.call(bb, Lb)) {
+               const Qb = bb[Lb];
+               if (OQ(Qb)) return Qb
+             }
+         }
+         getObjectClassName(bb) {
```

#### 52. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L341` → after: `L1172-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1172-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1172-L1173) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L341)

```diff
-             return this._texture.isCube ? zs._readTexturePixelsSync(this._texture, Ps, Os, ss, Cs, ts, ks, os) : zs._readTexturePixelsSync(this._texture, Ps, Os, -1, Cs, ts, ks, os)
+             const Lb = Object.getPrototypeOf(bb);
+             return Lb ? Lb.constructor.name : void 0
```

#### 53. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L343` → after: `L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1175) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L343)

```diff
-             return null
+             return
```

#### 54. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L346-L347` → after: `L1178-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1178-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1178-L1181) · [Before (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L346-L347)

```diff
-         get _lodTextureHigh() {
-           return this._texture ? this._texture._lodTextureHigh : null
+       },
+       QH = class {
+         match(bb) {
+           return BQ(bb)
```

#### 55. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L349-L350` → after: `L1183-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1183-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1183-L1191) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L349-L350)

```diff
-         get _lodTextureMid() {
-           return this._texture ? this._texture._lodTextureMid : null
+         coerce(bb, Lb) {
+           var Qb;
+           const Yb = bb.constructor.name;
+           return {
+             type: Yb,
+             value: `${Yb} captured as exception with keys: ${bH(bb)}`,
+             stack: null === (Qb = Lb.syntheticException) || void 0 === Qb ? void 0 : Qb.stack,
+             synthetic: !0
+           }
```

#### 56. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L352-L353` → after: `L1193-L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1193-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1193-L1196) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L352-L353)

```diff
-         get _lodTextureLow() {
-           return this._texture ? this._texture._lodTextureLow : null
+       },
+       YH = class {
+         match(bb) {
+           return IQ(bb)
```

#### 57. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L355-L552` → after: `L1198-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1198-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1198-L1279) · [Before (L355-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L355-L552)

```diff
-         dispose() {
-           if (this._scene) {
-             this._scene.stopAnimation && this._scene.stopAnimation(this), this._scene.removePendingData(this);
-             const ss = this._scene.textures.indexOf(this);
-             if (ss >= 0 && this._scene.textures.splice(ss, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
-               const ss = this._parentContainer.textures.indexOf(this);
-               ss > -1 && this._parentContainer.textures.splice(ss, 1), this._parentContainer = null
-             }
-           }
-           this.mY.notifyObservers(this), this.mY.clear(), this.metadata = null, super.dispose()
-         }
-         serialize() {
-           let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (!this.name && !ss) return null;
-           const Cs = Ds.c.Serialize(this);
-           return Ds.c.AppendSerializedAnimations(this, Cs), Cs
- ... (182 more removed lines; see GitHub link above)
+         coerce(bb, Lb) {
+           var Qb;
+           return {
+             type: "Error",
+             value: `Primitive value captured as exception: ${String(bb)}`,
+             stack: null === (Qb = Lb.syntheticException) || void 0 === Qb ? void 0 : Qb.stack,
+             synthetic: !0
+           }
+         }
+       },
+       VH = class {
+         match(bb) {
+           return EQ(bb, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(bb)
+         }
+         isCustomEventWrappingRejection(bb) {
+           if (!BQ(bb)) return !1;
+ ... (66 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L554-L711` → after: `L1281-L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1281-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1281-L1313) · [Before (L554-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L554-L711)

```diff
-           },
-           metadata: Es
-         }, Is, Ys), (0, ks.h)(null, null, fs, {
-           kind: "field",
-           name: "_getAlphaFromRGB",
-           static: !1,
-           private: !1,
-           access: {
-             has: ss => "_getAlphaFromRGB" in ss,
-             get: ss => ss._getAlphaFromRGB,
-             set: (ss, Cs) => {
-               ss._getAlphaFromRGB = Cs
-             }
-           },
-           metadata: Es
-         }, ds, es), (0, ks.h)(null, null, Hs, {
- ... (142 more removed lines; see GitHub link above)
+           } catch (bb) {
+             return
+           }
+         }(bb);
+         if (!Lb) return;
+         const Qb = function(bb) {
+           if ("u" > typeof TextEncoder) return (new TextEncoder).encode(bb).length;
+           const Lb = encodeURIComponent(bb);
+           let Qb = 0;
+           for (let Yb = 0; Lb.length > Yb; Yb++) "%" === Lb[Yb] ? (Qb += 1, Yb += 2) : Qb += 1;
+           return Qb
+         }(Lb.json);
+         Qb > this._config.max_bytes || (this._entries.push({
+           step: Lb.step,
+           bytes: Qb
+         }), this._totalBytes += Qb, this._trimToMaxBytes())
+ ... (17 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L714-L737` → after: `L1316-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1316-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1316-L1318) · [Before (L714-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L714-L737)

```diff
-       let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const ks = Cs.width,
-         os = Cs.height;
-       if (ss instanceof Float32Array) {
-         let Cs = ss.byteLength / ss.BYTES_PER_ELEMENT;
-         const ts = new Uint8Array(Cs);
-         for (; --Cs >= 0;) {
-           let ks = ss[Cs];
-           ks < 0 ? ks = 0 : ks > 1 && (ks = 1), ts[Cs] = 255 * ks
-         }
-         ss = ts
-       }
-       const Es = document.createElement("canvas");
-       Es.width = ks, Es.height = os;
-       const Ps = Es.getContext("2d");
-       if (!Ps) return null;
- ... (8 more removed lines; see GitHub link above)
+       if (!KQ(bb) || 1 / 0 === bb || -1 / 0 === bb) return Lb;
+       const Qb = Math.floor(bb);
+       return 0 > Qb ? Lb : Qb
```

#### 60. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L741-L903` → after: `L1330-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1330-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1330-L1357) · [Before (L741-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L741-L903)

```diff
-       let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const ks = ss.getInternalTexture();
-       if (!ks) return null;
-       const os = ss._readPixelsSync(Cs, ts);
-       return os ? fs(os, ss.getSize(), ks.invertY) : null
-     }
-     async function Ts(ss) {
-       let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const ks = ss.getInternalTexture();
-       if (!ks) return null;
-       const os = await ss.readPixels(Cs, ts);
-       return os ? fs(os, ss.getSize(), ks.invertY) : null
-     }
-     var Ms = ts(43986),
- ... (147 more removed lines; see GitHub link above)
+       return "string" == typeof bb || bb
+     }
+ 
+     function GH(bb) {
+       return "string" == typeof bb ? bb : void 0
+     }
+     const TH = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
+       kH = "NativeGzipValidationError",
+       iH = bb => bb.length >= 2 && 31 === bb[0] && 139 === bb[1],
+       aH = (bb, Lb) => bb === mQ.GZipJS || Lb === mQ.GZipJS || "gzip" === Lb,
+       lH = bb => !(!bb || "object" != typeof bb) && "NotReadableError" === ("name" in bb ? String(bb.name) : "");
+     let NH;
+     const sH = bb => {
+         throw mV(kH, `Native gzip produced invalid output: ${bb}`)
+       },
+       xH = (zH = cQ((function*(bb, Lb) {
+ ... (12 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L905` → after: `L1359-L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1359-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1359-L1535) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L905)

```diff
-             return ts && Cs.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(this))), this._cachedReflectionTextureMatrix
+             return NH
+           })();
+           let Qb = 4294967295;
+           for (let Yb = 0; bb.length > Yb; Yb++) Qb = Lb[255 & (Qb ^ bb[Yb])] ^ Qb >>> 8;
+           return (4294967295 ^ Qb) >>> 0
+         })(Lb) && sH("invalid-crc");
+         const Vb = Lb.length >>> 0;
+         Yb.getUint32(4, !0) !== Vb && sH("invalid-size")
+       })), function(bb, Lb) {
+         return zH.apply(this, arguments)
+       });
+     var zH;
+ 
+     function PH() {
+       return PH = cQ((function*(bb) {
+         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+ ... (161 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L907-L920` → after: `L1537-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1537-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1537-L1564) · [Before (L907-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L907-L920)

```diff
-           clone() {
-             const Cs = {
-               noMipmap: this._noMipmap,
-               invertY: this._invertY,
-               samplingMode: this.samplingMode,
-               onLoad: void 0,
-               onError: void 0,
-               buffer: this._texture ? this._texture._buffer : void 0,
-               deleteBuffer: this._deleteBuffer,
-               format: this.textureFormat,
-               mimeType: this.mimeType,
-               loaderOptions: this._loaderOptions,
-               creationFlags: this._creationFlags,
-               useSRGBBuffer: this._useSRGBBuffer
+         }(Hb.hash);
+       if (bS(Sb) || bS(fb.head) || bS(null !== (Qb = fb.tail) && void 0 !== Qb ? Qb : "")) return JH + Vb;
+       let mb = !1;
+       (Hb.username || Hb.password) && (Hb.username = JH, Hb.password = "", mb = !0);
+       const Ab = QS(Sb, Lb.allowNestedUrls);
+       Ab.changed && (Hb.search = Ab.serialized, mb = !0);
+       const Fb = YS(fb.head, Lb.allowNestedUrls),
+         wb = null === fb.tail ? null : (Xb = fb.tail, Fb.lastFieldSensitive ? {
+           value: "" === Xb ? "" : JH,
+           lastFieldSensitive: !0
+         } : YS(Xb, Lb.allowNestedUrls));
+       var Xb;
+       const Gb = null === wb ? Fb.value : `${Fb.value}?${wb.value}`;
+       Gb !== Hb.hash.slice(1) && (Hb.hash = Gb, mb = !0);
+       const Tb = rb ? null != wb ? wb : Fb : Ab;
+       return (mb ? fS(Hb.toString()) : Yb) + (Tb.lastFieldSensitive ? "" : Vb)
+ ... (12 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L922-L938` → after: `L1566-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1566-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1566-L1572) · [Before (L922-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L922-L938)

```diff
-             return ws.c.Clone((() => new ss(this._texture ? this._texture.url : null, this.JY(), Cs)), this)
-           }
-           serialize() {
-             const Cs = this.name;
-             ss.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
-             const ts = super.serialize(ss._SerializeInternalTextureUniqueId);
-             if (!ts) return null;
-             if (ss.SerializeBuffers || ss.ForceSerializeBuffers)
-               if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) ts.base64String = this._buffer, ts.name = ts.name.replace("data:", "");
-               else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
-               const ss = this.mimeType || "image/png";
-               ts.base64String = `data:${ss};base64,${(0,qs.i)(this._buffer)}`
-             } else(ss.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (ts.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? Hs(this) : Ts(this));
-             return ts.invertY = this._invertY, ts.samplingMode = this.samplingMode, ts._creationFlags = this._creationFlags, ts._useSRGBBuffer = this._useSRGBBuffer, ss._SerializeInternalTextureUniqueId && (ts.internalTextureUniqueId = this._texture?.uniqueId), ts.internalTexture … [truncated]
-           }
-           getClassName() {
- ... (1 more removed lines; see GitHub link above)
+           let Vb = 0,
+             Hb = !1,
+             Sb = "";
+           for (let rb = 0; bb.length > rb && Lb.length > Vb; rb++) {
+             Lb[Vb] === rb && (rb > 0 && "=" !== Sb && Qb.push(rb), Vb++);
+             const fb = bb[rb];
+             HS(fb, Yb, Sb) ? (Sb = fb, Hb = !0) : Hb && "=&".includes(fb) && (Sb = fb)
```

#### 64. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L940-L941` → after: `L1574-L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1574-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1574-L1692) · [Before (L940-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L940-L941)

```diff
-           dispose() {
-             super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
+           return Qb
+         }(bb);
+         if (0 === Qb.length) return SS(bb, Lb);
+         let Yb = "",
+           Vb = 0;
+         for (const Hb of Qb) Yb += SS(bb.slice(Vb, Hb), aV(aV({}, Lb), {}, {
+           stripPunctuation: !1
+         })), Vb = Hb;
+         return Yb + SS(bb.slice(Vb), Lb)
+       }(Qb, aV(aV({}, Lb), {}, {
+         stripPunctuation: Lb.stripPunctuation && Qb.length !== bb.length
+       }))))
+     }
+ 
+     function fS(bb) {
+       return bb.replace(jH, JH)
+ ... (103 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L943-L946` → after: `L1694-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1694-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1694-L1703) · [Before (L943-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L943-L946)

```diff
-           static Parse(Cs, ts, ks) {
-             if (Cs.customType) {
-               const ss = xs.c.Instantiate(Cs.customType).Parse(Cs, ts, ks);
-               return Cs.samplingMode && ss.updateSamplingMode && ss._samplingMode && ss._samplingMode !== Cs.samplingMode && ss.updateSamplingMode(Cs.samplingMode), ss
+         }
+         Qb.ancestors.add(bb);
+         try {
+           try {
+             const Vb = bb.toJSON;
+             if ("function" == typeof Vb) return XS(Vb.call(bb), Lb, Qb, Yb + 1)
+           } catch (bb) {}
+           return lQ(bb) ? {
+             arrayValue: {
+               values: GS(bb, Lb, Qb, Yb + 1)
```

#### 66. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L948-L958` → after: `L1705-L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1705-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1705-L1707) · [Before (L948-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L948-L958)

```diff
-             if (Cs.isCube && !Cs.isRenderTarget) return ss._CubeTextureParser(Cs, ts, ks);
-             const os = void 0 !== Cs.internalTextureUniqueId;
-             if (!Cs.name && !Cs.isRenderTarget && !os) return null;
-             let Es;
-             if (os) {
-               const ss = ts.zH().getLoadedTexturesCache();
-               for (const ts of ss)
-                 if (ts.uniqueId === Cs.internalTextureUniqueId) {
-                   Es = ts;
-                   break
-                 }
+           } : {
+             kvlistValue: {
+               values: TS(bb, Lb, Qb, Yb + 1)
```

#### 67. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L960-L1210` → after: `L1709-L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1709-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1709-L1760) · [Before (L960-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L960-L1210)

```diff
-             const Ps = ss => {
-               if (ss && ss._texture && (ss._texture._cachedWrapU = null, ss._texture._cachedWrapV = null, ss._texture._cachedWrapR = null), Cs.samplingMode) {
-                 const ts = Cs.samplingMode;
-                 ss && ss.samplingMode !== ts && ss.updateSamplingMode(ts)
-               }
-               if (ss && Cs.animations)
-                 for (let ts = 0; ts < Cs.animations.length; ts++) {
-                   const ks = Cs.animations[ts],
-                     os = (0, zs.e)("BABYLON.Animation");
-                   os && ss.animations.push(os.Parse(ks))
-                 }
-               ss && ss._texture && (os && !Es && ss._texture._setUniqueId(Cs.internalTextureUniqueId), ss._texture.label = Cs.internalTextureLabel)
-             };
-             return ws.c.Parse((() => {
-               let os = !0;
-               if (Cs.noMipmap && (os = !1), Cs.mirrorPlane) {
- ... (235 more removed lines; see GitHub link above)
+           }
+         } finally {
+           Qb.ancestors.delete(bb)
+         }
+       }
+       return {
+         stringValue: YV(String(bb))
+       }
+     }
+ 
+     function GS(bb, Lb, Qb, Yb) {
+       const Vb = [],
+         Hb = Math.min(bb.length, 1e3);
+       let Sb = 0;
+       for (; Hb > Sb && Qb.remainingNodes > 0; Sb++) try {
+         const Hb = Sb in bb ? bb[Sb] : void 0;
+ ... (36 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1212-L1214` → after: `L1762-L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1762-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1762-L1866) · [Before (L1212-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1212-L1214)

```diff
-             },
-             metadata: Es
-           }, kC, oC), Es && Object.defineProperty(ss, Symbol.metadata, {
+             })
+           }
+         } return Vb
+     }
+ 
+     function kS(bb, Lb, Qb) {
+       return aV(aV(aV(aV({}, VV({}, bb.resourceAttributes)), {}, {
+         "service.name": bb.serviceName || "unknown_service"
+       }, bb.environment && {
+         "deployment.environment": bb.environment
+       }), bb.serviceVersion && {
+         "service.version": bb.serviceVersion
+       }), {}, {
+         "telemetry.sdk.name": Lb,
+         "telemetry.sdk.version": Qb
+       })
+ ... (89 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1218` → after: `L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1869) · [Before (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1218)

```diff
-             value: Es
+             configurable: !0
```

#### 70. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1220-L1228` → after: `L1871-L1924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1871-L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1871-L1924) · [Before (L1220-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1220-L1228)

```diff
-         })(), ss.SerializeBuffers = !0, ss.ForceSerializeBuffers = !1, ss.OnTextureLoadErrorObservable = new Es.e, ss._SerializeInternalTextureUniqueId = !1, ss._CubeTextureParser = (ss, Cs, ts) => {
-           throw (0, hs.j)("CubeTexture")
-         }, ss._CreateMirror = (ss, Cs, ts, ks) => {
-           throw (0, hs.j)("MirrorTexture")
-         }, ss._CreateRenderTargetTexture = (ss, Cs, ts, ks, os) => {
-           throw (0, hs.j)("RenderTargetTexture")
-         }, ss.NEAREST_SAMPLINGMODE = 1, ss.NEAREST_NEAREST_MIPLINEAR = 8, ss.BILINEAR_SAMPLINGMODE = 2, ss.LINEAR_LINEAR_MIPNEAREST = 11, ss.TRILINEAR_SAMPLINGMODE = 3, ss.LINEAR_LINEAR_MIPLINEAR = 3, ss.NEAREST_NEAREST_MIPNEAREST = 4, ss.NEAREST_LINEAR_MIPNEAREST = 5, ss.NEAREST … [truncated]
-       })(),
-       As = !1;
+         }
+       }
+       const Fb = {
+         timeUnixNano: rb,
+         observedTimeUnixNano: rb,
+         severityNumber: Sb,
+         severityText: Hb,
+         body: {
+           stringValue: xS(bb.body)
+         },
+         attributes: wS(mb, Qb)
+       };
+       return bb.trace_id && (Fb.traceId = bb.trace_id), bb.span_id && (Fb.spanId = bb.span_id), zQ(bb.trace_flags) || (Fb.flags = bb.trace_flags), Fb
+     }
+ 
+     function PS(bb, Lb, Qb) {
+ ... (38 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1231` → after: `L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1927) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1231)

```diff
-       As || (As = !0, (0, zs.g)("BABYLON.Texture", Xs), ws.c._TextureParser = Xs.Parse)
+       return .75 + .5 * Math.random()
```

#### 72. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1233-L1240` → after: `L1929-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1929-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1929-L1943) · [Before (L1233-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1233-L1240)

```diff
-   },
-   43601: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => ks
-     });
-     class ks {
-       constructor(ss, Cs) {
-         this.width = ss, this.height = Cs
+ 
+     function KS(bb, Lb, Qb, Yb) {
+       const Vb = Math.min(Math.max(0, Lb - 1), 6),
+         Hb = bb * Math.pow(2, Vb);
+       return Math.round((void 0 === Yb ? Hb : Math.min(Hb, Math.max(Yb, bb))) * Qb)
+     }
+     var pS = class {
+       constructor(bb, Lb, Qb, Yb, Vb) {
+         let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           Sb = arguments.length > 6 ? arguments[6] : void 0;
+         var rb;
+         this._instance = bb, this._config = Lb, this._logger = Qb, this._getContext = Yb, this._onReady = Vb, this._waitForStoragePersist = Hb, this._scopeName = Sb, this._flushTimer = new JS((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
+       }
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(fQ.LogsQueue, [])
```

#### 73. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1242-L1243` → after: `L1945-L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1945-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1945-L1946) · [Before (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1242-L1243)

```diff
-       toString() {
-         return `{W: ${this.width}, H: ${this.height}}`
+       reset() {
+         this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
```

#### 74. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1245-L1246` → after: `L1948-L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1948-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1948-L1949) · [Before (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1245-L1246)

```diff
-       getClassName() {
-         return "Size"
+       onReconnect() {
+         this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
```

#### 75. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1248-L1250` → after: `L1951-L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1951-L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1951-L1963) · [Before (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1248-L1250)

```diff
-       getHashCode() {
-         let ss = 0 | this.width;
-         return ss = 397 * ss ^ this.height, ss
+       captureLog(bb, Lb) {
+         var Qb;
+         if (this._instance.isDisabled) return;
+         if (this._instance.optedOut) return;
+         if (!(null == bb ? void 0 : bb.body)) return;
+         const Yb = this._runBeforeSend(bb);
+         if (null === Yb) return;
+         if (!Yb.body) return void this._logger.info("Log was rejected in beforeSend function");
+         if (!this._checkRateLimit()) return;
+         const Vb = {
+           record: zS(Yb, null !== (Qb = null == Lb ? void 0 : Lb.context) && void 0 !== Qb ? Qb : this._getContext(), this._logger, null == Lb ? void 0 : Lb.occurredAtMs)
+         };
+         this._onReady((() => this._enqueue(Vb)))
```

#### 76. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1252-L1253` → after: `L1965-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1965-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1965-L1977) · [Before (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1252-L1253)

```diff
-       UW(ss) {
-         this.width = ss.width, this.height = ss.height
+       _runBeforeSend(bb) {
+         const Lb = this._config.beforeSend;
+         if (!Lb) return bb;
+         const Qb = lQ(Lb) ? Lb : [Lb];
+         let Yb = bb;
+         for (const Vb of Qb) try {
+           const bb = Vb(Yb);
+           if (!bb) return this._logger.info("Log was rejected in beforeSend function"), null;
+           Yb = bb
+         } catch (bb) {
+           return this._logger.error("Error in beforeSend function for log:", bb), null
+         }
+         return Yb
```

#### 77. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1255-L1256` → after: `L1979-L1983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1979-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1979-L1983) · [Before (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1255-L1256)

```diff
-       Bks(ss, Cs) {
-         return this.width = ss, this.height = Cs, this
+       _checkRateLimit() {
+         if (void 0 === this._maxLogsPerInterval) return !0;
+         const bb = Date.now(),
+           Lb = bb - this._intervalWindowStart;
+         return this._rateCapWindowMs > Lb && Lb >= 0 || (this._intervalWindowStart = bb, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`capture … [truncated]
```

#### 78. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1258-L1259` → after: `L1985-L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1985-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1985-L1991) · [Before (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1258-L1259)

```diff
-       set(ss, Cs) {
-         return this.Bks(ss, Cs)
+       flush() {
+         var bb = this;
+         return cQ((function*() {
+           if (!bb._instance.isDisabled) return bb._flushPromise || (bb._flushPromise = bb._flushInner().finally((() => {
+             bb._flushPromise = null
+           }))), bb._flushPromise
+         }))()
```

#### 79. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1261-L1262` → after: `L1993-L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1993-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L1993-L2017) · [Before (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1261-L1262)

```diff
-       multiplyByFloats(ss, Cs) {
-         return new ks(this.width * ss, this.height * Cs)
+       _flushInner() {
+         var bb = this;
+         return cQ((function*() {
+           var Lb;
+           bb._flushTimer.clear();
+           let Qb = null !== (Lb = bb._instance.getPersistedProperty(fQ.LogsQueue)) && void 0 !== Lb ? Lb : [];
+           if (0 === Qb.length) return;
+           const Yb = Qb.length;
+           let Vb = 0;
+           for (; Qb.length > 0 && Yb > Vb;) {
+             var Hb, Sb;
+             const Lb = bb._queueGeneration;
+             bb._evictedSinceAdvance = 0;
+             const Yb = Math.min(Qb.length, bb._maxBatchRecordsPerPost),
+               rb = Qb.slice(0, Yb),
+               fb = gS(rb.map((bb => bb.record)), bb._buildResourceAttributes(), null !== (Hb = bb._scopeName) && void 0 !== Hb ? Hb : bb._instance.getLibraryId(), bb._instance.getLibraryVersion()),
+ ... (9 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1264-L1265` → after: `L2019-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L2019-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L2019-L2026) · [Before (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1264-L1265)

```diff
-       clone() {
-         return new ks(this.width, this.height)
+       _persistQueueAdvance(bb) {
+         var Lb = this;
+         return cQ((function*() {
+           var Qb;
+           const Yb = Math.max(0, bb - Lb._evictedSinceAdvance),
+             Vb = null !== (Qb = Lb._instance.getPersistedProperty(fQ.LogsQueue)) && void 0 !== Qb ? Qb : [];
+           Lb._instance.setPersistedProperty(fQ.LogsQueue, Vb.slice(Yb)), yield Lb._waitForStoragePersist()
+         }))()
```

#### 81. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1267-L1268` → after: `L2028-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L2028-L2029) · [Before (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1267-L1268)

```diff
-       equals(ss) {
-         return !!ss && (this.width === ss.width && this.height === ss.height)
+       _buildResourceAttributes() {
+         return PS(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
```

#### 82. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1270-L1271` → after: `L2031-L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L2031-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L2031-L2035) · [Before (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1270-L1271)

```diff
-       get surface() {
-         return this.width * this.height
+       _enqueue(bb) {
+         var Lb;
+         if (this._instance.optedOut) return;
+         const Qb = null !== (Lb = this._instance.getPersistedProperty(fQ.LogsQueue)) && void 0 !== Lb ? Lb : [];
+         this._maxQueueSize > Qb.length || (Qb.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Qb.push(bb), this._instance.setPersistedProperty(fQ.LogsQueue, Qb), this._maxBufferSize > Qb.length || this._retryAfter.isOpen()  … [truncated]
```

#### 83. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1273-L1274` → after: `L2037-L2038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L2037-L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L2037-L2038) · [Before (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1273-L1274)

```diff
-       static Zero() {
-         return new ks(0, 0)
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
```

#### 84. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1276-L1277` → after: `L2040-L2041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R2040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L2040-L2041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L2040-L2041) · [Before (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1276-L1277)

```diff
-       add(ss) {
-         return new ks(this.width + ss.width, this.height + ss.height)
+       _nextFlushDelay() {
+         return Math.max(KS(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
```

#### 85. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1279-L1280` → after: `L2043-L2045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R2043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L2043-L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L2043-L2045) · [Before (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1279-L1280)

```diff
-       subtract(ss) {
-         return new ks(this.width - ss.width, this.height - ss.height)
+       _hasQueuedRecords() {
+         const bb = this._instance.getPersistedProperty(fQ.LogsQueue);
+         return !!bb && bb.length > 0
```

#### 86. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1282-L1283` → after: `L2047-L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R2047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L2047-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L2047-L2053) · [Before (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1282-L1283)

```diff
-       scale(ss) {
-         return new ks(this.width * ss, this.height * ss)
+       shutdown(bb) {
+         var Lb = this;
+         return cQ((function*() {
+           Lb._flushTimer.clear();
+           const Qb = Lb.flush().catch((() => {}));
+           void 0 !== bb ? yield XV(Qb, bb): yield Qb
+         }))()
```

#### 87. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1285-L1288` → after: `L2055-L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L2055-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L2055-L2062) · [Before (L1285-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1285-L1288)

```diff
-       static Lerp(ss, Cs, ts) {
-         const os = ss.width + (Cs.width - ss.width) * ts,
-           Es = ss.height + (Cs.height - ss.height) * ts;
-         return new ks(os, Es)
+       flushWithTimeout(bb) {
+         var Lb = this;
+         return cQ((function*() {
+           const Qb = Lb.flush();
+           yield XV(Qb, bb, (() => {
+             Qb.catch((() => {}))
+           }))
+         }))()
```

#### 88. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1290` → after: `L2064-L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R2064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L2064-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/317.js#L2064-L12783) · [Before (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/317.js#L1290)

```diff
-     }
+       _flushInBackground() {
+         this.flush().then((() => {
+           this._consecutiveFlushFailures = 0, this._flushJitter = 1
+         }), (bb => {
+           this._consecutiveFlushFailures++, this._flushJitter = eS(), this._logger.error("PostHog logs flush failed:", bb)
+         })).finally((() => {
+           !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
+         }))
+       }
+     };
+     const MS = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];
+ 
+     function oS(bb) {
+       return String(bb) + "000000"
+     }
+ 
+ ... (10704 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/318.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/318.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c)

#### 1. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/318.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/318.js#L4-L7)

```diff
-   43799: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ps,
-       f: () => Os
+   43969: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       playDocsSound: () => fb
```

#### 2. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L9-L15` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/318.js#L8-L26) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/318.js#L9-L15)

```diff
-     var ks = ts(41872),
-       os = ts(43608),
-       Es = ts(43782),
-       Ps = {};
-     class Os {
-       constructor(ss) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = ss, this.checkInputs = () => {}
+     var Yb = Qb(6887),
+       Vb = Qb(39763),
+       Hb = Qb(1484),
+       Sb = Qb(39766);
+     const rb = new Map;
+ 
+     function fb(bb, Lb, Qb, fb, mb) {
+       let Ab, Fb = 0;
+       if (Lb) Ab = new Yb.Howl({
+         src: [`${Hb.clientSideServerUrls.staticUrl}/sounds/music/${bb}.mp3`],
+         html5: !0,
+         volume: Qb
+       });
+       else {
+         const Lb = (0, Vb.v)(bb);
+         Fb = Lb.ms / 1e3, Ab = rb.get(bb), Ab || (Ab = new Yb.Howl({
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L17-L24` → after: `L28-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L28-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/318.js#L28-L71) · [Before (L17-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/318.js#L17-L24)

```diff
-       add(ss) {
-         const Cs = ss.getSimpleName();
-         this.attached[Cs] ? ks.e.Warn("camera input of type " + Cs + " already exists on camera") : (this.attached[Cs] = ss, ss.camera = this.camera, ss.checkInputs && (this.checkInputs = this._addCheckInputs(ss.checkInputs.bind(ss))), this.attachedToElement && ss.attachControl(t … [truncated]
-       }
-       remove(ss) {
-         for (const Cs in this.attached) {
-           const ts = this.attached[Cs];
-           if (ts === ss) return ts.detachControl(), ts.camera = null, delete this.attached[Cs], void this.rebuildInputCheck()
+       const wb = Lb ? Ab.play() : Ab.play(Sb.c);
+       Ab.volume(Qb, wb), fb > 0 && Ab.seek(fb, wb);
+       const Xb = () => {
+         const bb = Ab.duration();
+         return Lb || bb > 0 ? bb : Fb
+       };
+       let Gb = !1;
+       const Tb = bb => {
+           Gb || (Gb = !0, Ab.off("play", kb, wb), Ab.off("end", ib, wb), Ab.off("loaderror", lb), Ab.off("playerror", ab, wb), Lb && Ab.unload(), mb.onEnd(bb))
+         },
+         kb = () => {
+           mb.onPlay(Xb())
+         },
+         ib = () => {
+           Tb(!1)
+         },
+ ... (28 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (115 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 1. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L4)

```diff
-   43773: (ss, Cs, ts) => {
+   44413: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L6)

```diff
-       b: () => Vs
+       d: () => kb,
+       f: () => lb
```

#### 3. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L8-L14` → after: `L9-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L9-L21) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L8-L14)

```diff
-     var ks = ts(43585),
-       os = ts(43588),
-       Es = ts(40170),
-       Ps = ts(43779),
-       Os = ts(43799),
-       zs = ts(43752),
-       hs = ts(43686);
+     var Yb = Qb(44185),
+       Vb = Qb(44189),
+       Hb = Qb(44306),
+       Sb = Qb(40655),
+       rb = Qb(40628),
+       fb = Qb(44415),
+       mb = Qb(42366),
+       Ab = Qb(40674),
+       Fb = Qb(44066),
+       wb = Qb(41678),
+       Xb = Qb(41345),
+       Gb = Qb(44147),
+       Tb = Qb(44202);
```

#### 4. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L17` → after: `L24-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L24-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L24-L29) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L17)

```diff
-       let Cs, ts, Ps, Os, ps, xs, Ds, qs, fs, Hs, Ts, Ms = [],
+       let Lb, Qb, Ab, kb, ib, ab, lb, Nb, sb, xb, zb, Pb, gb, Jb, eb, Kb, pb, Mb, ob = fb.d,
+         jb = [],
+         Ib = [],
+         Eb = [],
+         Ob = [],
+         Bb = [],
```

#### 5. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L39-L55` → after: `L50-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L50-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L50-L297) · [Before (L39-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L39-L55)

```diff
-       return ss = class {
-         constructor() {
-           this.keysUp = (0, ks.k)(this, Ms, [38]), this.keysUpward = ((0, ks.k)(this, ws), (0, ks.k)(this, Xs, [33])), this.keysDown = ((0, ks.k)(this, As), (0, ks.k)(this, Ss, [40])), this.keysDownward = ((0, ks.k)(this, us), (0, ks.k)(this, ns, [34])), this.keysLeft = ((0, ks.k … [truncated]
-         }
-         attachControl(ss) {
-           ss = hs.h.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.JY(), this._engine = this._scene.zH(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
-             this._keys.length = 0
-           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Cs => {
-             const ts = Cs.event;
-             if (!ts.metaKey)
-               if (Cs.type === zs.d.KEYDOWN) {
-                 if (-1 !== this.keysUp.indexOf(ts.keyCode) || -1 !== this.keysDown.indexOf(ts.keyCode) || -1 !== this.keysLeft.indexOf(ts.keyCode) || -1 !== this.keysRight.indexOf(ts.keyCode) || -1 !== this.keysUpward.indexOf(ts.keyCode) || -1 !== this.keysDownward.indexOf(ts.key … [truncated]
-                   -1 === this._keys.indexOf(ts.keyCode) && this._keys.push(ts.keyCode), ss || ts.preventDefault()
-                 }
-               } else if (-1 !== this.keysUp.indexOf(ts.keyCode) || -1 !== this.keysDown.indexOf(ts.keyCode) || -1 !== this.keysLeft.indexOf(ts.keyCode) || -1 !== this.keysRight.indexOf(ts.keyCode) || -1 !== this.keysUpward.indexOf(ts.keyCode) || -1 !== this.keysDownward.indexOf(t … [truncated]
-               const Cs = this._keys.indexOf(ts.keyCode);
- ... (1 more removed lines; see GitHub link above)
+       return bb = class extends ob {
+         get position() {
+           return this._position
+         }
+         set position(bb) {
+           this._position = bb
+         }
+         set upVector(bb) {
+           this._upVector = bb
+         }
+         get upVector() {
+           return this._upVector
+         }
+         get screenArea() {
+           let Lb, Qb;
+           if (this.mode === bb.PERSPECTIVE_CAMERA) this.fovMode === bb.FOVMODE_VERTICAL_FIXED ? (Qb = 2 * this.minZ * Math.tan(this.fov / 2), Lb = this.MG().getAspectRatio(this) * Qb) : (Lb = 2 * this.minZ * Math.tan(this.fov / 2), Qb = Lb / this.MG().getAspectRatio(this));
+ ... (232 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L57` → after: `L299-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L299-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L299-L308) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L57)

```diff
-           })))
+           }
+           let Yb = this.customRenderTargets.length;
+           for (; --Yb >= 0;) this.customRenderTargets[Yb].dispose();
+           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.N_().MG().releaseRenderPassId(this.renderPassId), super.dispose(Lb, Qb)
+         }
+         get isLeftCamera() {
+           return this._isLeftCamera
+         }
+         get isRightCamera() {
+           return this._isRightCamera
```

#### 7. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L59-L60` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L310-L311) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L59-L60)

```diff
-         detachControl() {
-           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         get leftCamera() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
```

#### 8. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L62-L71` → after: `L313-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L313-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L313-L326) · [Before (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L62-L71)

```diff
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const ss = this.camera,
-               Cs = ss.movement.input,
-               ts = Cs.getEntry("keyboard", "translate"),
-               ks = Cs.getEntry("keyboard", "rotate"),
-               os = ks?.sensitivity ?? 1,
-               Ps = ss._localDirection.Bks(0, 0, 0);
-             for (let Es = 0; Es < this._keys.length; Es++) {
-               const Cs = this._keys[Es]; - 1 !== this.keysLeft.indexOf(Cs) ? Ps.x -= 1 : -1 !== this.keysUp.indexOf(Cs) ? Ps.z += 1 : -1 !== this.keysRight.indexOf(Cs) ? Ps.x += 1 : -1 !== this.keysDown.indexOf(Cs) ? Ps.z -= 1 : -1 !== this.keysUpward.indexOf(Cs) ? Ps.y += 1 : -1 … [truncated]
+         get rightCamera() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
+         }
+         getLeftTarget() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0].getTarget()
+         }
+         getRightTarget() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1].getTarget()
+         }
+         setCameraRigMode(Lb, Qb) {
+           if (this.cameraRigMode !== Lb) {
+             for (; this._rigCameras.length > 0;) {
+               const bb = this._rigCameras.pop();
+               bb && bb.dispose()
```

#### 9. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L73-L75` → after: `L328-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L328-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L328-L332) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L73-L75)

```diff
-             if (ts && (0 !== Ps.x || 0 !== Ps.y || 0 !== Ps.z)) {
-               const Cs = ss._computeLocalCameraSpeed() * (ts.sensitivity ?? 1);
-               Ps.normalize().scaleInPlace(Cs), ss.JY().useRightHandedSystem && (Ps.z *= -1), ss.getViewMatrix().invertToRef(ss._cameraTransformMatrix), Es.r.TransformNormalToRef(Ps, ss._cameraTransformMatrix, ss._transformedDirection), ss.cameraDirection.addInPlace(ss._transforme … [truncated]
+             if (this.cameraRigMode = Lb, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = Qb.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== bb.RI … [truncated]
+               const bb = this.createRigCamera(this.name + "_L", 0);
+               bb && (bb._isLeftCamera = !0);
+               const Lb = this.createRigCamera(this.name + "_R", 1);
+               Lb && (Lb._isRightCamera = !0), bb && Lb && (this._rigCameras.push(bb), this._rigCameras.push(Lb))
```

#### 10. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L79-L80` → after: `L337-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L337-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L337-L354) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L79-L80)

```diff
-         getClassName() {
-           return "FreeCameraKeyboardMoveInput"
+         _setRigMode(bb) {}
+         _getVRProjectionMatrix() {
+           return rb.c.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.MG().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
+         }
+         setCameraRigParameter(bb, Lb) {
+           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[bb] = Lb, "interaxialDistance" === bb && (this._cameraRigParams.stereoHalfAngle = Lb / .0637 * (Math.PI / 180))
+         }
+         createRigCamera(bb, Lb) {
+           return null
+         }
+         _updateRigCameras() {
+           for (let bb = 0; bb < this._rigCameras.length; bb++) this._rigCameras[bb].minZ = this.minZ, this._rigCameras[bb].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[bb].fov = this.fov, this._rigCameras[bb].upVector.qD(this.upVector);
+           this.cameraRigMode === bb.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
+         }
+         _setupInputs() {}
+         serialize() {
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L82-L83` → after: `L356-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L356-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L356-L359) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L82-L83)

```diff
-         _onLostFocus() {
-           this._keys.length = 0
+         clone(Lb) {
+           let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           const Yb = Tb.b.Clone(bb.GetConstructorFromName(this.getClassName(), Lb, this.N_(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
+           return Yb.name = Lb, Yb.parent = Qb, this.onClonedObservable.notifyObservers(Yb), Yb
```

#### 12. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L85-L86` → after: `L361-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L361-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L361-L363) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L85-L86)

```diff
-         getSimpleName() {
-           return "keyboard"
+         VQb(bb) {
+           const Lb = rb.l.Zero();
+           return this.getDirectionToRef(bb, Lb), Lb
```

#### 13. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L88-L90` → after: `L365-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L365-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L365-L385) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L88-L90)

```diff
-         _getLocalRotation() {
-           const ss = this.camera._calculateHandednessMultiplier();
-           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * ss
+         get absoluteRotation() {
+           return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
+         }
+         getDirectionToRef(bb, Lb) {
+           rb.l.TransformNormalToRef(bb, this.getWorldMatrix(), Lb)
+         }
+         static GetConstructorFromName(Lb, Qb, Yb) {
+           let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+             Hb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
+           const Sb = fb.d.Construct(Lb, Qb, Yb, {
+             interaxial_distance: Vb,
+             isStereoscopicSideBySide: Hb
+           });
+           return Sb || (() => bb._CreateDefaultParsedCamera(Qb, Yb))
+         }
+         computeWorldMatrix() {
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L93-L96` → after: `L388-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L388-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L388-L391) · [Before (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L93-L96)

```diff
-         const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Cs = [(0, os.C)()], ts = [(0, os.C)()], Ps = [(0, os.C)()], Os = [(0, os.C)()], ps = [(0, os.C)()], xs = [(0, os.C)()], Ds = [(0, os.C)()], qs = [(0, os.C)()], fs = [(0, os.C)()], Hs = [(0, os.C)()], Ts = [(0, os.C)()], (0, ks.h)(null, null, Cs, {
-           kind: "field",
-           name: "keysUp",
+         const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(ob[Symbol.metadata] ?? null) : void 0;
+         Lb = [(0, Vb.A)("position")], Qb = [(0, Vb.A)("upVector")], Ab = [(0, Vb.E)()], kb = [(0, Vb.E)()], ib = [(0, Vb.E)()], ab = [(0, Vb.E)()], lb = [(0, Vb.E)()], Nb = [(0, Vb.E)()], sb = [(0, Vb.E)()], xb = [(0, Vb.E)()], zb = [(0, Vb.E)()], Pb = [(0, Vb.E)()], gb = [(0, Vb … [truncated]
+           kind: "getter",
+           name: "orthoLeft",
```

#### 15. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L100-L104` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L395-L396) · [Before (L100-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L100-L104)

```diff
-             has: ss => "keysUp" in ss,
-             get: ss => ss.keysUp,
-             set: (ss, Cs) => {
-               ss.keysUp = Cs
-             }
+             has: bb => "orthoLeft" in bb,
+             get: bb => bb.orthoLeft
```

#### 16. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L107-L109` → after: `L399-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L399-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L399-L401) · [Before (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L107-L109)

```diff
-         }, Ms, ws), (0, ks.h)(null, null, ts, {
-           kind: "field",
-           name: "keysUpward",
+         }, null, jb), (0, Yb.i)(bb, null, kb, {
+           kind: "getter",
+           name: "orthoRight",
```

#### 17. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L113-L117` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L405-L406) · [Before (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L113-L117)

```diff
-             has: ss => "keysUpward" in ss,
-             get: ss => ss.keysUpward,
-             set: (ss, Cs) => {
-               ss.keysUpward = Cs
-             }
+             has: bb => "orthoRight" in bb,
+             get: bb => bb.orthoRight
```

#### 18. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L120-L122` → after: `L409-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L409-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L409-L411) · [Before (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L120-L122)

```diff
-         }, Xs, As), (0, ks.h)(null, null, Ps, {
-           kind: "field",
-           name: "keysDown",
+         }, null, jb), (0, Yb.i)(bb, null, ib, {
+           kind: "getter",
+           name: "orthoBottom",
```

#### 19. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L126-L130` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L415-L416) · [Before (L126-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L126-L130)

```diff
-             has: ss => "keysDown" in ss,
-             get: ss => ss.keysDown,
-             set: (ss, Cs) => {
-               ss.keysDown = Cs
-             }
+             has: bb => "orthoBottom" in bb,
+             get: bb => bb.orthoBottom
```

#### 20. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L133-L135` → after: `L419-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L419-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L419-L421) · [Before (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L133-L135)

```diff
-         }, Ss, us), (0, ks.h)(null, null, Os, {
-           kind: "field",
-           name: "keysDownward",
+         }, null, jb), (0, Yb.i)(bb, null, ab, {
+           kind: "getter",
+           name: "orthoTop",
```

#### 21. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L139-L143` → after: `L425-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L425-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L425-L446) · [Before (L139-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L139-L143)

```diff
-             has: ss => "keysDownward" in ss,
-             get: ss => ss.keysDownward,
-             set: (ss, Cs) => {
-               ss.keysDownward = Cs
-             }
+             has: bb => "orthoTop" in bb,
+             get: bb => bb.orthoTop
+           },
+           metadata: Hb
+         }, null, jb), (0, Yb.i)(bb, null, zb, {
+           kind: "getter",
+           name: "inertia",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "inertia" in bb,
+             get: bb => bb.inertia
+           },
+           metadata: Hb
+         }, null, jb), (0, Yb.i)(bb, null, Pb, {
+           kind: "getter",
+ ... (6 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L146` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L449) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L146)

```diff
-         }, ns, vs), (0, ks.h)(null, null, ps, {
+         }, null, jb), (0, Yb.i)(null, null, Lb, {
```

#### 23. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L148` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L451) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L148)

```diff
-           name: "keysLeft",
+           name: "_position",
```

#### 24. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L152-L153` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L455-L456) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L152-L153)

```diff
-             has: ss => "keysLeft" in ss,
-             get: ss => ss.keysLeft,
+             has: bb => "_position" in bb,
+             get: bb => bb._position,
```

#### 25. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L155` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L458) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L155)

```diff
-               ss.keysLeft = Cs
+               bb._position = Lb
```

#### 26. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L159` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L462) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L159)

```diff
-         }, ls, Vs), (0, ks.h)(null, null, xs, {
+         }, Ib, Eb), (0, Yb.i)(null, null, Qb, {
```

#### 27. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L161` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L464) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L161)

```diff
-           name: "keysRight",
+           name: "_upVector",
```

#### 28. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L165-L166` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L468-L469) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L165-L166)

```diff
-             has: ss => "keysRight" in ss,
-             get: ss => ss.keysRight,
+             has: bb => "_upVector" in bb,
+             get: bb => bb._upVector,
```

#### 29. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L168` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L471) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L168)

```diff
-               ss.keysRight = Cs
+               bb._upVector = Lb
```

#### 30. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L172` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L475) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L172)

```diff
-         }, Gs, as), (0, ks.h)(null, null, Ds, {
+         }, Ob, Bb), (0, Yb.i)(null, null, lb, {
```

#### 31. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L174` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L477) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L174)

```diff
-           name: "rotationSpeed",
+           name: "fov",
```

#### 32. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L178-L179` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L481-L482) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L178-L179)

```diff
-             has: ss => "rotationSpeed" in ss,
-             get: ss => ss.rotationSpeed,
+             has: bb => "fov" in bb,
+             get: bb => bb.fov,
```

#### 33. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L181` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L484) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L181)

```diff
-               ss.rotationSpeed = Cs
+               bb.fov = Lb
```

#### 34. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L185` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L488) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L185)

```diff
-         }, Fs, Bs), (0, ks.h)(null, null, qs, {
+         }, hb, tb), (0, Yb.i)(null, null, Nb, {
```

#### 35. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L187` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L490) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L187)

```diff
-           name: "keysRotateLeft",
+           name: "projectionPlaneTilt",
```

#### 36. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L191-L192` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L494-L495) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L191-L192)

```diff
-             has: ss => "keysRotateLeft" in ss,
-             get: ss => ss.keysRotateLeft,
+             has: bb => "projectionPlaneTilt" in bb,
+             get: bb => bb.projectionPlaneTilt,
```

#### 37. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L194` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L497) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L194)

```diff
-               ss.keysRotateLeft = Cs
+               bb.projectionPlaneTilt = Lb
```

#### 38. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L198` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L501) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L198)

```diff
-         }, bs, cs), (0, ks.h)(null, null, fs, {
+         }, Cb, qb), (0, Yb.i)(null, null, sb, {
```

#### 39. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L200` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L503) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L200)

```diff
-           name: "keysRotateRight",
+           name: "minZ",
```

#### 40. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L204-L205` → after: `L507-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L507-L508) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L204-L205)

```diff
-             has: ss => "keysRotateRight" in ss,
-             get: ss => ss.keysRotateRight,
+             has: bb => "minZ" in bb,
+             get: bb => bb.minZ,
```

#### 41. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L207` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L510) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L207)

```diff
-               ss.keysRotateRight = Cs
+               bb.minZ = Lb
```

#### 42. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L211` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L514) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L211)

```diff
-         }, Ks, Rs), (0, ks.h)(null, null, Hs, {
+         }, ub, cb), (0, Yb.i)(null, null, xb, {
```

#### 43. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L213` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L516) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L213)

```diff
-           name: "keysRotateUp",
+           name: "maxZ",
```

#### 44. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L217-L218` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L520-L521) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L217-L218)

```diff
-             has: ss => "keysRotateUp" in ss,
-             get: ss => ss.keysRotateUp,
+             has: bb => "maxZ" in bb,
+             get: bb => bb.maxZ,
```

#### 45. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L220` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L523) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L220)

```diff
-               ss.keysRotateUp = Cs
+               bb.maxZ = Lb
```

#### 46. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L224` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L527) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L224)

```diff
-         }, Ls, gs), (0, ks.h)(null, null, Ts, {
+         }, yb, Wb), (0, Yb.i)(null, null, gb, {
```

#### 47. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L226` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L529) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L226)

```diff
-           name: "keysRotateDown",
+           name: "layerMask",
```

#### 48. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L230-L231` → after: `L533-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L533-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L533-L534) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L230-L231)

```diff
-             has: ss => "keysRotateDown" in ss,
-             get: ss => ss.keysRotateDown,
+             has: bb => "layerMask" in bb,
+             get: bb => bb.layerMask,
```

#### 49. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L233` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L536) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L233)

```diff
-               ss.keysRotateDown = Cs
+               bb.layerMask = Lb
```

#### 50. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L237-L333` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L540) · [Before (L237-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L237-L333)

```diff
-         }, Us, ys), Es && Object.defineProperty(ss, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Es
-         })
-       })(), ss
-     })();
-     Os.e.FreeCameraKeyboardMoveInput = ps;
-     var xs = ts(40199),
-       Ds = ts(43744);
-     let qs = (() => {
-       var ss;
-       let Cs, ts, Es = [],
-         Ps = [],
-         Os = [],
- ... (81 more removed lines; see GitHub link above)
+         }, Db, Ub), (0, Yb.i)(null, null, Jb, {
```

#### 51. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L335` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L542) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L335)

```diff
-           name: "buttons",
+           name: "fovMode",
```

#### 52. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L339-L340` → after: `L546-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L546-L547) · [Before (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L339-L340)

```diff
-             has: ss => "buttons" in ss,
-             get: ss => ss.buttons,
+             has: bb => "fovMode" in bb,
+             get: bb => bb.fovMode,
```

#### 53. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L342` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L549) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L342)

```diff
-               ss.buttons = Cs
+               bb.fovMode = Lb
```

#### 54. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L346` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L553) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L346)

```diff
-         }, Es, Ps), (0, ks.h)(null, null, ts, {
+         }, Zb, nb), (0, Yb.i)(null, null, eb, {
```

#### 55. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L348` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L555) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L348)

```diff
-           name: "angularSensibility",
+           name: "cameraRigMode",
```

#### 56. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L352-L353` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L559-L560) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L352-L353)

```diff
-             has: ss => "angularSensibility" in ss,
-             get: ss => ss.angularSensibility,
+             has: bb => "cameraRigMode" in bb,
+             get: bb => bb.cameraRigMode,
```

#### 57. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L355` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L562) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L355)

```diff
-               ss.angularSensibility = Cs
+               bb.cameraRigMode = Lb
```

#### 58. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L359-L407` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L566) · [Before (L359-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L359-L407)

```diff
-         }, Os, zs), hs && Object.defineProperty(ss, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: hs
-         })
-       })(), ss
-     })();
-     Os.e.FreeCameraMouseInput = qs;
-     var fs = ts(43756);
-     let Hs = (() => {
-       var ss;
-       let Cs, ts, Es, Ps = [],
-         Os = [],
-         zs = [],
-         ps = [],
- ... (33 more removed lines; see GitHub link above)
+         }, vb, Rb), (0, Yb.i)(null, null, Kb, {
```

#### 59. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L409` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L568) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L409)

```diff
-           name: "wheelPrecisionX",
+           name: "interaxialDistance",
```

#### 60. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L413-L414` → after: `L572-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L572-L573) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L413-L414)

```diff
-             has: ss => "wheelPrecisionX" in ss,
-             get: ss => ss.wheelPrecisionX,
+             has: bb => "interaxialDistance" in bb,
+             get: bb => bb.interaxialDistance,
```

#### 61. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L416` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L575) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L416)

```diff
-               ss.wheelPrecisionX = Cs
+               bb.interaxialDistance = Lb
```

#### 62. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L420` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L579) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L420)

```diff
-         }, Ps, Os), (0, ks.h)(null, null, ts, {
+         }, db, bL), (0, Yb.i)(null, null, pb, {
```

#### 63. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L422` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L581) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L422)

```diff
-           name: "wheelPrecisionY",
+           name: "isStereoscopicSideBySide",
```

#### 64. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L426-L427` → after: `L585-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L585-L586) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L426-L427)

```diff
-             has: ss => "wheelPrecisionY" in ss,
-             get: ss => ss.wheelPrecisionY,
+             has: bb => "isStereoscopicSideBySide" in bb,
+             get: bb => bb.isStereoscopicSideBySide,
```

#### 65. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L429` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L588) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L429)

```diff
-               ss.wheelPrecisionY = Cs
+               bb.isStereoscopicSideBySide = Lb
```

#### 66. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L433` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L592) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L433)

```diff
-         }, zs, ps), (0, ks.h)(null, null, Es, {
+         }, LL, QL), (0, Yb.i)(null, null, Mb, {
```

#### 67. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L435` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L594) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L435)

```diff
-           name: "wheelPrecisionZ",
+           name: "ignoreCameraMaxZ",
```

#### 68. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L439-L440` → after: `L598-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L598-L599) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L439-L440)

```diff
-             has: ss => "wheelPrecisionZ" in ss,
-             get: ss => ss.wheelPrecisionZ,
+             has: bb => "ignoreCameraMaxZ" in bb,
+             get: bb => bb.ignoreCameraMaxZ,
```

#### 69. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L442` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L601) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L442)

```diff
-               ss.wheelPrecisionZ = Cs
+               bb.ignoreCameraMaxZ = Lb
```

#### 70. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L452` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L611-L613) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L452)

```diff
-       })(), ss
+       })(), bb._CreateDefaultParsedCamera = (bb, Lb) => {
+         throw (0, Fb.h)("UniversalCamera")
+       }, bb.PERSPECTIVE_CAMERA = 0, bb.ORTHOGRAPHIC_CAMERA = 1, bb.FOVMODE_VERTICAL_FIXED = 0, bb.FOVMODE_HORIZONTAL_FIXED = 1, bb.RIG_MODE_NONE = 0, bb.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, bb.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, bb.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CRO … [truncated]
```

#### 71. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L454-L509` → after: `L615-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L615-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L615-L630) · [Before (L454-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L454-L509)

```diff
-     var Ts;
-     ! function(ss) {
-       ss[ss.MoveRelative = 0] = "MoveRelative", ss[ss.RotateRelative = 1] = "RotateRelative", ss[ss.MoveScene = 2] = "MoveScene"
-     }(Ts || (Ts = {}));
-     let Ms = (() => {
-       var ss;
-       let Cs, ts, Ps, Os, zs, hs, ps, xs, Ds, qs = Hs,
-         fs = [];
-       return ss = class extends qs {
-         constructor() {
-           super(...arguments), this.camera = (0, ks.k)(this, fs), this._moveRelative = Es.r.Zero(), this._rotateRelative = Es.r.Zero(), this._moveScene = Es.r.Zero(), this._wheelXAction = Ts.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = Ts.MoveRelative, thi … [truncated]
-         }
-         getClassName() {
-           return "FreeCameraMouseWheelInput"
-         }
-         set wheelXMoveRelative(ss) {
- ... (40 more removed lines; see GitHub link above)
+ 
+     function ib(bb, Lb) {
+       const Qb = bb.type,
+         Yb = kb.GetConstructorFromName(Qb, bb.name, Lb, bb.interaxial_distance, bb.isStereoscopicSideBySide),
+         Vb = Tb.b.Parse(Yb, bb, Lb);
+       if (void 0 !== bb.parentId && (Vb._waitingParentId = bb.parentId), void 0 !== bb.parentInstanceIndex && (Vb._waitingParentInstanceIndex = bb.parentInstanceIndex), Vb.inputs && (Vb.inputs.parse(bb), Vb._setupInputs()), bb.upVector && (Vb.upVector = rb.l.FromArray(bb.upVector … [truncated]
+         const Lb = bb.interaxial_distance ? {
+           interaxialDistance: bb.interaxial_distance
+         } : {};
+         Vb.setCameraRigMode(bb.cameraRigMode, Lb)
+       }
+       if (bb.animations) {
+         for (let Lb = 0; Lb < bb.animations.length; Lb++) {
+           const Qb = bb.animations[Lb],
+             Yb = (0, Ab.c)("BABYLON.Animation");
+           Yb && Vb.animations.push(Yb.Parse(Qb))
```

#### 72. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L511-L512` → after: `L632-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L632-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L632-L718) · [Before (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L511-L512)

```diff
-         set wheelYMoveScene(ss) {
-           null === ss && this._wheelYAction !== Ts.MoveScene || (this._wheelYAction = Ts.MoveScene, this._wheelYActionCoordinate = ss)
+         fb.d.ParseAnimationRanges(Vb, bb, Lb)
+       }
+       return bb.autoAnimate && Lb.beginAnimation(Vb, bb.autoAnimateFrom, bb.autoAnimateTo, bb.autoAnimateLoop, bb.autoAnimateSpeed || 1), void 0 !== bb.isEnabled && Vb.NK(bb.isEnabled), Vb
+     }
+     let ab = !1;
+ 
+     function lb() {
+       ab || (ab = !0, kb.Parse = ib)
+     }
+   },
+   44426: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Vb
+     });
+     var Yb = Qb(40628);
+     class Vb {
+ ... (71 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L514-L515` → after: `L720-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L720-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L720-L726) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L514-L515)

```diff
-         get wheelYMoveScene() {
-           return this._wheelYAction !== Ts.MoveScene ? null : this._wheelYActionCoordinate
+       }
+       getEntries(bb, Lb, Qb) {
+         const Yb = [],
+           Vb = this.inputMap;
+         for (let Hb = 0; Hb < Vb.length; Hb++) {
+           const Sb = Vb[Hb];
+           Sb.source === bb && Sb.interaction === Lb && this._entryConditionsMatch(Sb, Qb) && Yb.push(Sb)
```

#### 74. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L517-L518` → after: `L728-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L728-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L728-L757) · [Before (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L517-L518)

```diff
-         set wheelZMoveScene(ss) {
-           null === ss && this._wheelZAction !== Ts.MoveScene || (this._wheelZAction = Ts.MoveScene, this._wheelZActionCoordinate = ss)
+         return Yb
+       }
+       addEntry(bb) {
+         const Lb = this._entrySpecificity(bb);
+         let Qb = this.inputMap.length;
+         for (let Yb = 0; Yb < this.inputMap.length; Yb++)
+           if (this._entrySpecificity(this.inputMap[Yb]) < Lb) {
+             Qb = Yb;
+             break
+           } this.inputMap.splice(Qb, 0, bb)
+       }
+       setInteraction(bb, Lb, Qb) {
+         const Yb = this.resolveInteraction(bb, Lb);
+         return Yb && this._entryCoversAllConditionsOf(Yb, Lb) ? (Yb.interaction = Qb, !0) : (this.addEntry({
+           source: bb,
+           ...Lb ?? {},
+ ... (14 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L520-L521` → after: `L759-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L759-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L759-L766) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L520-L521)

```diff
-         get wheelZMoveScene() {
-           return this._wheelZAction !== Ts.MoveScene ? null : this._wheelZActionCoordinate
+         return !0
+       }
+       setInteractions(bb, Lb, Qb) {
+         let Yb = 0;
+         const Vb = this.inputMap;
+         for (let Hb = 0; Hb < Vb.length; Hb++) {
+           const Sb = Vb[Hb];
+           Sb.source === bb && this._entryMatches(Sb, Lb) && (Sb.interaction = Qb, Yb++)
```

#### 76. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L523-L529` → after: `L768-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L768-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L768-L779) · [Before (L523-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L523-L529)

```diff
-         checkInputs() {
-           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
-           this._moveRelative.tks(0), this._rotateRelative.tks(0), this._moveScene.tks(0), this._updateCamera(), this.camera.JY().useRightHandedSystem && (this._moveRelative.z *= -1);
-           const ss = Es.b.Zero();
-           this.camera.getViewMatrix().invertToRef(ss);
-           const Cs = Es.r.Zero();
-           Es.r.TransformNormalToRef(this._moveRelative, ss, Cs), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(Cs), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
+         return Yb
+       }
+       _entryMatches(bb, Lb) {
+         switch (bb.source) {
+           case "pointer":
+             return (void 0 === bb.button || bb.button === Lb?.button) && this._matchModifiers(bb.modifiers, Lb?.modifiers);
+           case "wheel":
+             return this._matchModifiers(bb.modifiers, Lb?.modifiers);
+           case "touch":
+             return void 0 === bb.touchCount || bb.touchCount === Lb?.touchCount;
+           case "keyboard":
+             return (void 0 === bb.key || (Array.isArray(bb.key) ? -1 !== bb.key.indexOf(Lb?.key ?? -1) : bb.key === Lb?.key)) && this._matchModifiers(bb.modifiers, Lb?.modifiers)
```

#### 77. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L531-L532` → after: `L781-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L781-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L781-L796) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L531-L532)

```diff
-         _updateCamera() {
-           this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._whee … [truncated]
+       }
+       _entryConditionsMatch(bb, Lb) {
+         if (!Lb) return !0;
+         switch (bb.source) {
+           case "pointer":
+             return (!("button" in Lb) || bb.button === Lb.button) && (!("modifiers" in Lb) || this._entryModifiersMatch(bb.modifiers, Lb.modifiers));
+           case "wheel":
+             return !("modifiers" in Lb) || this._entryModifiersMatch(bb.modifiers, Lb.modifiers);
+           case "touch":
+             return !("touchCount" in Lb) || bb.touchCount === Lb.touchCount;
+           case "keyboard":
+             if ("key" in Lb) {
+               if (void 0 === bb.key) return void 0 === Lb.key;
+               if (void 0 === Lb.key || (Array.isArray(bb.key) ? -1 === bb.key.indexOf(Lb.key) : bb.key !== Lb.key)) return !1
+             }
+             return !("modifiers" in Lb) || this._entryModifiersMatch(bb.modifiers, Lb.modifiers)
```

#### 78. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L534-L546` → after: `L798-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L798-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L798-L833) · [Before (L534-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L534-L546)

```diff
-         _updateCameraProperty(ss, Cs, ts) {
-           if (0 === ss) return;
-           if (null === Cs || null === ts) return;
-           let ks = null;
-           switch (Cs) {
-             case Ts.MoveRelative:
-               ks = this._moveRelative;
-               break;
-             case Ts.RotateRelative:
-               ks = this._rotateRelative;
-               break;
-             case Ts.MoveScene:
-               ks = this._moveScene
+       }
+       _entrySpecificity(bb) {
+         let Lb = 0;
+         return "button" in bb && void 0 !== bb.button && Lb++, "key" in bb && void 0 !== bb.key && Lb++, "touchCount" in bb && void 0 !== bb.touchCount && Lb++, "modifiers" in bb && bb.modifiers && Lb++, Lb
+       }
+       _matchModifiers(bb, Lb) {
+         return !bb || (void 0 === bb.ctrl || bb.ctrl === (Lb?.ctrl ?? !1)) && ((void 0 === bb.shift || bb.shift === (Lb?.shift ?? !1)) && (void 0 === bb.alt || bb.alt === (Lb?.alt ?? !1)))
+       }
+       _entryModifiersMatch(bb, Lb) {
+         if (!Lb) return !bb;
+         return void 0 !== Lb.ctrl || void 0 !== Lb.shift || void 0 !== Lb.alt ? (void 0 === Lb.ctrl || bb?.ctrl === Lb.ctrl) && ((void 0 === Lb.shift || bb?.shift === Lb.shift) && (void 0 === Lb.alt || bb?.alt === Lb.alt)) : !bb || void 0 === bb.ctrl && void 0 === bb.shift && voi … [truncated]
+       }
+     }
+   },
+   44404: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+ ... (20 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L548-L556` → after: `L835-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L835-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L835-L871) · [Before (L548-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L548-L556)

```diff
-           switch (ts) {
-             case 0:
-               ks.set(ss, 0, 0);
-               break;
-             case 1:
-               ks.set(0, ss, 0);
-               break;
-             case 2:
-               ks.set(0, 0, ss)
+         }, (() => this._createDefaultInputMap()))
+       }
+       _createDefaultInputMap() {
+         return [{
+           source: "pointer",
+           interaction: "rotate"
+         }, {
+           source: "keyboard",
+           interaction: "translate"
+         }, {
+           source: "keyboard",
+           interaction: "rotate"
+         }, {
+           source: "touch",
+           interaction: "rotate"
+         }, {
+ ... (21 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L558-L581` → after: `L873-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L873-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L873-L889) · [Before (L558-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L558-L581)

```diff
-         }
-       }, (() => {
-         const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(qs[Symbol.metadata] ?? null) : void 0;
-         Cs = [(0, os.C)()], ts = [(0, os.C)()], Ps = [(0, os.C)()], Os = [(0, os.C)()], zs = [(0, os.C)()], hs = [(0, os.C)()], ps = [(0, os.C)()], xs = [(0, os.C)()], Ds = [(0, os.C)()], (0, ks.h)(ss, null, Cs, {
-           kind: "setter",
-           name: "wheelXMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: ss => "wheelXMoveRelative" in ss,
-             set: (ss, Cs) => {
-               ss.wheelXMoveRelative = Cs
-             }
-           },
-           metadata: Es
-         }, null, fs), (0, ks.h)(ss, null, ts, {
- ... (8 more removed lines; see GitHub link above)
+           set inertia(bb) {
+             this._targetInertia = bb, this.movement && (this.movement.panInertia = bb, this.movement.rotationInertia = bb)
+           }
+           constructor(bb, Lb, Qb) {
+             super(bb, Lb, Qb, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Sb.l(0, 0, 0), this.cameraRotation = new Sb.i(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, Yb.l)(this, Tb, !1), this.rotation =  … [truncated]
+           }
+           getFrontPosition(bb) {
+             this.getWorldMatrix();
+             const Lb = Sb.h.jG[0],
+               Qb = Sb.h.jG[1];
+             return Qb.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(Qb, Lb), Lb.scaleInPlace(bb), this.globalPosition.add(Lb)
+           }
+           _getLockedTargetPosition() {
+             if (!this.lockedTarget) return null;
+             if (this.lockedTarget.absolutePosition) {
+               const bb = this.lockedTarget;
+ ... (1 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L583-L588` → after: `L891-L7551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L891-L7551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L891-L7551) · [Before (L583-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L583-L588)

```diff
-           },
-           metadata: Es
-         }, null, fs), (0, ks.h)(ss, null, Ps, {
-           kind: "setter",
-           name: "wheelZMoveRelative",
-           static: !1,
+             return this.lockedTarget.absolutePosition || this.lockedTarget
+           }
+           storeState() {
+             return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
+           }
+           _restoreStateValues() {
+             return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.c … [truncated]
+           }
+           _initCache() {
+             super._initCache(), this._cache.lockedTarget = new Sb.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new Sb.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new Sb.d(Number.MAX_VALUE, Number.MAX … [truncated]
+           }
+           _updateCache(bb) {
+             bb || super._updateCache();
+             const Lb = this._getLockedTargetPosition();
+             Lb ? this._cache.lockedTarget ? this._cache.lockedTarget.qD(Lb) : this._cache.lockedTarget = Lb.clone() : this._cache.lockedTarget = null, this._cache.rotation.qD(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.qD(this.rotationQuaternion)
+           }
+ ... (6645 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L591` → after: `L7554-L7555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7554-L7555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7554-L7555) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L591)

```diff
-             has: ss => "wheelZMoveRelative" in ss,
+             has: bb => "_position" in bb,
+             get: bb => bb._position,
```

#### 83. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L593` → after: `L7557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7557) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L593)

```diff
-               ss.wheelZMoveRelative = Cs
+               bb._position = Lb
```

#### 84. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L597-L599` → after: `L7561-L7563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7561-L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7561-L7563) · [Before (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L597-L599)

```diff
-         }, null, fs), (0, ks.h)(ss, null, Os, {
-           kind: "setter",
-           name: "wheelXRotateRelative",
+         }, ib, ab), (0, rb.i)(null, null, Qb, {
+           kind: "field",
+           name: "_rotation",
```

#### 85. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L603` → after: `L7567-L7568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7567-L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7567-L7568) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L603)

```diff
-             has: ss => "wheelXRotateRelative" in ss,
+             has: bb => "_rotation" in bb,
+             get: bb => bb._rotation,
```

#### 86. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L605` → after: `L7570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7570) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L605)

```diff
-               ss.wheelXRotateRelative = Cs
+               bb._rotation = Lb
```

#### 87. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L609-L611` → after: `L7574-L7576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7574-L7576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7574-L7576) · [Before (L609-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L609-L611)

```diff
-         }, null, fs), (0, ks.h)(ss, null, zs, {
-           kind: "setter",
-           name: "wheelYRotateRelative",
+         }, lb, Nb), (0, rb.i)(null, null, Yb, {
+           kind: "field",
+           name: "_rotationQuaternion",
```

#### 88. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L615` → after: `L7580-L7581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7580-L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7580-L7581) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L615)

```diff
-             has: ss => "wheelYRotateRelative" in ss,
+             has: bb => "_rotationQuaternion" in bb,
+             get: bb => bb._rotationQuaternion,
```

#### 89. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L617` → after: `L7583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7583) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L617)

```diff
-               ss.wheelYRotateRelative = Cs
+               bb._rotationQuaternion = Lb
```

#### 90. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L621-L623` → after: `L7587-L7589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7587-L7589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7587-L7589) · [Before (L621-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L621-L623)

```diff
-         }, null, fs), (0, ks.h)(ss, null, hs, {
-           kind: "setter",
-           name: "wheelZRotateRelative",
+         }, sb, xb), (0, rb.i)(null, null, Vb, {
+           kind: "field",
+           name: "_scaling",
```

#### 91. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L627` → after: `L7593-L7594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7593-L7594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7593-L7594) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L627)

```diff
-             has: ss => "wheelZRotateRelative" in ss,
+             has: bb => "_scaling" in bb,
+             get: bb => bb._scaling,
```

#### 92. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L629` → after: `L7596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7596) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L629)

```diff
-               ss.wheelZRotateRelative = Cs
+               bb._scaling = Lb
```

#### 93. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L633-L635` → after: `L7600-L7602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7600-L7602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7600-L7602) · [Before (L633-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L633-L635)

```diff
-         }, null, fs), (0, ks.h)(ss, null, ps, {
-           kind: "setter",
-           name: "wheelXMoveScene",
+         }, zb, Pb), (0, rb.i)(null, null, Hb, {
+           kind: "field",
+           name: "_billboardMode",
```

#### 94. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L639` → after: `L7606-L7607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7606-L7607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7606-L7607) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L639)

```diff
-             has: ss => "wheelXMoveScene" in ss,
+             has: bb => "_billboardMode" in bb,
+             get: bb => bb._billboardMode,
```

#### 95. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L641` → after: `L7609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7609) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L641)

```diff
-               ss.wheelXMoveScene = Cs
+               bb._billboardMode = Lb
```

#### 96. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L645-L647` → after: `L7613-L7615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7613-L7615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7613-L7615) · [Before (L645-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L645-L647)

```diff
-         }, null, fs), (0, ks.h)(ss, null, xs, {
-           kind: "setter",
-           name: "wheelYMoveScene",
+         }, gb, Jb), (0, rb.i)(null, null, Sb, {
+           kind: "field",
+           name: "scalingDeterminant",
```

#### 97. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L651` → after: `L7619-L7620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7619-L7620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7619-L7620) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L651)

```diff
-             has: ss => "wheelYMoveScene" in ss,
+             has: bb => "scalingDeterminant" in bb,
+             get: bb => bb.scalingDeterminant,
```

#### 98. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L653` → after: `L7622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7622) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L653)

```diff
-               ss.wheelYMoveScene = Cs
+               bb.scalingDeterminant = Lb
```

#### 99. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L657-L659` → after: `L7626-L7628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7626-L7628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7626-L7628) · [Before (L657-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L657-L659)

```diff
-         }, null, fs), (0, ks.h)(ss, null, Ds, {
-           kind: "setter",
-           name: "wheelZMoveScene",
+         }, eb, Kb), (0, rb.i)(null, null, Xb, {
+           kind: "field",
+           name: "_infiniteDistance",
```

#### 100. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L663` → after: `L7632-L7633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7632-L7633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7632-L7633) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L663)

```diff
-             has: ss => "wheelZMoveScene" in ss,
+             has: bb => "_infiniteDistance" in bb,
+             get: bb => bb._infiniteDistance,
```

#### 101. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L665` → after: `L7635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7635) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L665)

```diff
-               ss.wheelZMoveScene = Cs
+               bb._infiniteDistance = Lb
```

#### 102. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L669-L757` → after: `L7639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7639) · [Before (L669-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L669-L757)

```diff
-         }, null, fs), Es && Object.defineProperty(ss, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Es
-         })
-       })(), ss
-     })();
-     Os.e.FreeCameraMouseWheelInput = Ms;
-     let ws = (() => {
-       var ss;
-       let Cs, ts, Ps = [],
-         Os = [],
-         zs = [],
-         ps = [];
-       return ss = class {
- ... (73 more removed lines; see GitHub link above)
+         }, pb, Mb), (0, rb.i)(null, null, Gb, {
```

#### 103. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L759` → after: `L7641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7641) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L759)

```diff
-           name: "touchAngularSensibility",
+           name: "ignoreNonUniformScaling",
```

#### 104. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L763-L764` → after: `L7645-L7646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7645-L7646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7645-L7646) · [Before (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L763-L764)

```diff
-             has: ss => "touchAngularSensibility" in ss,
-             get: ss => ss.touchAngularSensibility,
+             has: bb => "ignoreNonUniformScaling" in bb,
+             get: bb => bb.ignoreNonUniformScaling,
```

#### 105. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L766` → after: `L7648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7648) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L766)

```diff
-               ss.touchAngularSensibility = Cs
+               bb.ignoreNonUniformScaling = Lb
```

#### 106. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L770` → after: `L7652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7652) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L770)

```diff
-         }, Ps, Os), (0, ks.h)(null, null, ts, {
+         }, ob, jb), (0, rb.i)(null, null, Tb, {
```

#### 107. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L772` → after: `L7654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7654) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L772)

```diff
-           name: "touchMoveSensibility",
+           name: "reIntegrateRotationIntoRotationQuaternion",
```

#### 108. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L776-L777` → after: `L7658-L7659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7658-L7659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7658-L7659) · [Before (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L776-L777)

```diff
-             has: ss => "touchMoveSensibility" in ss,
-             get: ss => ss.touchMoveSensibility,
+             has: bb => "reIntegrateRotationIntoRotationQuaternion" in bb,
+             get: bb => bb.reIntegrateRotationIntoRotationQuaternion,
```

#### 109. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L779` → after: `L7661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7661) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L779)

```diff
-               ss.touchMoveSensibility = Cs
+               bb.reIntegrateRotationIntoRotationQuaternion = Lb
```

#### 110. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L789` → after: `L7671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7671) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L789)

```diff
-       })(), ss
+       })(), bb.BILLBOARDMODE_NONE = 0, bb.BILLBOARDMODE_X = 1, bb.BILLBOARDMODE_Y = 2, bb.BILLBOARDMODE_Z = 4, bb.BILLBOARDMODE_ALL = 7, bb.BILLBOARDMODE_USE_POSITION = 128, bb.BillboardUseParentOrientation = !1, bb._TmpRotation = Fb.d.Zero(), bb._TmpScaling = Fb.l.Zero(), bb._Tm … [truncated]
```

#### 111. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L791-L808` → after: `L7673-L7682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7673-L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7673-L7682) · [Before (L791-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L791-L808)

```diff
-     Os.e.FreeCameraTouchInput = ws;
-     var Xs, As, Ss, us = ts(43468);
-     class ns extends Os.f {
-       constructor(ss) {
-         super(ss), this._mouseInput = null, this._mouseWheelInput = null
-       }
-       addKeyboard() {
-         return this.add(new ps), this
-       }
-       addMouse() {
-         let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return this._mouseInput || (this._mouseInput = new qs(ss), this.add(this._mouseInput)), this
-       }
-       removeMouse() {
-         return this._mouseInput && this.remove(this._mouseInput), this
-       }
- ... (2 more removed lines; see GitHub link above)
+ 
+     function kb(bb, Lb, Qb) {
+       const Yb = mb.b.Parse((() => new Tb(bb.name, Lb)), bb, Lb, Qb);
+       if (bb.localMatrix ? Yb.setPreTransformMatrix(Fb.c.FromArray(bb.localMatrix)) : bb.pivotMatrix && Yb.setPivotMatrix(Fb.c.FromArray(bb.pivotMatrix)), Yb.NK(bb.isEnabled), Yb._waitingParsedUniqueId = bb.uniqueId, void 0 !== bb.parentId && (Yb._waitingParentId = bb.parentId),  … [truncated]
+         for (let Lb = 0; Lb < bb.animations.length; Lb++) {
+           const Qb = bb.animations[Lb],
+             Vb = (0, Xb.c)("BABYLON.Animation");
+           Vb && Yb.animations.push(Vb.Parse(Qb))
+         }
+         wb.d.ParseAnimationRanges(Yb, bb, Lb)
```

#### 112. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L810-L811` → after: `L7684-L7700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7684-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7684-L7700) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L810-L811)

```diff
-       removeMouseWheel() {
-         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
+       return bb.autoAnimate && Lb.beginAnimation(Yb, bb.autoAnimateFrom, bb.autoAnimateTo, bb.autoAnimateLoop, bb.autoAnimateSpeed || 1), Yb
+     }
+     let ib = !1;
+ 
+     function ab() {
+       ib || (ib = !0, Tb.Parse = kb)
+     }(Yb = Tb.prototype).Cbb ?? (Yb.Cbb = (0, Gb.e)("TransformNode", "Cbb")), (Vb = Tb.prototype).applyImpulse ?? (Vb.applyImpulse = (0, Gb.e)("TransformNode", "applyImpulse")), (Hb = Tb.prototype).applyAngularImpulse ?? (Hb.applyAngularImpulse = (0, Gb.e)("TransformNode", "apply … [truncated]
+   },
+   44605: (bb, Lb, Qb) => {
+     function Yb(bb, Lb, Qb) {
+       try {
+         const Yb = bb.next();
+         Yb.done ? Lb(Yb) : Yb.value ? Yb.value.then((() => {
+           Yb.value = void 0, Lb(Yb)
+         }), Qb) : Lb(Yb)
+       } catch (Yb) {
+ ... (1 more added lines; see GitHub link above)
```

#### 113. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L813-L814` → after: `L7702-L7710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7702-L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7702-L7710) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L813-L814)

```diff
-       addTouch() {
-         return this.add(new ws), this
+     }
+ 
+     function Vb() {
+       let bb, Lb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
+       return (Qb, Vb, Hb) => {
+         const Sb = performance.now();
+         void 0 === bb || Sb - bb > Lb ? (bb = Sb, setTimeout((() => {
+           Yb(Qb, Vb, Hb)
+         }), 0)) : Yb(Qb, Vb, Hb)
```

#### 114. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L816-L817` → after: `L7712-L7741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7712-L7741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7712-L7741) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L816-L817)

```diff
-       clear() {
-         super.clear(), this._mouseInput = null
+     }
+ 
+     function Hb(bb, Lb, Qb, Yb, Vb) {
+       const Hb = () => {
+         let Sb;
+         const rb = bb => {
+           bb.done ? Qb(bb.value) : void 0 === Sb ? Sb = !0 : Hb()
+         };
+         do {
+           Sb = void 0, Vb && Vb.aborted ? Yb(new Error("Aborted")) : Lb(bb, rb, Yb), void 0 === Sb && (Sb = !1)
+         } while (Sb)
+       };
+       Hb()
+     }
+ 
+     function Sb(bb, Lb) {
+ ... (14 more added lines; see GitHub link above)
```

#### 115. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L819-L1033` → after: `L7743-L7749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7743-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/319.js#L7743-L7749) · [Before (L819-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/319.js#L819-L1033)

```diff
-     }(Xs = ns.prototype).addDeviceOrientation ?? (Xs.addDeviceOrientation = (0, us.i)("FreeCameraInputsManager", "addDeviceOrientation")), (As = ns.prototype).addVirtualJoystick ?? (As.addVirtualJoystick = (0, us.i)("FreeCameraInputsManager", "addVirtualJoystick")), (Ss = ns.prot … [truncated]
-     var vs = ts(43484),
-       ls = ts(40220);
-     let Vs = (() => {
-         var ss;
-         let Cs, ts, Os, zs, ps = Ps.h,
-           xs = [],
-           Ds = [],
-           qs = [],
-           fs = [],
-           Hs = [],
-           Ts = [],
-           Ms = [],
-           ws = [];
-         return ss = class extends ps {
-           get angularSensibility() {
- ... (199 more removed lines; see GitHub link above)
+     }
+     Qb.d(Lb, {
+       e: () => Vb,
+       f: () => fb,
+       g: () => rb,
+       j: () => Sb
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/320.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/320.js` (112 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d)

#### 1. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L4)

```diff
-   43814: (ss, Cs, ts) => {
+   44337: (bb, Lb, Qb) => {
```
