# Changed — Bundle Modifications Report (Part 213 / 235)

- **Updated at**: `2026-12-05T02:36 JST`
- **Part**: `213 / 235` (**393** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 212](part-212.md) · [Part 214 →](part-214.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderDebug.js` (tjvbl.ddc90569 → 03psyh.04fd175c · continued)

- **File**: `bundles/bloxd.io/chunks/js/renderDebug.js` (245 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9)

#### 23. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L160-L170` → after: `L160-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L160-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L160-L170) · [Before (L160-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L160-L170)

```diff
-             KF = Math.min(16, FF.getParameter(zF.i.MAX_VERTEX_ATTRIBS));
-           for (let sF = 0; sF < KF; sF++) {
-             if (!FF.getVertexAttrib(sF, zF.i.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
-             const KF = FF.getVertexAttrib(sF, zF.i.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
-               AF = FF.getVertexAttribOffset(sF, zF.i.VERTEX_ATTRIB_ARRAY_POINTER),
-               uF = FF.getVertexAttrib(sF, zF.i.VERTEX_ATTRIB_ARRAY_STRIDE),
-               iF = FF.getVertexAttrib(sF, zF.i.VERTEX_ATTRIB_ARRAY_SIZE),
-               bF = FF.getVertexAttrib(sF, zF.i.VERTEX_ATTRIB_ARRAY_TYPE),
-               oF = "VERTEX_ATTRIB_ARRAY_INTEGER" in FF && FF.getVertexAttrib(sF, zF.i.VERTEX_ATTRIB_ARRAY_INTEGER),
-               rF = "VERTEX_ATTRIB_ARRAY_DIVISOR" in FF ? FF.getVertexAttrib(sF, zF.i.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
-             IF.set(sF, {
+             Ps = Math.min(16, ss.getParameter(Os.j.MAX_VERTEX_ATTRIBS));
+           for (let as = 0; as < Ps; as++) {
+             if (!ss.getVertexAttrib(as, Os.j.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
+             const Ps = ss.getVertexAttrib(as, Os.j.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
+               Ys = ss.getVertexAttribOffset(as, Os.j.VERTEX_ATTRIB_ARRAY_POINTER),
+               bs = ss.getVertexAttrib(as, Os.j.VERTEX_ATTRIB_ARRAY_STRIDE),
+               gs = ss.getVertexAttrib(as, Os.j.VERTEX_ATTRIB_ARRAY_SIZE),
+               vs = ss.getVertexAttrib(as, Os.j.VERTEX_ATTRIB_ARRAY_TYPE),
+               Fs = "VERTEX_ATTRIB_ARRAY_INTEGER" in ss && ss.getVertexAttrib(as, Os.j.VERTEX_ATTRIB_ARRAY_INTEGER),
+               zs = "VERTEX_ATTRIB_ARRAY_DIVISOR" in ss ? ss.getVertexAttrib(as, Os.j.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
+             qs.set(as, {
```

#### 24. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L174` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L174) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L174)

```diff
-             }), cF.push(`@${sF} buf#${(0,zF.L)(KF)} +${AF} stride ${uF} ${iF}x0x${bF.toString(16)}${oF?" int":""} div ${rF}`)
+             }), Ms.push(`@${as} buf#${(0,Os.P)(Ps)} +${Ys} stride ${bs} ${gs}x0x${vs.toString(16)}${Fs?" int":""} div ${zs}`)
```

#### 25. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L183) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L183)

```diff
-             group: sF,
+             group: as,
```

#### 26. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L186-L188` → after: `L186-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L186-L188) · [Before (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L186-L188)

```diff
-             const KF = cF.get(zF.d),
-               sF = FF.getVertexAttrib(zF.d, zF.i.CURRENT_VERTEX_ATTRIB),
-               AF = KF ? `+${KF.offset}` : sF ? Array.from(sF).slice(0, 3).join(",") : "?";
+             const Ps = Ms.get(Os.b),
+               as = ss.getVertexAttrib(Os.b, Os.j.CURRENT_VERTEX_ATTRIB),
+               Ys = Ps ? `+${Ps.offset}` : as ? Array.from(as).slice(0, 3).join(",") : "?";
```

#### 27. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L195-L196` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L195-L196) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L195-L196)

```diff
-           bF.group = sF, bF.chunk = iF;
-           for (const FF of [zF.B, zF.n]) {
+           vs.group = as, vs.chunk = gs;
+           for (const ss of [Os.H, Os.p]) {
```

#### 28. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L203-L204` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L203-L204) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L203-L204)

```diff
-           }! function(FF, cF, IF, KF, sF, AF, uF) {
-             const iF = KF.get(zF.B),
+           }! function(ss, Ms, qs, Ps, as, Ys, bs) {
+             const gs = Ps.get(Os.H),
```

#### 29. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L206-L207` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L206-L207) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L206-L207)

```diff
-             if (void 0 === bF && uF.parts.size >= zF.r) return;
-             const oF = Math.min(sF, zF.x, zF.s - (null !== bF && void 0 !== bF ? bF : 0));
+             if (void 0 === vs && bs.parts.size >= Os.s) return;
+             const Fs = Math.min(as, Os.z, Os.u - (null !== vs && void 0 !== vs ? vs : 0));
```

#### 30. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L218) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L218)

```diff
-                     zF.I.inProbe = !0;
+                     Os.N.inProbe = !0;
```

#### 31. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L223)

```diff
-                       zF.I.inProbe = !1
+                       Os.N.inProbe = !1
```

#### 32. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L228) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L228)

```diff
-                     FF.drawArraysInstanced(zF.i.POINTS, 0, 1, cF)
+                     ss.drawArraysInstanced(Os.j.POINTS, 0, 1, Ms)
```

#### 33. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L234)

```diff
-               FF.drawArraysInstanced(zF.i.POINTS, 0, 4, oF)
+               ss.drawArraysInstanced(Os.j.POINTS, 0, 4, Fs)
```

#### 34. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L237) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L237)

```diff
-             uF.parts.set(AF, (null !== bF && void 0 !== bF ? bF : 0) + oF);
+             bs.parts.set(Ys, (null !== vs && void 0 !== vs ? vs : 0) + Fs);
```

#### 35. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L242)

```diff
-               YF && (uF.fed.records++, IF.some(((FF, IF) => FF !== cF[IF])) && (uF.fed.differing++, uF.fed.first.length < 8 && uF.fed.first.push(`part ${AF} instance ${zF}: fed ${IF.map(yF).join(" ")} buffer ${cF.map(yF).join(" ")}`)));
+               Bs && (bs.fed.records++, qs.some(((ss, qs) => ss !== Ms[qs])) && (bs.fed.differing++, bs.fed.first.length < 8 && bs.fed.first.push(`part ${Ys} instance ${Os}: fed ${qs.map(ls).join(" ")} buffer ${Ms.map(ls).join(" ")}`)));
```

#### 36. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L253) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L253)

```diff
-           }(FF, cF, IF, KF.byLocation, AF, sF, uF)
+           }(ss, Ms, qs, Ps.byLocation, Ys, as, bs)
```

#### 37. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L261-L262` → after: `L261-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L261-L262) · [Before (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L261-L262)

```diff
-           KF && function(FF, cF, IF, KF, sF, AF) {
-             if (AF.parts.size >= zF.r) return;
+           Ps && function(ss, Ms, qs, Ps, as, Ys) {
+             if (Ys.parts.size >= Os.s) return;
```

#### 38. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L265)

```diff
-             let iF = 6 * zF.s;
+             let gs = 6 * Os.u;
```

#### 39. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L267-L268` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L267-L268) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L267-L268)

```diff
-             for (const [QF, YF] of sF) {
-               const FF = Math.min(YF, iF, Math.max(6, 6 * Math.floor(zF.s / sF.length)));
+             for (const [os, Bs] of as) {
+               const ss = Math.min(Bs, gs, Math.max(6, 6 * Math.floor(Os.u / as.length)));
```

#### 40. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L276)

```diff
-                 for (const [cF, IF] of bF) FF.drawArrays(zF.i.POINTS, cF, IF)
+                 for (const [Ms, qs] of vs) ss.drawArrays(Os.j.POINTS, Ms, qs)
```

#### 41. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L283)

```diff
-                 sF = TF(FF, KF, zF.h, cF, IF);
+                 as = xs(ss, Ps, Os.h, Ms, qs);
```

#### 42. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L287-L288` → after: `L287-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L287-L288) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L287-L288)

```diff
-                   KF = [sF[IF], sF[IF + 1], sF[IF + 2]];
-                 AF.parts.set(sF[IF + 3], (null !== (kF = AF.parts.get(sF[IF + 3])) && void 0 !== kF ? kF : 0) + (FF % 6 === 0 ? 1 : 0)), AF.vertices.push({
+                   Ps = [as[qs], as[qs + 1], as[qs + 2]];
+                 Ys.parts.set(as[qs + 3], (null !== (ds = Ys.parts.get(as[qs + 3])) && void 0 !== ds ? ds : 0) + (ss % 6 === 0 ? 1 : 0)), Ys.vertices.push({
```

#### 43. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L291` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L291) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L291)

```diff
-                   group: sF[IF + 3],
+                   group: as[qs + 3],
```

#### 44. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L296)

```diff
-           }(FF, cF, IF, KF, sF, uF)
+           }(ss, Ms, qs, Ps, as, bs)
```

#### 45. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L299) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L299)

```diff
-         VF(`decode probe failed on program ${(0,zF.Q)(IF)}: ${String(rF)}`)
+         Gs(`decode probe failed on program ${(0,Os.V)(qs)}: ${String(zs)}`)
```

#### 46. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L305)

```diff
-       IF.probe = null, zF.I.inProbe = !0;
+       qs.probe = null, Os.N.inProbe = !0;
```

#### 47. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L308) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L308)

```diff
-           return MF(FF, (0, zF.O)(cF.vertex), cF.fragment, zF.w, `program ${(0,zF.Q)(cF)}'s twin`)
+           return Es(ss, (0, Os.T)(Ms.vertex), Ms.fragment, Os.w, `program ${(0,Os.V)(Ms)}'s twin`)
```

#### 48. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L311)

```diff
-         zF.I.inProbe = !1
+         Os.N.inProbe = !1
```

#### 49. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L316-L317` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L316-L317) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L316-L317)

```diff
-     function MF(FF, cF, IF, KF, sF) {
-       const AF = [FF.createShader(zF.i.VERTEX_SHADER), FF.createShader(zF.i.FRAGMENT_SHADER)],
+     function Es(ss, Ms, qs, Ps, as) {
+       const Ys = [ss.createShader(Os.j.VERTEX_SHADER), ss.createShader(Os.j.FRAGMENT_SHADER)],
```

#### 50. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L322)

```diff
-       FF.transformFeedbackVaryings(uF, [KF], zF.i.INTERLEAVED_ATTRIBS), FF.linkProgram(uF);
+       ss.transformFeedbackVaryings(bs, [Ps], Os.j.INTERLEAVED_ATTRIBS), ss.linkProgram(bs);
```

#### 51. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L325` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L325) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L325)

```diff
-       return FF.getProgramParameter(uF, zF.i.LINK_STATUS) ? uF : (VF(`decode probe: ${sF} failed to link: ${RF(null!==(iF=FF.getProgramInfoLog(uF))&&void 0!==iF?iF:"",300)}`), FF.deleteProgram(uF), null)
+       return ss.getProgramParameter(bs, Os.j.LINK_STATUS) ? bs : (Gs(`decode probe: ${as} failed to link: ${Us(null!==(gs=ss.getProgramInfoLog(bs))&&void 0!==gs?gs:"",300)}`), ss.deleteProgram(bs), null)
```

#### 52. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L329)

```diff
-       const KF = FF.getProgramParameter(cF, zF.i.ACTIVE_UNIFORM_BLOCKS);
+       const Ps = ss.getProgramParameter(Ms, Os.j.ACTIVE_UNIFORM_BLOCKS);
```

#### 53. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L332-L333` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L332-L333) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L332-L333)

```diff
-           sF = null === KF ? zF.i.INVALID_INDEX : FF.getUniformBlockIndex(IF, KF);
-         sF !== zF.i.INVALID_INDEX && FF.uniformBlockBinding(IF, sF, FF.getActiveUniformBlockParameter(cF, iF, zF.i.UNIFORM_BLOCK_BINDING))
+           as = null === Ps ? Os.j.INVALID_INDEX : ss.getUniformBlockIndex(qs, Ps);
+         as !== Os.j.INVALID_INDEX && ss.uniformBlockBinding(qs, as, ss.getActiveUniformBlockParameter(Ms, gs, Os.j.UNIFORM_BLOCK_BINDING))
```

#### 54. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L335` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L335) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L335)

```diff
-       const sF = FF.getParameter(zF.i.CURRENT_PROGRAM);
+       const as = ss.getParameter(Os.j.CURRENT_PROGRAM);
```

#### 55. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L337-L338` → after: `L337-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L337-L338) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L337-L338)

```diff
-       const AF = FF.getProgramParameter(cF, zF.i.ACTIVE_UNIFORMS),
-         uF = FF.getActiveUniforms(cF, [...Array(AF).keys()], zF.i.UNIFORM_BLOCK_INDEX);
+       const Ys = ss.getProgramParameter(Ms, Os.j.ACTIVE_UNIFORMS),
+         bs = ss.getActiveUniforms(Ms, [...Array(Ys).keys()], Os.j.UNIFORM_BLOCK_INDEX);
```

#### 56. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L342) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L342)

```diff
-         const sF = KF.name.replace(/\[0\]$/, "");
+         const as = Ps.name.replace(/\[0\]$/, "");
```

#### 57. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L344) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L344)

```diff
-           const uF = KF.size > 1 ? `${sF}[${AF}]` : KF.name,
+           const bs = Ps.size > 1 ? `${as}[${Ys}]` : Ps.name,
```

#### 58. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L350)

```diff
-       FF.useProgram(sF)
+       ss.useProgram(as)
```

#### 59. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L354` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L354) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L354)

```diff
-       const sF = ArrayBuffer.isView(KF) ? Array.from(KF) : [Number(KF)];
+       const as = ArrayBuffer.isView(Ps) ? Array.from(Ps) : [Number(Ps)];
```

#### 60. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L356-L381` → after: `L356-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L356-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L356-L381) · [Before (L356-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L356-L381)

```diff
-         case zF.i.FLOAT:
-           return void FF.uniform1f(cF, sF[0]);
-         case zF.i.FLOAT_VEC2:
-           return void FF.uniform2fv(cF, sF);
-         case zF.i.FLOAT_VEC3:
-           return void FF.uniform3fv(cF, sF);
-         case zF.i.FLOAT_VEC4:
-           return void FF.uniform4fv(cF, sF);
-         case zF.i.FLOAT_MAT3:
-           return void FF.uniformMatrix3fv(cF, !1, sF);
-         case zF.i.FLOAT_MAT4:
-           return void FF.uniformMatrix4fv(cF, !1, sF);
-         case zF.i.UNSIGNED_INT:
-           return void FF.uniform1ui(cF, sF[0]);
-         case zF.i.UNSIGNED_INT_VEC2:
-           return void FF.uniform2uiv(cF, sF);
- ... (10 more removed lines; see GitHub link above)
+         case Os.j.FLOAT:
+           return void ss.uniform1f(Ms, as[0]);
+         case Os.j.FLOAT_VEC2:
+           return void ss.uniform2fv(Ms, as);
+         case Os.j.FLOAT_VEC3:
+           return void ss.uniform3fv(Ms, as);
+         case Os.j.FLOAT_VEC4:
+           return void ss.uniform4fv(Ms, as);
+         case Os.j.FLOAT_MAT3:
+           return void ss.uniformMatrix3fv(Ms, !1, as);
+         case Os.j.FLOAT_MAT4:
+           return void ss.uniformMatrix4fv(Ms, !1, as);
+         case Os.j.UNSIGNED_INT:
+           return void ss.uniform1ui(Ms, as[0]);
+         case Os.j.UNSIGNED_INT_VEC2:
+           return void ss.uniform2uiv(Ms, as);
+ ... (10 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L383) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L383)

```diff
-           FF.uniform1i(cF, sF[0])
+           ss.uniform1i(Ms, as[0])
```

#### 62. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L388-L393` → after: `L388-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L388-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L388-L393) · [Before (L388-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L388-L393)

```diff
-       let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
-       const AF = FF.getParameter(zF.i.CURRENT_PROGRAM),
-         uF = FF.getParameter(zF.i.TRANSFORM_FEEDBACK_BINDING),
-         iF = FF.getParameter(zF.i.TRANSFORM_FEEDBACK_BUFFER_BINDING),
-         bF = FF.getParameter(zF.i.COPY_READ_BUFFER_BINDING),
-         oF = FF.isEnabled(zF.i.RASTERIZER_DISCARD),
+       let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
+       const Ys = ss.getParameter(Os.j.CURRENT_PROGRAM),
+         bs = ss.getParameter(Os.j.TRANSFORM_FEEDBACK_BINDING),
+         gs = ss.getParameter(Os.j.TRANSFORM_FEEDBACK_BUFFER_BINDING),
+         vs = ss.getParameter(Os.j.COPY_READ_BUFFER_BINDING),
+         Fs = ss.isEnabled(Os.j.RASTERIZER_DISCARD),
```

#### 63. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L396)

```diff
-       zF.I.inProbe = !0;
+       Os.N.inProbe = !0;
```

#### 64. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L399) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L399)

```diff
-         AF !== zF.i.NO_ERROR && VF(`GL error 0x${AF.toString(16)} pending before the decode probe (the renderer's)`), FF.useProgram(cF), FF.bindTransformFeedback(zF.i.TRANSFORM_FEEDBACK, rF), FF.bindBuffer(zF.i.TRANSFORM_FEEDBACK_BUFFER, GF), FF.bufferData(zF.i.TRANSFORM_FEEDBACK … [truncated]
+         Ys !== Os.j.NO_ERROR && Gs(`GL error 0x${Ys.toString(16)} pending before the decode probe (the renderer's)`), ss.useProgram(Ms), ss.bindTransformFeedback(Os.j.TRANSFORM_FEEDBACK, zs), ss.bindBuffer(Os.j.TRANSFORM_FEEDBACK_BUFFER, Xs), ss.bufferData(Os.j.TRANSFORM_FEEDBACK … [truncated]
```

#### 65. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L401` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L401) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L401)

```diff
-         if (uF !== zF.i.NO_ERROR) return VF(`${sF}: GL error 0x${uF.toString(16)} on the feedback draw`), null;
+         if (bs !== Os.j.NO_ERROR) return Gs(`${as}: GL error 0x${bs.toString(16)} on the feedback draw`), null;
```

#### 66. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L403` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L403) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L403)

```diff
-         return FF.bindBuffer(zF.i.COPY_READ_BUFFER, GF), FF.getBufferSubData(zF.i.COPY_READ_BUFFER, 0, iF), iF
+         return ss.bindBuffer(Os.j.COPY_READ_BUFFER, Xs), ss.getBufferSubData(Os.j.COPY_READ_BUFFER, 0, gs), gs
```

#### 67. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L405) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L405)

```diff
-         oF || FF.disable(zF.i.RASTERIZER_DISCARD), FF.bindTransformFeedback(zF.i.TRANSFORM_FEEDBACK, uF), FF.bindBuffer(zF.i.TRANSFORM_FEEDBACK_BUFFER, iF), FF.bindBuffer(zF.i.COPY_READ_BUFFER, bF), FF.deleteTransformFeedback(rF), FF.deleteBuffer(GF), FF.useProgram(AF), zF.I.inPr … [truncated]
+         Fs || ss.disable(Os.j.RASTERIZER_DISCARD), ss.bindTransformFeedback(Os.j.TRANSFORM_FEEDBACK, bs), ss.bindBuffer(Os.j.TRANSFORM_FEEDBACK_BUFFER, gs), ss.bindBuffer(Os.j.COPY_READ_BUFFER, vs), ss.deleteTransformFeedback(zs), ss.deleteBuffer(Xs), ss.useProgram(Ys), Os.N.inPr … [truncated]
```

#### 68. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L410` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L410) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L410)

```diff
-       const sF = FF.getParameter(zF.i.COPY_READ_BUFFER_BINDING),
+       const as = ss.getParameter(Os.j.COPY_READ_BUFFER_BINDING),
```

#### 69. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L412` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L412) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L412)

```diff
-       return FF.bindBuffer(zF.i.COPY_READ_BUFFER, cF), FF.getBufferSubData(zF.i.COPY_READ_BUFFER, IF, AF), FF.bindBuffer(zF.i.COPY_READ_BUFFER, sF), AF
+       return ss.bindBuffer(Os.j.COPY_READ_BUFFER, Ms), ss.getBufferSubData(Os.j.COPY_READ_BUFFER, qs, Ys), ss.bindBuffer(Os.j.COPY_READ_BUFFER, as), Ys
```

#### 70. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L414` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L414) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L414)

```diff
-     const xF = `#version 300 es\nlayout(location = ${zF.B}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
+     const Ks = `#version 300 es\nlayout(location = ${Os.H}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
```

#### 71. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L419-L420` → after: `L419-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L419-L420) · [Before (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L419-L420)

```diff
-       const KF = FF.getProgramParameter(cF, zF.i.ACTIVE_UNIFORMS),
-         sF = FF.getParameter(zF.i.ACTIVE_TEXTURE);
+       const Ps = ss.getProgramParameter(Ms, Os.j.ACTIVE_UNIFORMS),
+         as = ss.getParameter(Os.j.ACTIVE_TEXTURE);
```

#### 72. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L422-L424` → after: `L422-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L422-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L422-L424) · [Before (L422-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L422-L424)

```diff
-         for (let sF = 0; sF < KF; sF++) {
-           const KF = FF.getActiveUniform(cF, sF);
-           if ((null === KF || void 0 === KF ? void 0 : KF.type) !== zF.i.UNSIGNED_INT_SAMPLER_2D) continue;
+         for (let as = 0; as < Ps; as++) {
+           const Ps = ss.getActiveUniform(Ms, as);
+           if ((null === Ps || void 0 === Ps ? void 0 : Ps.type) !== Os.j.UNSIGNED_INT_SAMPLER_2D) continue;
```

#### 73. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L428-L430` → after: `L428-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L428-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L428-L430) · [Before (L428-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L428-L430)

```diff
-           FF.activeTexture(zF.i.TEXTURE0 + uF);
-           const iF = FF.getParameter(zF.i.TEXTURE_BINDING_2D);
-           if (iF && zF.H.get(iF) === IF) return iF
+           ss.activeTexture(Os.j.TEXTURE0 + bs);
+           const gs = ss.getParameter(Os.j.TEXTURE_BINDING_2D);
+           if (gs && Os.K.get(gs) === qs) return gs
```

#### 74. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L434` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L434) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L434)

```diff
-         FF.activeTexture(sF)
+         ss.activeTexture(as)
```

#### 75. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L438-L440` → after: `L438-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L438-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L438-L440) · [Before (L438-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L438-L440)

```diff
-     function TF(FF, cF, IF, KF, sF) {
-       const AF = new Uint32Array(4 * sF),
-         uF = FF.getParameter(zF.i.READ_FRAMEBUFFER_BINDING),
+     function xs(ss, Ms, qs, Ps, as) {
+       const Ys = new Uint32Array(4 * as),
+         bs = ss.getParameter(Os.j.READ_FRAMEBUFFER_BINDING),
```

#### 76. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L442)

```diff
-       FF.bindFramebuffer(zF.i.READ_FRAMEBUFFER, iF), FF.framebufferTexture2D(zF.i.READ_FRAMEBUFFER, zF.i.COLOR_ATTACHMENT0, zF.i.TEXTURE_2D, cF, 0);
+       ss.bindFramebuffer(Os.j.READ_FRAMEBUFFER, gs), ss.framebufferTexture2D(Os.j.READ_FRAMEBUFFER, Os.j.COLOR_ATTACHMENT0, Os.j.TEXTURE_2D, Ms, 0);
```

#### 77. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L445` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L445) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L445)

```diff
-         for (; cF < sF;) {
+         for (; Ms < as;) {
```

#### 78. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L448-L449` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L448-L449) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L448-L449)

```diff
-             bF = Math.min(sF - cF, IF - iF);
-           FF.readPixels(iF, Math.floor(uF / IF), bF, 1, zF.i.RGBA_INTEGER, zF.i.UNSIGNED_INT, AF.subarray(4 * cF, 4 * (cF + bF))), cF += bF
+             vs = Math.min(as - Ms, qs - gs);
+           ss.readPixels(gs, Math.floor(bs / qs), vs, 1, Os.j.RGBA_INTEGER, Os.j.UNSIGNED_INT, Ys.subarray(4 * Ms, 4 * (Ms + vs))), Ms += vs
```

#### 79. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L452) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L452)

```diff
-         FF.bindFramebuffer(zF.i.READ_FRAMEBUFFER, uF), FF.deleteFramebuffer(iF)
+         ss.bindFramebuffer(Os.j.READ_FRAMEBUFFER, bs), ss.deleteFramebuffer(gs)
```

#### 80. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L459-L460` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L459-L460) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L459-L460)

```diff
-         sF = 0;
-       for (let bF = 0; bF < cF.bytes.length; bF += zF.l) {
+         as = 0;
+       for (let vs = 0; vs < Ms.bytes.length; vs += Os.n) {
```

#### 81. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L462-L463` → after: `L462-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L462-L463) · [Before (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L462-L463)

```diff
-         const FF = Math.min(bF + zF.l, cF.bytes.length);
-         QF(cF.bytes.subarray(bF, FF)) !== QF(IF.subarray(bF, FF)) && sF++
+         const ss = Math.min(vs + Os.n, Ms.bytes.length);
+         os(Ms.bytes.subarray(vs, ss)) !== os(qs.subarray(vs, ss)) && as++
```

#### 82. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L465-L466` → after: `L465-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L465-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L465-L466) · [Before (L465-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L465-L466)

```diff
-       const AF = `${FF} ${cF.bytes.length} B cpu ${QF(cF.bytes).toString(16)} gpu ${QF(IF).toString(16)}, ${sF}/${KF} blocks differ${cF.missed?`, ${cF.missed} GPU-side writes uncopied`:""}`;
-       if (0 === sF) return AF;
+       const Ys = `${ss} ${Ms.bytes.length} B cpu ${os(Ms.bytes).toString(16)} gpu ${os(qs).toString(16)}, ${as}/${Ps} blocks differ${Ms.missed?`, ${Ms.missed} GPU-side writes uncopied`:""}`;
+       if (0 === as) return Ys;
```

#### 83. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L473` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L473) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L473)

```diff
-         let sF = Math.abs(FF.length - cF.length);
+         let as = Math.abs(ss.length - Ms.length);
```

#### 84. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L475) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L475)

```diff
-         for (let uF = 0; uF < KF; uF++) FF[uF] !== cF[uF] && (sF++, AF.length < IF && AF.push(uF));
+         for (let bs = 0; bs < Ps; bs++) ss[bs] !== Ms[bs] && (as++, Ys.length < qs && Ys.push(bs));
```

#### 85. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L477` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L477) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L477)

```diff
-           count: sF,
+           count: as,
```

#### 86. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L481)

```diff
-       return tF([`${AF}: ${uF} bytes differ`, ...iF.map((FF => `  +${FF}: cpu ${YF(cF.bytes,FF)} | gpu ${YF(IF,FF)}`))].join("\n")), `${AF}: ${uF} bytes differ, first at ${iF.join(", ")} (context in the saved file)`
+       return Zs([`${Ys}: ${bs} bytes differ`, ...gs.map((ss => `  +${ss}: cpu ${Bs(Ms.bytes,ss)} | gpu ${Bs(qs,ss)}`))].join("\n")), `${Ys}: ${bs} bytes differ, first at ${gs.join(", ")} (context in the saved file)`
```

#### 87. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L485` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L485) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L485)

```diff
-       if (0 === FF.vertices.length) return void VF(`decode probe (${FF.reason}): no terrain draw probed (${FF.draws.length} seen)`);
+       if (0 === ss.vertices.length) return void Gs(`decode probe (${ss.reason}): no terrain draw probed (${ss.draws.length} seen)`);
```

#### 88. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L501)

```diff
-           for (const [KF, sF] of cF) {
+           for (const [Ps, as] of Ms) {
```

#### 89. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L503` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L503) · [Before (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L503)

```diff
-               cF = sF.map((cF => {
+               Ms = as.map((Ms => {
```

#### 90. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L506-L508` → after: `L506-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L506-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L506-L508) · [Before (L506-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L506-L508)

```diff
-                   sF = KF.map((FF => Math.round(64 * FF))).join(","),
-                   AF = FF.get(sF);
-                 return AF ? AF.count++ : FF.set(sF, {
+                   as = Ps.map((ss => Math.round(64 * ss))).join(","),
+                   Ys = ss.get(as);
+                 return Ys ? Ys.count++ : ss.set(as, {
```

#### 91. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L516-L517` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L516-L517) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L516-L517)

```diff
-             IF.translations.set(KF, AF), sF.forEach(((FF, KF) => {
-               var sF;
+             qs.translations.set(Ps, Ys), as.forEach(((ss, Ps) => {
+               var as;
```

#### 92. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L520-L521` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L520-L521) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L520-L521)

```diff
-                   return KF = FF.gpu[IF], sF = cF, Math.abs(KF - sF) <= Math.max(.001, 1e-6 * Math.abs(sF));
-                   var KF, sF
+                   return Ps = ss.gpu[qs], as = Ms, Math.abs(Ps - as) <= Math.max(.001, 1e-6 * Math.abs(as));
+                   var Ps, as
```

#### 93. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L525` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L525) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L525)

```diff
-               IF.byBand[oF] = (null !== (sF = IF.byBand[oF]) && void 0 !== sF ? sF : 0) + 1, IF.first.length < kF && IF.first.push({
+               qs.byBand[Fs] = (null !== (as = qs.byBand[Fs]) && void 0 !== as ? as : 0) + 1, qs.first.length < ds && qs.first.push({
```

#### 94. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L533` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L533) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L533)

```diff
-         IF = cF.byDirection.map(((FF, cF) => FF ? `${uF[cF]} ${FF}` : "")).filter(Boolean).join(" "),
+         qs = Ms.byDirection.map(((ss, Ms) => ss ? `${bs[Ms]} ${ss}` : "")).filter(Boolean).join(" "),
```

#### 95. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L536` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L536) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L536)

```diff
-           return `${cF}: ${IF}`
+           return `${Ms}: ${qs}`
```

#### 96. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L538-L540` → after: `L538-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L538-L540) · [Before (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L538-L540)

```diff
-       if (VF(`decode probe (${FF.reason}): ${cF.mismatches}/${cF.vertices} vertices differ from the CPU decode over ${FF.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (cF.mismatches ? ` by direction [${IF}] diagonal [0: ${cF … [truncated]
-         VF(`decode probe input: ${FF.fed.differing}/${FF.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (FF.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (FF.fed.fa … [truncated]
-         for (const cF of FF.fed.first) VF(`  ${cF}`)
+       if (Gs(`decode probe (${ss.reason}): ${Ms.mismatches}/${Ms.vertices} vertices differ from the CPU decode over ${ss.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (Ms.mismatches ? ` by direction [${qs}] diagonal [0: ${Ms … [truncated]
+         Gs(`decode probe input: ${ss.fed.differing}/${ss.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (ss.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (ss.fed.fa … [truncated]
+         for (const Ms of ss.fed.first) Gs(`  ${Ms}`)
```

#### 97. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L542-L544` → after: `L542-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L542-L544) · [Before (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L542-L544)

```diff
-       for (const sF of cF.first) {
-         const [FF, cF, IF] = sF.record;
-         VF(`  mismatch part ${sF.group} r0 ${FF.toString(16)} r1 ${cF.toString(16)} r2 ${IF.toString(16)} slot ${sF.slot} (${uF[iF(IF)]}): expected ${sF.expected.map(lF).join(",")} gpu ${sF.gpu.map(lF).join(",")}`)
+       for (const as of Ms.first) {
+         const [ss, Ms, qs] = as.record;
+         Gs(`  mismatch part ${as.group} r0 ${ss.toString(16)} r1 ${Ms.toString(16)} r2 ${qs.toString(16)} slot ${as.slot} (${bs[gs(qs)]}): expected ${as.expected.map(As).join(",")} gpu ${as.gpu.map(As).join(",")}`)
```

#### 98. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L546` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L546) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L546)

```diff
-       tF(`decode probe translations: ${[...cF.translations].map((FF=>{let[cF,IF]=FF;return`${cF}: ${IF.map(lF).join(",")}`})).join("; ")}`)
+       Zs(`decode probe translations: ${[...Ms.translations].map((ss=>{let[Ms,qs]=ss;return`${Ms}: ${qs.map(As).join(",")}`})).join("; ")}`)
```

#### 99. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L558) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L558)

```diff
-       return null !== zF.I.pendingCheck ? Promise.resolve() : new Promise((cF => {
+       return null !== Os.N.pendingCheck ? Promise.resolve() : new Promise((Ms => {
```

#### 100. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L574-L576` → after: `L574-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L574-L576) · [Before (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L574-L576)

```diff
-         zF.I.pendingCheck = KF;
-         const sF = () => {
-             zF.I.pendingCheck = null;
+         Os.N.pendingCheck = Ps;
+         const as = () => {
+             Os.N.pendingCheck = null;
```

#### 101. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L579) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L579)

```diff
-                 VF(`draw ranges (${FF.reason}): ${FF.terrainDraws} terrain draws in the frame, the first ${FF.draws.length} here`);
+                 Gs(`draw ranges (${ss.reason}): ${ss.terrainDraws} terrain draws in the frame, the first ${ss.draws.length} here`);
```

#### 102. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L581` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L581) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L581)

```diff
-                   const FF = cF.xB.slice(0, 8).map((FF => {
+                   const ss = Ms.GJ.slice(0, 8).map((ss => {
```

#### 103. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L583) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L583)

```diff
-                       return `${cF}+${IF}`
+                       return `${Ms}+${qs}`
```

#### 104. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L585-L586` → after: `L585-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L585-L586) · [Before (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L585-L586)

```diff
-                     IF = cF.xB.length > 8 ? ` (+${cF.xB.length-8} ranges)` : "";
-                   VF(`  ${(0,zF.Q)(cF.program)} ${cF.program.terrain} ${cF.call} ${FF}${IF} x${cF.instances}${cF.group>=0?` part ${cF.group} chunk ${cF.chunk}`:""} | ${cF.attributes.join(" | ")}`)
+                     qs = Ms.GJ.length > 8 ? ` (+${Ms.GJ.length-8} ranges)` : "";
+                   Gs(`  ${(0,Os.V)(Ms.program)} ${Ms.program.terrain} ${Ms.call} ${ss}${qs} x${Ms.instances}${Ms.group>=0?` part ${Ms.group} chunk ${Ms.chunk}`:""} | ${Ms.attributes.join(" | ")}`)
```

#### 105. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L599) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L599)

```diff
-                     page: sF,
+                     page: as,
```

#### 106. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L602) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L602)

```diff
-                   const FF = zF.S.get(KF);
+                   const ss = Os.X.get(Ps);
```

#### 107. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L604` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L604) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L604)

```diff
-                     cF.push(`${sF.kind}#${(0,zF.L)(KF)}: no CPU copy (${zF.I.uncopied} pages over the copy budget)`);
+                     Ms.push(`${as.kind}#${(0,Os.P)(Ps)}: no CPU copy (${Os.N.uncopied} pages over the copy budget)`);
```

#### 108. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L607-L608` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L607-L608) · [Before (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L607-L608)

```diff
-                   if ("buf" === sF.kind) {
-                     cF.push(dF(`buf#${FF.id}`, FF, CF(AF, sF.buffer, 0, FF.bytes.length)));
+                   if ("buf" === as.kind) {
+                     Ms.push(Ls(`buf#${ss.id}`, ss, Hs(Ys, as.buffer, 0, ss.bytes.length)));
```

#### 109. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L611)

```diff
-                   const IF = TF(AF, sF.texture, FF.width, 0, FF.width * FF.height),
+                   const qs = xs(Ys, as.texture, ss.width, 0, ss.width * ss.height),
```

#### 110. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L613` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L613) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L613)

```diff
-                   cF.push(dF(`tex#${FF.id} (${16===FF.texelBytes?"records":"light"})`, FF, uF))
+                   Ms.push(Ls(`tex#${ss.id} (${16===ss.texelBytes?"records":"light"})`, ss, bs))
```

#### 111. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L615)

```diff
-                 for (const KF of cF) VF(`page readback ${KF}`)
+                 for (const Ps of Ms) Gs(`page readback ${Ps}`)
```

#### 112. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L618` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L618) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L618)

```diff
-               VF(`check failed: ${String(FF)}`)
+               Gs(`check failed: ${String(ss)}`)
```

#### 113. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L623` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L623) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L623)

```diff
-             if (KF.draws.length > 0 && !IF) return IF = !0, void setTimeout(sF, 0);
+             if (Ps.draws.length > 0 && !qs) return qs = !0, void setTimeout(as, 0);
```

#### 114. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L627` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L627) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L627)

```diff
-           IF || (IF = !0, sF())
+           qs || (qs = !0, as())
```

#### 115. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L631` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L631) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L631)

```diff
-     var OF = IF(6359);
+     var Rs = qs(6361);
```

#### 116. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L666-L668` → after: `L666-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L666-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L666-L668) · [Before (L666-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L666-L668)

```diff
-         sF = FF.byteOffset + cF * KF,
-         AF = IF ? IF * KF : FF.byteLength - cF * KF;
-       return new Uint8Array(FF.buffer, sF, Math.max(0, AF))
+         as = ss.byteOffset + Ms * Ps,
+         Ys = qs ? qs * Ps : ss.byteLength - Ms * Ps;
+       return new Uint8Array(ss.buffer, as, Math.max(0, Ys))
```

#### 117. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L674-L687` → after: `L674-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L674-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L674-L687) · [Before (L674-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L674-L687)

```diff
-           case zF.i.ARRAY_BUFFER:
-             return zF.i.ARRAY_BUFFER_BINDING;
-           case zF.i.ELEMENT_ARRAY_BUFFER:
-             return zF.i.ELEMENT_ARRAY_BUFFER_BINDING;
-           case zF.i.COPY_READ_BUFFER:
-             return zF.i.COPY_READ_BUFFER_BINDING;
-           case zF.i.COPY_WRITE_BUFFER:
-             return zF.i.COPY_WRITE_BUFFER_BINDING;
-           case zF.i.UNIFORM_BUFFER:
-             return zF.i.UNIFORM_BUFFER_BINDING;
-           case zF.i.PIXEL_UNPACK_BUFFER:
-             return zF.i.PIXEL_UNPACK_BUFFER_BINDING;
-           case zF.i.TRANSFORM_FEEDBACK_BUFFER:
-             return zF.i.TRANSFORM_FEEDBACK_BUFFER_BINDING;
+           case Os.j.ARRAY_BUFFER:
+             return Os.j.ARRAY_BUFFER_BINDING;
+           case Os.j.ELEMENT_ARRAY_BUFFER:
+             return Os.j.ELEMENT_ARRAY_BUFFER_BINDING;
+           case Os.j.COPY_READ_BUFFER:
+             return Os.j.COPY_READ_BUFFER_BINDING;
+           case Os.j.COPY_WRITE_BUFFER:
+             return Os.j.COPY_WRITE_BUFFER_BINDING;
+           case Os.j.UNIFORM_BUFFER:
+             return Os.j.UNIFORM_BUFFER_BINDING;
+           case Os.j.PIXEL_UNPACK_BUFFER:
+             return Os.j.PIXEL_UNPACK_BUFFER_BINDING;
+           case Os.j.TRANSFORM_FEEDBACK_BUFFER:
+             return Os.j.TRANSFORM_FEEDBACK_BUFFER_BINDING;
```

#### 118. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L696-L697` → after: `L696-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L696-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L696-L697) · [Before (L696-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L696-L697)

```diff
-       const cF = zF.S.get(FF);
-       cF && (zF.I.shadowBytes -= cF.bytes.length, zF.S.delete(FF))
+       const Ms = Os.X.get(ss);
+       Ms && (Os.N.shadowBytes -= Ms.bytes.length, Os.X.delete(ss))
```

#### 119. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L703-L705` → after: `L703-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L703-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L703-L705) · [Before (L703-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L703-L705)

```diff
-         sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-       WF(FF), zF.I.shadowBytes + cF > zF.E ? zF.I.uncopied++ : (zF.I.shadowBytes += cF, zF.S.set(FF, {
-         id: (0, zF.L)(FF),
+         as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
+       sM(ss), Os.N.shadowBytes + Ms > Os.J ? Os.N.uncopied++ : (Os.N.shadowBytes += Ms, Os.X.set(ss, {
+         id: (0, Os.P)(ss),
```

#### 120. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L709` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L709) · [Before (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L709)

```diff
-         texelBytes: sF,
+         texelBytes: as,
```

#### 121. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L715` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L715) · [Before (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L715)

```diff
-       for (const IF of ["deleteBuffer", "deleteTexture"])(0, OF.i)(FF, IF, (FF => function() {
+       for (const qs of ["deleteBuffer", "deleteTexture"])(0, Rs.l)(ss, qs, (ss => function() {
```

#### 122. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L717` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L717) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L717)

```diff
-         return IF[0] && WF(IF[0]), (0, OF.g)(FF, this, IF)
+         return qs[0] && sM(qs[0]), (0, Rs.j)(ss, this, qs)
```

#### 123. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L719` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L719) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L719)

```diff
-       (0, OF.i)(FF, "shaderSource", (FF => function() {
+       (0, Rs.l)(ss, "shaderSource", (ss => function() {
```

#### 124. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L721-L723` → after: `L721-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L721-L723) · [Before (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L721-L723)

```diff
-         return IF[0] && "string" === typeof IF[1] && hF.set(IF[0], IF[1]), (0, OF.g)(FF, this, IF)
-       })), (0, OF.i)(FF, "attachShader", (FF => function() {
-         for (var cF, IF = arguments.length, KF = new Array(IF), sF = 0; sF < IF; sF++) KF[sF] = arguments[sF];
+         return qs[0] && "string" === typeof qs[1] && Cs.set(qs[0], qs[1]), (0, Rs.j)(ss, this, qs)
+       })), (0, Rs.l)(ss, "attachShader", (ss => function() {
+         for (var Ms, qs = arguments.length, Ps = new Array(qs), as = 0; as < qs; as++) Ps[as] = arguments[as];
```

#### 125. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L725-L727` → after: `L725-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L725-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L725-L727) · [Before (L725-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L725-L727)

```diff
-           uF = null !== (cF = mF.get(AF)) && void 0 !== cF ? cF : [];
-         return uF.push(KF[1]), mF.set(AF, uF), (0, OF.g)(FF, this, KF)
-       })), (0, OF.i)(FF, "linkProgram", (FF => function() {
+           bs = null !== (Ms = es.get(Ys)) && void 0 !== Ms ? Ms : [];
+         return bs.push(Ps[1]), es.set(Ys, bs), (0, Rs.j)(ss, this, Ps)
+       })), (0, Rs.l)(ss, "linkProgram", (ss => function() {
```

#### 126. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L729-L731` → after: `L729-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L729-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L729-L731) · [Before (L729-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L729-L731)

```diff
-         const sF = (0, OF.g)(FF, this, IF);
-         return zF.I.inProbe || function(FF, cF) {
-           var IF, KF, sF;
+         const as = (0, Rs.j)(ss, this, qs);
+         return Os.N.inProbe || function(ss, Ms) {
+           var qs, Ps, as;
```

#### 127. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L736` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L736) · [Before (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L736)

```diff
-               ZF.lost < OF.d && (ZF.lost++, VF(`${cF}${"statusMessage"in FF?`: ${String(FF.statusMessage)}`:""}`))
+               Ns.lost < Rs.d && (Ns.lost++, Gs(`${Ms}${"statusMessage"in ss?`: ${String(ss.statusMessage)}`:""}`))
```

#### 128. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L739-L740` → after: `L739-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L739-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L739-L740) · [Before (L739-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L739-L740)

```diff
-           zF.I.context ??= FF;
-           const AF = null !== (IF = mF.get(cF)) && void 0 !== IF ? IF : [];
+           Os.N.context ??= ss;
+           const Ys = null !== (qs = es.get(Ms)) && void 0 !== qs ? qs : [];
```

#### 129. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L745-L746` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L745-L746) · [Before (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L745-L746)

```diff
-             const FF = null !== (bF = hF.get(rF)) && void 0 !== bF ? bF : "";
-             /\bgl_Position\b/.test(FF) ? uF = FF : iF = FF
+             const ss = null !== (vs = Cs.get(zs)) && void 0 !== vs ? vs : "";
+             /\bgl_Position\b/.test(ss) ? bs = ss : gs = ss
```

#### 130. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L749-L750` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L749-L750) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L749-L750)

```diff
-             id: (0, zF.L)(cF),
-             name: null !== (KF = null === (sF = zF.A.exec(uF)) || void 0 === sF ? void 0 : sF[1]) && void 0 !== KF ? KF : null,
+             id: (0, Os.P)(Ms),
+             name: null !== (Ps = null === (as = Os.D.exec(bs)) || void 0 === as ? void 0 : as[1]) && void 0 !== Ps ? Ps : null,
```

#### 131. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L758` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L758) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L758)

```diff
-           if (nF.set(cF, oF), zF.M.push([cF, oF]), null !== oF.terrain) {
+           if (hs.set(Ms, Fs), Os.Q.push([Ms, Fs]), null !== Fs.terrain) {
```

#### 132. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L761` → after: `L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L761) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L761)

```diff
-               return null !== (IF = FF.getShaderInfoLog(cF)) && void 0 !== IF ? IF : ""
+               return null !== (qs = ss.getShaderInfoLog(Ms)) && void 0 !== qs ? qs : ""
```

#### 133. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L763) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L763)

```diff
-             cF.length > 0 && tF(`program ${(0,zF.Q)(oF)} (${oF.terrain}) shader logs:\n${RF(cF.join("\n"))}`)
+             Ms.length > 0 && Zs(`program ${(0,Os.V)(Fs)} (${Fs.terrain}) shader logs:\n${Us(Ms.join("\n"))}`)
```

#### 134. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L765-L766` → after: `L765-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L765-L766) · [Before (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L765-L766)

```diff
-         }(this, IF[0]), sF
-       })), (0, OF.i)(FF, "bufferData", (FF => function() {
+         }(this, qs[0]), as
+       })), (0, Rs.l)(ss, "bufferData", (ss => function() {
```

#### 135. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L768-L769` → after: `L768-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L768-L769) · [Before (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L768-L769)

```diff
-         const sF = (0, OF.g)(FF, this, IF);
-         if (!zF.I.inProbe) {
+         const as = (0, Rs.j)(ss, this, qs);
+         if (!Os.N.inProbe) {
```

#### 136. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L773` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L773) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L773)

```diff
-             const cF = "number" === typeof IF[1] ? null : EF(IF[1], null !== (AF = IF[3]) && void 0 !== AF ? AF : 0, null !== (uF = IF[4]) && void 0 !== uF ? uF : 0);
+             const Ms = "number" === typeof qs[1] ? null : rs(qs[1], null !== (Ys = qs[3]) && void 0 !== Ys ? Ys : 0, null !== (bs = qs[4]) && void 0 !== bs ? bs : 0);
```

#### 137. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L775` → after: `L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L775) · [Before (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L775)

```diff
-             if (vF(FF, "number" === typeof IF[1] ? IF[1] : null !== (iF = null === cF || void 0 === cF ? void 0 : cF.length) && void 0 !== iF ? iF : 0), cF) null === (bF = zF.S.get(FF)) || void 0 === bF || bF.bytes.set(cF)
+             if (MM(ss, "number" === typeof qs[1] ? qs[1] : null !== (gs = null === Ms || void 0 === Ms ? void 0 : Ms.length) && void 0 !== gs ? gs : 0), Ms) null === (vs = Os.X.get(ss)) || void 0 === vs || vs.bytes.set(Ms)
```

#### 138. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L778-L779` → after: `L778-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L778-L779) · [Before (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L778-L779)

```diff
-         return sF
-       })), (0, OF.i)(FF, "bufferSubData", (FF => function() {
+         return as
+       })), (0, Rs.l)(ss, "bufferSubData", (ss => function() {
```

#### 139. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L781-L782` → after: `L781-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L781-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L781-L782) · [Before (L781-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L781-L782)

```diff
-         const sF = (0, OF.g)(FF, this, IF);
-         if (!zF.I.inProbe) {
+         const as = (0, Rs.j)(ss, this, qs);
+         if (!Os.N.inProbe) {
```

#### 140. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L785-L786` → after: `L785-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L785-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L785-L786) · [Before (L785-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L785-L786)

```diff
-             cF = FF ? zF.S.get(FF) : void 0,
-             KF = EF(IF[2], null !== (AF = IF[3]) && void 0 !== AF ? AF : 0, null !== (uF = IF[4]) && void 0 !== uF ? uF : 0);
+             Ms = ss ? Os.X.get(ss) : void 0,
+             Ps = rs(qs[2], null !== (Ys = qs[3]) && void 0 !== Ys ? Ys : 0, null !== (bs = qs[4]) && void 0 !== bs ? bs : 0);
```

#### 141. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L792-L793` → after: `L792-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L792-L793) · [Before (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L792-L793)

```diff
-         return sF
-       })), cF && ((0, OF.i)(FF, "copyBufferSubData", (FF => function() {
+         return as
+       })), Ms && ((0, Rs.l)(ss, "copyBufferSubData", (ss => function() {
```

#### 142. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L795-L798` → after: `L795-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L795-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L795-L798) · [Before (L795-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L795-L798)

```diff
-         const sF = (0, OF.g)(FF, this, IF);
-         if (!zF.I.inProbe) {
-           const [FF, cF, KF, sF, AF] = IF, uF = gF(this, FF), iF = gF(this, cF), bF = uF ? zF.S.get(uF) : void 0, oF = iF ? zF.S.get(iF) : void 0;
-           oF && (bF ? oF.bytes.set(bF.bytes.slice(KF, KF + AF), sF) : oF.missed++)
+         const as = (0, Rs.j)(ss, this, qs);
+         if (!Os.N.inProbe) {
+           const [ss, Ms, Ps, as, Ys] = qs, bs = ms(this, ss), gs = ms(this, Ms), vs = bs ? Os.X.get(bs) : void 0, Fs = gs ? Os.X.get(gs) : void 0;
+           Fs && (vs ? Fs.bytes.set(vs.bytes.slice(Ps, Ps + Ys), as) : Fs.missed++)
```

#### 143. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L800-L801` → after: `L800-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L800-L801) · [Before (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L800-L801)

```diff
-         return sF
-       })), (0, OF.i)(FF, "texStorage2D", (FF => function() {
+         return as
+       })), (0, Rs.l)(ss, "texStorage2D", (ss => function() {
```

#### 144. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L803` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L803) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L803)

```diff
-         const sF = (0, OF.g)(FF, this, IF),
+         const as = (0, Rs.j)(ss, this, qs),
```

#### 145. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L805-L808` → after: `L805-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L805-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L805-L808) · [Before (L805-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L805-L808)

```diff
-         if (!zF.I.inProbe && (AF === zF.i.RGBA32UI || AF === zF.i.RGBA16UI)) {
-           const FF = this.getParameter(zF.i.TEXTURE_BINDING_2D),
-             cF = AF === zF.i.RGBA32UI ? 16 : 8;
-           FF && (zF.H.set(FF, cF), vF(FF, uF * iF * cF, uF, iF, cF))
+         if (!Os.N.inProbe && (Ys === Os.j.RGBA32UI || Ys === Os.j.RGBA16UI)) {
+           const ss = this.getParameter(Os.j.TEXTURE_BINDING_2D),
+             Ms = Ys === Os.j.RGBA32UI ? 16 : 8;
+           ss && (Os.K.set(ss, Ms), MM(ss, bs * gs * Ms, bs, gs, Ms))
```

#### 146. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L810-L811` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L810-L811) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L810-L811)

```diff
-         return sF
-       })), (0, OF.i)(FF, "texSubImage2D", (FF => function() {
+         return as
+       })), (0, Rs.l)(ss, "texSubImage2D", (ss => function() {
```

#### 147. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L813-L814` → after: `L813-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L813-L814) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L813-L814)

```diff
-         const sF = (0, OF.g)(FF, this, IF);
-         return !zF.I.inProbe && IF.length >= 9 && IF[0] === zF.i.TEXTURE_2D && 0 === IF[1] && function(FF, cF) {
+         const as = (0, Rs.j)(ss, this, qs);
+         return !Os.N.inProbe && qs.length >= 9 && qs[0] === Os.j.TEXTURE_2D && 0 === qs[1] && function(ss, Ms) {
```

#### 148. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L816-L818` → after: `L816-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L816-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L816-L818) · [Before (L816-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L816-L818)

```diff
-           const KF = FF.getParameter(zF.i.TEXTURE_BINDING_2D),
-             sF = KF ? zF.S.get(KF) : void 0;
-           if (!sF) return;
+           const Ps = ss.getParameter(Os.j.TEXTURE_BINDING_2D),
+             as = Ps ? Os.X.get(Ps) : void 0;
+           if (!as) return;
```

#### 149. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L820` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L820) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L820)

```diff
-           let oF = EF(cF[8], null !== (IF = cF[9]) && void 0 !== IF ? IF : 0);
+           let Fs = rs(Ms[8], null !== (qs = Ms[9]) && void 0 !== qs ? qs : 0);
```

#### 150. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L822-L823` → after: `L822-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L822-L823) · [Before (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L822-L823)

```diff
-             const IF = gF(FF, zF.i.PIXEL_UNPACK_BUFFER),
-               KF = IF ? zF.S.get(IF) : void 0;
+             const qs = ms(ss, Os.j.PIXEL_UNPACK_BUFFER),
+               Ps = qs ? Os.X.get(qs) : void 0;
```

#### 151. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L826-L830` → after: `L826-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L826-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L826-L830) · [Before (L826-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L826-L830)

```diff
-           if (null === oF) return void sF.missed++;
-           const rF = FF.getParameter(zF.i.UNPACK_ROW_LENGTH) || iF,
-             GF = FF.getParameter(zF.i.UNPACK_SKIP_ROWS),
-             kF = FF.getParameter(zF.i.UNPACK_SKIP_PIXELS),
-             QF = sF.texelBytes;
+           if (null === Fs) return void as.missed++;
+           const zs = ss.getParameter(Os.j.UNPACK_ROW_LENGTH) || gs,
+             Xs = ss.getParameter(Os.j.UNPACK_SKIP_ROWS),
+             ds = ss.getParameter(Os.j.UNPACK_SKIP_PIXELS),
+             os = as.texelBytes;
```

#### 152. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L833-L834` → after: `L833-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L833-L834) · [Before (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L833-L834)

```diff
-               cF = ((uF + YF) * sF.width + AF) * QF;
-             sF.bytes.set(oF.subarray(FF, FF + iF * QF), cF)
+               Ms = ((bs + Bs) * as.width + Ys) * os;
+             as.bytes.set(Fs.subarray(ss, ss + gs * os), Ms)
```

#### 153. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L836-L838` → after: `L836-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L836-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L836-L838) · [Before (L836-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L836-L838)

```diff
-           cc("texture", sF, (uF * sF.width + AF) * QF, iF * bF * QF)
-         }(this, IF), sF
-       })), (0, OF.i)(FF, "copyTexSubImage2D", (FF => function() {
+           PM("texture", as, (bs * as.width + Ys) * os, gs * vs * os)
+         }(this, qs), as
+       })), (0, Rs.l)(ss, "copyTexSubImage2D", (ss => function() {
```

#### 154. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L840-L842` → after: `L840-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L840-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L840-L842) · [Before (L840-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L840-L842)

```diff
-         const sF = IF[0] === zF.i.TEXTURE_2D ? this.getParameter(zF.i.TEXTURE_BINDING_2D) : null,
-           AF = sF ? zF.S.get(sF) : void 0;
-         return AF && AF.missed++, (0, OF.g)(FF, this, IF)
+         const as = qs[0] === Os.j.TEXTURE_2D ? this.getParameter(Os.j.TEXTURE_BINDING_2D) : null,
+           Ys = as ? Os.X.get(as) : void 0;
+         return Ys && Ys.missed++, (0, Rs.j)(ss, this, qs)
```

#### 155. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L844-L847` → after: `L844-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L844-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L844-L847) · [Before (L844-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L844-L847)

```diff
-       for (const IF of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, OF.i)(FF, IF, (FF => function() {
-         for (var cF = arguments.length, KF = new Array(cF), sF = 0; sF < cF; sF++) KF[sF] = arguments[sF];
-         const AF = (0, OF.g)(FF, this, KF);
-         return zF.I.inProbe || sc(this, IF, KF), AF
+       for (const qs of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, Rs.l)(ss, qs, (ss => function() {
+         for (var Ms = arguments.length, Ps = new Array(Ms), as = 0; as < Ms; as++) Ps[as] = arguments[as];
+         const Ys = (0, Rs.j)(ss, this, Ps);
+         return Os.N.inProbe || bM(this, qs, Ps), Ys
```

#### 156. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L849` → after: `L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L849) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L849)

```diff
-       (0, OF.i)(FF, "getExtension", (FF => function() {
+       (0, Rs.l)(ss, "getExtension", (ss => function() {
```

#### 157. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L851-L852` → after: `L851-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L851-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L851-L852) · [Before (L851-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L851-L852)

```diff
-         const sF = (0, OF.g)(FF, this, IF);
-         return sF && "object" === typeof sF && function(FF, cF, IF) {
+         const as = (0, Rs.j)(ss, this, qs);
+         return as && "object" === typeof as && function(ss, Ms, qs) {
```

#### 158. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L859-L861` → after: `L859-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L859-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L859-L861) · [Before (L859-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L859-L861)

```diff
-           for (const sF of KF[cF]) {
-             const cF = IF[sF];
-             "function" === typeof cF && (IF[sF] = function() {
+           for (const as of Ps[Ms]) {
+             const Ms = qs[as];
+             "function" === typeof Ms && (qs[as] = function() {
```

#### 159. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L863-L864` → after: `L863-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L863-L864) · [Before (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L863-L864)

```diff
-               const iF = (0, OF.g)(cF, IF, AF);
-               return zF.I.inProbe || sc(FF, sF, AF), iF
+               const gs = (0, Rs.j)(Ms, qs, Ys);
+               return Os.N.inProbe || bM(ss, as, Ys), gs
```

#### 160. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L867) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L867)

```diff
-         }(this, IF[0], sF), sF
+         }(this, qs[0], as), as
```

#### 161. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L872` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L872) · [Before (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L872)

```diff
-       NF[FF] += KF, wF < 32 && cF.bytes.length >= 1 << 20 && (wF++, tF(`upload ${FF} #${cF.id} +${IF} ${KF} B`))
+       Vs[ss] += Ps, ws < 32 && Ms.bytes.length >= 1 << 20 && (ws++, Zs(`upload ${ss} #${Ms.id} +${qs} ${Ps} B`))
```

#### 162. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L884-L885` → after: `L884-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L884-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L884-L885) · [Before (L884-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L884-L885)

```diff
-       const sF = FF.getProgramParameter(cF, zF.i.LINK_STATUS),
-         AF = (null !== (KF = FF.getProgramInfoLog(cF)) && void 0 !== KF ? KF : "").trim();
+       const as = ss.getProgramParameter(Ms, Os.j.LINK_STATUS),
+         Ys = (null !== (Ps = ss.getProgramInfoLog(Ms)) && void 0 !== Ps ? Ps : "").trim();
```

#### 163. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L887` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L887) · [Before (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L887)

```diff
-       null === IF.terrain && sF || (VF(`program ${(0,zF.Q)(IF)} ${null!==(uF=IF.terrain)&&void 0!==uF?uF:"other"} link ${sF?"ok":"FAILED"}${AF?`: ${RF(AF,300)}`:""}`), AF && tF(`program ${(0,zF.Q)(IF)} link log:\n${RF(AF)}`))
+       null === qs.terrain && as || (Gs(`program ${(0,Os.V)(qs)} ${null!==(bs=qs.terrain)&&void 0!==bs?bs:"other"} link ${as?"ok":"FAILED"}${Ys?`: ${Us(Ys,300)}`:""}`), Ys && Zs(`program ${(0,Os.V)(qs)} link log:\n${Us(Ys)}`))
```

#### 164. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L892-L895` → after: `L892-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L892-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L892-L895) · [Before (L892-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L892-L895)

```diff
-       const sF = FF.getParameter(zF.i.CURRENT_PROGRAM),
-         AF = sF ? nF.get(sF) : void 0;
-       if (!sF || !AF) return;
-       const uF = null !== (KF = AF.terrain) && void 0 !== KF ? KF : "other",
+       const as = ss.getParameter(Os.j.CURRENT_PROGRAM),
+         Ys = as ? hs.get(as) : void 0;
+       if (!as || !Ys) return;
+       const bs = null !== (Ps = Ys.terrain) && void 0 !== Ps ? Ps : "other",
```

#### 165. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L897` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L897) · [Before (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L897)

```diff
-           xB: iF,
+           GJ: gs,
```

#### 166. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L903` → after: `L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L903) · [Before (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L903)

```diff
-                 xB: [
+                 GJ: [
```

#### 167. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L910` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L910) · [Before (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L910)

```diff
-                 xB: [
+                 GJ: [
```

#### 168. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L916` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L916) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L916)

```diff
-                 xB: [
+                 GJ: [
```

#### 169. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L923` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L923) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L923)

```diff
-                 xB: [
+                 GJ: [
```

#### 170. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L931` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L931) · [Before (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L931)

```diff
-                 sF = cF[4],
+                 as = Ms[4],
```

#### 171. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L933` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L933) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L933)

```diff
-               for (let uF = 0; uF < cF[5]; uF++) AF.push([FF[KF + uF], IF[sF + uF]]);
+               for (let bs = 0; bs < Ms[5]; bs++) Ys.push([ss[Ps + bs], qs[as + bs]]);
```

#### 172. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L935` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L935) · [Before (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L935)

```diff
-                 xB: AF,
+                 GJ: Ys,
```

#### 173. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L941` → after: `L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L941) · [Before (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L941)

```diff
-                 xB: [], instances: 0
+                 GJ: [], instances: 0
```

#### 174. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L945` → after: `L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L945) · [Before (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L945)

```diff
-         oF = "inst" === AF.terrain ? bF : iF.reduce(((FF, cF) => {
+         Fs = "inst" === Ys.terrain ? vs : gs.reduce(((ss, Ms) => {
```

#### 175. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L950-L951` → after: `L950-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L950-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L950-L951) · [Before (L950-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L950-L951)

```diff
-       if (zF.I.context = FF, !AF.firstDraw) {
-         AF.firstDraw = !0, Kc(FF, sF, AF), Ac || (Ac = !0, VF(function(FF) {
+       if (Os.N.context = ss, !Ys.firstDraw) {
+         Ys.firstDraw = !0, YM(ss, as, Ys), gM || (gM = !0, Gs(function(ss) {
```

#### 176. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L953` → after: `L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L953) · [Before (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L953)

```diff
-           const IF = FF.getParameter(zF.i.DEPTH_FUNC),
+           const qs = ss.getParameter(Os.j.DEPTH_FUNC),
```

#### 177. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L962-L963` → after: `L962-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L962-L963) · [Before (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L962-L963)

```diff
-           let sF = "default framebuffer";
-           if ("DRAW_FRAMEBUFFER" in FF && FF.getParameter(zF.i.DRAW_FRAMEBUFFER_BINDING)) {
+           let as = "default framebuffer";
+           if ("DRAW_FRAMEBUFFER" in ss && ss.getParameter(Os.j.DRAW_FRAMEBUFFER_BINDING)) {
```

#### 178. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L965` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L965) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L965)

```diff
-             sF = cF.getFramebufferAttachmentParameter(zF.i.DRAW_FRAMEBUFFER, zF.i.DEPTH_ATTACHMENT, zF.i.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(cF.getFramebufferAttachmentParameter(zF.i.DRAW_FRAMEBUFFER,zF.i.DEPTH_ATTACHMENT,zF.i.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE)) … [truncated]
+             as = Ms.getFramebufferAttachmentParameter(Os.j.DRAW_FRAMEBUFFER, Os.j.DEPTH_ATTACHMENT, Os.j.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(Ms.getFramebufferAttachmentParameter(Os.j.DRAW_FRAMEBUFFER,Os.j.DEPTH_ATTACHMENT,Os.j.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE)) … [truncated]
```

#### 179. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L967-L968` → after: `L967-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L967-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L967-L968) · [Before (L967-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L967-L968)

```diff
-           const AF = FF.getParameter(zF.i.DEPTH_CLEAR_VALUE);
-           return `depth ${null!==(cF=KF[IF])&&void 0!==cF?cF:`0x${IF.toString(16)}`} clear ${AF}${516===IF||518===IF?" (reverse-Z)":""}, samples ${String(FF.getParameter(zF.i.SAMPLES))}, ${sF}`
+           const Ys = ss.getParameter(Os.j.DEPTH_CLEAR_VALUE);
+           return `depth ${null!==(Ms=Ps[qs])&&void 0!==Ms?Ms:`0x${qs.toString(16)}`} clear ${Ys}${516===qs||518===qs?" (reverse-Z)":""}, samples ${String(ss.getParameter(Os.j.SAMPLES))}, ${as}`
```

#### 180. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L971` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L971) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L971)

```diff
-         IF !== zF.i.NO_ERROR && ZF.gl < OF.d && (ZF.gl++, VF(`GL error 0x${IF.toString(16)} after program ${(0,zF.Q)(AF)}'s first terrain draw (${cF})`))
+         qs !== Os.j.NO_ERROR && Ns.gl < Rs.d && (Ns.gl++, Gs(`GL error 0x${qs.toString(16)} after program ${(0,Os.V)(Ys)}'s first terrain draw (${Ms})`))
```

#### 181. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L973-L974` → after: `L973-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L973-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L973-L974) · [Before (L973-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L973-L974)

```diff
-       const rF = zF.I.pendingCheck;
-       null !== rF && (rF.terrainDraws++, rF.draws.length < OF.f && pF(FF, sF, AF, cF, iF, bF))
+       const zs = Os.N.pendingCheck;
+       null !== zs && (zs.terrainDraws++, zs.draws.length < Rs.g && Qs(ss, as, Ys, Ms, gs, vs))
```

#### 182. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L978-L979` → after: `L978-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L978-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L978-L979) · [Before (L978-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L978-L979)

```diff
-     var ic = IF(5839),
-       bc = IF(6368);
+     var FM = qs(5861),
+       zM = qs(6367);
```

#### 183. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1008-L1010` → after: `L1008-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1008-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1008-L1010) · [Before (L1008-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1008-L1010)

```diff
-       const IF = null !== FF && void 0 !== FF ? FF : {},
-         KF = null !== cF && void 0 !== cF ? cF : Object.keys(Object.getPrototypeOf(IF)).concat(Object.keys(IF));
-       return [...new Set(KF)].filter((FF => "number" === typeof IF[FF])).map((FF => `${FF} ${String(IF[FF])}`)).join(", ")
+       const qs = null !== ss && void 0 !== ss ? ss : {},
+         Ps = null !== Ms && void 0 !== Ms ? Ms : Object.keys(Object.getPrototypeOf(qs)).concat(Object.keys(qs));
+       return [...new Set(Ps)].filter((ss => "number" === typeof qs[ss])).map((ss => `${ss} ${String(qs[ss])}`)).join(", ")
```

#### 184. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1015` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1015) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1015)

```diff
-       const KF = null !== (IF = cF.vertex) && void 0 !== IF ? IF : {};
+       const Ps = null !== (qs = Ms.vertex) && void 0 !== qs ? qs : {};
```

#### 185. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1017-L1018` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1017-L1018) · [Before (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1017-L1018)

```diff
-         var sF;
-         const IF = String(null !== (sF = KF.entryPoint) && void 0 !== sF ? sF : "");
+         var as;
+         const qs = String(null !== (as = Ps.entryPoint) && void 0 !== as ? as : "");
```

#### 186. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1022-L1025` → after: `L1022-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1022-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1022-L1025) · [Before (L1022-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1022-L1025)

```diff
-           const FF = null !== (AF = cF.depthStencil) && void 0 !== AF ? AF : {},
-             KF = null !== (uF = cF.multisample) && void 0 !== uF ? uF : {},
-             sF = String(null !== (iF = FF.depthCompare) && void 0 !== iF ? iF : "");
-           VF(`WebGPU terrain pipeline ${IF}: depth ${String(null!==(bF=FF.format)&&void 0!==bF?bF:"none")} ${sF}${sF.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(oF=KF.count)&&void 0!==oF?oF:1)}`)
+           const ss = null !== (Ys = Ms.depthStencil) && void 0 !== Ys ? Ys : {},
+             Ps = null !== (bs = Ms.multisample) && void 0 !== bs ? bs : {},
+             as = String(null !== (gs = ss.depthCompare) && void 0 !== gs ? gs : "");
+           Gs(`WebGPU terrain pipeline ${qs}: depth ${String(null!==(vs=ss.format)&&void 0!==vs?vs:"none")} ${as}${as.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(Fs=Ps.count)&&void 0!==Fs?Fs:1)}`)
```

#### 187. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1031` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1031) · [Before (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1031)

```diff
-       (0, OF.i)(FF, "setPipeline", (FF => function() {
+       (0, Rs.l)(ss, "setPipeline", (ss => function() {
```

#### 188. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1033` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1033) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1033)

```diff
-         return Qc.set(this, IF[0]), (0, OF.g)(FF, this, IF)
+         return OM.set(this, qs[0]), (0, Rs.j)(ss, this, qs)
```

#### 189. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1035` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1035) · [Before (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1035)

```diff
-       for (const cF of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, OF.i)(FF, cF, (FF => function() {
+       for (const Ms of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, Rs.l)(ss, Ms, (ss => function() {
```

#### 190. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1038-L1039` → after: `L1038-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1038-L1039) · [Before (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1038-L1039)

```diff
-         for (var sF = arguments.length, AF = new Array(sF), uF = 0; uF < sF; uF++) AF[uF] = arguments[uF];
-         return void 0 !== KF && Mc(cF, KF, AF), (0, OF.g)(FF, this, AF)
+         for (var as = arguments.length, Ys = new Array(as), bs = 0; bs < as; bs++) Ys[bs] = arguments[bs];
+         return void 0 !== Ps && cM(Ms, Ps, Ys), (0, Rs.j)(ss, this, Ys)
```

#### 191. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1045-L1046` → after: `L1045-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1045-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1045-L1046) · [Before (L1045-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1045-L1046)

```diff
-       (Sc.draws++, "draw" === FF || "drawIndexed" === FF) && (Sc.faces += IF[0] * (null !== (KF = IF[1]) && void 0 !== KF ? KF : 1) / 6);
-       if (null !== Jc && Jc.length < OF.f) {
+       (GM.draws++, "draw" === ss || "drawIndexed" === ss) && (GM.faces += qs[0] * (null !== (Ps = qs[1]) && void 0 !== Ps ? Ps : 1) / 6);
+       if (null !== tM && tM.length < Rs.g) {
```

#### 192. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1048-L1049` → after: `L1048-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1048-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1048-L1049) · [Before (L1048-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1048-L1049)

```diff
-           const sF = FF.endsWith("Indirect") ? IF[1] : IF[KF];
-           return `${cF} ${String(null!==sF&&void 0!==sF?sF:"instances"===cF?1:0)}`
+           const as = ss.endsWith("Indirect") ? qs[1] : qs[Ps];
+           return `${Ms} ${String(null!==as&&void 0!==as?as:"instances"===Ms?1:0)}`
```

#### 193. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1051` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1051) · [Before (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1051)

```diff
-         Jc.push(`  ${cF} ${FF} ${KF.join(" ")}`)
+         tM.push(`  ${Ms} ${ss} ${Ps.join(" ")}`)
```

#### 194. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1057` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1057) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1057)

```diff
-       rc = !0, (0, OF.i)(Vc("GPU"), "requestAdapter", (FF => function() {
+       dM = !0, (0, Rs.l)(ZM("GPU"), "requestAdapter", (ss => function() {
```

#### 195. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1059` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1059) · [Before (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1059)

```diff
-         return (0, OF.g)(FF, this, IF).then((FF => {
+         return (0, Rs.j)(ss, this, qs).then((ss => {
```

#### 196. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1063-L1065` → after: `L1063-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1063-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1063-L1065) · [Before (L1063-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1063-L1065)

```diff
-             const IF = null !== (cF = FF.info) && void 0 !== cF ? cF : {};
-             VF(`WebGPU adapter ${["vendor","architecture","device","description"].map((FF=>{var cF;return`${FF} "${String(null!==(cF=IF[FF])&&void 0!==cF?cF:"")}"`})).join(" ")}${FF.isFallbackAdapter?" (fallback)":""}`), VF(`WebGPU adapter features ${tc(FF.features)}`), VF(`WebGP … [truncated]
-           }(FF) : VF(`WebGPU requestAdapter(${JSON.stringify(null!==(cF=IF[0])&&void 0!==cF?cF:{})}) gave none`);
+             const qs = null !== (Ms = ss.info) && void 0 !== Ms ? Ms : {};
+             Gs(`WebGPU adapter ${["vendor","architecture","device","description"].map((ss=>{var Ms;return`${ss} "${String(null!==(Ms=qs[ss])&&void 0!==Ms?Ms:"")}"`})).join(" ")}${ss.isFallbackAdapter?" (fallback)":""}`), Gs(`WebGPU adapter features ${UM(ss.features)}`), Gs(`WebGP … [truncated]
+           }(ss) : Gs(`WebGPU requestAdapter(${JSON.stringify(null!==(Ms=qs[0])&&void 0!==Ms?Ms:{})}) gave none`);
```

#### 197. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1068` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1068) · [Before (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1068)

```diff
-       })), (0, OF.i)(Vc("GPUAdapter"), "requestDevice", (FF => function() {
+       })), (0, Rs.l)(ZM("GPUAdapter"), "requestDevice", (ss => function() {
```

#### 198. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1070-L1071` → after: `L1070-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1070-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1070-L1071) · [Before (L1070-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1070-L1071)

```diff
-         return (0, OF.g)(FF, this, IF).then((FF => (function(FF) {
-           VF(`WebGPU device features ${tc(FF.features)}`), VF(`WebGPU device limits ${Rc(FF.limits,oc)}`), FF.addEventListener("uncapturederror", (FF => {
+         return (0, Rs.j)(ss, this, qs).then((ss => (function(ss) {
+           Gs(`WebGPU device features ${UM(ss.features)}`), Gs(`WebGPU device limits ${QM(ss.limits,XM)}`), ss.addEventListener("uncapturederror", (ss => {
```

#### 199. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1075-L1076` → after: `L1075-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1075-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1075-L1076) · [Before (L1075-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1075-L1076)

```diff
-               const sF = FF.error;
-               VF(`WebGPU uncaptured ${null!==(cF=null===sF||void 0===sF||null===(IF=sF.constructor)||void 0===IF?void 0:IF.name)&&void 0!==cF?cF:"error"}: ${RF(String(null!==(KF=null===sF||void 0===sF?void 0:sF.message)&&void 0!==KF?KF:""),600)}`)
+               const as = ss.error;
+               Gs(`WebGPU uncaptured ${null!==(Ms=null===as||void 0===as||null===(qs=as.constructor)||void 0===qs?void 0:qs.name)&&void 0!==Ms?Ms:"error"}: ${Us(String(null!==(Ps=null===as||void 0===as?void 0:as.message)&&void 0!==Ps?Ps:""),600)}`)
```

#### 200. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1082` → after: `L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1082) · [Before (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1082)

```diff
-             VF(`WebGPU device lost (${String(FF.reason)}): ${RF(String(null!==(cF=FF.message)&&void 0!==cF?cF:""),600)}`)
+             Gs(`WebGPU device lost (${String(ss.reason)}): ${Us(String(null!==(Ms=ss.message)&&void 0!==Ms?Ms:""),600)}`)
```

#### 201. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1085` → after: `L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1085) · [Before (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1085)

```diff
-           throw VF(`WebGPU requestDevice failed: ${String(FF)}`), FF
+           throw Gs(`WebGPU requestDevice failed: ${String(ss)}`), ss
```

#### 202. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1089-L1091` → after: `L1089-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1089-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1089-L1091) · [Before (L1089-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1089-L1091)

```diff
-       (0, OF.i)(FF, "createShaderModule", (FF => function() {
-         for (var cF, IF, KF = arguments.length, sF = new Array(KF), AF = 0; AF < KF; AF++) sF[AF] = arguments[AF];
-         const uF = (0, OF.g)(FF, this, sF);
+       (0, Rs.l)(ss, "createShaderModule", (ss => function() {
+         for (var Ms, qs, Ps = arguments.length, as = new Array(Ps), Ys = 0; Ys < Ps; Ys++) as[Ys] = arguments[Ys];
+         const bs = (0, Rs.j)(ss, this, as);
```

#### 203. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1101` → after: `L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1101) · [Before (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1101)

```diff
-               cF[String(IF.type)] = (null !== (KF = cF[String(IF.type)]) && void 0 !== KF ? KF : 0) + 1
+               Ms[String(qs.type)] = (null !== (Ps = Ms[String(qs.type)]) && void 0 !== Ps ? Ps : 0) + 1
```

#### 204. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1103-L1104` → after: `L1103-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1103-L1104) · [Before (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1103-L1104)

```diff
-             const sF = FF.messages.map((FF => `${String(FF.type)} ${String(FF.lineNum)}:${String(FF.linePos)} ${String(FF.message)}`)).join("\n");
-             Yc.compile < OF.d && (Yc.compile++, VF(`WebGPU ${IF?"terrain ":""}shader module compiled: ${JSON.stringify(cF)}${sF?` first: ${RF(sF.split("\n")[0],300)}`:""}`)), sF && tF(`WebGPU shader module messages:\n${RF(sF)}`)
+             const as = ss.messages.map((ss => `${String(ss.type)} ${String(ss.lineNum)}:${String(ss.linePos)} ${String(ss.message)}`)).join("\n");
+             JM.compile < Rs.d && (JM.compile++, Gs(`WebGPU ${qs?"terrain ":""}shader module compiled: ${JSON.stringify(Ms)}${as?` first: ${Us(as.split("\n")[0],300)}`:""}`)), as && Zs(`WebGPU shader module messages:\n${Us(as)}`)
```

#### 205. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1106-L1111` → after: `L1106-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1106-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1106-L1111) · [Before (L1106-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1106-L1111)

```diff
-         }(uF, String(null !== (cF = (null !== (IF = sF[0]) && void 0 !== IF ? IF : {}).code) && void 0 !== cF ? cF : "")), uF
-       })), (0, OF.i)(FF, "createRenderPipeline", (FF => function() {
-         for (var cF, IF = arguments.length, KF = new Array(IF), sF = 0; sF < IF; sF++) KF[sF] = arguments[sF];
-         const AF = (0, OF.g)(FF, this, KF);
-         return pc(AF, null !== (cF = KF[0]) && void 0 !== cF ? cF : {}), AF
-       })), (0, OF.i)(FF, "createRenderPipelineAsync", (FF => function() {
+         }(bs, String(null !== (Ms = (null !== (qs = as[0]) && void 0 !== qs ? qs : {}).code) && void 0 !== Ms ? Ms : "")), bs
+       })), (0, Rs.l)(ss, "createRenderPipeline", (ss => function() {
+         for (var Ms, qs = arguments.length, Ps = new Array(qs), as = 0; as < qs; as++) Ps[as] = arguments[as];
+         const Ys = (0, Rs.j)(ss, this, Ps);
+         return WM(Ys, null !== (Ms = Ps[0]) && void 0 !== Ms ? Ms : {}), Ys
+       })), (0, Rs.l)(ss, "createRenderPipelineAsync", (ss => function() {
```

#### 206. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1113` → after: `L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1113) · [Before (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1113)

```diff
-         return (0, OF.g)(FF, this, IF).then((FF => {
+         return (0, Rs.j)(ss, this, qs).then((ss => {
```

#### 207. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1115` → after: `L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1115) · [Before (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1115)

```diff
-           return pc(FF, null !== (cF = IF[0]) && void 0 !== cF ? cF : {}), FF
+           return WM(ss, null !== (Ms = qs[0]) && void 0 !== Ms ? Ms : {}), ss
```

#### 208. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1119` → after: `L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1119) · [Before (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1119)

```diff
-             var IF, KF, sF;
+             var qs, Ps, as;
```

#### 209. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1125-L1127` → after: `L1125-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1125-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1125-L1127) · [Before (L1125-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1125-L1127)

```diff
-             } = null !== cF && void 0 !== cF ? cF : {}, iF = String(null !== (IF = (null !== (KF = FF.vertex) && void 0 !== KF ? KF : {}).entryPoint) && void 0 !== IF ? IF : "");
-             VF(`WebGPU pipeline "${String(null!==(sF=FF.label)&&void 0!==sF?sF:"")}" ${iF} rejected (${String(null!==AF&&void 0!==AF?AF:"no reason")}): ${RF(String(null!==uF&&void 0!==uF?uF:cF),600)}`)
-           }(null !== (cF = IF[0]) && void 0 !== cF ? cF : {}, FF), FF
+             } = null !== Ms && void 0 !== Ms ? Ms : {}, gs = String(null !== (qs = (null !== (Ps = ss.vertex) && void 0 !== Ps ? Ps : {}).entryPoint) && void 0 !== qs ? qs : "");
+             Gs(`WebGPU pipeline "${String(null!==(as=ss.label)&&void 0!==as?as:"")}" ${gs} rejected (${String(null!==Ys&&void 0!==Ys?Ys:"no reason")}): ${Us(String(null!==bs&&void 0!==bs?bs:Ms),600)}`)
+           }(null !== (Ms = qs[0]) && void 0 !== Ms ? Ms : {}, ss), ss
```

#### 210. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1129-L1131` → after: `L1129-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1129-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1129-L1131) · [Before (L1129-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1129-L1131)

```diff
-       })), (0, OF.i)(Vc("GPUCanvasContext"), "configure", (FF => function() {
-         for (var cF, IF = arguments.length, KF = new Array(IF), sF = 0; sF < IF; sF++) KF[sF] = arguments[sF];
-         const AF = null !== (cF = KF[0]) && void 0 !== cF ? cF : {};
+       })), (0, Rs.l)(ZM("GPUCanvasContext"), "configure", (ss => function() {
+         for (var Ms, qs = arguments.length, Ps = new Array(qs), as = 0; as < qs; as++) Ps[as] = arguments[as];
+         const Ys = null !== (Ms = Ps[0]) && void 0 !== Ms ? Ms : {};
```

#### 211. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1133-L1134` → after: `L1133-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1133-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1133-L1134) · [Before (L1133-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1133-L1134)

```diff
-         zc++ < 3 && VF(`WebGPU canvas ${String(AF.format)} ${String(null!==(uF=AF.colorSpace)&&void 0!==uF?uF:"srgb")} alpha ${String(null!==(iF=AF.alphaMode)&&void 0!==iF?iF:"opaque")}`);
-         return (0, OF.g)(FF, this, KF)
+         iM++ < 3 && Gs(`WebGPU canvas ${String(Ys.format)} ${String(null!==(bs=Ys.colorSpace)&&void 0!==bs?bs:"srgb")} alpha ${String(null!==(gs=Ys.alphaMode)&&void 0!==gs?gs:"opaque")}`);
+         return (0, Rs.j)(ss, this, Ps)
```

#### 212. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1160-L1162` → after: `L1160-L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1160-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1160-L1162) · [Before (L1160-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1160-L1162)

```diff
-         faceCull: "0" === (0, AF.k)("faceCull") ? "0" : "1",
-         adrenoProbe: null !== (FF = (0, AF.k)("adrenoProbe")) && void 0 !== FF ? FF : ""
-       }), VF("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), UF || "undefined" === typeof window || (UF = !0, "undefined" !== typeof WebGL2RenderingContext && Fc(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
+         faceCull: "0" === (0, Ys.n)("faceCull") ? "0" : "1",
+         adrenoProbe: null !== (ss = (0, Ys.n)("adrenoProbe")) && void 0 !== ss ? ss : ""
+       }), Gs("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), ys || "undefined" === typeof window || (ys = !0, "undefined" !== typeof WebGL2RenderingContext && qM(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
```

#### 213. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1169-L1171` → after: `L1169-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1169-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1169-L1171) · [Before (L1169-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1169-L1171)

```diff
-       Oc(), qc = null !== (cF = null === FF || void 0 === FF ? void 0 : FF.backend) && void 0 !== cF ? cF : null;
-       const KF = `, renderer param ${null!==(IF=(0,AF.k)("renderer"))&&void 0!==IF?IF:"none"}, faceCull ${"0"===Tc.faceCull?"off (whole parts)":"on"}, adrenoProbe ${Tc.adrenoProbe||"none"}`;
-       VF(`${(0,bc.d)(FF)}${null===FF?"":KF}`)
+       yM(), kM = null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.backend) && void 0 !== Ms ? Ms : null;
+       const Ps = `, renderer param ${null!==(qs=(0,Ys.n)("renderer"))&&void 0!==qs?qs:"none"}, faceCull ${"0"===LM.faceCull?"off (whole parts)":"on"}, adrenoProbe ${LM.adrenoProbe||"none"}`;
+       Gs(`${(0,zM.d)(ss)}${null===ss?"":Ps}`)
```

#### 214. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1176-L1177` → after: `L1176-L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1176-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1176-L1177) · [Before (L1176-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1176-L1177)

```diff
-         cF = mc(Hc, Dc, Lc).then((cF => jc(`${Math.round((performance.now()-FF)/1e3)} s after playable${cF?"":", no terrain drawn yet"}`)));
-       (0, sF.e)(VF, (async () => {
+         Ms = hM(RM, pM, HM).then((Ms => VM(`${Math.round((performance.now()-ss)/1e3)} s after playable${Ms?"":", no terrain drawn yet"}`)));
+       (0, as.e)(Gs, (async () => {
```

#### 215. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1182-L1183` → after: `L1182-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1182-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1182-L1183) · [Before (L1182-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1182-L1183)

```diff
-       const sF = (0, KF.e)(IF).then((() => !1));
-       return await (0, KF.e)(cF), Promise.race([FF.then((() => !0)), sF])
+       const as = (0, Ps.e)(qs).then((() => !1));
+       return await (0, Ps.e)(Ms), Promise.race([ss.then((() => !0)), as])
```

#### 216. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1195-L1196` → after: `L1195-L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1195-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1195-L1196) · [Before (L1195-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1195-L1196)

```diff
-       (dc = !0, VF(`renderer caps ${null!==(FF=Tc.caps)&&void 0!==FF?FF:"(not noted)"}; terrain fetch ${null!==(cF=Tc.fetch)&&void 0!==cF?cF:"(not noted)"}`), Tc.adrenoProbe) && VF(`adrenoProbe ${Tc.adrenoProbe} asked; in force (storage fetch only): ${null!==(IF=Tc.probe)&&void 0 … [truncated]
-       const KF = zF.I.context;
+       (TM = !0, Gs(`renderer caps ${null!==(ss=LM.caps)&&void 0!==ss?ss:"(not noted)"}; terrain fetch ${null!==(Ms=LM.fetch)&&void 0!==Ms?Ms:"(not noted)"}`), LM.adrenoProbe) && Gs(`adrenoProbe ${LM.adrenoProbe} asked; in force (storage fetch only): ${null!==(qs=LM.probe)&&void 0 … [truncated]
+       const Ps = Os.N.context;
```

#### 217. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1202` → after: `L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1202) · [Before (L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1202)

```diff
-               sF = KF ? FF.getParameter(KF.UNMASKED_VENDOR_WEBGL) : "(masked)",
+               as = Ps ? ss.getParameter(Ps.UNMASKED_VENDOR_WEBGL) : "(masked)",
```

#### 218. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1204` → after: `L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1204) · [Before (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1204)

```diff
-             IF.push(`GL ${String(FF.getParameter(FF.VERSION))} | ${String(FF.getParameter(FF.SHADING_LANGUAGE_VERSION))} | ${String(FF.getParameter(FF.VENDOR))} / ${String(FF.getParameter(FF.RENDERER))}`), IF.push(`GL unmasked ${sF} / ${AF}`);
+             qs.push(`GL ${String(ss.getParameter(ss.VERSION))} | ${String(ss.getParameter(ss.SHADING_LANGUAGE_VERSION))} | ${String(ss.getParameter(ss.VENDOR))} / ${String(ss.getParameter(ss.RENDERER))}`), qs.push(`GL unmasked ${as} / ${Ys}`);
```

#### 219. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1214` → after: `L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1214) · [Before (L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1214)

```diff
-             "MAX_UNIFORM_BLOCK_SIZE" in FF && uF.push(["MAX_UNIFORM_BLOCK_SIZE", FF.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", FF.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", FF.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", FF.MAX_TRANSFORM_FEEDBACK_I … [truncated]
+             "MAX_UNIFORM_BLOCK_SIZE" in ss && bs.push(["MAX_UNIFORM_BLOCK_SIZE", ss.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", ss.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", ss.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", ss.MAX_TRANSFORM_FEEDBACK_I … [truncated]
```

#### 220. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1217-L1218` → after: `L1217-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1217-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1217-L1218) · [Before (L1217-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1217-L1218)

```diff
-                 sF = FF.getShaderPrecisionFormat(cF, FF.HIGH_INT);
-               return `${IF} highp float ${KF?`${KF.rangeMin}/${KF.rangeMax}/${KF.precision}`:"?"} int ${sF?`${sF.rangeMin}/${sF.rangeMax}/${sF.precision}`:"?"}`
+                 as = ss.getShaderPrecisionFormat(Ms, ss.HIGH_INT);
+               return `${qs} highp float ${Ps?`${Ps.rangeMin}/${Ps.rangeMax}/${Ps.precision}`:"?"} int ${as?`${as.rangeMin}/${as.rangeMax}/${as.precision}`:"?"}`
```

#### 221. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1220` → after: `L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1220) · [Before (L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1220)

```diff
-             IF.push(`GL precision ${iF(FF.VERTEX_SHADER,"VS")}, ${iF(FF.FRAGMENT_SHADER,"FS")}`);
+             qs.push(`GL precision ${gs(ss.VERTEX_SHADER,"VS")}, ${gs(ss.FRAGMENT_SHADER,"FS")}`);
```

#### 222. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1222` → after: `L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1222) · [Before (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1222)

```diff
-             return IF.push(`GL context ${JSON.stringify(bF)} drawingBuffer ${FF.drawingBufferWidth}x${FF.drawingBufferHeight}${"drawingBufferFormat"in FF?` format 0x${Number(FF.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in FF?` ${String(FF.drawingBufferColo … [truncated]
+             return qs.push(`GL context ${JSON.stringify(vs)} drawingBuffer ${ss.drawingBufferWidth}x${ss.drawingBufferHeight}${"drawingBufferFormat"in ss?` format 0x${Number(ss.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in ss?` ${String(ss.drawingBufferColo … [truncated]
```

#### 223. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1225` → after: `L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1225) · [Before (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1225)

```diff
-           if (!zF.I.context) return;
+           if (!Os.N.context) return;
```

#### 224. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1228-L1229` → after: `L1228-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1228-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1228-L1229) · [Before (L1228-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1228-L1229)

```diff
-           for (const [IF, KF] of zF.M) !KF.gl.isContextLost() && KF.gl.isProgram(IF) && (cF++, Kc(KF.gl, IF, KF), null !== KF.terrain && FF++);
-           VF(`programs: ${cF} live of ${zF.M.length} linked, ${FF} packed terrain; CPU page copies ${Math.round(zF.I.shadowBytes/1048576)} MiB (${zF.I.uncopied} over budget)`)
+           for (const [qs, Ps] of Os.Q) !Ps.gl.isContextLost() && Ps.gl.isProgram(qs) && (Ms++, YM(Ps.gl, qs, Ps), null !== Ps.terrain && ss++);
+           Gs(`programs: ${Ms} live of ${Os.Q.length} linked, ${ss} packed terrain; CPU page copies ${Math.round(Os.N.shadowBytes/1048576)} MiB (${Os.N.uncopied} over budget)`)
```

#### 225. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1242` → after: `L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1242) · [Before (L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1242)

```diff
-                 Jc = null, VF(`WebGPU draw ranges (${FF}): ${cF.length} terrain draws recorded in a second (first ${OF.f}; bundles replay without new ones)`);
+                 tM = null, Gs(`WebGPU draw ranges (${ss}): ${Ms.length} terrain draws recorded in a second (first ${Rs.g}; bundles replay without new ones)`);
```

#### 226. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1248` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1248) · [Before (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1248)

```diff
-             if (await (0, ic.i)(Tc, "slotCheck", ["1"], xc, ac), "1" === Tc.slotCheck) return void VF(`slot check: no answer in ${xc} ms (only the storage fetch has one; a later answer logs on its own)`);
+             if (await (0, FM.f)(LM, "slotCheck", ["1"], nM, IM), "1" === LM.slotCheck) return void Gs(`slot check: no answer in ${nM} ms (only the storage fetch has one; a later answer logs on its own)`);
```

#### 227. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1251` → after: `L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1251) · [Before (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1251)

```diff
-         VF(`check (${FF}) done: bloxdDebug.save() downloads it all`)
+         Gs(`check (${ss}) done: bloxdDebug.save() downloads it all`)
```

#### 228. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1253` → after: `L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1253) · [Before (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1253)

```diff
-         VF(`check (${FF}) failed: ${String(cF)}`)
+         Gs(`check (${ss}) failed: ${String(Ms)}`)
```

#### 229. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1297-L1298` → after: `L1297-L1298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1297-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1297-L1298) · [Before (L1297-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1297-L1298)

```diff
-       const sF = "webgpu" === qc ? [`terrain ${FF(cF.draws)} draws ${FF(cF.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((FF => IF[FF].draws > 0)).map((cF => `${cF} ${FF(IF[cF].draws)} draws ${FF(IF[cF].faces)} faces a frame`));
-       VF(`${yc} frames: ${sF.join(", ")||"no draws"}; uploaded ${Math.round(KF.buffer/1024)} KiB to buffers, ${Math.round(KF.texture/1024)} KiB to data textures`), yc = 0
+       const as = "webgpu" === kM ? [`terrain ${ss(Ms.draws)} draws ${ss(Ms.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((ss => qs[ss].draws > 0)).map((Ms => `${Ms} ${ss(qs[Ms].draws)} draws ${ss(qs[Ms].faces)} faces a frame`));
+       Gs(`${AM} frames: ${as.join(", ")||"no draws"}; uploaded ${Math.round(Ps.buffer/1024)} KiB to buffers, ${Math.round(Ps.texture/1024)} KiB to data textures`), AM = 0
```

#### 230. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1303-L1305` → after: `L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1303) · [Before (L1303-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1303-L1305)

```diff
-       A: () => BF,
-       B: () => uF,
-       E: () => YF,
+       D: () => is,
```

#### 231. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1307-L1310` → after: `L1305-L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1305-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1305-L1308) · [Before (L1307-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1307-L1310)

```diff
-       I: () => RF,
-       L: () => MF,
-       M: () => SF,
-       O: () => AF,
+       J: () => Bs,
+       K: () => Zs,
+       N: () => Us,
+       P: () => Es,
```

#### 232. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1312-L1313` → after: `L1310-L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1310-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1310-L1313) · [Before (L1312-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1312-L1313)

```diff
-       S: () => VF,
-       d: () => bF,
+       T: () => Ys,
+       V: () => Ds,
+       X: () => Gs,
+       b: () => vs,
```

#### 233. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1316-L1317` → after: `L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1316) · [Before (L1316-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1316-L1317)

```diff
-       i: () => KF,
-       l: () => zF,
+       j: () => Ps,
```

#### 234. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1319` → after: `L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1318) · [Before (L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1319)

```diff
-       r: () => GF,
+       p: () => gs,
```

#### 235. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1321-L1322` → after: `L1320-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1320-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1320-L1322) · [Before (L1321-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1321-L1322)

```diff
-       w: () => sF,
-       x: () => QF
+       u: () => ds,
+       w: () => as,
+       z: () => os
```

#### 236. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1404` → after: `L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1404) · [Before (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1404)

```diff
-       sF = "_vs2fs_location0";
+       as = "_vs2fs_location0";
```

#### 237. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1407` → after: `L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1407) · [Before (L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1407)

```diff
-       return FF.replace(`\nvec3 ${sF} = vec3(0);\n`, `\nout vec3 ${sF};\n`)
+       return ss.replace(`\nvec3 ${as} = vec3(0);\n`, `\nout vec3 ${as};\n`)
```

#### 238. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1422` → after: `L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1422) · [Before (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1422)

```diff
-       return null === FF.name ? `#${FF.id}` : `#${FF.id} ${FF.name}`
+       return null === ss.name ? `#${ss.id}` : `#${ss.id} ${ss.name}`
```

#### 239. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1443` → after: `L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1443) · [Before (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1443)

```diff
-   6359: (FF, cF, IF) => {
+   6361: (ss, Ms, qs) => {
```

#### 240. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1445-L1446` → after: `L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1445) · [Before (L1445-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1445-L1446)

```diff
-       d: () => sF,
-       f: () => AF,
+       d: () => as,
```

#### 241. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1448` → after: `L1447-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1447-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1447-L1448) · [Before (L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1448)

```diff
-       i: () => iF
+       j: () => bs,
+       l: () => gs
```

#### 242. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1450-L1451` → after: `L1450-L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1450-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1450-L1451) · [Before (L1450-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1450-L1451)

```diff
-     var KF = IF(6362);
-     const sF = 20,
+     var Ps = qs(6364);
+     const as = 20,
```

#### 243. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1457-L1460` → after: `L1457-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1457-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1457-L1460) · [Before (L1457-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1457-L1460)

```diff
-       const sF = FF[cF];
-       if ("function" === typeof sF) {
-         const AF = IF(sF);
-         FF[cF] = AF, (0, KF.v)(AF, sF)
+       const as = ss[Ms];
+       if ("function" === typeof as) {
+         const Ys = qs(as);
+         ss[Ms] = Ys, (0, Ps.t)(Ys, as)
```

#### 244. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1464` → after: `L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1464) · [Before (L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1464)

```diff
-   6368: (FF, cF, IF) => {
+   6367: (ss, Ms, qs) => {
```

#### 245. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1467-L1468` → after: `L1467-L1468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1467-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderDebug.js#L1467-L1468) · [Before (L1467-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderDebug.js#L1467-L1468)

```diff
-       const cF = FF.adapter ? `${FF.adapter.vendor}/${FF.adapter.architecture}` : "none";
-       return `backend ${FF.backend}: reason ${FF.reason}, source ${FF.source}, adapter ${cF}`
+       const Ms = ss.adapter ? `${ss.adapter.vendor}/${ss.adapter.architecture}` : "none";
+       return `backend ${ss.backend}: reason ${ss.reason}, source ${ss.source}, adapter ${Ms}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderLite.js` (tjvbl.ddc90569 → 03psyh.04fd175c)

- **File**: `bundles/bloxd.io/chunks/js/renderLite.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070)

#### 1. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L4)

```diff
-   57427: (FF, cF, IF) => {
+   57472: (ss, Ms, qs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L8-L11)

```diff
-     var KF = IF(2727),
-       sF = IF(1032),
-       AF = IF(4615),
-       uF = IF(804),
+     var Ps = qs(2794),
+       as = qs(1048),
+       Ys = qs(4638),
+       bs = qs(821),
```

#### 3. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L13-L20` → after: `L13-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L13-L20) · [Before (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L13-L20)

```diff
-       bF = IF(44278),
-       oF = IF(6506),
-       rF = IF(38960),
-       GF = IF(39086),
-       kF = IF(39046),
-       QF = IF(4290),
-       YF = IF(5839),
-       zF = IF(36275);
+       vs = qs(44381),
+       Fs = qs(6510),
+       zs = qs(38892),
+       Xs = qs(38999),
+       ds = qs(38953),
+       os = qs(4321),
+       Bs = qs(5861),
+       Os = qs(36278);
```

#### 4. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L31)

```diff
-         return void 0 === FF || FF === this.noted || cF - this.atMs < IF ? null : (this.noted = FF, this.lines++, this.atMs = cF, `${this.label}: ${FF}`)
+         return void 0 === ss || ss === this.noted || Ms - this.atMs < qs ? null : (this.noted = ss, this.lines++, this.atMs = Ms, `${this.label}: ${ss}`)
```

#### 5. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L40-L41) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L40-L41)

```diff
-         const [cF, ...IF] = FF.split("\n"), KF = Number(cF), sF = KF - this.linkLinesLogged, AF = IF.slice(Math.max(0, -sF));
-         return this.linkLinesLogged = KF + IF.length, sF > 0 ? [`gl link lines: ${sF} not logged`, ...AF] : AF
+         const [Ms, ...qs] = ss.split("\n"), Ps = Number(Ms), as = Ps - this.linkLinesLogged, Ys = qs.slice(Math.max(0, -as));
+         return this.linkLinesLogged = Ps + qs.length, as > 0 ? [`gl link lines: ${as} not logged`, ...Ys] : Ys
```

#### 6. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L47-L48` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L47-L48) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L47-L48)

```diff
-             const [IF, KF] = FF.split(":"), sF = null !== (cF = BF.get(IF.slice(-1))) && void 0 !== cF ? cF : "";
-             return `gl link failed: program row ${parseInt(IF)}${sF}, read ${KF} ms after issue`
+             const [qs, Ps] = ss.split(":"), as = null !== (Ms = is.get(qs.slice(-1))) && void 0 !== Ms ? Ms : "";
+             return `gl link failed: program row ${parseInt(qs)}${as}, read ${Ps} ms after issue`
```

#### 7. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L53)

```diff
-         return this.heldLogged || void 0 === FF ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${FF}`)
+         return this.heldLogged || void 0 === ss ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ss}`)
```

#### 8. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L56-L60` → after: `L56-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L56-L60) · [Before (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L56-L60)

```diff
-         const sF = this.links.line(FF, IF);
-         return [sF && `${sF}; tab ${(0,zF.d)(KF)}`, this.programUse.line(cF, IF)].filter((FF => null !== FF))
-       }
-     }
-     var VF = IF(6368);
+         const as = this.links.line(ss, qs);
+         return [as && `${as}; tab ${(0,Os.f)(Ps)}`, this.programUse.line(Ms, qs)].filter((ss => null !== ss))
+       }
+     }
+     var Gs = qs(6367);
```

#### 9. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L97)

```diff
-       return IF >= 10 ? `${Math.round(IF)}` : IF.toFixed(1).replace(/\.0$/, "")
+       return qs >= 10 ? `${Math.round(qs)}` : qs.toFixed(1).replace(/\.0$/, "")
```

#### 10. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L101)

```diff
-       return `${(FF/cF/1024).toFixed(1)} KiB`
+       return `${(ss/Ms/1024).toFixed(1)} KiB`
```

#### 11. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L118-L122` → after: `L118-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L118-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L118-L122) · [Before (L118-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L118-L122)

```diff
-         KF = [`${Math.round(IF)}s: ${FF.drawn} drawn (${(FF.drawn/IF).toFixed(1)}/s), ${FF.paced} paced, ${FF.frames-FF.drawn-FF.paced} skipped`, `gap max ${Math.round(FF.gapMaxMs)} ms, ${FF.longGaps} over 50 ms`, `render cpu ${FF.drawn?(FF.renderUs/FF.drawn/1e3).toFixed(2):"-"}  … [truncated]
-       null !== cF.gpu && KF.push(`gpu ${cF.gpu.timed?(cF.gpu.us/cF.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${cF.gpu.timed} timed`);
-       const sF = cF.census;
-       KF.push(null === sF ? "draws none yet" : `draws ${(0,bF.d)(sF)} (terrain ${sF.terrainOpaque}+${sF.terrainTransparent}, pack ${sF.terrainPack}, meshes ${sF.regular+sF.thin+sF.line+sF.text} (${sF.text} text, ${sF.thin} thin, ${sF.line} line), sky ${sF.earthSky+sF.skyMeshes},  … [truncated]
-       const AF = null !== sF && null !== cF.censusBefore ? function(FF, cF, IF) {
+         Ps = [`${Math.round(qs)}s: ${ss.drawn} drawn (${(ss.drawn/qs).toFixed(1)}/s), ${ss.paced} paced, ${ss.frames-ss.drawn-ss.paced} skipped`, `gap max ${Math.round(ss.gapMaxMs)} ms, ${ss.longGaps} over 50 ms`, `render cpu ${ss.drawn?(ss.renderUs/ss.drawn/1e3).toFixed(2):"-"}  … [truncated]
+       null !== Ms.gpu && Ps.push(`gpu ${Ms.gpu.timed?(Ms.gpu.us/Ms.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${Ms.gpu.timed} timed`);
+       const as = Ms.census;
+       Ps.push(null === as ? "draws none yet" : `draws ${(0,vs.d)(as)} (terrain ${as.terrainOpaque}+${as.terrainTransparent}, pack ${as.terrainPack}, meshes ${as.regular+as.thin+as.line+as.text} (${as.text} text, ${as.thin} thin, ${as.line} line), sky ${as.earthSky+as.skyMeshes},  … [truncated]
+       const Ys = null !== as && null !== Ms.censusBefore ? function(ss, Ms, qs) {
```

#### 12. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L124-L126` → after: `L124-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L124-L126) · [Before (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L124-L126)

```diff
-           sF = KF("glCalls");
-         if (IF <= 0 || 0 === sF || sF >= eF) return null;
-         let AF = sF;
+           as = Ps("glCalls");
+         if (qs <= 0 || 0 === as || as >= cs) return null;
+         let Ys = as;
```

#### 13. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L132)

```diff
-           uF.push(`${bF} ${pF(FF,IF)}${void 0===oF?"":` of ${fF(cF,IF)}`}`)
+           bs.push(`${vs} ${Qs(ss,qs)}${void 0===Fs?"":` of ${Ws(Ms,qs)}`}`)
```

#### 14. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L134-L135` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L134-L135) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L134-L135)

```diff
-         return `gl calls ${pF(sF,IF)} a drawn frame (${uF.join(", ")}, other ${pF(AF,IF)})`
-       }(cF.censusBefore, sF, FF.drawn) : null;
+         return `gl calls ${Qs(as,qs)} a drawn frame (${bs.join(", ")}, other ${Qs(Ys,qs)})`
+       }(Ms.censusBefore, as, ss.drawn) : null;
```

#### 15. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L137-L138` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L137-L138) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L137-L138)

```diff
-       const uF = null === cF.gpuBytesBefore ? "" : ` (${cF.gpuBytes>=cF.gpuBytesBefore?"+":"-"}${RF(Math.abs(cF.gpuBytes-cF.gpuBytesBefore))})`;
-       return KF.push(`gpu mem ${RF(cF.gpuBytes)} MiB${uF}`), KF.push(`pending ${cF.pending}`, "terrain " + (cF.terrainDrawn ? "drawn" : "not drawn yet")), cF.eventsUnlogged > 0 && KF.push(`${cF.eventsUnlogged} events unlogged`), KF.join("; ")
+       const bs = null === Ms.gpuBytesBefore ? "" : ` (${Ms.gpuBytes>=Ms.gpuBytesBefore?"+":"-"}${Us(Math.abs(Ms.gpuBytes-Ms.gpuBytesBefore))})`;
+       return Ps.push(`gpu mem ${Us(Ms.gpuBytes)} MiB${bs}`), Ps.push(`pending ${Ms.pending}`, "terrain " + (Ms.terrainDrawn ? "drawn" : "not drawn yet")), Ms.eventsUnlogged > 0 && Ps.push(`${Ms.eventsUnlogged} events unlogged`), Ps.join("; ")
```

#### 16. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L145)

```diff
-         return this.logged >= 20 || this.seen.has(FF) ? (this.unlogged++, null) : (this.seen.add(FF), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${FF}` : FF)
+         return this.logged >= 20 || this.seen.has(ss) ? (this.unlogged++, null) : (this.seen.add(ss), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${ss}` : ss)
```

#### 17. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L154)

```diff
-       (0, QF.i)("renderlite", FF)
+       (0, os.k)("renderlite", ss)
```

#### 18. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L158)

```diff
-         this.frames = new tF, this.events = new LF, this.programLines = new SF, this.compileSummary = new JF("webgpu compiles"), this.hidden = new zF.b, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, t … [truncated]
+         this.frames = new Zs, this.events = new ps, this.programLines = new ts, this.compileSummary = new Ds("webgpu compiles"), this.hidden = new Os.d, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, t … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L161) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L161)

```diff
-         }, this.mG = () => {
+         }, this.iX = () => {
```

#### 20. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L164)

```diff
-             sF = (0, GF.k)(),
+             as = (0, Xs.k)(),
```

#### 21. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L167)

```diff
-           if (this.logLinks(AF), this.logGrid(), null === IF || IF.isStopped || !0 !== (null === sF || void 0 === sF ? void 0 : sF.isCoreRunning)) return null === (uF = window.bloxdRenderDebug) || void 0 === uF || delete uF.meshMaterials, void this.restartWindow(AF);
+           if (this.logLinks(Ys), this.logGrid(), null === qs || qs.isStopped || !0 !== (null === as || void 0 === as ? void 0 : as.isCoreRunning)) return null === (bs = window.bloxdRenderDebug) || void 0 === bs || delete bs.meshMaterials, void this.restartWindow(Ys);
```

#### 22. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L174-L175` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L174-L175) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L174-L175)

```diff
-           const oF = IF.headerWord(iF.N.GpuTimed),
-             kF = IF.headerWord(iF.N.GpuFrameUs),
+           const Fs = qs.headerWord(gs.E.GpuTimed),
+             ds = qs.headerWord(gs.E.GpuFrameUs),
```

#### 23. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L180)

```diff
-             YF = (0, bF.h)(sF.api),
+             Bs = (0, vs.g)(as.api),
```

#### 24. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L183) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L183)

```diff
-           const BF = null !== (FF = null === (cF = (0, rF.P)((0, KF.B)())) || void 0 === cF ? void 0 : cF.buF()) && void 0 !== FF ? FF : 0;
+           const is = null !== (ss = null === (Ms = (0, zs.R)((0, Ps.F)())) || void 0 === Ms ? void 0 : Ms.kbs()) && void 0 !== ss ? ss : 0;
```

#### 25. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L191-L192` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L191-L192) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L191-L192)

```diff
-             pending: IF.headerWord(iF.N.RenderPending),
-             terrainDrawn: 0 !== (IF.headerWord(iF.N.LoadSteps) & iF.bb.TerrainDrawn),
+             pending: qs.headerWord(gs.E.RenderPending),
+             terrainDrawn: 0 !== (qs.headerWord(gs.E.LoadSteps) & gs.V.TerrainDrawn),
```

#### 26. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L196-L197` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L196-L197) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L196-L197)

```diff
-           void 0 !== (null === JF || void 0 === JF ? void 0 : JF.meshMaterials) && (CF(`mesh materials ${JF.meshMaterials}`), delete JF.meshMaterials), this.gpuBytes = BF, this.windowStart = AF
-         }, this.webGpu = "webgpu" === (null === FF || void 0 === FF ? void 0 : FF.backend), CF(`${(0,VF.d)(FF)}; client ${sF.t.client} (${sF.t.reason})`), setInterval(this.mG, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
+           void 0 !== (null === Ds || void 0 === Ds ? void 0 : Ds.meshMaterials) && (Hs(`mesh materials ${Ds.meshMaterials}`), delete Ds.meshMaterials), this.gpuBytes = is, this.windowStart = Ys
+         }, this.webGpu = "webgpu" === (null === ss || void 0 === ss ? void 0 : ss.backend), Hs(`${(0,Gs.d)(ss)}; client ${as.z.client} (${as.z.reason})`), setInterval(this.iX, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
```

#### 27. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L202` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L202) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L202)

```diff
-         this.session = FF, this.frames.frame(cF, IF, "drawn" === IF ? FF.headerWord(iF.N.RenderUs) : 0)
+         this.session = ss, this.frames.frame(Ms, qs, "drawn" === qs ? ss.headerWord(gs.E.RenderUs) : 0)
```

#### 28. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L207` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L207) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L207)

```diff
-             detail: sF
+             detail: as
```

#### 29. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L211) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L211)

```diff
-           if (KF >= iF.n.RenderDeviceLost && KF <= iF.n.RenderSerialLinks) this.event(`render error ${(0,oF.Yd)(KF)}${null!==(cF=null===(IF=(0,kF.c)(KF,sF))||void 0===IF?void 0:IF.words)&&void 0!==cF?cF:""} (detail ${sF})`)
+           if (Ps >= gs.m.RenderDeviceLost && Ps <= gs.m.RenderSerialLinks) this.event(`render error ${(0,Fs.ze)(Ps)}${null!==(Ms=null===(qs=(0,ds.b)(Ps,as))||void 0===qs?void 0:qs.words)&&void 0!==Ms?Ms:""} (detail ${as})`)
```

#### 30. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L215` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L215) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L215)

```diff
-         this.censusAtStart = null, this.event(`render reload: ${FF?"webgpu":"gl"} ${IF}, losses ${cF}${void 0===KF?"":`: ${KF}`}`)
+         this.censusAtStart = null, this.event(`render reload: ${ss?"webgpu":"gl"} ${qs}, losses ${Ms}${void 0===Ps?"":`: ${Ps}`}`)
```

#### 31. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L219-L220` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L219-L220) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L219-L220)

```diff
-           sF = 3 === (null === KF || void 0 === KF ? void 0 : KF.length) ? `vertex arrays ${KF[0]}, keyed draws peak ${KF[1]} (sweep floor ${KF[2]})` : "vertex arrays unnoted";
-         this.censusAtStart = null, this.event(`gl context lost ${FF?"in game":"at home"}: ${sF}, render distance ${null!==IF&&void 0!==IF?IF:"none"}`)
+           as = 3 === (null === Ps || void 0 === Ps ? void 0 : Ps.length) ? `vertex arrays ${Ps[0]}, keyed draws peak ${Ps[1]} (sweep floor ${Ps[2]})` : "vertex arrays unnoted";
+         this.censusAtStart = null, this.event(`gl context lost ${ss?"in game":"at home"}: ${as}, render distance ${null!==qs&&void 0!==qs?qs:"none"}`)
```

#### 32. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L228-L230` → after: `L228-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L228-L230) · [Before (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L228-L230)

```diff
-         const sF = null !== KF && 0 !== KF.lastError ? `, last error ${(0,oF.Yd)(KF.lastError)} (detail ${KF.lastErrorDetail})` : "",
-           AF = IF instanceof Error ? `${IF.name}: ${IF.message}` : null === IF || void 0 === IF ? "" : String(IF);
-         this.event(`core stopped at ${cF}${sF}${AF&&`: ${AF}`}`)
+         const as = null !== Ps && 0 !== Ps.lastError ? `, last error ${(0,Fs.ze)(Ps.lastError)} (detail ${Ps.lastErrorDetail})` : "",
+           Ys = qs instanceof Error ? `${qs.name}: ${qs.message}` : null === qs || void 0 === qs ? "" : String(qs);
+         this.event(`core stopped at ${Ms}${as}${Ys&&`: ${Ys}`}`)
```

#### 33. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L240)

```diff
-         this.censusAtStart = null === cF || cF.isStopped || !0 !== (null === IF || void 0 === IF ? void 0 : IF.isCoreRunning) ? null : (0, bF.h)(IF.api), null === cF || cF.isStopped ? this.sampled = null : (this.sampled = cF, this.gpuTimed = cF.headerWord(iF.N.GpuTimed), this.gpu … [truncated]
+         this.censusAtStart = null === Ms || Ms.isStopped || !0 !== (null === qs || void 0 === qs ? void 0 : qs.isCoreRunning) ? null : (0, vs.g)(qs.api), null === Ms || Ms.isStopped ? this.sampled = null : (this.sampled = Ms, this.gpuTimed = Ms.headerWord(gs.E.GpuTimed), this.gpu … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L244-L245` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L244-L245) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L244-L245)

```diff
-         for (const sF of this.programLines.failures(null === cF || void 0 === cF ? void 0 : cF.linkFailures)) this.event(sF);
-         for (const sF of this.programLines.linkLines(null === cF || void 0 === cF ? void 0 : cF.linkLines)) CF(sF);
+         for (const as of this.programLines.failures(null === Ms || void 0 === Ms ? void 0 : Ms.linkFailures)) this.event(as);
+         for (const as of this.programLines.linkLines(null === Ms || void 0 === Ms ? void 0 : Ms.linkLines)) Hs(as);
```

#### 35. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L248)

```diff
-         for (const sF of this.programLines.summaryLines(null === cF || void 0 === cF ? void 0 : cF.links, null === cF || void 0 === cF ? void 0 : cF.programUse, FF, this.hidden.totals(FF))) CF(sF);
+         for (const as of this.programLines.summaryLines(null === Ms || void 0 === Ms ? void 0 : Ms.links, null === Ms || void 0 === Ms ? void 0 : Ms.programUse, ss, this.hidden.totals(ss))) Hs(as);
```

#### 36. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L252-L253` → after: `L252-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L252-L253) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L252-L253)

```diff
-           const FF = (0, AF.j)();
-           CF(`prejoin ${cF.prejoin}${null===FF?"":`; ${FF}`}`)
+           const ss = (0, Ys.l)();
+           Hs(`prejoin ${Ms.prejoin}${null===ss?"":`; ${ss}`}`)
```

#### 37. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L259)

```diff
-         this.gridLogged || void 0 === cF || (this.gridLogged = !0, CF(`gl1 grid ${cF}`))
+         this.gridLogged || void 0 === Ms || (this.gridLogged = !0, Hs(`gl1 grid ${Ms}`))
```

#### 38. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L267-L268` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L267-L268) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L267-L268)

```diff
-           sF = void 0 === (null === IF || void 0 === IF ? void 0 : IF.parallelCompile) ? "" : `; parallel compile ${IF.parallelCompile}`;
-         CF(`renderer gl ${KF?`${KF.vendor} / ${KF.renderer}`:"(not read)"}; terrain fetch ${null!==(FF=null===IF||void 0===IF?void 0:IF.fetch)&&void 0!==FF?FF:"(not noted)"}${sF}`), CF(`renderer caps ${null!==(cF=null===IF||void 0===IF?void 0:IF.caps)&&void 0!==cF?cF:"(not noted) … [truncated]
+           as = void 0 === (null === qs || void 0 === qs ? void 0 : qs.parallelCompile) ? "" : `; parallel compile ${qs.parallelCompile}`;
+         Hs(`renderer gl ${Ps?`${Ps.vendor} / ${Ps.renderer}`:"(not read)"}; terrain fetch ${null!==(ss=null===qs||void 0===qs?void 0:qs.fetch)&&void 0!==ss?ss:"(not noted)"}${as}`), Hs(`renderer caps ${null!==(Ms=null===qs||void 0===qs?void 0:qs.caps)&&void 0!==Ms?Ms:"(not noted) … [truncated]
```

#### 39. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L274) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L274)

```diff
-       return (0, YF.e)(), aF ??= new xF(FF), aF
+       return (0, Bs.d)(), ns ??= new Ks(ss), ns
```

#### 40. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L277)

```diff
-   6368: (FF, cF, IF) => {
+   6367: (ss, Ms, qs) => {
```

#### 41. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L280-L281` → after: `L280-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L280-L281) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L280-L281)

```diff
-       const cF = FF.adapter ? `${FF.adapter.vendor}/${FF.adapter.architecture}` : "none";
-       return `backend ${FF.backend}: reason ${FF.reason}, source ${FF.source}, adapter ${cF}`
+       const Ms = ss.adapter ? `${ss.adapter.vendor}/${ss.adapter.architecture}` : "none";
+       return `backend ${ss.backend}: reason ${ss.reason}, source ${ss.source}, adapter ${Ms}`
```

#### 42. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L287-L289` → after: `L287-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L287-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L287-L289) · [Before (L287-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L287-L289)

```diff
-   36275: (FF, cF, IF) => {
-     function KF(FF) {
-       return `hidden ${FF.changes} changes, ${Math.round(FF.hiddenMs)} ms`
+   36278: (ss, Ms, qs) => {
+     function Ps(ss) {
+       return `hidden ${ss.changes} changes, ${Math.round(ss.hiddenMs)} ms`
```

#### 43. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L292-L293` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L292-L293) · [Before (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L292-L293)

```diff
-       b: () => sF,
-       d: () => KF
+       d: () => as,
+       f: () => Ps
```

#### 44. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L295` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L295) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L295)

```diff
-     class sF {
+     class as {
```

#### 45. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L300) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L300)

```diff
-         this.changes++, document.hidden ? this.hiddenSinceMs = FF : this.hiddenSinceMs >= 0 && (this.hiddenMs += FF - this.hiddenSinceMs, this.hiddenSinceMs = -1)
+         this.changes++, document.hidden ? this.hiddenSinceMs = ss : this.hiddenSinceMs >= 0 && (this.hiddenMs += ss - this.hiddenSinceMs, this.hiddenSinceMs = -1)
```

#### 46. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L310)

```diff
-   44278: (FF, cF, IF) => {
+   44381: (ss, Ms, qs) => {
```

#### 47. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L313-L314` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L313-L314) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L313-L314)

```diff
-       h: () => AF,
-       l: () => iF
+       g: () => Ys,
+       j: () => gs
```

#### 48. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L316-L321` → after: `L316-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L316-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L316-L321) · [Before (L316-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L316-L321)

```diff
-     var KF = IF(44027),
-       sF = IF(39086);
- 
-     function AF(FF) {
-       if (FF.queries.drawCensus() < KF.Eb.BYTES) return null;
-       const cF = FF.memoryData(FF.scratch(), KF.Eb.BYTES, 4, "the draw census");
+     var Ps = qs(44116),
+       as = qs(38999);
+ 
+     function Ys(ss) {
+       if (ss.queries.drawCensus() < Ps.wb.BYTES) return null;
+       const Ms = ss.memoryData(ss.scratch(), Ps.wb.BYTES, 4, "the draw census");
```

#### 49. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L323-L348` → after: `L323-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L323-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L323-L348) · [Before (L323-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L323-L348)

```diff
-         terrainOpaque: KF.Eb.terrainOpaque(cF, 0),
-         terrainTransparent: KF.Eb.terrainTransparent(cF, 0),
-         terrainPack: KF.Eb.terrainPack(cF, 0),
-         earthSky: KF.Eb.earthSky(cF, 0),
-         skyMeshes: KF.Eb.skyMeshes(cF, 0),
-         regular: KF.Eb.regular(cF, 0),
-         thin: KF.Eb.thin(cF, 0),
-         line: KF.Eb.line(cF, 0),
-         text: KF.Eb.text(cF, 0),
-         particles: KF.Eb.particles(cF, 0),
-         terrainParts: KF.Eb.terrainParts(cF, 0),
-         terrainCompiling: KF.Eb.terrainCompiling(cF, 0),
-         ringCopiesMax: KF.Eb.ringCopiesMax(cF, 0),
-         ringBusyWrites: KF.Eb.ringBusyWrites(cF, 0),
-         glCalls: KF.Eb.glCalls(cF, 0),
-         glDraws: KF.Eb.glDraws(cF, 0),
- ... (10 more removed lines; see GitHub link above)
+         terrainOpaque: Ps.wb.terrainOpaque(Ms, 0),
+         terrainTransparent: Ps.wb.terrainTransparent(Ms, 0),
+         terrainPack: Ps.wb.terrainPack(Ms, 0),
+         earthSky: Ps.wb.earthSky(Ms, 0),
+         skyMeshes: Ps.wb.skyMeshes(Ms, 0),
+         regular: Ps.wb.regular(Ms, 0),
+         thin: Ps.wb.thin(Ms, 0),
+         line: Ps.wb.line(Ms, 0),
+         text: Ps.wb.text(Ms, 0),
+         particles: Ps.wb.particles(Ms, 0),
+         terrainParts: Ps.wb.terrainParts(Ms, 0),
+         terrainCompiling: Ps.wb.terrainCompiling(Ms, 0),
+         ringCopiesMax: Ps.wb.ringCopiesMax(Ms, 0),
+         ringBusyWrites: Ps.wb.ringBusyWrites(Ms, 0),
+         glCalls: Ps.wb.glCalls(Ms, 0),
+         glDraws: Ps.wb.glDraws(Ms, 0),
+ ... (10 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L357` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L357) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L357)

```diff
-         skyMeshes: sF,
+         skyMeshes: as,
```

#### 51. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L364)

```diff
-       return cF + IF + KF + sF + AF + uF + iF + bF + oF
+       return Ms + qs + Ps + as + Ys + bs + gs + vs + Fs
```

#### 52. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L368` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L368) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L368)

```diff
-       const FF = (0, sF.k)();
+       const ss = (0, as.k)();
```

#### 53. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L375) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L375)

```diff
-           terrainPack: sF,
+           terrainPack: as,
```

#### 54. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L386` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L386) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L386)

```diff
-           value: `${uF(cF)}`
+           value: `${bs(Ms)}`
```

#### 55. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L389` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L389) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L389)

```diff
-           value: `${IF} opaque / ${KF} transparent (${sF} shader pack)`
+           value: `${qs} opaque / ${Ps} transparent (${as} shader pack)`
```

#### 56. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L392` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L392) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L392)

```diff
-           value: `${oF} / ${rF}`
+           value: `${Fs} / ${zs}`
```

#### 57. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L395` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L395) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L395)

```diff
-           value: `${kF} / ${GF}`
+           value: `${ds} / ${Xs}`
```

#### 58. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderLite.js#L398) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderLite.js#L398)

```diff
-           value: `${iF+bF} / ${QF}`
+           value: `${gs+vs} / ${os}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderProbe.js` (tjvbl.ddc90569 → 03psyh.04fd175c)

- **File**: `bundles/bloxd.io/chunks/js/renderProbe.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff)

#### 1. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderProbe.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderProbe.js#L4)

```diff
-   57440: (FF, cF, IF) => {
+   57494: (ss, Ms, qs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11)

```diff
-     var KF = IF(750),
-       sF = IF(5672),
-       AF = IF(4290),
-       uF = IF(5839);
+     var Ps = qs(774),
+       as = qs(5700),
+       Ys = qs(4321),
+       bs = qs(5861);
```

#### 3. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderProbe.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderProbe.js#L23-L24)

```diff
-       var sF, AF;
-       return `${FF}; ${IF?`os ${IF.os}, gpu ${null!==(sF=IF.gpuFamily)&&void 0!==sF?sF:"unknown"} ${null!==(AF=IF.gpuModel)&&void 0!==AF?AF:"unknown"}`:"device unknown"}, version ${KF.e}; ${cF}`
+       var as, Ys;
+       return `${ss}; ${qs?`os ${qs.os}, gpu ${null!==(as=qs.gpuFamily)&&void 0!==as?as:"unknown"} ${null!==(Ys=qs.gpuModel)&&void 0!==Ys?Ys:"unknown"}`:"device unknown"}, version ${Ps.b}; ${Ms}`
```

#### 4. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderProbe.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderProbe.js#L29)

```diff
-       const IF = null !== (cF = null === FF || void 0 === FF ? void 0 : FF.backend) && void 0 !== cF ? cF : "none";
+       const qs = null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.backend) && void 0 !== Ms ? Ms : "none";
```

#### 5. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderProbe.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderProbe.js#L31)

```diff
-         const FF = (0, uF.e)();
+         const ss = (0, bs.d)();
```

#### 6. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderProbe.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderProbe.js#L36)

```diff
-         return void(0, AF.i)("renderprobe", `decode and particle probes not run: the renderer is ${IF}, and they read WebGL2's draws`)
+         return void(0, Ys.k)("renderprobe", `decode and particle probes not run: the renderer is ${qs}, and they read WebGL2's draws`)
```

#### 7. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderProbe.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderProbe.js#L38)

```diff
-       const KF = (0, uF.e)();
+       const Ps = (0, bs.d)();
```

#### 8. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L43-L44` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/renderProbe.js#L43-L44) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/renderProbe.js#L43-L44)

```diff
-         of oF)(0, uF.i)(KF, GF, ["1", "pending"], bF, iF).then((FF => {
-         void 0 !== FF && (0, AF.i)("renderprobe", rF(kF, FF, (0, sF.e)(!1)))
+         of Fs)(0, bs.f)(Ps, Xs, ["1", "pending"], vs, gs).then((ss => {
+         void 0 !== ss && (0, Ys.k)("renderprobe", zs(ds, ss, (0, as.d)(!1)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (tjvbl.ddc90569 → 03psyh.04fd175c)

- **File**: `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9)

#### 1. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4)

```diff
-   41696: (FF, cF, IF) => {
+   41765: (ss, Ms, qs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11)

```diff
-     var KF = IF(736),
-       sF = IF(3339),
-       AF = IF(41699);
+     var Ps = qs(763),
+       as = qs(3373),
+       Ys = qs(41770);
```

#### 3. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L14)

```diff
-       if (FF.metaInfo === KF.c || "Iron Guardian" === FF.type || "Gold Guardian" === FF.type) return !0;
+       if (ss.metaInfo === Ps.d || "Iron Guardian" === ss.type || "Gold Guardian" === ss.type) return !0;
```

#### 4. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20)

```diff
-         const KF = (0, sF.i)(FF);
+         const Ps = (0, as.e)(ss);
```

#### 5. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L24)

```diff
-     }(0, AF.f)("skyblock", ((FF, cF) => {
+     }(0, Ys.h)("skyblock", ((ss, Ms) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/scrollDebug.js` (tjvbl.ddc90569 → 03psyh.04fd175c)

- **File**: `bundles/bloxd.io/chunks/js/scrollDebug.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d)

#### 1. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/scrollDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/scrollDebug.js#L4)

```diff
-   6371: (FF, cF, IF) => {
+   6375: (ss, Ms, qs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L16-L17` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17)

```diff
-     var KF = IF(26),
-       sF = IF(4290);
+     var Ps = qs(25),
+       as = qs(4321);
```

#### 3. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/scrollDebug.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/scrollDebug.js#L59)

```diff
-       return `${oF[FF]} ${cF}`
+       return `${Fs[ss]} ${Ms}`
```

#### 4. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L67-L71` → after: `L67-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/scrollDebug.js#L67-L71) · [Before (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/scrollDebug.js#L67-L71)

```diff
-       return rF.flatMap((sF => {
-         const AF = FF[sF] !== cF[sF],
-           uF = IF[sF] < Math.min(FF[sF], cF[sF]) || KF[sF] > Math.max(FF[sF], cF[sF]);
-         if (!AF && !uF && !GF.has(sF)) return [];
-         return [YF(sF, `${AF?`${FF[sF]} -> ${cF[sF]}`:String(cF[sF])}${uF?` (via ${IF[sF]}..${KF[sF]})`:""}`)]
+       return zs.flatMap((as => {
+         const Ys = ss[as] !== Ms[as],
+           bs = qs[as] < Math.min(ss[as], Ms[as]) || Ps[as] > Math.max(ss[as], Ms[as]);
+         if (!Ys && !bs && !Xs.has(as)) return [];
+         return [Bs(as, `${Ys?`${ss[as]} -> ${Ms[as]}`:String(Ms[as])}${bs?` (via ${qs[as]}..${Ps[as]})`:""}`)]
```

#### 5. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L81-L82` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82)

```diff
-       const IF = (null !== (cF = FF.getAttribute("class")) && void 0 !== cF ? cF : "").trim().replace(/\s+/g, ".").slice(0, 40);
-       return `${FF.tagName.toLowerCase()}${IF?`.${IF}`:""}`
+       const qs = (null !== (Ms = ss.getAttribute("class")) && void 0 !== Ms ? Ms : "").trim().replace(/\s+/g, ".").slice(0, 40);
+       return `${ss.tagName.toLowerCase()}${qs?`.${qs}`:""}`
```

#### 6. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/scrollDebug.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/scrollDebug.js#L89)

```diff
-         "auto" !== FF && IF.push(`${FF} on ${SF(KF)}`)
+         "auto" !== ss && qs.push(`${ss} on ${ts(Ps)}`)
```

#### 7. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/scrollDebug.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/scrollDebug.js#L91)

```diff
-       return `${SF(FF)} touch-action ${cF(FF)}${IF.length>0?` (${IF.join(", ")})`:""}`
+       return `${ts(ss)} touch-action ${Ms(ss)}${qs.length>0?` (${qs.join(", ")})`:""}`
```

#### 8. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/scrollDebug.js#L103) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/scrollDebug.js#L103)

```diff
-               innerScrolled: sF,
+               innerScrolled: as,
```

#### 9. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/scrollDebug.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/scrollDebug.js#L110)

```diff
-           if (this.lines === iF) return this.capped = !0, void this.deps.log(`further changes unlogged: ${iF} lines logged`);
+           if (this.lines === gs) return this.capped = !0, void this.deps.log(`further changes unlogged: ${gs} lines logged`);
```

#### 10. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L112-L115` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115) · [Before (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115)

```diff
-           const zF = null === bF ? "no touch yet" : `touch on ${bF.text}, ${Math.round(this.burstStartMs-bF.atMs)} ms before`,
-             VF = null === sF ? "" : `; inner scroll ${SF(sF)} scrollTop ${kF(sF.scrollTop,1)}`;
-           this.deps.log(`moved over ${Math.round(FF-this.burstStartMs)} ms; ${zF}${VF}: ${BF(KF,IF,oF,GF)}`)
-         }, this.last = FF.read(), this.low = this.last, this.high = this.last, FF.log(`start: ${zF(this.last)}`)
+           const Os = null === vs ? "no touch yet" : `touch on ${vs.text}, ${Math.round(this.burstStartMs-vs.atMs)} ms before`,
+             Gs = null === as ? "" : `; inner scroll ${ts(as)} scrollTop ${ds(as.scrollTop,1)}`;
+           this.deps.log(`moved over ${Math.round(ss-this.burstStartMs)} ms; ${Os}${Gs}: ${is(Ps,qs,Fs,Xs)}`)
+         }, this.last = ss.read(), this.low = this.last, this.high = this.last, ss.log(`start: ${Os(this.last)}`)
```

#### 11. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/scrollDebug.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/scrollDebug.js#L125)

```diff
-         this.low = JF(this.low, KF, Math.min), this.high = JF(this.high, KF, Math.max), this.innerScrolled = null !== FF && void 0 !== FF ? FF : this.innerScrolled
+         this.low = Ds(this.low, Ps, Math.min), this.high = Ds(this.high, Ps, Math.max), this.innerScrolled = null !== ss && void 0 !== ss ? ss : this.innerScrolled
```

#### 12. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/scrollDebug.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/scrollDebug.js#L133)

```diff
-         inGame: () => "inGame" === KF.c.get("gameState"),
+         inGame: () => "inGame" === Ps.d.get("gameState"),
```

#### 13. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/scrollDebug.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/scrollDebug.js#L136)

```diff
-           (0, sF.i)("scroll", FF)
+           (0, as.k)("scroll", ss)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (tjvbl.ddc90569 → 03psyh.04fd175c)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (196 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4)

```diff
-   42992: (FF, cF, IF) => {
+   43053: (ss, Ms, qs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L8-L10)

```diff
-     var KF = IF(4374),
-       sF = IF(43001),
-       AF = IF(42981);
+     var Ps = qs(4394),
+       as = qs(43060),
+       Ys = qs(43044);
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L44-L45` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L44-L45) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L44-L45)

```diff
-       let IF = BF(`?${cF}`).slice(1);
-       return IF === cF && (IF = zF(cF)), IF === cF ? FF : encodeURIComponent(IF)
+       let qs = is(`?${Ms}`).slice(1);
+       return qs === Ms && (qs = Os(Ms)), qs === Ms ? ss : encodeURIComponent(qs)
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L50-L53` → after: `L50-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L50-L53) · [Before (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L50-L53)

```diff
-         var sF;
-         const AF = (null !== (sF = YF(IF)) && void 0 !== sF ? sF : IF).toLowerCase();
-         if (iF.has(AF)) return `${cF}${IF}=${oF}`;
-         if (bF.has(AF) && "" !== KF) return `${cF}${IF}=<masked>`;
+         var as;
+         const Ys = (null !== (as = Bs(qs)) && void 0 !== as ? as : qs).toLowerCase();
+         if (gs.has(Ys)) return `${Ms}${qs}=${Fs}`;
+         if (vs.has(Ys) && "" !== Ps) return `${Ms}${qs}=<masked>`;
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L55-L56` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L55-L56) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L55-L56)

```diff
-         return uF === KF ? FF : `${cF}${IF}=${uF}`
-       })).replace(GF, `$1${oF}`) : FF
+         return bs === Ps ? ss : `${Ms}${qs}=${bs}`
+       })).replace(Xs, `$1${Fs}`) : ss
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L65)

```diff
-       return QF.test(FF) ? oF : BF(FF)
+       return os.test(ss) ? Fs : is(ss)
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L89)

```diff
-               IF && "object" === typeof IF && (cF.type === KF.e.Plugin && "string" === typeof FF.plugin && FF.plugin.includes("console") ? RF(IF) : tF(IF))
+               qs && "object" === typeof qs && (Ms.type === Ps.b.Plugin && "string" === typeof ss.plugin && ss.plugin.includes("console") ? Us(qs) : Zs(qs))
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L102` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L102) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L102)

```diff
-       return "style" === KF ? cF.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : DF.has(KF) && "A" !== IF.tagName ? SF(FF, cF) : fF.has(KF) || MF.has(KF) || KF.startsWith("data-pad-") && !eF.has(KF) ? cF : cF.replace(/\S/g, "*")
+       return "style" === Ps ? Ms.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Ss.has(Ps) && "A" !== qs.tagName ? ts(ss, Ms) : Ws.has(Ps) || Es.has(Ps) || Ps.startsWith("data-pad-") && !cs.has(Ps) ? Ms : Ms.replace(/\S/g, "*")
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L113-L114` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L113-L114) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L113-L114)

```diff
-       const [IF = "", ...KF] = cF.pathname.split("/").slice(1), sF = `/${IF}${KF.some((FF=>""!==FF))?"/*":""}`;
-       return FF.startsWith("/") ? sF : `${cF.origin}${sF}`
+       const [qs = "", ...Ps] = Ms.pathname.split("/").slice(1), as = `/${qs}${Ps.some((ss=>""!==ss))?"/*":""}`;
+       return ss.startsWith("/") ? as : `${Ms.origin}${as}`
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L129)

```diff
-       }(FF.properties.$snapshot_data), qF(FF.properties), "$screen" === FF.event && String(FF.properties.$screen_name).startsWith("custom: ") && (FF.properties.$screen_name = `custom: ${String(FF.properties.game_analytics_id)}`), qF(FF.properties.$set), qF(FF.properties.$set_once … [truncated]
+       }(ss.properties.$snapshot_data), Is(ss.properties), "$screen" === ss.event && String(ss.properties.$screen_name).startsWith("custom: ") && (ss.properties.$screen_name = `custom: ${String(ss.properties.game_analytics_id)}`), Is(ss.properties.$set), Is(ss.properties.$set_once … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L131)

```diff
-     const TF = KF.k.map((FF => `.${FF}`)).join(", "),
+     const xs = Ps.e.map((ss => `.${ss}`)).join(", "),
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L136)

```diff
-       return null !== cF && void 0 !== cF && cF.closest(TF) ? FF : FF.replace(/\S/g, "*")
+       return null !== Ms && void 0 !== Ms && Ms.closest(xs) ? ss : ss.replace(/\S/g, "*")
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L146)

```diff
-             maskTextFn: FF.showsChat ? yF : null,
+             maskTextFn: ss.showsChat ? ls : null,
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L152-L153` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L152-L153) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L152-L153)

```diff
-             blockSelector: [...dF, (cF = FF.ownOrigins, `img[src^="http"]${cF.map((FF=>`:not([src^="${FF}/"])`)).join("")}`)].join(", "),
-             maskTextSelector: FF.showsChat ? XF : `${XF}, ${TF}`,
+             blockSelector: [...Ls, (Ms = ss.ownOrigins, `img[src^="http"]${Ms.map((ss=>`:not([src^="${ss}/"])`)).join("")}`)].join(", "),
+             maskTextSelector: ss.showsChat ? Ts : `${Ts}, ${xs}`,
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L200-L201` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L200-L201) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L200-L201)

```diff
-             } catch (sF) {
-               console.error("Session replay couldn't take a page recording batch.", sF)
+             } catch (as) {
+               console.error("Session replay couldn't take a page recording batch.", as)
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L229-L230` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L229-L230) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L229-L230)

```diff
-     var OF = IF(750),
-       UF = IF(810);
+     var Rs = qs(774),
+       ys = qs(830);
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L255) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L255)

```diff
-         panel_entry_reason: null !== (cF = IF.recording_reason) && void 0 !== cF ? cF : "unknown",
+         panel_entry_reason: null !== (Ms = qs.recording_reason) && void 0 !== Ms ? Ms : "unknown",
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L273)

```diff
-       for (const [KF, sF] of Object.entries(cF)) IF[`${FF}${KF}`] = sF;
+       for (const [Ps, as] of Object.entries(Ms)) qs[`${ss}${Ps}`] = as;
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L276-L277` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L276-L277) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L276-L277)

```diff
-     var jF = IF(1048),
-       NF = IF(6086);
+     var us = qs(1072),
+       Vs = qs(6087);
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L285)

```diff
-         var KF, sF;
+         var Ps, as;
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L289)

```diff
-           suppressed: null !== (KF = null === (sF = IF) || void 0 === sF ? void 0 : sF.suppressed) && void 0 !== KF ? KF : 0
+           suppressed: null !== (Ps = null === (as = qs) || void 0 === as ? void 0 : as.suppressed) && void 0 !== Ps ? Ps : 0
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L300-L301` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L300-L301) · [Before (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L300-L301)

```diff
-             const sF = (cF - KF.startMs) / this.options.windowMs;
-             IF !== FF && sF >= (0 === KF.suppressed ? 1 : 10) && this.buckets.delete(IF)
+             const as = (Ms - Ps.startMs) / this.options.windowMs;
+             qs !== ss && as >= (0 === Ps.suppressed ? 1 : 10) && this.buckets.delete(qs)
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L309)

```diff
-       return KF.pathname = `${KF.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(cF)}`, KF.searchParams.set("timestamp", String(Math.round(IF - 5e3))), KF.toString()
+       return Ps.pathname = `${Ps.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(Ms)}`, Ps.searchParams.set("timestamp", String(Math.round(qs - 5e3))), Ps.toString()
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L321)

```diff
-         var sF;
+         var as;
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L324)

```diff
-           error_fingerprint: null !== (sF = cF.fingerprint) && void 0 !== sF ? sF : null,
+           error_fingerprint: null !== (as = Ms.fingerprint) && void 0 !== as ? as : null,
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L370` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L370) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L370)

```diff
-           this.unboundKeyPresses.set(IF, (null !== (cF = this.unboundKeyPresses.get(IF)) && void 0 !== cF ? cF : 0) + KF)
+           this.unboundKeyPresses.set(qs, (null !== (Ms = this.unboundKeyPresses.get(qs)) && void 0 !== Ms ? Ms : 0) + Ps)
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L378` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L378) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L378)

```diff
-             first_game: null !== (FF = this.gamesJoined[0]) && void 0 !== FF ? FF : "",
+             first_game: null !== (ss = this.gamesJoined[0]) && void 0 !== ss ? ss : "",
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L397` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L397) · [Before (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L397)

```diff
-         for (const [KF, sF] of this.unboundKeyPresses) FF += sF, (sF > IF || sF === IF && KF < cF) && (cF = KF, IF = sF);
+         for (const [Ps, as] of this.unboundKeyPresses) ss += as, (as > qs || as === qs && Ps < Ms) && (Ms = Ps, qs = as);
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L412-L413` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L412-L413) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L412-L413)

```diff
-         const IF = null !== (cF = this.firstGame.leftAtMs) && void 0 !== cF ? cF : FF;
-         return null !== IF && IF - this.firstGame.joinedAtMs < KF.r
+         const qs = null !== (Ms = this.firstGame.leftAtMs) && void 0 !== Ms ? Ms : ss;
+         return null !== qs && qs - this.firstGame.joinedAtMs < Ps.o
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L416-L417` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L416-L417) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L416-L417)

```diff
-     var Fc = IF(432),
-       cc = IF(766),
+     var qM = qs(422),
+       PM = qs(785),
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L419-L433` → after: `L419-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L419-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L419-L433) · [Before (L419-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L419-L433)

```diff
-       Kc = IF(1277),
-       sc = IF(759),
-       Ac = IF(4401),
-       uc = IF(26),
-       ic = IF(2300),
-       bc = IF(34),
-       oc = IF(1582),
-       rc = IF(1509),
-       Gc = IF(1760),
-       kc = IF(2648),
-       Qc = IF(1905),
-       Yc = IF(42965),
-       zc = IF(120),
-       Bc = IF(42959),
-       Jc = IF(1530);
+       YM = qs(1326),
+       bM = qs(782),
+       gM = qs(4417),
+       vM = qs(25),
+       FM = qs(2375),
+       zM = qs(28),
+       XM = qs(1654),
+       dM = qs(1576),
+       oM = qs(1839),
+       BM = qs(2721),
+       OM = qs(1985),
+       JM = qs(43036),
+       iM = qs(90),
+       DM = qs(43034),
+       tM = qs(1591);
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L447)

```diff
-             this.captureError("error", FF.message, FF.filename ? `${FF.filename}:${FF.lineno}:${FF.colno}` : null, cF instanceof Error ? cF.name : null, (0, Bc.d)(FF))
+             this.captureError("error", ss.message, ss.filename ? `${ss.filename}:${ss.lineno}:${ss.colno}` : null, Ms instanceof Error ? Ms.name : null, (0, DM.d)(ss))
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L451` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L451) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L451)

```diff
-           })), bc.k.subscribe("unrecoverableError", (FF => {
+           })), zM.l.subscribe("unrecoverableError", (ss => {
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L460)

```diff
-                 var IF, sF;
+                 var qs, as;
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L462)

```diff
-                   uF = !(null !== KF && cF.startTime - KF.endMs < 50) || cF.duration >= 3 * (null !== (IF = null === (sF = KF) || void 0 === sF ? void 0 : sF.durationMs) && void 0 !== IF ? IF : 0);
+                   bs = !(null !== Ps && Ms.startTime - Ps.endMs < 50) || Ms.duration >= 3 * (null !== (qs = null === (as = Ps) || void 0 === as ? void 0 : as.durationMs) && void 0 !== qs ? qs : 0);
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L468` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L468) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L468)

```diff
-                   mainThreadMs: (0, Jc.o)(cF)
+                   mainThreadMs: (0, tM.i)(Ms)
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L481)

```diff
-         const cF = (0, rc.U)().gameRender();
+         const Ms = (0, dM.Z)().gameRender();
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L487` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L487) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L487)

```diff
-         const IF = null !== (FF = cF.contextEvents) && void 0 !== FF ? FF : cF.canvas;
+         const qs = null !== (ss = Ms.contextEvents) && void 0 !== ss ? ss : Ms.canvas;
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L494` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L494) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L494)

```diff
-       captureError(FF, cF, IF, sF, AF) {
+       captureError(ss, Ms, qs, as, Ys) {
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L497) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L497)

```diff
-         const iF = this.errorThrottle.allow(`${FF}:${uF}`, Date.now());
+         const gs = this.errorThrottle.allow(`${ss}:${bs}`, Date.now());
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L500` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L500) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L500)

```diff
-           error_name: sF,
+           error_name: as,
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L502) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L502)

```diff
-         }), this.replay.addReplayMarker(KF.q.error, {
+         }), this.replay.addReplayMarker(Ps.m.error, {
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L514-L517` → after: `L514-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L514-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L514-L517) · [Before (L514-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L514-L517)

```diff
-         (0, Qc.n)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(cF));
-         const sF = this.hitchThrottle.allow("frame_hitch", Date.now());
-         null !== sF && this.replay.capture("frame_hitch", {
-           Eb: Math.round(cF),
+         (0, OM.p)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(Ms));
+         const as = this.hitchThrottle.allow("frame_hitch", Date.now());
+         null !== as && this.replay.capture("frame_hitch", {
+           Rv: Math.round(Ms),
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L520` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L520) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L520)

```diff
-           suppressed_since_last: sF
+           suppressed_since_last: as
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L524-L525` → after: `L524-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L524-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L524-L525) · [Before (L524-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L524-L525)

```diff
-     var Vc = IF(8326),
-       tc = IF(440);
+     var ZM = qs(8214),
+       UM = qs(436);
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L595)

```diff
-           playable: sF,
+           playable: as,
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L598` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L598) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L598)

```diff
-         cF - (null !== IF && void 0 !== IF ? IF : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && KF && sF && AF && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
+         Ms - (null !== qs && void 0 !== qs ? qs : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && Ps && as && Ys && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L612-L613` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L612-L613) · [Before (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L612-L613)

```diff
-     const ec = Vc.g.indexOf("first_input"),
-       Dc = Vc.g.indexOf("first_move"),
+     const SM = ZM.h.indexOf("first_input"),
+       pM = ZM.h.indexOf("first_move"),
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L621` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L621) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L621)

```diff
-         this.replay = FF, this.quitContext = cF, this.deps = IF, this.ladder = new Rc(Vc.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new wF({
+         this.replay = ss, this.quitContext = Ms, this.deps = qs, this.ladder = new QM(ZM.d, "first_move"), this.frustration = void 0, this.frustrationThrottle = new ws({
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L633` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L633) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L633)

```diff
-         this.reachStep("page_loaded"), bc.k.subscribe("sessionReplayStayOpened", (FF => {
+         this.reachStep("page_loaded"), zM.l.subscribe("sessionReplayStayOpened", (ss => {
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L635) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L635)

```diff
-         })), bc.k.subscribe("pointerLockUpdate", (FF => {
+         })), zM.l.subscribe("pointerLockUpdate", (ss => {
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L637` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L637) · [Before (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L637)

```diff
-         })), bc.k.subscribe("localBlockMined", (() => {
+         })), zM.l.subscribe("localBlockMined", (() => {
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L639` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L639) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L639)

```diff
-         })), bc.k.subscribe("blockChangeRefused", (() => {
+         })), zM.l.subscribe("blockChangeRefused", (() => {
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L641` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L641) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L641)

```diff
-         })), bc.k.subscribe("controlsTutorialShown", (FF => {
+         })), zM.l.subscribe("controlsTutorialShown", (ss => {
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L643) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L643)

```diff
-         })), bc.k.subscribe("showShopTouchTutorial", (FF => {
+         })), zM.l.subscribe("showShopTouchTutorial", (ss => {
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L645) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L645)

```diff
-         })), bc.k.subscribe("appManagerUpdated|openInGameMenuName", (FF => {
+         })), zM.l.subscribe("appManagerUpdated|openInGameMenuName", (ss => {
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L647` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L647) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L647)

```diff
-         })), bc.k.subscribe("appManagerUpdated|openEverythingMenuName", (FF => {
+         })), zM.l.subscribe("appManagerUpdated|openEverythingMenuName", (ss => {
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L651` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L651) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L651)

```diff
-         })), null === (FF = (0, Yc.e)()) || void 0 === FF || FF.onUnboundKey((() => {
+         })), null === (ss = (0, JM.c)()) || void 0 === ss || ss.onUnboundKey((() => {
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L661) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L661)

```diff
-         const sF = {
+         const as = {
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L667` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L667) · [Before (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L667)

```diff
-           ladder: new Rc(Vc.g, "first_move"),
+           ladder: new QM(ZM.h, "first_move"),
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L670` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L670) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L670)

```diff
-         return this.currentStay = sF, this.reachStayStep("joined"), FF >= 2 && !KF && this.reachStep("second_game"), sF
+         return this.currentStay = as, this.reachStayStep("joined"), ss >= 2 && !Ps && this.reachStep("second_game"), as
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L690)

```diff
-           lastInputAtMs: Math.max(null !== (FF = this.quitContext.getLastInputAtMs()) && void 0 !== FF ? FF : 0, null !== (cF = null === (IF = this.currentStay) || void 0 === IF ? void 0 : IF.playableAtMs) && void 0 !== cF ? cF : 0),
+           lastInputAtMs: Math.max(null !== (ss = this.quitContext.getLastInputAtMs()) && void 0 !== ss ? ss : 0, null !== (Ms = null === (qs = this.currentStay) || void 0 === qs ? void 0 : qs.playableAtMs) && void 0 !== Ms ? Ms : 0),
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L721) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L721)

```diff
-         const cF = `controls_tutorial_${FF}`;
+         const Ms = `controls_tutorial_${ss}`;
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L730` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L730) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L730)

```diff
-         null !== FF && FF.unboundKeyPresses < Vc.k && (FF.unboundKeyPresses++, this.deps.publishStayProgress({
+         null !== ss && ss.unboundKeyPresses < ZM.j && (ss.unboundKeyPresses++, this.deps.publishStayProgress({
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L750) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L750)

```diff
-           furthest_step: null !== (FF = this.ladder.furthest) && void 0 !== FF ? FF : "",
+           furthest_step: null !== (ss = this.ladder.furthest) && void 0 !== ss ? ss : "",
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L755-L756` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L755-L756) · [Before (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L755-L756)

```diff
-         null !== this.ladder.reach(FF) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(KF.q.step, {
-           step: Vc.b.indexOf(FF)
+         null !== this.ladder.reach(ss) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(Ps.m.step, {
+           step: ZM.d.indexOf(ss)
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L763) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L763)

```diff
-           furthestStep: null !== (IF = cF.ladder.furthest) && void 0 !== IF ? IF : void 0,
+           furthestStep: null !== (qs = Ms.ladder.furthest) && void 0 !== qs ? qs : void 0,
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L789` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L789) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L789)

```diff
-           KF = null !== (FF = null === (cF = this.currentStay) || void 0 === cF ? void 0 : cF.playableAtMs) && void 0 !== FF ? FF : null;
+           Ps = null !== (ss = null === (Ms = this.currentStay) || void 0 === Ms ? void 0 : Ms.playableAtMs) && void 0 !== ss ? ss : null;
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L796-L797` → after: `L796-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L796-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L796-L797) · [Before (L796-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L796-L797)

```diff
-         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(KF.q.frustration, {
-           signal: Vc.c.indexOf(FF)
+         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(Ps.m.frustration, {
+           signal: ZM.g.indexOf(ss)
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L799-L800` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L799-L800) · [Before (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L799-L800)

```diff
-         const sF = this.frustrationThrottle.allow(FF, Date.now());
-         null !== sF && this.replay.capture("frustration_signal", {
+         const as = this.frustrationThrottle.allow(ss, Date.now());
+         null !== as && this.replay.capture("frustration_signal", {
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L804` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L804) · [Before (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L804)

```diff
-           suppressed_since_last: sF
+           suppressed_since_last: as
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L809) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L809)

```diff
-         if (0 === this.moveSubscriptions.length && (null !== (FF = null === (cF = this.currentStay) || void 0 === cF ? void 0 : cF.ladder.furthestStepIndex) && void 0 !== FF ? FF : 1 / 0) < Dc) {
+         if (0 === this.moveSubscriptions.length && (null !== (ss = null === (Ms = this.currentStay) || void 0 === Ms ? void 0 : Ms.ladder.furthestStepIndex) && void 0 !== ss ? ss : 1 / 0) < pM) {
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L813` → after: `L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L813) · [Before (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L813)

```diff
-           this.moveSubscriptions = [bc.k.subscribe("usedKeyboard", FF), bc.k.subscribe("stickMoved", FF)]
+           this.moveSubscriptions = [zM.l.subscribe("usedKeyboard", ss), zM.l.subscribe("stickMoved", ss)]
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L817` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L817) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L817)

```diff
-         for (const FF of this.moveSubscriptions) bc.k.unsubscribe(FF);
+         for (const ss of this.moveSubscriptions) zM.l.unsubscribe(ss);
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L826` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L826) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L826)

```diff
-       return null !== (cF = ac.find((cF => FF.includes(cF)))) && void 0 !== cF ? cF : "none"
+       return null !== (Ms = IM.find((Ms => ss.includes(Ms)))) && void 0 !== Ms ? Ms : "none"
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L879-L880` → after: `L879-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L879-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L879-L880) · [Before (L879-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L879-L880)

```diff
-             const sF = [];
-             return Pc(cF.lastHitchAtMs, FF.nowMs, 15e3) && sF.push("quit_after_hitch"), Pc(cF.lastDeathAtMs, FF.nowMs, 15e3) && sF.push("quit_after_death"), FF.loading ? sF.push("quit_during_load") : "page" !== FF.quitFrom || FF.inGame && !FF.menuOpen || sF.push("quit_in_menu"),  … [truncated]
+             const as = [];
+             return xM(Ms.lastHitchAtMs, ss.nowMs, 15e3) && as.push("quit_after_hitch"), xM(Ms.lastDeathAtMs, ss.nowMs, 15e3) && as.push("quit_after_death"), ss.loading ? as.push("quit_during_load") : "page" !== ss.quitFrom || ss.inGame && !ss.menuOpen || as.push("quit_in_menu"),  … [truncated]
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L884` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L884) · [Before (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L884)

```diff
-             return Pc(cF.lastDeathAtMs, FF, 1e4) || Pc(null !== (IF = cF.lastErrorAtMs) && void 0 !== IF ? IF : null, FF, 1e4)
+             return xM(Ms.lastDeathAtMs, ss, 1e4) || xM(null !== (qs = Ms.lastErrorAtMs) && void 0 !== qs ? qs : null, ss, 1e4)
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L894-L896` → after: `L894-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L894-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L894-L896) · [Before (L894-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L894-L896)

```diff
-         var sF;
-         cF.includes("quit_during_load") && (KF.last_load_step = null !== (sF = this.lastLoadStep) && void 0 !== sF ? sF : "none");
-         null !== FF.gameName && (KF.game_name_with_variation = FF.gameName, KF.game_name = (0, Ic.hc)(FF.gameName));
+         var as;
+         Ms.includes("quit_during_load") && (Ps.last_load_step = null !== (as = this.lastLoadStep) && void 0 !== as ? as : "none");
+         null !== ss.gameName && (Ps.game_name_with_variation = ss.gameName, Ps.game_name = (0, aM.mc)(ss.gameName));
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L934` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L934) · [Before (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L934)

```diff
-         const sF = this.quitContext.quit({
+         const as = this.quitContext.quit({
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L942` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L942) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L942)

```diff
-         this.quitContext.forgetGame(), IF ? this.captureSwitch(sF) : this.startPendingQuit(sF)
+         this.quitContext.forgetGame(), qs ? this.captureSwitch(as) : this.startPendingQuit(as)
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1005` → after: `L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1005) · [Before (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1005)

```diff
-     var Xc = IF(8335);
+     var lM = qs(8226);
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1020-L1021` → after: `L1020-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1020-L1021) · [Before (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1020-L1021)

```diff
-             in_game: "inGame" === uc.c.get("gameState"),
-             menu_open: (0, Qc.n)(),
+             in_game: "inGame" === vM.d.get("gameState"),
+             menu_open: (0, OM.p)(),
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1024` → after: `L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1024) · [Before (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1024)

```diff
-         })), bc.k.subscribe("leaveGame", (() => {
+         })), zM.l.subscribe("leaveGame", (() => {
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1034-L1035` → after: `L1034-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1034-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1034-L1035) · [Before (L1034-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1034-L1035)

```diff
-         const sF = null !== (cF = (0, Xc.l)(FF)) && void 0 !== cF ? cF : FF;
-         this.counts.set(sF, (null !== (IF = this.counts.get(sF)) && void 0 !== IF ? IF : 0) + 1), this.timer ??= setTimeout((() => {
+         const as = null !== (Ms = (0, lM.g)(ss)) && void 0 !== Ms ? Ms : ss;
+         this.counts.set(as, (null !== (qs = this.counts.get(as)) && void 0 !== qs ? qs : 0) + 1), this.timer ??= setTimeout((() => {
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1045` → after: `L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1045) · [Before (L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1045)

```diff
-         const sF = {
+         const as = {
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1053` → after: `L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1053) · [Before (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1053)

```diff
-           game_name: null === this.game ? null : (0, Ic.hc)(this.game),
+           game_name: null === this.game ? null : (0, aM.mc)(this.game),
```
