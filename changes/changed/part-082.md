# Changed — Bundle Modifications Report (Part 082 / 100)

- **Updated at**: `2027-01-01T01:01 JST`
- **Part**: `82 / 100` (**372** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 081](part-081.md) · [Part 083 →](part-083.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderDebug.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/renderDebug.js` (165 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9)

#### 49. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L400` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L389) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L400)

```diff
-         case eD.g.INT_VEC4:
+         case qU.h.INT_VEC4:
```

#### 50. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L409-L413` → after: `L398-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L398-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L398-L402) · [Before (L409-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L409-L413)

```diff
-       const kD = DD.getParameter(eD.g.CURRENT_PROGRAM),
-         TD = DD.getParameter(eD.g.TRANSFORM_FEEDBACK_BINDING),
-         vD = DD.getParameter(eD.g.TRANSFORM_FEEDBACK_BUFFER_BINDING),
-         nD = DD.getParameter(eD.g.COPY_READ_BUFFER_BINDING),
-         sD = DD.isEnabled(eD.g.RASTERIZER_DISCARD),
+       const XU = UU.getParameter(qU.h.CURRENT_PROGRAM),
+         dU = UU.getParameter(qU.h.TRANSFORM_FEEDBACK_BINDING),
+         HU = UU.getParameter(qU.h.TRANSFORM_FEEDBACK_BUFFER_BINDING),
+         sU = UU.getParameter(qU.h.COPY_READ_BUFFER_BINDING),
+         hU = UU.isEnabled(qU.h.RASTERIZER_DISCARD),
```

#### 51. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L416` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L405) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L416)

```diff
-       eD.D.inProbe = !0;
+       qU.G.inProbe = !0;
```

#### 52. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L419` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L408) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L419)

```diff
-         kD !== eD.g.NO_ERROR && MD(`GL error 0x${kD.toString(16)} pending before the decode probe (the renderer's)`), DD.useProgram(ED), DD.bindTransformFeedback(eD.g.TRANSFORM_FEEDBACK, ID), DD.bindBuffer(eD.g.TRANSFORM_FEEDBACK_BUFFER, uD), DD.bufferData(eD.g.TRANSFORM_FEEDBACK … [truncated]
+         XU !== qU.h.NO_ERROR && PU(`GL error 0x${XU.toString(16)} pending before the decode probe (the renderer's)`), UU.useProgram(pU), UU.bindTransformFeedback(qU.h.TRANSFORM_FEEDBACK, DU), UU.bindBuffer(qU.h.TRANSFORM_FEEDBACK_BUFFER, vU), UU.bufferData(qU.h.TRANSFORM_FEEDBACK … [truncated]
```

#### 53. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L421` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L410) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L421)

```diff
-         if (TD !== eD.g.NO_ERROR) return MD(`${mD}: GL error 0x${TD.toString(16)} on the feedback draw`), null;
+         if (dU !== qU.h.NO_ERROR) return PU(`${cU}: GL error 0x${dU.toString(16)} on the feedback draw`), null;
```

#### 54. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L423` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L412) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L423)

```diff
-         return DD.bindBuffer(eD.g.COPY_READ_BUFFER, uD), DD.getBufferSubData(eD.g.COPY_READ_BUFFER, 0, vD), vD
+         return UU.bindBuffer(qU.h.COPY_READ_BUFFER, vU), UU.getBufferSubData(qU.h.COPY_READ_BUFFER, 0, HU), HU
```

#### 55. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L425` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L414) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L425)

```diff
-         sD || DD.disable(eD.g.RASTERIZER_DISCARD), DD.bindTransformFeedback(eD.g.TRANSFORM_FEEDBACK, TD), DD.bindBuffer(eD.g.TRANSFORM_FEEDBACK_BUFFER, vD), DD.bindBuffer(eD.g.COPY_READ_BUFFER, nD), DD.deleteTransformFeedback(ID), DD.deleteBuffer(uD), DD.useProgram(kD), eD.D.inPr … [truncated]
+         hU || UU.disable(qU.h.RASTERIZER_DISCARD), UU.bindTransformFeedback(qU.h.TRANSFORM_FEEDBACK, dU), UU.bindBuffer(qU.h.TRANSFORM_FEEDBACK_BUFFER, HU), UU.bindBuffer(qU.h.COPY_READ_BUFFER, sU), UU.deleteTransformFeedback(DU), UU.deleteBuffer(vU), UU.useProgram(XU), qU.G.inPr … [truncated]
```

#### 56. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L430` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L419) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L430)

```diff
-       const mD = DD.getParameter(eD.g.COPY_READ_BUFFER_BINDING),
+       const cU = UU.getParameter(qU.h.COPY_READ_BUFFER_BINDING),
```

#### 57. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L432` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L421) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L432)

```diff
-       return DD.bindBuffer(eD.g.COPY_READ_BUFFER, ED), DD.getBufferSubData(eD.g.COPY_READ_BUFFER, aD, kD), DD.bindBuffer(eD.g.COPY_READ_BUFFER, mD), kD
+       return UU.bindBuffer(qU.h.COPY_READ_BUFFER, pU), UU.getBufferSubData(qU.h.COPY_READ_BUFFER, aU, XU), UU.bindBuffer(qU.h.COPY_READ_BUFFER, cU), XU
```

#### 58. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L434` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L423) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L434)

```diff
-     const qD = `#version 300 es\nlayout(location = ${eD.v}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
+     const jU = `#version 300 es\nlayout(location = ${qU.y}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
```

#### 59. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L439-L440` → after: `L485-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L485-L486) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L439-L440)

```diff
-       const cD = DD.getProgramParameter(ED, eD.g.ACTIVE_UNIFORMS),
-         mD = DD.getParameter(eD.g.ACTIVE_TEXTURE);
+       const EU = UU.getProgramParameter(pU, qU.h.ACTIVE_UNIFORMS),
+         cU = UU.getParameter(qU.h.ACTIVE_TEXTURE);
```

#### 60. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L444` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L490) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L444)

```diff
-           if ((null === cD || void 0 === cD ? void 0 : cD.type) !== eD.g.UNSIGNED_INT_SAMPLER_2D) continue;
+           if ((null === EU || void 0 === EU ? void 0 : EU.type) !== qU.h.UNSIGNED_INT_SAMPLER_2D) continue;
```

#### 61. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L448-L450` → after: `L494-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L494-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L494-L496) · [Before (L448-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L448-L450)

```diff
-           DD.activeTexture(eD.g.TEXTURE0 + TD);
-           const vD = DD.getParameter(eD.g.TEXTURE_BINDING_2D);
-           if (vD && eD.C.get(vD) === aD) return vD
+           UU.activeTexture(qU.h.TEXTURE0 + dU);
+           const HU = UU.getParameter(qU.h.TEXTURE_BINDING_2D);
+           if (HU && qU.E.get(HU) === aU) return HU
```

#### 62. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L460` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L506) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L460)

```diff
-         TD = DD.getParameter(eD.g.READ_FRAMEBUFFER_BINDING),
+         dU = UU.getParameter(qU.h.READ_FRAMEBUFFER_BINDING),
```

#### 63. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L462` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L508) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L462)

```diff
-       DD.bindFramebuffer(eD.g.READ_FRAMEBUFFER, vD), DD.framebufferTexture2D(eD.g.READ_FRAMEBUFFER, eD.g.COLOR_ATTACHMENT0, eD.g.TEXTURE_2D, ED, 0);
+       UU.bindFramebuffer(qU.h.READ_FRAMEBUFFER, HU), UU.framebufferTexture2D(qU.h.READ_FRAMEBUFFER, qU.h.COLOR_ATTACHMENT0, qU.h.TEXTURE_2D, pU, 0);
```

#### 64. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L469` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L515) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L469)

```diff
-           DD.readPixels(vD, Math.floor(TD / aD), nD, 1, eD.g.RGBA_INTEGER, eD.g.UNSIGNED_INT, kD.subarray(4 * ED, 4 * (ED + nD))), ED += nD
+           UU.readPixels(HU, Math.floor(dU / aU), sU, 1, qU.h.RGBA_INTEGER, qU.h.UNSIGNED_INT, XU.subarray(4 * pU, 4 * (pU + sU))), pU += sU
```

#### 65. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L472` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L518) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L472)

```diff
-         DD.bindFramebuffer(eD.g.READ_FRAMEBUFFER, TD), DD.deleteFramebuffer(vD)
+         UU.bindFramebuffer(qU.h.READ_FRAMEBUFFER, dU), UU.deleteFramebuffer(HU)
```

#### 66. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L480` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L592) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L480)

```diff
-       for (let nD = 0; nD < ED.bytes.length; nD += eD.h) {
+       for (let sU = 0; sU < pU.bytes.length; sU += qU.i) {
```

#### 67. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L482` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L594) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L482)

```diff
-         const DD = Math.min(nD + eD.h, ED.bytes.length);
+         const UU = Math.min(sU + qU.i, pU.bytes.length);
```

#### 68. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L485` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L597) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L485)

```diff
-       const kD = `${DD} ${ED.bytes.length} B cpu ${jD(ED.bytes).toString(16)} gpu ${jD(aD).toString(16)}, ${mD}/${cD} blocks differ${ED.missed?`, ${ED.missed} GPU-side writes uncopied`:""}`;
+       const XU = `${UU} ${pU.bytes.length} B cpu ${TU(pU.bytes).toString(16)} gpu ${TU(aU).toString(16)}, ${cU}/${EU} blocks differ${pU.missed?`, ${pU.missed} GPU-side writes uncopied`:""}`;
```

#### 69. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L490-L501` → after: `L602-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L602-L603) · [Before (L490-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L490-L501)

```diff
-       } = function(DD, ED) {
-         let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
-         const cD = Math.min(DD.length, ED.length);
-         let mD = Math.abs(DD.length - ED.length);
-         const kD = [];
-         for (let TD = 0; TD < cD; TD++) DD[TD] !== ED[TD] && (mD++, kD.length < aD && kD.push(TD));
-         return {
-           count: mD,
-           offsets: kD
-         }
-       }(ED.bytes, aD);
-       return AD([`${kD}: ${TD} bytes differ`, ...vD.map((DD => `  +${DD}: cpu ${VD(ED.bytes,DD)} | gpu ${VD(aD,DD)}`))].join("\n")), `${kD}: ${TD} bytes differ, first at ${vD.join(", ")} (context in the saved file)`
+       } = fU(pU.bytes, aU);
+       return IU([`${XU}: ${dU} bytes differ`, ...HU.map((UU => `  +${UU}: cpu ${WU(pU.bytes,UU)} | gpu ${WU(aU,UU)}`))].join("\n")), `${XU}: ${dU} bytes differ, first at ${HU.join(", ")} (context in the saved file)`
```

#### 70. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L505-L553` → after: `L607-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L607-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L607-L609) · [Before (L505-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L505-L553)

```diff
-       if (0 === DD.vertices.length) return void MD(`decode probe (${DD.reason}): no terrain draw probed (${DD.draws.length} seen)`);
-       const ED = function(DD) {
-           const ED = new Map;
-           for (const cD of DD) {
-             const DD = ED.get(cD.group);
-             DD ? DD.push(cD) : ED.set(cD.group, [cD])
-           }
-           const aD = {
-             vertices: DD.length,
-             mismatches: 0,
-             byDirection: new Array(8).fill(0),
-             byDiagonal: [0, 0],
-             byBand: {},
-             translations: new Map,
-             first: []
-           };
- ... (33 more removed lines; see GitHub link above)
+       if (0 === UU.vertices.length) return void PU(`decode probe (${UU.reason}): no terrain draw probed (${UU.draws.length} seen)`);
+       const pU = rU(UU.vertices),
+         aU = pU.byDirection.map(((UU, pU) => UU ? `${dU[pU]} ${UU}` : "")).filter(Boolean).join(" "),
```

#### 71. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L556` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L612) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L556)

```diff
-           return `${ED}: ${aD}`
+           return `${pU}: ${aU}`
```

#### 72. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L558-L560` → after: `L614-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L614-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L614-L616) · [Before (L558-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L558-L560)

```diff
-       if (MD(`decode probe (${DD.reason}): ${ED.mismatches}/${ED.vertices} vertices differ from the CPU decode over ${DD.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (ED.mismatches ? ` by direction [${aD}] diagonal [0: ${ED … [truncated]
-         MD(`decode probe input: ${DD.fed.differing}/${DD.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (DD.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (DD.fed.fa … [truncated]
-         for (const ED of DD.fed.first) MD(`  ${ED}`)
+       if (PU(`decode probe (${UU.reason}): ${pU.mismatches}/${pU.vertices} vertices differ from the CPU decode over ${UU.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (pU.mismatches ? ` by direction [${aU}] diagonal [0: ${pU … [truncated]
+         PU(`decode probe input: ${UU.fed.differing}/${UU.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (UU.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (UU.fed.fa … [truncated]
+         for (const pU of UU.fed.first) PU(`  ${pU}`)
```

#### 73. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L564` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L620) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L564)

```diff
-         MD(`  mismatch part ${mD.group} r0 ${DD.toString(16)} r1 ${ED.toString(16)} r2 ${aD.toString(16)} slot ${mD.slot} (${TD[vD(aD)]}): expected ${mD.expected.map(iD).join(",")} gpu ${mD.gpu.map(iD).join(",")}`)
+         PU(`  mismatch part ${cU.group} r0 ${UU.toString(16)} r1 ${pU.toString(16)} r2 ${aU.toString(16)} slot ${cU.slot} (${dU[HU(aU)]}): expected ${cU.expected.map(pp).join(",")} gpu ${cU.gpu.map(pp).join(",")}`)
```

#### 74. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L566` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L622) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L566)

```diff
-       AD(`decode probe translations: ${[...ED.translations].map((DD=>{let[ED,aD]=DD;return`${ED}: ${aD.map(iD).join(",")}`})).join("; ")}`)
+       IU(`decode probe translations: ${[...pU.translations].map((UU=>{let[pU,aU]=UU;return`${pU}: ${aU.map(pp).join(",")}`})).join("; ")}`)
```

#### 75. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L578` → after: `L634-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L634-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L634-L646) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L578)

```diff
-       return null !== eD.D.pendingCheck ? Promise.resolve() : new Promise((ED => {
+       PU(`draw ranges (${UU.reason}): ${UU.terrainDraws} terrain draws in the frame, the first ${UU.draws.length} here`);
+       for (const pU of UU.draws) {
+         const UU = pU.LA.slice(0, 8).map((UU => {
+             let [pU, aU] = UU;
+             return `${pU}+${aU}`
+           })).join(" "),
+           aU = pU.LA.length > 8 ? ` (+${pU.LA.length-8} ranges)` : "";
+         PU(`  ${(0,qU.Q)(pU.program)} ${pU.program.terrain} ${pU.call} ${UU}${aU} x${pU.instances}${pU.group>=0?` part ${pU.group} chunk ${pU.chunk}`:""} | ${pU.attributes.join(" | ")}`)
+       }
+     }
+ 
+     function Ep(UU) {
+       return null !== qU.G.pendingCheck ? Promise.resolve() : new Promise((pU => {
```

#### 76. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L594` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L662) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L594)

```diff
-         eD.D.pendingCheck = cD;
+         qU.G.pendingCheck = EU;
```

#### 77. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L596` → after: `L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L664) · [Before (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L596)

```diff
-             eD.D.pendingCheck = null;
+             qU.G.pendingCheck = null;
```

#### 78. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L598-L636` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L666-L667) · [Before (L598-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L598-L636)

```diff
-               ! function(DD) {
-                 MD(`draw ranges (${DD.reason}): ${DD.terrainDraws} terrain draws in the frame, the first ${DD.draws.length} here`);
-                 for (const ED of DD.draws) {
-                   const DD = ED.zy.slice(0, 8).map((DD => {
-                       let [ED, aD] = DD;
-                       return `${ED}+${aD}`
-                     })).join(" "),
-                     aD = ED.zy.length > 8 ? ` (+${ED.zy.length-8} ranges)` : "";
-                   MD(`  ${(0,eD.M)(ED.program)} ${ED.program.terrain} ${ED.call} ${DD}${aD} x${ED.instances}${ED.group>=0?` part ${ED.group} chunk ${ED.chunk}`:""} | ${ED.attributes.join(" | ")}`)
-                 }
-               }(cD), LD(cD);
-               cD.draws.some((DD => "undefined" !== typeof WebGL2RenderingContext && DD.gl instanceof WebGL2RenderingContext)) || 0 === cD.draws.length ? function(DD) {
-                 const ED = [],
-                   aD = new Map;
-                 for (const cD of DD)
-                   if ("undefined" !== typeof WebGL2RenderingContext && cD.gl instanceof WebGL2RenderingContext)
- ... (23 more removed lines; see GitHub link above)
+               ap(EU), OU(EU);
+               EU.draws.some((UU => "undefined" !== typeof WebGL2RenderingContext && UU.gl instanceof WebGL2RenderingContext)) || 0 === EU.draws.length ? mU(EU.draws) : PU("page readback: none on WebGL1 (no buffer readback)")
```

#### 79. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L638` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L669) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L638)

```diff
-               MD(`check failed: ${String(DD)}`)
+               PU(`check failed: ${String(UU)}`)
```

#### 80. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L651` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L682) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L651)

```diff
-     var fD = aD(8277);
+     var cp = aU(8425);
```

#### 81. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L687` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L744) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L687)

```diff
-         kD = aD ? aD * cD : DD.byteLength - ED * cD;
+         XU = aU ? aU * EU : UU.byteLength - pU * EU;
```

#### 82. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L692-L711` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L770) · [Before (L692-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L692-L711)

```diff
-       const aD = function(DD) {
-         switch (DD) {
-           case eD.g.ARRAY_BUFFER:
-             return eD.g.ARRAY_BUFFER_BINDING;
-           case eD.g.ELEMENT_ARRAY_BUFFER:
-             return eD.g.ELEMENT_ARRAY_BUFFER_BINDING;
-           case eD.g.COPY_READ_BUFFER:
-             return eD.g.COPY_READ_BUFFER_BINDING;
-           case eD.g.COPY_WRITE_BUFFER:
-             return eD.g.COPY_WRITE_BUFFER_BINDING;
-           case eD.g.UNIFORM_BUFFER:
-             return eD.g.UNIFORM_BUFFER_BINDING;
-           case eD.g.PIXEL_UNPACK_BUFFER:
-             return eD.g.PIXEL_UNPACK_BUFFER_BINDING;
-           case eD.g.TRANSFORM_FEEDBACK_BUFFER:
-             return eD.g.TRANSFORM_FEEDBACK_BUFFER_BINDING;
- ... (4 more removed lines; see GitHub link above)
+       const aU = Vp(pU);
```

#### 83. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L716-L717` → after: `L775-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L775-L776) · [Before (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L716-L717)

```diff
-       const ED = eD.P.get(DD);
-       ED && (eD.D.shadowBytes -= ED.bytes.length, eD.P.delete(DD))
+       const pU = qU.U.get(UU);
+       pU && (qU.G.shadowBytes -= pU.bytes.length, qU.U.delete(UU))
```

#### 84. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L724-L725` → after: `L783-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L783-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L783-L784) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L724-L725)

```diff
-       EE(DD), eD.D.shadowBytes + ED > eD.z ? eD.D.uncopied++ : (eD.D.shadowBytes += ED, eD.P.set(DD, {
-         id: (0, eD.E)(DD),
+       Cp(UU), qU.G.shadowBytes + pU > qU.C ? qU.G.uncopied++ : (qU.G.shadowBytes += pU, qU.U.set(UU, {
+         id: (0, qU.I)(UU),
```

#### 85. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L735` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L794) · [Before (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L735)

```diff
-       for (const aD of ["deleteBuffer", "deleteTexture"])(0, fD.j)(DD, aD, (DD => function() {
+       for (const aU of ["deleteBuffer", "deleteTexture"])(0, cp.k)(UU, aU, (UU => function() {
```

#### 86. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L739` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L798) · [Before (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L739)

```diff
-       (0, fD.j)(DD, "shaderSource", (DD => function() {
+       (0, cp.k)(UU, "shaderSource", (UU => function() {
```

#### 87. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L742` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L801) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L742)

```diff
-       })), (0, fD.j)(DD, "attachShader", (DD => function() {
+       })), (0, cp.k)(UU, "attachShader", (UU => function() {
```

#### 88. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L745` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L804) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L745)

```diff
-           TD = null !== (ED = YD.get(kD)) && void 0 !== ED ? ED : [];
+           dU = null !== (pU = Hp.get(XU)) && void 0 !== pU ? pU : [];
```

#### 89. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L747` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L806) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L747)

```diff
-       })), (0, fD.j)(DD, "linkProgram", (DD => function() {
+       })), (0, cp.k)(UU, "linkProgram", (UU => function() {
```

#### 90. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L750-L786` → after: `L809-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L809-L810) · [Before (L750-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L750-L786)

```diff
-         return eD.D.inProbe || function(DD, ED) {
-           var aD, cD, mD;
-           "undefined" !== typeof HTMLCanvasElement && DD.canvas instanceof HTMLCanvasElement && function(DD) {
-             if (sE.has(DD)) return;
-             sE.add(DD);
-             for (const ED of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) DD.addEventListener(ED, (DD => {
-               pD.lost < fD.b && (pD.lost++, MD(`${ED}${"statusMessage"in DD?`: ${String(DD.statusMessage)}`:""}`))
-             }))
-           }(DD.canvas);
-           eD.D.context ??= DD;
-           const kD = null !== (aD = YD.get(ED)) && void 0 !== aD ? aD : [];
-           let TD = "",
-             vD = "";
-           for (const ID of kD) {
-             var nD;
-             const DD = null !== (nD = hD.get(ID)) && void 0 !== nD ? nD : "";
- ... (21 more removed lines; see GitHub link above)
+         return qU.G.inProbe || Rp(this, aU[0]), cU
+       })), (0, cp.k)(UU, "bufferData", (UU => function() {
```

#### 91. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L789` → after: `L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L813) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L789)

```diff
-         if (!eD.D.inProbe) {
+         if (!qU.G.inProbe) {
```

#### 92. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L793` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L817) · [Before (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L793)

```diff
-             const ED = "number" === typeof aD[1] ? null : dD(aD[1], null !== (kD = aD[3]) && void 0 !== kD ? kD : 0, null !== (TD = aD[4]) && void 0 !== TD ? TD : 0);
+             const pU = "number" === typeof aU[1] ? null : Kp(aU[1], null !== (XU = aU[3]) && void 0 !== XU ? XU : 0, null !== (dU = aU[4]) && void 0 !== dU ? dU : 0);
```

#### 93. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L795` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L819) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L795)

```diff
-             if (aE(DD, "number" === typeof aD[1] ? aD[1] : null !== (vD = null === ED || void 0 === ED ? void 0 : ED.length) && void 0 !== vD ? vD : 0), ED) null === (nD = eD.P.get(DD)) || void 0 === nD || nD.bytes.set(ED)
+             if (rp(UU, "number" === typeof aU[1] ? aU[1] : null !== (HU = null === pU || void 0 === pU ? void 0 : pU.length) && void 0 !== HU ? HU : 0), pU) null === (sU = qU.U.get(UU)) || void 0 === sU || sU.bytes.set(pU)
```

#### 94. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L799` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L823) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L799)

```diff
-       })), (0, fD.j)(DD, "bufferSubData", (DD => function() {
+       })), (0, cp.k)(UU, "bufferSubData", (UU => function() {
```

#### 95. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L802` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L826) · [Before (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L802)

```diff
-         if (!eD.D.inProbe) {
+         if (!qU.G.inProbe) {
```

#### 96. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L805-L806` → after: `L829-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L829-L830) · [Before (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L805-L806)

```diff
-             ED = DD ? eD.P.get(DD) : void 0,
-             cD = dD(aD[2], null !== (kD = aD[3]) && void 0 !== kD ? kD : 0, null !== (TD = aD[4]) && void 0 !== TD ? TD : 0);
+             pU = UU ? qU.U.get(UU) : void 0,
+             EU = Kp(aU[2], null !== (XU = aU[3]) && void 0 !== XU ? XU : 0, null !== (dU = aU[4]) && void 0 !== dU ? dU : 0);
```

#### 97. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L813` → after: `L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L837) · [Before (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L813)

```diff
-       })), ED && ((0, fD.j)(DD, "copyBufferSubData", (DD => function() {
+       })), pU && ((0, cp.k)(UU, "copyBufferSubData", (UU => function() {
```

#### 98. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L816-L817` → after: `L840-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L840-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L840-L841) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L816-L817)

```diff
-         if (!eD.D.inProbe) {
-           const [DD, ED, cD, mD, kD] = aD, TD = DE(this, DD), vD = DE(this, ED), nD = TD ? eD.P.get(TD) : void 0, sD = vD ? eD.P.get(vD) : void 0;
+         if (!qU.G.inProbe) {
+           const [UU, pU, EU, cU, XU] = aU, dU = bp(this, UU), HU = bp(this, pU), sU = dU ? qU.U.get(dU) : void 0, hU = HU ? qU.U.get(HU) : void 0;
```

#### 99. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L821` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L845) · [Before (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L821)

```diff
-       })), (0, fD.j)(DD, "texStorage2D", (DD => function() {
+       })), (0, cp.k)(UU, "texStorage2D", (UU => function() {
```

#### 100. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L825-L828` → after: `L849-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L849-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L849-L852) · [Before (L825-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L825-L828)

```diff
-         if (!eD.D.inProbe && (kD === eD.g.RGBA32UI || kD === eD.g.RGBA16UI)) {
-           const DD = this.getParameter(eD.g.TEXTURE_BINDING_2D),
-             ED = kD === eD.g.RGBA32UI ? 16 : 8;
-           DD && (eD.C.set(DD, ED), aE(DD, TD * vD * ED, TD, vD, ED))
+         if (!qU.G.inProbe && (XU === qU.h.RGBA32UI || XU === qU.h.RGBA16UI)) {
+           const UU = this.getParameter(qU.h.TEXTURE_BINDING_2D),
+             pU = XU === qU.h.RGBA32UI ? 16 : 8;
+           UU && (qU.E.set(UU, pU), rp(UU, dU * HU * pU, dU, HU, pU))
```

#### 101. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L831` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L855) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L831)

```diff
-       })), (0, fD.j)(DD, "texSubImage2D", (DD => function() {
+       })), (0, cp.k)(UU, "texSubImage2D", (UU => function() {
```

#### 102. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L834-L858` → after: `L858-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L858-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L858-L859) · [Before (L834-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L834-L858)

```diff
-         return !eD.D.inProbe && aD.length >= 9 && aD[0] === eD.g.TEXTURE_2D && 0 === aD[1] && function(DD, ED) {
-           var aD;
-           const cD = DD.getParameter(eD.g.TEXTURE_BINDING_2D),
-             mD = cD ? eD.P.get(cD) : void 0;
-           if (!mD) return;
-           const [, , kD, TD, vD, nD] = ED;
-           let sD = dD(ED[8], null !== (aD = ED[9]) && void 0 !== aD ? aD : 0);
-           if (null === sD && "number" === typeof ED[8]) {
-             const aD = DE(DD, eD.g.PIXEL_UNPACK_BUFFER),
-               cD = aD ? eD.P.get(aD) : void 0;
-             sD = cD ? cD.bytes.subarray(ED[8]) : null
-           }
-           if (null === sD) return void mD.missed++;
-           const ID = DD.getParameter(eD.g.UNPACK_ROW_LENGTH) || vD,
-             uD = DD.getParameter(eD.g.UNPACK_SKIP_ROWS),
-             yD = DD.getParameter(eD.g.UNPACK_SKIP_PIXELS),
- ... (9 more removed lines; see GitHub link above)
+         return !qU.G.inProbe && aU.length >= 9 && aU[0] === qU.h.TEXTURE_2D && 0 === aU[1] && Wp(this, aU), cU
+       })), (0, cp.k)(UU, "copyTexSubImage2D", (UU => function() {
```

#### 103. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L860-L861` → after: `L861-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L861-L862) · [Before (L860-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L860-L861)

```diff
-         const mD = aD[0] === eD.g.TEXTURE_2D ? this.getParameter(eD.g.TEXTURE_BINDING_2D) : null,
-           kD = mD ? eD.P.get(mD) : void 0;
+         const cU = aU[0] === qU.h.TEXTURE_2D ? this.getParameter(qU.h.TEXTURE_BINDING_2D) : null,
+           XU = cU ? qU.U.get(cU) : void 0;
```

#### 104. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L864` → after: `L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L865) · [Before (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L864)

```diff
-       for (const aD of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, fD.j)(DD, aD, (DD => function() {
+       for (const aU of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, cp.k)(UU, aU, (UU => function() {
```

#### 105. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L867` → after: `L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L868) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L867)

```diff
-         return eD.D.inProbe || vE(this, aD, cD), kD
+         return qU.G.inProbe || Pp(this, aU, EU), XU
```

#### 106. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L869` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L870) · [Before (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L869)

```diff
-       (0, fD.j)(DD, "getExtension", (DD => function() {
+       (0, cp.k)(UU, "getExtension", (UU => function() {
```

#### 107. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L872-L887` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L873) · [Before (L872-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L872-L887)

```diff
-         return mD && "object" === typeof mD && function(DD, ED, aD) {
-           const cD = {
-             WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
-             ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
-           };
-           if (!(ED in cD) || aD.bloxdRenderDebug) return;
-           aD.bloxdRenderDebug = !0;
-           for (const mD of cD[ED]) {
-             const ED = aD[mD];
-             "function" === typeof ED && (aD[mD] = function() {
-               for (var cD = arguments.length, kD = new Array(cD), TD = 0; TD < cD; TD++) kD[TD] = arguments[TD];
-               const vD = (0, fD.g)(ED, aD, kD);
-               return eD.D.inProbe || vE(DD, mD, kD), vD
-             })
-           }
-         }(this, aD[0], mD), mD
+         return cU && "object" === typeof cU && fp(this, aU[0], cU), cU
```

#### 108. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L892` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L921) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L892)

```diff
-       ZD[DD] += cD, OD < 32 && ED.bytes.length >= 1 << 20 && (OD++, AD(`upload ${DD} #${ED.id} +${aD} ${cD} B`))
+       vp[UU] += EU, Ap < 32 && pU.bytes.length >= 1 << 20 && (Ap++, IU(`upload ${UU} #${pU.id} +${aU} ${EU} B`))
```

#### 109. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L904-L905` → after: `L963-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L963-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L963-L964) · [Before (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L904-L905)

```diff
-       const mD = DD.getProgramParameter(ED, eD.g.LINK_STATUS),
-         kD = (null !== (cD = DD.getProgramInfoLog(ED)) && void 0 !== cD ? cD : "").trim();
+       const cU = UU.getProgramParameter(pU, qU.h.LINK_STATUS),
+         XU = (null !== (EU = UU.getProgramInfoLog(pU)) && void 0 !== EU ? EU : "").trim();
```

#### 110. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L907` → after: `L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L966) · [Before (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L907)

```diff
-       null === aD.terrain && mD || (MD(`program ${(0,eD.M)(aD)} ${null!==(TD=aD.terrain)&&void 0!==TD?TD:"other"} link ${mD?"ok":"FAILED"}${kD?`: ${PD(kD,300)}`:""}`), kD && AD(`program ${(0,eD.M)(aD)} link log:\n${PD(kD)}`))
+       null === aU.terrain && cU || (PU(`program ${(0,qU.Q)(aU)} ${null!==(dU=aU.terrain)&&void 0!==dU?dU:"other"} link ${cU?"ok":"FAILED"}${XU?`: ${ZU(XU,300)}`:""}`), XU && IU(`program ${(0,qU.Q)(aU)} link log:\n${ZU(XU)}`))
```

#### 111. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L912` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L971) · [Before (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L912)

```diff
-       const mD = DD.getParameter(eD.g.CURRENT_PROGRAM),
+       const cU = UU.getParameter(qU.h.CURRENT_PROGRAM),
```

#### 112. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L915` → after: `L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L974) · [Before (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L915)

```diff
-       const TD = null !== (cD = kD.terrain) && void 0 !== cD ? cD : "other",
+       const dU = null !== (EU = XU.terrain) && void 0 !== EU ? EU : "other",
```

#### 113. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L917` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L976) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L917)

```diff
-           zy: vD,
+           LA: HU,
```

#### 114. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L919-L965` → after: `L978-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L978-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L978-L979) · [Before (L919-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L919-L965)

```diff
-         } = function(DD, ED) {
-           switch (DD) {
-             case "drawArrays":
-               return {
-                 zy: [
-                   [ED[1], ED[2]]
-                 ], instances: 1
-               };
-             case "drawArraysInstanced":
-             case "drawArraysInstancedANGLE":
-               return {
-                 zy: [
-                   [ED[1], ED[2]]
-                 ], instances: ED[3]
-               };
-             case "drawElements":
- ... (31 more removed lines; see GitHub link above)
+         } = xp(pU, aU),
+         hU = "inst" === XU.terrain ? sU : HU.reduce(((UU, pU) => {
```

#### 115. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L970-L989` → after: `L984-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L984-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L984-L985) · [Before (L970-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L970-L989)

```diff
-       if (eD.D.context = DD, !kD.firstDraw) {
-         kD.firstDraw = !0, TE(DD, mD, kD), nE || (nE = !0, MD(function(DD) {
-           var ED;
-           const aD = DD.getParameter(eD.g.DEPTH_FUNC),
-             cD = {
-               513: "less",
-               514: "equal",
-               515: "lequal",
-               516: "greater",
-               518: "gequal",
-               519: "always"
-             };
-           let mD = "default framebuffer";
-           if ("DRAW_FRAMEBUFFER" in DD && DD.getParameter(eD.g.DRAW_FRAMEBUFFER_BINDING)) {
-             const ED = DD;
-             mD = ED.getFramebufferAttachmentParameter(eD.g.DRAW_FRAMEBUFFER, eD.g.DEPTH_ATTACHMENT, eD.g.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(ED.getFramebufferAttachmentParameter(eD.g.DRAW_FRAMEBUFFER,eD.g.DEPTH_ATTACHMENT,eD.g.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE)) … [truncated]
- ... (4 more removed lines; see GitHub link above)
+       if (qU.G.context = UU, !XU.firstDraw) {
+         XU.firstDraw = !0, Fp(UU, cU, XU), Ip || (Ip = !0, PU(Zp(UU)));
```

#### 116. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L991` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L987) · [Before (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L991)

```diff
-         aD !== eD.g.NO_ERROR && pD.gl < fD.b && (pD.gl++, MD(`GL error 0x${aD.toString(16)} after program ${(0,eD.M)(kD)}'s first terrain draw (${ED})`))
+         aU !== qU.h.NO_ERROR && hp.gl < cp.b && (hp.gl++, PU(`GL error 0x${aU.toString(16)} after program ${(0,qU.Q)(XU)}'s first terrain draw (${pU})`))
```

#### 117. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L993-L994` → after: `L989-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L989-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L989-L990) · [Before (L993-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L993-L994)

```diff
-       const ID = eD.D.pendingCheck;
-       null !== ID && (ID.terrainDraws++, ID.draws.length < fD.f && ND(DD, mD, kD, ED, vD, nD))
+       const DU = qU.G.pendingCheck;
+       null !== DU && (DU.terrainDraws++, DU.draws.length < cp.c && BU(UU, cU, XU, pU, HU, sU))
```

#### 118. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L998-L999` → after: `L1092-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1092-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1092-L1102) · [Before (L998-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L998-L999)

```diff
-     var IE = aD(7659),
-       uE = aD(8284);
+ 
+     function Np(UU) {
+       if (!Yp.has(UU)) {
+         Yp.add(UU);
+         for (const pU of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) UU.addEventListener(pU, (UU => {
+           hp.lost < cp.b && (hp.lost++, PU(`${pU}${"statusMessage"in UU?`: ${String(UU.statusMessage)}`:""}`))
+         }))
+       }
+     }
+     var Lp = aU(7771),
+       Gp = aU(8433);
```

#### 119. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1028-L1030` → after: `L1139-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1139-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1139-L1180) · [Before (L1028-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1028-L1030)

```diff
-       const aD = null !== DD && void 0 !== DD ? DD : {},
-         cD = null !== ED && void 0 !== ED ? ED : Object.keys(Object.getPrototypeOf(aD)).concat(Object.keys(aD));
-       return [...new Set(cD)].filter((DD => "number" === typeof aD[DD])).map((DD => `${DD} ${String(aD[DD])}`)).join(", ")
+       const aU = null !== UU && void 0 !== UU ? UU : {},
+         EU = null !== pU && void 0 !== pU ? pU : Object.keys(Object.getPrototypeOf(aU)).concat(Object.keys(aU));
+       return [...new Set(EU)].filter((UU => "number" === typeof aU[UU])).map((UU => `${UU} ${String(aU[UU])}`)).join(", ")
+     }
+ 
+     function Ua(UU) {
+       var pU;
+       const aU = null !== (pU = UU.info) && void 0 !== pU ? pU : {};
+       PU(`WebGPU adapter ${["vendor","architecture","device","description"].map((UU=>{var pU;return`${UU} "${String(null!==(pU=aU[UU])&&void 0!==pU?pU:"")}"`})).join(" ")}${UU.isFallbackAdapter?" (fallback)":""}`), PU(`WebGPU adapter features ${wp(UU.features)}`), PU(`WebGPU adap … [truncated]
+     }
+ 
+     function pa(UU) {
+       PU(`WebGPU device features ${wp(UU.features)}`), PU(`WebGPU device limits ${Op(UU.limits,Sp)}`);
+       UU.addEventListener("uncapturederror", (UU => {
+         if (tp.uncaptured < cp.b) {
+           var pU, aU, EU;
+ ... (26 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1035` → after: `L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1185) · [Before (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1035)

```diff
-       const cD = null !== (aD = ED.vertex) && void 0 !== aD ? aD : {};
+       const EU = null !== (aU = pU.vertex) && void 0 !== aU ? aU : {};
```

#### 121. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1038` → after: `L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1188) · [Before (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1038)

```diff
-         const aD = String(null !== (mD = cD.entryPoint) && void 0 !== mD ? mD : "");
+         const aU = String(null !== (cU = EU.entryPoint) && void 0 !== cU ? cU : "");
```

#### 122. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1042-L1045` → after: `L1192-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1192-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1192-L1195) · [Before (L1042-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1042-L1045)

```diff
-           const DD = null !== (kD = ED.depthStencil) && void 0 !== kD ? kD : {},
-             cD = null !== (TD = ED.multisample) && void 0 !== TD ? TD : {},
-             mD = String(null !== (vD = DD.depthCompare) && void 0 !== vD ? vD : "");
-           MD(`WebGPU terrain pipeline ${aD}: depth ${String(null!==(nD=DD.format)&&void 0!==nD?nD:"none")} ${mD}${mD.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(sD=cD.count)&&void 0!==sD?sD:1)}`)
+           const UU = null !== (XU = pU.depthStencil) && void 0 !== XU ? XU : {},
+             EU = null !== (dU = pU.multisample) && void 0 !== dU ? dU : {},
+             cU = String(null !== (HU = UU.depthCompare) && void 0 !== HU ? HU : "");
+           PU(`WebGPU terrain pipeline ${aU}: depth ${String(null!==(sU=UU.format)&&void 0!==sU?sU:"none")} ${cU}${cU.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(hU=EU.count)&&void 0!==hU?hU:1)}`)
```

#### 123. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1051` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1212) · [Before (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1051)

```diff
-       (0, fD.j)(DD, "setPipeline", (DD => function() {
+       (0, cp.k)(UU, "setPipeline", (UU => function() {
```

#### 124. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1055` → after: `L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1216) · [Before (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1055)

```diff
-       for (const ED of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, fD.j)(DD, ED, (DD => function() {
+       for (const pU of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, cp.k)(UU, pU, (UU => function() {
```

#### 125. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1065-L1066` → after: `L1226-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1226-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1226-L1227) · [Before (L1065-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1065-L1066)

```diff
-       (wE.draws++, "draw" === DD || "drawIndexed" === DD) && (wE.faces += aD[0] * (null !== (cD = aD[1]) && void 0 !== cD ? cD : 1) / 6);
-       if (null !== WE && WE.length < fD.f) {
+       (op.draws++, "draw" === UU || "drawIndexed" === UU) && (op.faces += aU[0] * (null !== (EU = aU[1]) && void 0 !== EU ? EU : 1) / 6);
+       if (null !== kp && kp.length < cp.c) {
```

#### 126. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1069` → after: `L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1230) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1069)

```diff
-           return `${ED} ${String(null!==mD&&void 0!==mD?mD:"instances"===ED?1:0)}`
+           return `${pU} ${String(null!==cU&&void 0!==cU?cU:"instances"===pU?1:0)}`
```

#### 127. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1071` → after: `L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1232) · [Before (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1071)

```diff
-         WE.push(`  ${ED} ${DD} ${cD.join(" ")}`)
+         kp.push(`  ${pU} ${UU} ${EU.join(" ")}`)
```

#### 128. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1077` → after: `L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1250) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1077)

```diff
-       SE = !0, (0, fD.j)(ME("GPU"), "requestAdapter", (DD => function() {
+       ip = !0, (0, cp.k)(mp("GPU"), "requestAdapter", (UU => function() {
```

#### 129. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1081-L1085` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1254) · [Before (L1081-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1081-L1085)

```diff
-           DD ? function(DD) {
-             var ED;
-             const aD = null !== (ED = DD.info) && void 0 !== ED ? ED : {};
-             MD(`WebGPU adapter ${["vendor","architecture","device","description"].map((DD=>{var ED;return`${DD} "${String(null!==(ED=aD[DD])&&void 0!==ED?ED:"")}"`})).join(" ")}${DD.isFallbackAdapter?" (fallback)":""}`), MD(`WebGPU adapter features ${AE(DD.features)}`), MD(`WebGP … [truncated]
-           }(DD) : MD(`WebGPU requestAdapter(${JSON.stringify(null!==(ED=aD[0])&&void 0!==ED?ED:{})}) gave none`);
+           UU ? Ua(UU) : PU(`WebGPU requestAdapter(${JSON.stringify(null!==(pU=aU[0])&&void 0!==pU?pU:{})}) gave none`);
```

#### 130. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1088` → after: `L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1257) · [Before (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1088)

```diff
-       })), (0, fD.j)(ME("GPUAdapter"), "requestDevice", (DD => function() {
+       })), (0, cp.k)(mp("GPUAdapter"), "requestDevice", (UU => function() {
```

#### 131. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1090-L1105` → after: `L1259-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1259-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1259-L1260) · [Before (L1090-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1090-L1105)

```diff
-         return (0, fD.g)(DD, this, aD).then((DD => (function(DD) {
-           MD(`WebGPU device features ${AE(DD.features)}`), MD(`WebGPU device limits ${PE(DD.limits,yE)}`), DD.addEventListener("uncapturederror", (DD => {
-             if (VE.uncaptured < fD.b) {
-               var ED, aD, cD;
-               VE.uncaptured++;
-               const mD = DD.error;
-               MD(`WebGPU uncaptured ${null!==(ED=null===mD||void 0===mD||null===(aD=mD.constructor)||void 0===aD?void 0:aD.name)&&void 0!==ED?ED:"error"}: ${PD(String(null!==(cD=null===mD||void 0===mD?void 0:mD.message)&&void 0!==cD?cD:""),600)}`)
-             }
-           }));
-           const ED = DD.lost;
-           null === ED || void 0 === ED || ED.then((DD => {
-             var ED;
-             MD(`WebGPU device lost (${String(DD.reason)}): ${PD(String(null!==(ED=DD.message)&&void 0!==ED?ED:""),600)}`)
-           }))
-         }(DD), DD)), (DD => {
-           throw MD(`WebGPU requestDevice failed: ${String(DD)}`), DD
+         return (0, cp.g)(UU, this, aU).then((UU => (pa(UU), UU)), (UU => {
+           throw PU(`WebGPU requestDevice failed: ${String(UU)}`), UU
```

#### 132. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1109` → after: `L1264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1264) · [Before (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1109)

```diff
-       (0, fD.j)(DD, "createShaderModule", (DD => function() {
+       (0, cp.k)(UU, "createShaderModule", (UU => function() {
```

#### 133. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1112-L1127` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1267-L1268) · [Before (L1112-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1112-L1127)

```diff
-         return function(DD, ED) {
-           const aD = ED.includes("decodeQuad");
-           aD && CE.add(DD);
-           const cD = DD.getCompilationInfo;
-           null === cD || void 0 === cD || cD.call(DD).then((DD => {
-             if (0 === DD.messages.length && !aD) return;
-             const ED = {};
-             for (const aD of DD.messages) {
-               var cD;
-               ED[String(aD.type)] = (null !== (cD = ED[String(aD.type)]) && void 0 !== cD ? cD : 0) + 1
-             }
-             const mD = DD.messages.map((DD => `${String(DD.type)} ${String(DD.lineNum)}:${String(DD.linePos)} ${String(DD.message)}`)).join("\n");
-             VE.compile < fD.b && (VE.compile++, MD(`WebGPU ${aD?"terrain ":""}shader module compiled: ${JSON.stringify(ED)}${mD?` first: ${PD(mD.split("\n")[0],300)}`:""}`)), mD && AD(`WebGPU shader module messages:\n${PD(mD)}`)
-           }))
-         }(TD, String(null !== (ED = (null !== (aD = mD[0]) && void 0 !== aD ? aD : {}).code) && void 0 !== ED ? ED : "")), TD
-       })), (0, fD.j)(DD, "createRenderPipeline", (DD => function() {
+         return aa(dU, String(null !== (pU = (null !== (aU = cU[0]) && void 0 !== aU ? aU : {}).code) && void 0 !== pU ? pU : "")), dU
+       })), (0, cp.k)(UU, "createRenderPipeline", (UU => function() {
```

#### 134. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1130-L1131` → after: `L1271-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1271-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1271-L1272) · [Before (L1130-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1130-L1131)

```diff
-         return NE(kD, null !== (ED = cD[0]) && void 0 !== ED ? ED : {}), kD
-       })), (0, fD.j)(DD, "createRenderPipelineAsync", (DD => function() {
+         return Ea(XU, null !== (pU = EU[0]) && void 0 !== pU ? pU : {}), XU
+       })), (0, cp.k)(UU, "createRenderPipelineAsync", (UU => function() {
```

#### 135. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1135` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1276) · [Before (L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1135)

```diff
-           return NE(DD, null !== (ED = aD[0]) && void 0 !== ED ? ED : {}), DD
+           return Ea(UU, null !== (pU = aU[0]) && void 0 !== pU ? pU : {}), UU
```

#### 136. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1138-L1147` → after: `L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1279) · [Before (L1138-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1138-L1147)

```diff
-           throw function(DD, ED) {
-             var aD, cD, mD;
-             if (VE.rejected >= fD.b) return;
-             VE.rejected++;
-             const {
-               reason: kD,
-               message: TD
-             } = null !== ED && void 0 !== ED ? ED : {}, vD = String(null !== (aD = (null !== (cD = DD.vertex) && void 0 !== cD ? cD : {}).entryPoint) && void 0 !== aD ? aD : "");
-             MD(`WebGPU pipeline "${String(null!==(mD=DD.label)&&void 0!==mD?mD:"")}" ${vD} rejected (${String(null!==kD&&void 0!==kD?kD:"no reason")}): ${PD(String(null!==TD&&void 0!==TD?TD:ED),600)}`)
-           }(null !== (ED = aD[0]) && void 0 !== ED ? ED : {}, DD), DD
+           throw ca(null !== (pU = aU[0]) && void 0 !== pU ? pU : {}, UU), UU
```

#### 137. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1149` → after: `L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1281) · [Before (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1149)

```diff
-       })), (0, fD.j)(ME("GPUCanvasContext"), "configure", (DD => function() {
+       })), (0, cp.k)(mp("GPUCanvasContext"), "configure", (UU => function() {
```

#### 138. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1151` → after: `L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1283) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1151)

```diff
-         const kD = null !== (ED = cD[0]) && void 0 !== ED ? ED : {};
+         const XU = null !== (pU = EU[0]) && void 0 !== pU ? pU : {};
```

#### 139. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1153` → after: `L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1285) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1153)

```diff
-         eE++ < 3 && MD(`WebGPU canvas ${String(kD.format)} ${String(null!==(TD=kD.colorSpace)&&void 0!==TD?TD:"srgb")} alpha ${String(null!==(vD=kD.alphaMode)&&void 0!==vD?vD:"opaque")}`);
+         Jp++ < 3 && PU(`WebGPU canvas ${String(XU.format)} ${String(null!==(dU=XU.colorSpace)&&void 0!==dU?dU:"srgb")} alpha ${String(null!==(HU=XU.alphaMode)&&void 0!==HU?HU:"opaque")}`);
```

#### 140. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1165` → after: `L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1297) · [Before (L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1165)

```diff
-         ...IE.e
+         ...Lp.b
```

#### 141. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1178` → after: `L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1310) · [Before (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1178)

```diff
-         ...IE.e
+         ...Lp.b
```

#### 142. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1180-L1182` → after: `L1312-L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1312-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1312-L1314) · [Before (L1180-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1180-L1182)

```diff
-         faceCull: "0" === (0, kD.l)("faceCull") ? "0" : "1",
-         adrenoProbe: null !== (DD = (0, kD.l)("adrenoProbe")) && void 0 !== DD ? DD : ""
-       }), MD("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), lD || "undefined" === typeof window || (lD = !0, "undefined" !== typeof WebGL2RenderingContext && cE(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
+         faceCull: "0" === (0, XU.k)("faceCull") ? "0" : "1",
+         adrenoProbe: null !== (UU = (0, XU.k)("adrenoProbe")) && void 0 !== UU ? UU : ""
+       }), PU("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Xp || "undefined" === typeof window || (Xp = !0, "undefined" !== typeof WebGL2RenderingContext && Tp(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
```

#### 143. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1189-L1191` → after: `L1321-L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1321-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1321-L1323) · [Before (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1189-L1191)

```diff
-       fE(), JE = null !== (ED = null === DD || void 0 === DD ? void 0 : DD.backend) && void 0 !== ED ? ED : null;
-       const cD = `, renderer param ${null!==(aD=(0,kD.l)("renderer"))&&void 0!==aD?aD:"none"}, faceCull ${"0"===XE.faceCull?"off (whole parts)":"on"}, adrenoProbe ${XE.adrenoProbe||"none"}`;
-       MD(`${(0,uE.c)(DD)}${null===DD?"":cD}`)
+       Wa(), Ma = null !== (pU = null === UU || void 0 === UU ? void 0 : UU.backend) && void 0 !== pU ? pU : null;
+       const EU = `, renderer param ${null!==(aU=(0,XU.k)("renderer"))&&void 0!==aU?aU:"none"}, faceCull ${"0"===Va.faceCull?"off (whole parts)":"on"}, adrenoProbe ${Va.adrenoProbe||"none"}`;
+       PU(`${(0,Gp.c)(UU)}${null===UU?"":EU}`)
```

#### 144. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1196-L1197` → after: `L1328-L1329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1328-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1328-L1329) · [Before (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1196-L1197)

```diff
-         ED = YE(zE, HE, QE).then((ED => gE(`${Math.round((performance.now()-DD)/1e3)} s after playable${ED?"":", no terrain drawn yet"}`)));
-       (0, mD.b)(MD, (async () => {
+         pU = Ra(fa, ha, Da).then((pU => Ia(`${Math.round((performance.now()-UU)/1e3)} s after playable${pU?"":", no terrain drawn yet"}`)));
+       (0, cU.d)(PU, (async () => {
```

#### 145. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1202-L1203` → after: `L1334-L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1334-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1334-L1335) · [Before (L1202-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1202-L1203)

```diff
-       const mD = (0, cD.e)(aD).then((() => !1));
-       return await (0, cD.e)(ED), Promise.race([DD.then((() => !0)), mD])
+       const cU = (0, EU.b)(aU).then((() => !1));
+       return await (0, EU.b)(pU), Promise.race([UU.then((() => !0)), cU])
```

#### 146. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1215-L1216` → after: `L1347-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1347-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1347-L1348) · [Before (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1215-L1216)

```diff
-       (oE = !0, MD(`renderer caps ${null!==(DD=XE.caps)&&void 0!==DD?DD:"(not noted)"}; terrain fetch ${null!==(ED=XE.fetch)&&void 0!==ED?ED:"(not noted)"}`), XE.adrenoProbe) && MD(`adrenoProbe ${XE.adrenoProbe} asked; in force (storage fetch only): ${null!==(aD=XE.probe)&&void 0 … [truncated]
-       const cD = eD.D.context;
+       (ba = !0, PU(`renderer caps ${null!==(UU=Va.caps)&&void 0!==UU?UU:"(not noted)"}; terrain fetch ${null!==(pU=Va.fetch)&&void 0!==pU?pU:"(not noted)"}`), Va.adrenoProbe) && PU(`adrenoProbe ${Va.adrenoProbe} asked; in force (storage fetch only): ${null!==(aU=Va.probe)&&void 0 … [truncated]
+       const EU = qU.G.context;
```

#### 147. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1218-L1250` → after: `L1350-L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1350-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1350-L1351) · [Before (L1218-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1218-L1250)

```diff
-         for (const DD of function(DD) {
-             var ED;
-             const aD = [],
-               cD = DD.getExtension("WEBGL_debug_renderer_info"),
-               mD = cD ? DD.getParameter(cD.UNMASKED_VENDOR_WEBGL) : "(masked)",
-               kD = cD ? DD.getParameter(cD.UNMASKED_RENDERER_WEBGL) : "(masked)";
-             aD.push(`GL ${String(DD.getParameter(DD.VERSION))} | ${String(DD.getParameter(DD.SHADING_LANGUAGE_VERSION))} | ${String(DD.getParameter(DD.VENDOR))} / ${String(DD.getParameter(DD.RENDERER))}`), aD.push(`GL unmasked ${mD} / ${kD}`);
-             const TD = [
-               ["MAX_TEXTURE_SIZE", DD.MAX_TEXTURE_SIZE],
-               ["MAX_VERTEX_ATTRIBS", DD.MAX_VERTEX_ATTRIBS],
-               ["MAX_VERTEX_UNIFORM_VECTORS", DD.MAX_VERTEX_UNIFORM_VECTORS],
-               ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", DD.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
-               ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", DD.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
-               ["MAX_VARYING_VECTORS", DD.MAX_VARYING_VECTORS],
-               ["MAX_RENDERBUFFER_SIZE", DD.MAX_RENDERBUFFER_SIZE]
-             ];
- ... (17 more removed lines; see GitHub link above)
+         for (const UU of Bp(EU)) PU(UU);
+         zp()
```

#### 148. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1255-L1273` → after: `L1356-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1356-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1356-L1357) · [Before (L1255-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1255-L1273)

```diff
-       return LE ??= async function(DD) {
-         pE(), "webgpu" === JE ? (ZE(), "1" === XE.slotCheck && MD("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), XE.slotCheck = "1", await
-           function(DD) {
-             if (null !== WE) return Promise.resolve();
-             const ED = [];
-             return WE = ED, new Promise((aD => {
-               setTimeout((() => {
-                 WE = null, MD(`WebGPU draw ranges (${DD}): ${ED.length} terrain draws recorded in a second (first ${fD.f}; bundles replay without new ones)`);
-                 for (const DD of ED) MD(DD);
-                 aD()
-               }), 1e3)
-             }))
-           }(DD), await async function() {
-             if (await (0, IE.m)(XE, "slotCheck", ["1"], qE, BE), "1" === XE.slotCheck) return void MD(`slot check: no answer in ${qE} ms (only the storage fetch has one; a later answer logs on its own)`);
-             ZE()
-           }()) : await zD(DD);
- ... (3 more removed lines; see GitHub link above)
+       return Ca ??= Za(UU).catch((pU => {
+         PU(`check (${UU}) failed: ${String(pU)}`)
```

#### 149. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1285-L1315` → after: `L1375-L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1375-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1375-L1377) · [Before (L1285-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1285-L1315)

```diff
-         ED = function() {
-           const DD = wE;
-           return wE = {
-             draws: 0,
-             faces: 0
-           }, DD
-         }(),
-         aD = function() {
-           const DD = gD;
-           return gD = {
-             inst: {
-               draws: 0,
-               faces: 0
-             },
-             tex: {
-               draws: 0,
- ... (15 more removed lines; see GitHub link above)
+         pU = gp(),
+         aU = np(),
+         EU = Mp();
```

#### 150. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1317-L1318` → after: `L1379-L1380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1379-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1379-L1380) · [Before (L1317-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1317-L1318)

```diff
-       const mD = "webgpu" === JE ? [`terrain ${DD(ED.draws)} draws ${DD(ED.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((DD => aD[DD].draws > 0)).map((ED => `${ED} ${DD(aD[ED].draws)} draws ${DD(aD[ED].faces)} faces a frame`));
-       MD(`${xE} frames: ${mD.join(", ")||"no draws"}; uploaded ${Math.round(cD.buffer/1024)} KiB to buffers, ${Math.round(cD.texture/1024)} KiB to data textures`), xE = 0
+       const cU = "webgpu" === Ma ? [`terrain ${UU(pU.draws)} draws ${UU(pU.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((UU => aU[UU].draws > 0)).map((pU => `${pU} ${UU(aU[pU].draws)} draws ${UU(aU[pU].faces)} faces a frame`));
+       PU(`${ra} frames: ${cU.join(", ")||"no draws"}; uploaded ${Math.round(EU.buffer/1024)} KiB to buffers, ${Math.round(EU.texture/1024)} KiB to data textures`), ra = 0
```

#### 151. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1321` → after: `L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1383) · [Before (L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1321)

```diff
-   8272: (DD, ED, aD) => {
+   8419: (UU, pU, aU) => {
```

#### 152. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1326-L1329` → after: `L1387-L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1387-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1387-L1392) · [Before (L1326-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1326-L1329)

```diff
-       H: () => eD,
-       L: () => kD,
-       M: () => VD,
-       P: () => bD,
+       G: () => fU,
+       I: () => lU,
+       J: () => CU,
+       N: () => XU,
+       Q: () => bU,
+       U: () => rU,
```

#### 153. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1333` → after: `L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1395) · [Before (L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1333)

```diff
-       g: () => cD,
+       f: () => DU,
```

#### 154. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1339-L1342` → after: `L1401-L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1401-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1401-L1404) · [Before (L1339-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1339-L1342)

```diff
-       p: () => SD,
-       s: () => jD,
-       v: () => TD,
-       z: () => CD
+       r: () => cU,
+       t: () => nU,
+       x: () => VU,
+       y: () => dU
```

#### 155. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1427` → after: `L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1489) · [Before (L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1427)

```diff
-       return DD.replace(`\nvec3 ${mD} = vec3(0);\n`, `\nout vec3 ${mD};\n`)
+       return UU.replace(`\nvec3 ${cU} = vec3(0);\n`, `\nout vec3 ${cU};\n`)
```

#### 156. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1442` → after: `L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1504) · [Before (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1442)

```diff
-       return null === DD.name ? `#${DD.id}` : `#${DD.id} ${DD.name}`
+       return null === UU.name ? `#${UU.id}` : `#${UU.id} ${UU.name}`
```

#### 157. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1463` → after: `L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1525) · [Before (L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1463)

```diff
-   8277: (DD, ED, aD) => {
+   8425: (UU, pU, aU) => {
```

#### 158. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1466` → after: `L1528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1528) · [Before (L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1466)

```diff
-       f: () => kD,
+       c: () => XU,
```

#### 159. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1468` → after: `L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1530) · [Before (L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1468)

```diff
-       j: () => vD
+       k: () => HU
```

#### 160. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1470` → after: `L1532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1532) · [Before (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1470)

```diff
-     var cD = aD(8279);
+     var EU = aU(8427);
```

#### 161. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1480` → after: `L1542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1542) · [Before (L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1480)

```diff
-         DD[ED] = kD, (0, cD.l)(kD, mD)
+         UU[pU] = XU, (0, EU.n)(XU, cU)
```

#### 162. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1484` → after: `L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1546) · [Before (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1484)

```diff
-   8284: (DD, ED, aD) => {
+   8433: (UU, pU, aU) => {
```

#### 163. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1488` → after: `L1550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1550) · [Before (L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1488)

```diff
-     var cD = aD(6582);
+     var EU = aU(6698);
```

#### 164. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1492` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1554) · [Before (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1492)

```diff
-       let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, cD.g)();
+       let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, EU.f)();
```

#### 165. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1494-L1497` → after: `L1556-L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1556-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderDebug.js#L1556-L1559) · [Before (L1494-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderDebug.js#L1494-L1497)

```diff
-       const mD = DD.adapter ? `${DD.adapter.vendor}/${DD.adapter.architecture}` : "none",
-         kD = null !== (ED = DD.featureLevel) && void 0 !== ED ? ED : DD.adapter ? "core" : "none",
-         TD = null === aD ? "" : `, android_compat_webgpu_v1 ${aD}`;
-       return `backend ${DD.backend}: reason ${DD.reason}, source ${DD.source}, adapter ${mD}, featureLevel ${kD}${TD}`
+       const cU = UU.adapter ? `${UU.adapter.vendor}/${UU.adapter.architecture}` : "none",
+         XU = null !== (pU = UU.featureLevel) && void 0 !== pU ? pU : UU.adapter ? "core" : "none",
+         dU = null === aU ? "" : `, android_compat_webgpu_v1 ${aU}`;
+       return `backend ${UU.backend}: reason ${UU.reason}, source ${UU.source}, adapter ${cU}, featureLevel ${XU}${dU}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderLite.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/renderLite.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070)

#### 1. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L4)

```diff
-   56308: (DD, ED, aD) => {
+   56592: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L8-L21` → after: `L8-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L8-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L8-L31) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L8-L21)

```diff
-     var cD = aD(4146),
-       mD = aD(2606),
-       kD = aD(6536),
-       TD = aD(771),
-       vD = aD(8578),
-       nD = aD(45198),
-       sD = aD(8576),
-       ID = aD(42506),
-       uD = aD(42683),
-       yD = aD(42609),
-       SD = aD(45070),
-       CD = aD(2381);
-     var FD = aD(7659),
-       jD = aD(45086);
+     var EU = aU(4231),
+       cU = aU(2597),
+       XU = aU(6653),
+       dU = aU(840),
+       HU = aU(8673),
+       sU = aU(45358),
+       hU = aU(8668),
+       DU = aU(42720),
+       vU = aU(42927),
+       AU = aU(42833),
+       nU = aU(45206),
+       MU = aU(2387);
+ 
+     function KU(UU) {
+       let {
+         at: pU,
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L32` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L42) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L32)

```diff
-         return void 0 === DD || DD === this.noted || ED - this.atMs < aD ? null : (this.noted = DD, this.lines++, this.atMs = ED, `${this.label}: ${DD}`)
+         return void 0 === UU || UU === this.noted || pU - this.atMs < aU ? null : (this.noted = UU, this.lines++, this.atMs = pU, `${this.label}: ${UU}`)
```

#### 4. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L47` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L57) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L47)

```diff
-           "" !== mD && this.text(`${mD} ${DD}`, ED).length > 350 && (cD.push(this.logged(mD, ED)), mD = ""), mD += "" === mD ? DD : ` ${DD}`
+           "" !== cU && this.text(`${cU} ${UU}`, pU).length > 350 && (EU.push(this.logged(cU, pU)), cU = ""), cU += "" === cU ? UU : ` ${UU}`
```

#### 5. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L56-L57` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L66-L67) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L56-L57)

```diff
-             ED = Number(null !== (sD = null === DD || void 0 === DD ? void 0 : DD[1]) && void 0 !== sD ? sD : 1 / 0),
-             aD = null !== (ID = null === DD || void 0 === DD ? void 0 : DD[2]) && void 0 !== ID ? ID : "";
+             pU = Number(null !== (hU = null === UU || void 0 === UU ? void 0 : UU[1]) && void 0 !== hU ? hU : 1 / 0),
+             aU = null !== (DU = null === UU || void 0 === UU ? void 0 : UU[2]) && void 0 !== DU ? DU : "";
```

#### 6. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L60` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L70) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L60)

```diff
-         return TD > 0 && kD(`+${TD} under 250 ms${vD>0?`, ${vD} blocking ${nD} ms`:""}`), "" !== mD ? cD.push(this.logged(mD, ED)) : aD && this.stuckLines < 20 && (this.stuckLines++, cD.push(this.logged("none ended", ED))), cD
+         return dU > 0 && XU(`+${dU} under 250 ms${HU>0?`, ${HU} blocking ${sU} ms`:""}`), "" !== cU ? EU.push(this.logged(cU, pU)) : aU && this.stuckLines < 20 && (this.stuckLines++, EU.push(this.logged("none ended", pU))), EU
```

#### 7. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L66` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L76) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L66)

```diff
-         return `compiles running ${null!==(ED=null===(aD=/^running (\d+)/.exec(cD))||void 0===aD?void 0:aD[1])&&void 0!==ED?ED:"?"}${cD.includes(" not listed;")?"+":""}, lines ${this.linesLogged}`
+         return `compiles running ${null!==(pU=null===(aU=/^running (\d+)/.exec(EU))||void 0===aU?void 0:aU[1])&&void 0!==pU?pU:"?"}${EU.includes(" not listed;")?"+":""}, lines ${this.linesLogged}`
```

#### 8. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L69` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L79) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L69)

```diff
-         return `webgpu compile times ${this.linesLogged+1}: ${DD}; ${ED}`
+         return `webgpu compile times ${this.linesLogged+1}: ${UU}; ${pU}`
```

#### 9. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L83` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L93) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L83)

```diff
-         return this.linkLinesLogged = cD + aD.length, mD > 0 ? [`gl link lines: ${mD} not logged`, ...kD] : kD
+         return this.linkLinesLogged = EU + aU.length, cU > 0 ? [`gl link lines: ${cU} not logged`, ...XU] : XU
```

#### 10. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L89-L90` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L99-L100) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L89-L90)

```diff
-             const [aD, cD] = DD.split(":"), mD = null !== (ED = VD.get(aD.slice(-1))) && void 0 !== ED ? ED : "";
-             return `gl link failed: program row ${parseInt(aD)}${mD}, read ${cD} ms after issue`
+             const [aU, EU] = UU.split(":"), cU = null !== (pU = CU.get(aU.slice(-1))) && void 0 !== pU ? pU : "";
+             return `gl link failed: program row ${parseInt(aU)}${cU}, read ${EU} ms after issue`
```

#### 11. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L95` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L105) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L95)

```diff
-         return this.heldLogged || void 0 === DD ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${DD}`)
+         return this.heldLogged || void 0 === UU ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${UU}`)
```

#### 12. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L99` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L109) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L99)

```diff
-         return [mD && `${mD}; tab ${(0,jD.f)(cD)}`, this.programUse.line(ED, aD)].filter((DD => null !== DD))
+         return [cU && `${cU}; tab ${(0,bU.f)(EU)}`, this.programUse.line(pU, aU)].filter((UU => null !== UU))
```

#### 13. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L102-L103` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L112-L113) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L102-L103)

```diff
-     var wD = aD(8284),
-       MD = aD(13752);
+     var WU = aU(8433),
+       qU = aU(13939);
```

#### 14. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L122` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L132) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L122)

```diff
-       return "first" === DD ? "the first frame" : "visibility" === DD ? "the first frame since the tab was hidden or shown" : "nested" === DD ? "inside another frame's call" : `${(0,MD.c)(DD)} ms since the last frame's call${ED>0?` (${ED} animation frames skipped)`:""}`
+       return "first" === UU ? "the first frame" : "visibility" === UU ? "the first frame since the tab was hidden or shown" : "nested" === UU ? "inside another frame's call" : `${(0,qU.b)(UU)} ms since the last frame's call${pU>0?` (${pU} animation frames skipped)`:""}`
```

#### 15. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L135` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L145) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L135)

```diff
-         return this.used++, this.used === this.max ? `${DD}; ${this.unlogged}` : DD
+         return this.used++, this.used === this.max ? `${UU}; ${this.unlogged}` : UU
```

#### 16. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L166-L176` → after: `L196-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L196-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L196-L210) · [Before (L166-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L166-L176)

```diff
-         TD = null === aD ? "" : `, view +${Math.round(aD)}`;
-       return `slow frame +${Math.round(DD.enteredMs)} (${function(DD){switch(DD.caller){case"animationFrame":return DD.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(DD)}, … [truncated]
-         if (0 === DD.renderUs) return "";
-         const ED = Math.max(0, DD.renderUs - DD.sendsUs - DD.prepUs - DD.drawUs - DD.emitUs);
-         return `; render split: sends ${(0,MD.c)(DD.sendsUs/1e3)}, prep ${(0,MD.c)(DD.prepUs/1e3)}, gl ${(0,MD.c)(DD.drawUs/1e3)}, emit ${(0,MD.c)(DD.emitUs/1e3)}, other ${(0,MD.c)(ED/1e3)}`
-       }(DD) + function(DD) {
-         if (0 === DD.eventsReadMs) return "";
-         const ED = 0 === DD.afterWalkMs ? DD.coreEndMs : DD.afterWalkMs,
-           aD = DD.eventsReadMs - DD.coreReturnedMs;
-         return `; events split: read ${(0,MD.c)(aD)}, walk ${(0,MD.c)(ED-DD.eventsReadMs)}, after ${(0,MD.c)(DD.coreEndMs-ED)}`
-       }(DD)
+         dU = null === aU ? "" : `, view +${Math.round(aU)}`;
+       return `slow frame +${Math.round(UU.enteredMs)} (${ZU(UU)}, ${UU.kind}${dU}): ${RU(pU,UU.skippedAnimationFrames)}; feeds ${(0,qU.b)(UU.coreStartMs-UU.enteredMs)} ms, core ${(0,qU.b)(EU)} ms (before ticks ${(0,qU.b)(Math.max(0,EU-cU-XU))}, ${UU.ticks} ticks ${(0,qU.b)(cU)},  … [truncated]
+     }
+ 
+     function zU(UU) {
+       if (0 === UU.renderUs) return "";
+       const pU = Math.max(0, UU.renderUs - UU.sendsUs - UU.prepUs - UU.drawUs - UU.emitUs);
+       return `; render split: sends ${(0,qU.b)(UU.sendsUs/1e3)}, prep ${(0,qU.b)(UU.prepUs/1e3)}, gl ${(0,qU.b)(UU.drawUs/1e3)}, emit ${(0,qU.b)(UU.emitUs/1e3)}, other ${(0,qU.b)(pU/1e3)}`
+     }
+ 
+     function BU(UU) {
+       if (0 === UU.eventsReadMs) return "";
+       const pU = 0 === UU.afterWalkMs ? UU.coreEndMs : UU.afterWalkMs,
+         aU = UU.eventsReadMs - UU.coreReturnedMs;
+       return `; events split: read ${(0,qU.b)(aU)}, walk ${(0,qU.b)(pU-UU.eventsReadMs)}, after ${(0,qU.b)(UU.coreEndMs-pU)}`
```

#### 17. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L196` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L230) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L196)

```diff
-       return `${Math.round(DD/1024)} KB`
+       return `${Math.round(UU/1024)} KB`
```

#### 18. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L200-L201` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L234-L235) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L200-L201)

```diff
-       const ED = null === DD.draws ? "draws unread" : `${DD.draws} draws`;
-       if (null === DD.gl) return `${DD.kind} ${ED}, GL counts unread`;
+       const pU = null === UU.draws ? "draws unread" : `${UU.draws} draws`;
+       if (null === UU.gl) return `${UU.kind} ${pU}, GL counts unread`;
```

#### 19. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L203` → after: `L237-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L237-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L237-L244) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L203)

```diff
-       return 0 === aD.glCalls && null !== DD.draws && DD.draws > 0 ? `${DD.kind} ${ED}` : `${DD.kind} ${ED}, ${aD.glCalls} GL calls, ${aD.glBufferWrites} buffer writes ${rD(aD.glBufferBytes)}, ${aD.glTextureUploads} texture uploads ${rD(aD.glTextureBytes)}, ${aD.glPrograms} progr … [truncated]
+       return 0 === aU.glCalls && null !== UU.draws && UU.draws > 0 ? `${UU.kind} ${pU}` : `${UU.kind} ${pU}, ${aU.glCalls} GL calls, ${aU.glBufferWrites} buffer writes ${LU(aU.glBufferBytes)}, ${aU.glTextureUploads} texture uploads ${LU(aU.glTextureBytes)}, ${aU.glPrograms} progr … [truncated]
+     }
+ 
+     function SU(UU) {
+       let pU = 0,
+         aU = 0;
+       for (const EU of UU) pU += EU.gpuTimed, aU += EU.gpuUs;
+       return 0 === pU ? "gpu timer read none back" : `gpu timer read ${pU} back, mean ${(0,qU.b)(aU/pU/1e3)} ms`
```

#### 20. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L220-L224` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L261) · [Before (L220-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L220-L224)

```diff
-         return ("number" === typeof cD && cD >= 1e3 || DD.coreEndMs - DD.enteredMs >= 1e3) && !ED.hidden && this.lines < 10 && (this.lines++, mD = function(DD, ED, aD, cD) {
-           const mD = PD(ED, DD.skippedAnimationFrames),
-             kD = 0 === aD.length ? "no frames before it seen" : aD.map(qD).join(" | ");
-           return `stalled frame +${Math.round(DD.enteredMs)} (${DD.kind}): ${mD}, call ${(0,MD.c)(DD.coreEndMs-DD.enteredMs)} ms; the ${aD.length} frames before, oldest first: ${kD}; itself: ${qD(cD)}; ${function(DD){let ED=0,aD=0;for(const cD of DD)ED+=cD.gpuTimed,aD+=cD.gpuUs;r … [truncated]
-         }(DD, cD, this.before, aD), 10 === this.lines && (mD += "; later stalled frames unlogged")), this.before.push(aD), this.before.length > 4 && this.before.shift(), mD
+         return ("number" === typeof EU && EU >= 1e3 || UU.coreEndMs - UU.enteredMs >= 1e3) && !pU.hidden && this.lines < 10 && (this.lines++, cU = jU(UU, EU, this.before, aU), 10 === this.lines && (cU += "; later stalled frames unlogged")), this.before.push(aU), this.before.lengt … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L240` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L277) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L240)

```diff
-           draws: null === DD.census ? null : "drawn" === DD.kind ? (0, nD.d)(DD.census) : 0,
+           draws: null === UU.census ? null : "drawn" === UU.kind ? (0, sU.c)(UU.census) : 0,
```

#### 22. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L282` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L329) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L282)

```diff
-       return aD >= 10 ? `${Math.round(aD)}` : aD.toFixed(1).replace(/\.0$/, "")
+       return aU >= 10 ? `${Math.round(aU)}` : aU.toFixed(1).replace(/\.0$/, "")
```

#### 23. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L286` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L333) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L286)

```diff
-       return `${(DD/ED/1024).toFixed(1)} KiB`
+       return `${(UU/pU/1024).toFixed(1)} KiB`
```

#### 24. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L303-L304` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L365-L366) · [Before (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L303-L304)

```diff
-         cD = [`${Math.round(aD)}s: ${DD.drawn} drawn (${(DD.drawn/aD).toFixed(1)}/s), ${DD.paced} paced, ${DD.frames-DD.drawn-DD.paced} skipped`, `gap max ${Math.round(DD.gapMaxMs)} ms, ${DD.longGaps} over 50 ms`, ...null === ED.compiles ? [] : [ED.compiles], `render cpu ${DD.dra … [truncated]
-       null !== ED.gpu && cD.push(`gpu ${ED.gpu.timed?(ED.gpu.us/ED.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${ED.gpu.timed} timed`);
+         EU = [`${Math.round(aU)}s: ${UU.drawn} drawn (${(UU.drawn/aU).toFixed(1)}/s), ${UU.paced} paced, ${UU.frames-UU.drawn-UU.paced} skipped`, `gap max ${Math.round(UU.gapMaxMs)} ms, ${UU.longGaps} over 50 ms`, ...null === pU.compiles ? [] : [pU.compiles], `render cpu ${UU.dra … [truncated]
+       null !== pU.gpu && EU.push(`gpu ${pU.gpu.timed?(pU.gpu.us/pU.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${pU.gpu.timed} timed`);
```

#### 25. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L306-L320` → after: `L368-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L368-L369) · [Before (L306-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L306-L320)

```diff
-       cD.push(null === mD ? "draws none yet" : `draws ${(0,nD.d)(mD)} (terrain ${mD.terrainOpaque}+${mD.terrainTransparent}, pack ${mD.terrainPack}, meshes ${mD.regular+mD.thin+mD.line+mD.text} (${mD.text} text, ${mD.thin} thin, ${mD.line} line), sky ${mD.earthSky+mD.skyMeshes},  … [truncated]
-       const kD = null !== mD && null !== ED.censusBefore ? function(DD, ED, aD) {
-         const cD = aD => ED[aD] - DD[aD] >>> 0,
-           mD = cD("glCalls");
-         if (aD <= 0 || 0 === mD || mD >= xD) return null;
-         let kD = mD;
-         const TD = [];
-         for (const [vD, nD, sD] of LD) {
-           const DD = cD(vD),
-             ED = void 0 === sD ? 0 : cD(sD);
-           if (kD -= DD, kD < 0 || ED >= xD) return null;
-           TD.push(`${nD} ${XD(DD,aD)}${void 0===sD?"":` of ${oD(ED,aD)}`}`)
-         }
-         return `gl calls ${XD(mD,aD)} a drawn frame (${TD.join(", ")}, other ${XD(kD,aD)})`
-       }(ED.censusBefore, mD, DD.drawn) : null;
+       EU.push(null === cU ? "draws none yet" : `draws ${(0,sU.c)(cU)} (terrain ${cU.terrainOpaque}+${cU.terrainTransparent}, pack ${cU.terrainPack}, meshes ${cU.regular+cU.thin+cU.line+cU.text} (${cU.text} text, ${cU.thin} thin, ${cU.line} line), sky ${cU.earthSky+cU.skyMeshes},  … [truncated]
+       const XU = null !== cU && null !== pU.censusBefore ? gU(pU.censusBefore, cU, UU.drawn) : null;
```

#### 26. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L322-L323` → after: `L371-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L371-L372) · [Before (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L322-L323)

```diff
-       const TD = null === ED.gpuBytesBefore ? "" : ` (${ED.gpuBytes>=ED.gpuBytesBefore?"+":"-"}${RD(Math.abs(ED.gpuBytes-ED.gpuBytesBefore))})`;
-       return cD.push(`gpu mem ${RD(ED.gpuBytes)} MiB${TD}`), cD.push(`pending ${ED.pending}`, "terrain " + (ED.terrainDrawn ? "drawn" : "not drawn yet")), ED.eventsUnlogged > 0 && cD.push(`${ED.eventsUnlogged} events unlogged`), cD.join("; ")
+       const dU = null === pU.gpuBytesBefore ? "" : ` (${pU.gpuBytes>=pU.gpuBytesBefore?"+":"-"}${tU(Math.abs(pU.gpuBytes-pU.gpuBytesBefore))})`;
+       return EU.push(`gpu mem ${tU(pU.gpuBytes)} MiB${dU}`), EU.push(`pending ${pU.pending}`, "terrain " + (pU.terrainDrawn ? "drawn" : "not drawn yet")), pU.eventsUnlogged > 0 && EU.push(`${pU.eventsUnlogged} events unlogged`), EU.join("; ")
```

#### 27. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L330` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L379) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L330)

```diff
-         return this.logged >= 20 || this.seen.has(DD) ? (this.unlogged++, null) : (this.seen.add(DD), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${DD}` : DD)
+         return this.logged >= 20 || this.seen.has(UU) ? (this.unlogged++, null) : (this.seen.add(UU), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${UU}` : UU)
```

#### 28. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L339` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L388) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L339)

```diff
-       (0, CD.k)("renderlite", DD)
+       (0, MU.h)("renderlite", UU)
```

#### 29. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L343-L348` → after: `L392-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L392-L393) · [Before (L343-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L343-L348)

```diff
-         this.frames = new JD, this.slowFrames = new GD, this.stalls = new BD, this.decodeLines = 0, this.events = new zD, this.programLines = new WD, this.compileSummary = new eD("webgpu compiles"), this.compileTimes = new bD, this.hidden = new jD.e, this.session = null, this.sam … [truncated]
-           const ED = this.decodeLines < 20 ? function(DD) {
-             var ED;
-             const aD = DD.returnedMs - DD.startMs;
-             return aD < 20 && DD.width * DD.height * 4 < 1048576 ? null : `image decode ${null===DD.url?"bytes":null!==(ED=DD.url.split("?")[0].split("/").pop())&&void 0!==ED?ED:DD.url} ${DD.width}x${DD.height} (${Math.round(DD.bytes/1024)} KB PNG) +${Math.round(DD.startMs)}: cal … [truncated]
-           }(DD) : null;
+         this.frames = new QU, this.slowFrames = new PU, this.stalls = new iU, this.decodeLines = 0, this.events = new wU, this.programLines = new fU, this.compileSummary = new rU("webgpu compiles"), this.compileTimes = new TU, this.hidden = new bU.c, this.session = null, this.sam … [truncated]
+           const pU = this.decodeLines < 20 ? IU(UU) : null;
```

#### 30. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L353` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L398) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L353)

```diff
-         }, this.My = () => {
+         }, this.rA = () => {
```

#### 31. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L356` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L401) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L356)

```diff
-             mD = (0, uD.e)(),
+             cU = (0, vU.j)(),
```

#### 32. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L362-L364` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L407) · [Before (L362-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L362-L364)

```diff
-           if (! function(DD) {
-               return DD < 12 || (DD - 12) % 3 === 2
-             }(this.windows++)) return;
+           if (!eU(this.windows++)) return;
```

#### 33. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L366-L367` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L409-L410) · [Before (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L366-L367)

```diff
-           const sD = aD.headerWord(vD.lb.GpuTimed),
-             yD = aD.headerWord(vD.lb.GpuFrameUs),
+           const hU = aU.headerWord(HU.mb.GpuTimed),
+             AU = aU.headerWord(HU.mb.GpuFrameUs),
```

#### 34. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L375` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L418) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L375)

```diff
-           const jD = null !== (DD = null === (ED = (0, ID.kb)((0, cD.y)())) || void 0 === ED ? void 0 : ED.pL()) && void 0 !== DD ? DD : 0;
+           const VU = null !== (UU = null === (pU = (0, DU.hb)((0, EU.t)())) || void 0 === pU ? void 0 : pU.qL()) && void 0 !== UU ? UU : 0;
```

#### 35. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L383-L384` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L426-L427) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L383-L384)

```diff
-             pending: aD.headerWord(vD.lb.RenderPending),
-             terrainDrawn: 0 !== (aD.headerWord(vD.lb.LoadSteps) & vD.Cb.TerrainDrawn),
+             pending: aU.headerWord(HU.mb.RenderPending),
+             terrainDrawn: 0 !== (aU.headerWord(HU.mb.LoadSteps) & HU.Gb.TerrainDrawn),
```

#### 36. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L389-L390` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L432-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L432-L433) · [Before (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L389-L390)

```diff
-           void 0 !== (null === VD || void 0 === VD ? void 0 : VD.meshMaterials) && (fD(`mesh materials ${VD.meshMaterials}`), delete VD.meshMaterials), this.gpuBytes = jD, this.windowStart = kD
-         }, this.webGpu = "webgpu" === (null === DD || void 0 === DD ? void 0 : DD.backend), fD(`${(0,wD.c)(DD)}; client ${mD.o.client} (${mD.o.reason})`), setInterval(this.My, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, SD.o)(this.decoded)
+           void 0 !== (null === bU || void 0 === bU ? void 0 : bU.meshMaterials) && (OU(`mesh materials ${bU.meshMaterials}`), delete bU.meshMaterials), this.gpuBytes = VU, this.windowStart = XU
+         }, this.webGpu = "webgpu" === (null === UU || void 0 === UU ? void 0 : UU.backend), OU(`${(0,WU.c)(UU)}; client ${cU.n.client} (${cU.n.reason})`), setInterval(this.rA, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, nU.r)(this.decoded)
```

#### 37. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L397-L398` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L440-L441) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L397-L398)

```diff
-         const kD = DD.headerWord(vD.lb.RenderUs);
-         this.frames.frame(aD.coreStartMs, ED, "drawn" === ED ? kD : 0);
+         const XU = UU.headerWord(HU.mb.RenderUs);
+         this.frames.frame(aU.coreStartMs, pU, "drawn" === pU ? XU : 0);
```

#### 38. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L407` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L450) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L407)

```diff
-             tickUs: DD.headerWord(vD.lb.TickUs),
+             tickUs: UU.headerWord(HU.mb.TickUs),
```

#### 39. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L409` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L452) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L409)

```diff
-             ticks: DD.headerWord(vD.lb.TicksRun),
+             ticks: UU.headerWord(HU.mb.TicksRun),
```

#### 40. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L411-L417` → after: `L454-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L454-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L454-L460) · [Before (L411-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L411-L417)

```diff
-             netUs: DD.headerWord(vD.lb.NetDrainUs),
-             netKept: DD.headerWord(vD.lb.NetInKept),
-             netStreak: DD.headerWord(vD.lb.NetKeptStreak),
-             sendsUs: DD.headerWord(vD.lb.RenderSendsUs),
-             prepUs: DD.headerWord(vD.lb.RenderPrepUs),
-             drawUs: DD.headerWord(vD.lb.RenderDrawUs),
-             emitUs: DD.headerWord(vD.lb.RenderEmitUs),
+             netUs: UU.headerWord(HU.mb.NetDrainUs),
+             netKept: UU.headerWord(HU.mb.NetInKept),
+             netStreak: UU.headerWord(HU.mb.NetKeptStreak),
+             sendsUs: UU.headerWord(HU.mb.RenderSendsUs),
+             prepUs: UU.headerWord(HU.mb.RenderPrepUs),
+             drawUs: UU.headerWord(HU.mb.RenderDrawUs),
+             emitUs: UU.headerWord(HU.mb.RenderEmitUs),
```

#### 41. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L422` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L465) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L422)

```diff
-         const ID = (0, uD.e)(),
+         const DU = (0, vU.j)(),
```

#### 42. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L428-L429` → after: `L471-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L471-L472) · [Before (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L428-L429)

```diff
-             gpuTimed: DD.headerWord(vD.lb.GpuTimed),
-             gpuUs: DD.headerWord(vD.lb.GpuFrameUs)
+             gpuTimed: UU.headerWord(HU.mb.GpuTimed),
+             gpuUs: UU.headerWord(HU.mb.GpuFrameUs)
```

#### 43. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L440` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L483) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L440)

```diff
-           if (cD >= vD.E.RenderDeviceLost && cD <= vD.E.RenderSerialLinks) this.event(`render error ${(0,sD.Ge)(cD)}${null!==(ED=null===(aD=(0,yD.j)(cD,mD))||void 0===aD?void 0:aD.words)&&void 0!==ED?ED:""} (detail ${mD})`)
+           if (EU >= HU.M.RenderDeviceLost && EU <= HU.M.RenderSerialLinks) this.event(`render error ${(0,hU.Le)(EU)}${null!==(pU=null===(aU=(0,AU.g)(EU,cU))||void 0===aU?void 0:aU.words)&&void 0!==pU?pU:""} (detail ${cU})`)
```

#### 44. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L444` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L487) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L444)

```diff
-         this.censusAtStart = null, this.event(`render reload: ${DD?"webgpu":"gl"} ${aD}, losses ${ED}${void 0===cD?"":`: ${cD}`}`)
+         this.censusAtStart = null, this.event(`render reload: ${UU?"webgpu":"gl"} ${aU}, losses ${pU}${void 0===EU?"":`: ${EU}`}`)
```

#### 45. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L448-L449` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L491-L492) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L448-L449)

```diff
-           mD = 3 === (null === cD || void 0 === cD ? void 0 : cD.length) ? `vertex arrays ${cD[0]}, keyed draws peak ${cD[1]} (sweep floor ${cD[2]})` : "vertex arrays unnoted";
-         this.censusAtStart = null, this.event(`gl context lost ${DD?"in game":"at home"}: ${mD}, render distance ${null!==aD&&void 0!==aD?aD:"none"}`)
+           cU = 3 === (null === EU || void 0 === EU ? void 0 : EU.length) ? `vertex arrays ${EU[0]}, keyed draws peak ${EU[1]} (sweep floor ${EU[2]})` : "vertex arrays unnoted";
+         this.censusAtStart = null, this.event(`gl context lost ${UU?"in game":"at home"}: ${cU}, render distance ${null!==aU&&void 0!==aU?aU:"none"}`)
```

#### 46. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L452-L460` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L495) · [Before (L452-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L452-L460)

```diff
-         fD(function(DD) {
-           let {
-             at: ED,
-             sinceBoundMs: aD,
-             rendererBound: cD,
-             shownBy: mD
-           } = DD;
-           return `first view playable at ${ED} ms, ${null===aD?"player never bound":`${Math.round(aD)} ms since the player was bound`}, ${null!==mD?`by the ${mD.backstop} backstop, ${mD.cause}`:cD?"drawn whole":"no renderer"}`
-         }(DD)), this.slowFrames.viewed(DD.at, this.hidden.totals(performance.now()).hiddenMs)
+         OU(KU(UU)), this.slowFrames.viewed(UU.at, this.hidden.totals(performance.now()).hiddenMs)
```

#### 47. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L468-L470` → after: `L503-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L503-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L503-L505) · [Before (L468-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L468-L470)

```diff
-         const mD = null !== cD && 0 !== cD.lastError ? `, last error ${(0,sD.Ge)(cD.lastError)} (detail ${cD.lastErrorDetail})` : "",
-           kD = aD instanceof Error ? `${aD.name}: ${aD.message}` : null === aD || void 0 === aD ? "" : String(aD);
-         this.event(`core stopped at ${ED}${mD}${kD&&`: ${kD}`}`)
+         const cU = null !== EU && 0 !== EU.lastError ? `, last error ${(0,hU.Le)(EU.lastError)} (detail ${EU.lastErrorDetail})` : "",
+           XU = aU instanceof Error ? `${aU.name}: ${aU.message}` : null === aU || void 0 === aU ? "" : String(aU);
+         this.event(`core stopped at ${pU}${cU}${XU&&`: ${XU}`}`)
```

#### 48. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L479-L480` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L514-L515) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L479-L480)

```diff
-           aD = (0, uD.e)();
-         this.censusAtStart = null === ED || ED.isStopped || !0 !== (null === aD || void 0 === aD ? void 0 : aD.isCoreRunning) ? null : (0, nD.g)(aD.api), null === ED || ED.isStopped ? this.sampled = null : (this.sampled = ED, this.gpuTimed = ED.headerWord(vD.lb.GpuTimed), this.gp … [truncated]
+           aU = (0, vU.j)();
+         this.censusAtStart = null === pU || pU.isStopped || !0 !== (null === aU || void 0 === aU ? void 0 : aU.isCoreRunning) ? null : (0, sU.g)(aU.api), null === pU || pU.isStopped ? this.sampled = null : (this.sampled = pU, this.gpuTimed = pU.headerWord(HU.mb.GpuTimed), this.gp … [truncated]
```

#### 49. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L494-L495` → after: `L529-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L529-L530) · [Before (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L494-L495)

```diff
-           const DD = (0, kD.e)();
-           fD(`prejoin ${ED.prejoin}${null===DD?"":`; ${DD}`}`)
+           const UU = (0, XU.f)();
+           OU(`prejoin ${pU.prejoin}${null===UU?"":`; ${UU}`}`)
```

#### 50. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L497` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L532) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L497)

```diff
-         void 0 !== (null === ED || void 0 === ED ? void 0 : ED.underwaterPrewarm) && ED.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = ED.underwaterPrewarm, fD(`underwater ${ED.underwaterPrewarm}`))
+         void 0 !== (null === pU || void 0 === pU ? void 0 : pU.underwaterPrewarm) && pU.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = pU.underwaterPrewarm, OU(`underwater ${pU.underwaterPrewarm}`))
```

#### 51. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L502` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L537) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L502)

```diff
-         this.gridLogged || void 0 === ED || (this.gridLogged = !0, fD(`gl1 grid ${ED}`))
+         this.gridLogged || void 0 === pU || (this.gridLogged = !0, OU(`gl1 grid ${pU}`))
```

#### 52. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L509-L511` → after: `L544-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L544-L546) · [Before (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L509-L511)

```diff
-           cD = (0, TD.q)(),
-           mD = void 0 === (null === aD || void 0 === aD ? void 0 : aD.parallelCompile) ? "" : `; parallel compile ${aD.parallelCompile}`;
-         fD(`renderer gl ${cD?`${cD.vendor} / ${cD.renderer}`:"(not read)"}; terrain fetch ${null!==(DD=null===aD||void 0===aD?void 0:aD.fetch)&&void 0!==DD?DD:"(not noted)"}${mD}`), fD(`renderer caps ${null!==(ED=null===aD||void 0===aD?void 0:aD.caps)&&void 0!==ED?ED:"(not noted) … [truncated]
+           EU = (0, dU.u)(),
+           cU = void 0 === (null === aU || void 0 === aU ? void 0 : aU.parallelCompile) ? "" : `; parallel compile ${aU.parallelCompile}`;
+         OU(`renderer gl ${EU?`${EU.vendor} / ${EU.renderer}`:"(not read)"}; terrain fetch ${null!==(UU=null===aU||void 0===aU?void 0:aU.fetch)&&void 0!==UU?UU:"(not noted)"}${cU}`), OU(`renderer caps ${null!==(pU=null===aU||void 0===aU?void 0:aU.caps)&&void 0!==pU?pU:"(not noted) … [truncated]
```

#### 53. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L517` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L552) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L517)

```diff
-       return (0, FD.i)(), hD ??= new lD(DD), hD
+       return (0, VU.e)(), pp ??= new Up(UU), pp
```

#### 54. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L520` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L555) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L520)

```diff
-   8284: (DD, ED, aD) => {
+   8433: (UU, pU, aU) => {
```

#### 55. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L524` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L559) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L524)

```diff
-     var cD = aD(6582);
+     var EU = aU(6698);
```

#### 56. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L528` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L563) · [Before (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L528)

```diff
-       let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, cD.g)();
+       let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, EU.f)();
```

#### 57. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L530-L533` → after: `L565-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L565-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L565-L568) · [Before (L530-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L530-L533)

```diff
-       const mD = DD.adapter ? `${DD.adapter.vendor}/${DD.adapter.architecture}` : "none",
-         kD = null !== (ED = DD.featureLevel) && void 0 !== ED ? ED : DD.adapter ? "core" : "none",
-         TD = null === aD ? "" : `, android_compat_webgpu_v1 ${aD}`;
-       return `backend ${DD.backend}: reason ${DD.reason}, source ${DD.source}, adapter ${mD}, featureLevel ${kD}${TD}`
+       const cU = UU.adapter ? `${UU.adapter.vendor}/${UU.adapter.architecture}` : "none",
+         XU = null !== (pU = UU.featureLevel) && void 0 !== pU ? pU : UU.adapter ? "core" : "none",
+         dU = null === aU ? "" : `, android_compat_webgpu_v1 ${aU}`;
+       return `backend ${UU.backend}: reason ${UU.reason}, source ${UU.source}, adapter ${cU}, featureLevel ${XU}${dU}`
```

#### 58. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L536` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L571) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L536)

```diff
-   45198: (DD, ED, aD) => {
+   45358: (UU, pU, aU) => {
```

#### 59. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L538` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L573) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L538)

```diff
-       d: () => TD,
+       c: () => dU,
```

#### 60. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L542-L543` → after: `L577-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L577-L578) · [Before (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L542-L543)

```diff
-     var cD = aD(44745),
-       mD = aD(42683);
+     var EU = aU(44920),
+       cU = aU(42927);
```

#### 61. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L560-L561` → after: `L595-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L595-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L595-L596) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L560-L561)

```diff
-       if (DD.queries.drawCensus() < cD.tb.BYTES) return null;
-       const ED = DD.memoryData(DD.scratch(), cD.tb.BYTES, 4, "the draw census");
+       if (UU.queries.drawCensus() < EU.yb.BYTES) return null;
+       const pU = UU.memoryData(UU.scratch(), EU.yb.BYTES, 4, "the draw census");
```

#### 62. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L563-L588` → after: `L598-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L598-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L598-L623) · [Before (L563-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L563-L588)

```diff
-         terrainOpaque: cD.tb.terrainOpaque(ED, 0),
-         terrainTransparent: cD.tb.terrainTransparent(ED, 0),
-         terrainPack: cD.tb.terrainPack(ED, 0),
-         earthSky: cD.tb.earthSky(ED, 0),
-         skyMeshes: cD.tb.skyMeshes(ED, 0),
-         regular: cD.tb.regular(ED, 0),
-         thin: cD.tb.thin(ED, 0),
-         line: cD.tb.line(ED, 0),
-         text: cD.tb.text(ED, 0),
-         particles: cD.tb.particles(ED, 0),
-         terrainParts: cD.tb.terrainParts(ED, 0),
-         terrainCompiling: cD.tb.terrainCompiling(ED, 0),
-         ringCopiesMax: cD.tb.ringCopiesMax(ED, 0),
-         ringBusyWrites: cD.tb.ringBusyWrites(ED, 0),
-         glCalls: cD.tb.glCalls(ED, 0),
-         glDraws: cD.tb.glDraws(ED, 0),
- ... (10 more removed lines; see GitHub link above)
+         terrainOpaque: EU.yb.terrainOpaque(pU, 0),
+         terrainTransparent: EU.yb.terrainTransparent(pU, 0),
+         terrainPack: EU.yb.terrainPack(pU, 0),
+         earthSky: EU.yb.earthSky(pU, 0),
+         skyMeshes: EU.yb.skyMeshes(pU, 0),
+         regular: EU.yb.regular(pU, 0),
+         thin: EU.yb.thin(pU, 0),
+         line: EU.yb.line(pU, 0),
+         text: EU.yb.text(pU, 0),
+         particles: EU.yb.particles(pU, 0),
+         terrainParts: EU.yb.terrainParts(pU, 0),
+         terrainCompiling: EU.yb.terrainCompiling(pU, 0),
+         ringCopiesMax: EU.yb.ringCopiesMax(pU, 0),
+         ringBusyWrites: EU.yb.ringBusyWrites(pU, 0),
+         glCalls: EU.yb.glCalls(pU, 0),
+         glDraws: EU.yb.glDraws(pU, 0),
+ ... (10 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L608-L640` → after: `L676-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L676-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderLite.js#L676-L677) · [Before (L608-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderLite.js#L608-L640)

```diff
-       const DD = (0, mD.e)();
-       return !0 === (null === DD || void 0 === DD ? void 0 : DD.isCoreRunning) ? function(DD) {
-         const ED = kD(DD);
-         if (null === ED) return [];
-         const {
-           terrainOpaque: aD,
-           terrainTransparent: cD,
-           terrainPack: mD,
-           earthSky: vD,
-           skyMeshes: nD,
-           regular: sD,
-           thin: ID,
-           line: uD,
-           text: yD,
-           particles: SD
-         } = ED;
- ... (17 more removed lines; see GitHub link above)
+       const UU = (0, cU.j)();
+       return !0 === (null === UU || void 0 === UU ? void 0 : UU.isCoreRunning) ? HU(UU.api) : []
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderProbe.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/renderProbe.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff)

#### 1. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderProbe.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderProbe.js#L4)

```diff
-   56326: (DD, ED, aD) => {
+   56610: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11)

```diff
-     var cD = aD(436),
-       mD = aD(7577),
-       kD = aD(2381),
-       TD = aD(7659);
+     var EU = aU(463),
+       cU = aU(7648),
+       XU = aU(2387),
+       dU = aU(7771);
```

#### 3. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderProbe.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderProbe.js#L24)

```diff
-       return `${DD}; ${aD?`os ${aD.os}, gpu ${null!==(mD=aD.gpuFamily)&&void 0!==mD?mD:"unknown"} ${null!==(kD=aD.gpuModel)&&void 0!==kD?kD:"unknown"}`:"device unknown"}, version ${cD.d}; ${ED}`
+       return `${UU}; ${aU?`os ${aU.os}, gpu ${null!==(cU=aU.gpuFamily)&&void 0!==cU?cU:"unknown"} ${null!==(XU=aU.gpuModel)&&void 0!==XU?XU:"unknown"}`:"device unknown"}, version ${EU.b}; ${pU}`
```

#### 4. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderProbe.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderProbe.js#L29)

```diff
-       const aD = null !== (ED = null === DD || void 0 === DD ? void 0 : DD.backend) && void 0 !== ED ? ED : "none";
+       const aU = null !== (pU = null === UU || void 0 === UU ? void 0 : UU.backend) && void 0 !== pU ? pU : "none";
```

#### 5. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderProbe.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderProbe.js#L31)

```diff
-         const DD = (0, TD.i)();
+         const UU = (0, dU.e)();
```

#### 6. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderProbe.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderProbe.js#L36)

```diff
-         return void(0, kD.k)("renderprobe", `decode and particle probes not run: the renderer is ${aD}, and they read WebGL2's draws`)
+         return void(0, XU.h)("renderprobe", `decode and particle probes not run: the renderer is ${aU}, and they read WebGL2's draws`)
```

#### 7. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderProbe.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderProbe.js#L38)

```diff
-       const cD = (0, TD.i)();
+       const EU = (0, dU.e)();
```

#### 8. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L43-L44` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/renderProbe.js#L43-L44) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/renderProbe.js#L43-L44)

```diff
-         of sD)(0, TD.m)(cD, uD, ["1", "pending"], nD, vD).then((DD => {
-         void 0 !== DD && (0, kD.k)("renderprobe", ID(yD, DD, (0, mD.c)(!1)))
+         of hU)(0, dU.f)(EU, vU, ["1", "pending"], sU, HU).then((UU => {
+         void 0 !== UU && (0, XU.h)("renderprobe", DU(AU, UU, (0, cU.d)(!1)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9)

#### 1. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4)

```diff
-   66253: (DD, ED, aD) => {
+   66641: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11)

```diff
-     var cD = aD(428),
-       mD = aD(4700),
-       kD = aD(55094);
+     var EU = aU(447),
+       cU = aU(4816),
+       XU = aU(55280);
```

#### 3. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20)

```diff
-         const cD = (0, mD.e)(DD);
+         const EU = (0, cU.f)(UU);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/scrollDebug.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/scrollDebug.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d)

#### 1. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/scrollDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/scrollDebug.js#L4)

```diff
-   8292: (DD, ED, aD) => {
+   8439: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L16-L17` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17)

```diff
-     var cD = aD(25),
-       mD = aD(2381);
+     var EU = aU(28),
+       cU = aU(2387);
```

#### 3. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/scrollDebug.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/scrollDebug.js#L59)

```diff
-       return `${sD[DD]} ${ED}`
+       return `${hU[UU]} ${pU}`
```

#### 4. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/scrollDebug.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/scrollDebug.js#L71)

```diff
-         return [CD(mD, `${kD?`${DD[mD]} -> ${ED[mD]}`:String(ED[mD])}${TD?` (via ${aD[mD]}..${cD[mD]})`:""}`)]
+         return [MU(cU, `${XU?`${UU[cU]} -> ${pU[cU]}`:String(pU[cU])}${dU?` (via ${aU[cU]}..${EU[cU]})`:""}`)]
```

#### 5. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L81-L82` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82)

```diff
-       const aD = (null !== (ED = DD.getAttribute("class")) && void 0 !== ED ? ED : "").trim().replace(/\s+/g, ".").slice(0, 40);
-       return `${DD.tagName.toLowerCase()}${aD?`.${aD}`:""}`
+       const aU = (null !== (pU = UU.getAttribute("class")) && void 0 !== pU ? pU : "").trim().replace(/\s+/g, ".").slice(0, 40);
+       return `${UU.tagName.toLowerCase()}${aU?`.${aU}`:""}`
```

#### 6. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/scrollDebug.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/scrollDebug.js#L89)

```diff
-         "auto" !== DD && aD.push(`${DD} on ${eD(cD)}`)
+         "auto" !== UU && aU.push(`${UU} on ${CU(EU)}`)
```

#### 7. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/scrollDebug.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/scrollDebug.js#L91)

```diff
-       return `${eD(DD)} touch-action ${ED(DD)}${aD.length>0?` (${aD.join(", ")})`:""}`
+       return `${CU(UU)} touch-action ${pU(UU)}${aU.length>0?` (${aU.join(", ")})`:""}`
```

#### 8. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/scrollDebug.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/scrollDebug.js#L110)

```diff
-           if (this.lines === vD) return this.capped = !0, void this.deps.log(`further changes unlogged: ${vD} lines logged`);
+           if (this.lines === HU) return this.capped = !0, void this.deps.log(`further changes unlogged: ${HU} lines logged`);
```

#### 9. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L112-L115` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115) · [Before (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115)

```diff
-           const FD = null === nD ? "no touch yet" : `touch on ${nD.text}, ${Math.round(this.burstStartMs-nD.atMs)} ms before`,
-             bD = null === mD ? "" : `; inner scroll ${eD(mD)} scrollTop ${yD(mD.scrollTop,1)}`;
-           this.deps.log(`moved over ${Math.round(DD-this.burstStartMs)} ms; ${FD}${bD}: ${jD(cD,aD,sD,uD)}`)
-         }, this.last = DD.read(), this.low = this.last, this.high = this.last, DD.log(`start: ${FD(this.last)}`)
+           const KU = null === sU ? "no touch yet" : `touch on ${sU.text}, ${Math.round(this.burstStartMs-sU.atMs)} ms before`,
+             rU = null === cU ? "" : `; inner scroll ${CU(cU)} scrollTop ${AU(cU.scrollTop,1)}`;
+           this.deps.log(`moved over ${Math.round(UU-this.burstStartMs)} ms; ${KU}${rU}: ${VU(EU,aU,hU,vU)}`)
+         }, this.last = UU.read(), this.low = this.last, this.high = this.last, UU.log(`start: ${KU(this.last)}`)
```

#### 10. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/scrollDebug.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/scrollDebug.js#L125)

```diff
-         this.low = VD(this.low, cD, Math.min), this.high = VD(this.high, cD, Math.max), this.innerScrolled = null !== DD && void 0 !== DD ? DD : this.innerScrolled
+         this.low = bU(this.low, EU, Math.min), this.high = bU(this.high, EU, Math.max), this.innerScrolled = null !== UU && void 0 !== UU ? UU : this.innerScrolled
```

#### 11. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/scrollDebug.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/scrollDebug.js#L133)

```diff
-         inGame: () => "inGame" === cD.d.get("gameState"),
+         inGame: () => "inGame" === EU.e.get("gameState"),
```

#### 12. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/scrollDebug.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/scrollDebug.js#L136)

```diff
-           (0, mD.k)("scroll", DD)
+           (0, cU.h)("scroll", UU)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (170 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4)

```diff
-   14290: (DD, ED, aD) => {
+   14422: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L8-L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L10)

```diff
-       h: () => nD
+       i: () => HU,
+       k: () => dU,
+       l: () => hU
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L12)

```diff
-     var cD = aD(1053);
+     var EU = aU(1104);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L24-L55` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L24) · [Before (L24-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L24-L55)

```diff
-       if ("ios" === DD.os) return function(DD) {
-         if (null !== DD.appIosVersion) return {
-           version: DD.appIosVersion,
-           source: "ios_app"
-         };
-         const ED = (0, cD.e)(DD.userAgent);
-         if (null !== ED) return {
-           version: ED,
-           source: "in_app_browser"
-         };
-         const {
-           browser: aD,
-           os: mD
-         } = DD.agent;
-         if ("Safari" === aD.name && aD.version) return {
-           version: aD.version,
- ... (16 more removed lines; see GitHub link above)
+       if ("ios" === UU.os) return sU(UU);
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L72-L74` → after: `L41-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L41-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L41-L76) · [Before (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L72-L74)

```diff
-       if ("none" === ED.source) return ED.why ? `? (${ED.why})` : "?";
-       const aD = "client_hints" === ED.source && "windows" === DD.os ? `${nD(ED.version)}, ` : "";
-       return `${ED.version} (${aD}${kD[ED.source]})`
+       if ("none" === pU.source) return pU.why ? `? (${pU.why})` : "?";
+       const aU = "client_hints" === pU.source && "windows" === UU.os ? `${hU(pU.version)}, ` : "";
+       return `${pU.version} (${aU}${XU[pU.source]})`
+     }
+ 
+     function sU(UU) {
+       if (null !== UU.appIosVersion) return {
+         version: UU.appIosVersion,
+         source: "ios_app"
+       };
+       const pU = (0, EU.g)(UU.userAgent);
+       if (null !== pU) return {
+         version: pU,
+         source: "in_app_browser"
+       };
+       const {
+ ... (20 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L84` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L86) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L84)

```diff
-       return (null !== (ED = DD.fullVersionList) && void 0 !== ED ? ED : []).filter((DD => {
+       return (null !== (pU = UU.fullVersionList) && void 0 !== pU ? pU : []).filter((UU => {
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L100-L101` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L102-L103) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L100-L101)

```diff
-         }))) && void 0 !== ED ? ED : aD[0];
-       return null !== cD && void 0 !== cD ? cD : null
+         }))) && void 0 !== pU ? pU : aU[0];
+       return null !== EU && void 0 !== EU ? EU : null
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L110` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L112) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L110)

```diff
-         return `${ED} ${aD}`
+         return `${pU} ${aU}`
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L112` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L114) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L112)

```diff
-       return `${DD.platform} ${DD.platformVersion||"?"}, ${ED.join(", ")||"?"}, ${DD.architecture||"?"} ${DD.bitness||"?"}-bit, model ${DD.model||"?"}, mobile ${DD.mobile}`
+       return `${UU.platform} ${UU.platformVersion||"?"}, ${pU.join(", ")||"?"}, ${UU.architecture||"?"} ${UU.bitness||"?"}-bit, model ${UU.model||"?"}, mobile ${UU.mobile}`
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L115` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L117) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L115)

```diff
-   43630: (DD, ED, aD) => {
+   43831: (UU, pU, aU) => {
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L119-L121` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L121-L123) · [Before (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L119-L121)

```diff
-     var cD = aD(6374),
-       mD = aD(43639),
-       kD = aD(43623);
+     var EU = aU(6496),
+       cU = aU(43838),
+       XU = aU(43823);
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L155-L156` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L157-L158) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L155-L156)

```diff
-       let aD = jD(`?${ED}`).slice(1);
-       return aD === ED && (aD = FD(ED)), aD === ED ? DD : encodeURIComponent(aD)
+       let aU = VU(`?${pU}`).slice(1);
+       return aU === pU && (aU = KU(pU)), aU === pU ? UU : encodeURIComponent(aU)
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L162-L164` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L164-L166) · [Before (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L162-L164)

```diff
-         const kD = (null !== (mD = CD(aD)) && void 0 !== mD ? mD : aD).toLowerCase();
-         if (vD.has(kD)) return `${ED}${aD}=${sD}`;
-         if (nD.has(kD) && "" !== cD) return `${ED}${aD}=<masked>`;
+         const XU = (null !== (cU = MU(aU)) && void 0 !== cU ? cU : aU).toLowerCase();
+         if (HU.has(XU)) return `${pU}${aU}=${hU}`;
+         if (sU.has(XU) && "" !== EU) return `${pU}${aU}=<masked>`;
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L166-L167` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L168-L169) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L166-L167)

```diff
-         return TD === cD ? DD : `${ED}${aD}=${TD}`
-       })).replace(uD, `$1${sD}`) : DD
+         return dU === EU ? UU : `${pU}${aU}=${dU}`
+       })).replace(vU, `$1${hU}`) : UU
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L176` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L178) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L176)

```diff
-       return SD.test(DD) ? sD : jD(DD)
+       return nU.test(UU) ? hU : VU(UU)
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L192-L202` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L205) · [Before (L192-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L192-L202)

```diff
-       return WD(DD.properties), WD(DD.properties.$set), WD(DD.properties.$set_once), WD(DD.$set), WD(DD.$set_once),
-         function(DD) {
-           if (Array.isArray(DD))
-             for (const ED of DD) {
-               const DD = null === ED || void 0 === ED ? void 0 : ED.data;
-               if (!DD || "object" !== typeof DD) continue;
-               "string" === typeof DD.href && (DD.href = jD(DD.href));
-               const aD = DD.payload;
-               aD && "object" === typeof aD && (ED.type === cD.c.Plugin && "string" === typeof DD.plugin && DD.plugin.includes("console") ? wD(aD) : WD(aD))
-             }
-         }(ED), DD
+       return TU(UU.properties), TU(UU.properties.$set), TU(UU.properties.$set_once), TU(UU.$set), TU(UU.$set_once), WU(pU), UU
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L213` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L216) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L213)

```diff
-       return "style" === cD ? ED.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : GD.has(cD) && "A" !== aD.tagName ? eD(DD, ED) : AD.has(cD) || PD.has(cD) || cD.startsWith("data-pad-") && !ND.has(cD) ? ED : ED.replace(/\S/g, "*")
+       return "style" === EU ? pU.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : PU.has(EU) && "A" !== aU.tagName ? CU(UU, pU) : lU.has(EU) || RU.has(EU) || EU.startsWith("data-pad-") && !FU.has(EU) ? pU : pU.replace(/\S/g, "*")
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L224-L225` → after: `L227-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L227-L228) · [Before (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L224-L225)

```diff
-       const [aD = "", ...cD] = ED.pathname.split("/").slice(1), mD = `/${aD}${cD.some((DD=>""!==DD))?"/*":""}`;
-       return DD.startsWith("/") ? mD : `${ED.origin}${mD}`
+       const [aU = "", ...EU] = pU.pathname.split("/").slice(1), cU = `/${aU}${EU.some((UU=>""!==UU))?"/*":""}`;
+       return UU.startsWith("/") ? cU : `${pU.origin}${cU}`
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L234-L240` → after: `L237-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L237-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L237-L241) · [Before (L234-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L234-L240)

```diff
-       ! function(DD) {
-         if (Array.isArray(DD))
-           for (const ED of DD) {
-             const DD = null === ED || void 0 === ED ? void 0 : ED.data;
-             DD && "object" === typeof DD && ("string" === typeof DD.href && (DD.href = QD(DD.href)), DD.payload && "object" === typeof DD.payload && rD(DD.payload))
-           }
-       }(DD.properties.$snapshot_data), rD(DD.properties), "$screen" === DD.event && String(DD.properties.$screen_name).startsWith("custom: ") && (DD.properties.$screen_name = `custom: ${String(DD.properties.game_analytics_id)}`), rD(DD.properties.$set), rD(DD.properties.$set_once … [truncated]
+       if (Array.isArray(UU))
+         for (const pU of UU) {
+           const UU = null === pU || void 0 === pU ? void 0 : pU.data;
+           UU && "object" === typeof UU && ("string" === typeof UU.href && (UU.href = zU(UU.href)), UU.payload && "object" === typeof UU.payload && BU(UU.payload))
+         }
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L242` → after: `L243-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L243-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L243-L247) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L242)

```diff
-     const BD = cD.i.map((DD => `.${DD}`)).join(", "),
+ 
+     function YU(UU) {
+       uU(UU.properties.$snapshot_data), BU(UU.properties), "$screen" === UU.event && String(UU.properties.$screen_name).startsWith("custom: ") && (UU.properties.$screen_name = `custom: ${String(UU.properties.game_analytics_id)}`), BU(UU.properties.$set), BU(UU.properties.$set_onc … [truncated]
+     }
+     const NU = EU.h.map((UU => `.${UU}`)).join(", "),
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L265` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L306) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L265)

```diff
-       return null !== ED && void 0 !== ED && ED.closest(BD) && !ED.closest(JD) ? DD : DD.replace(/\S/g, "*")
+       return null !== pU && void 0 !== pU && pU.closest(NU) && !pU.closest(LU) ? UU : UU.replace(/\S/g, "*")
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L269-L289` → after: `L310-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L310-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L310-L332) · [Before (L269-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L269-L289)

```diff
-       const ED = function(DD) {
-         return DD.anonymised ? {
-           enable_recording_console_log: !1,
-           session_recording: {
-             blockSelector: [...xD, KD].join(", "),
-             maskTextSelector: "*",
-             maskTextFn: DD.showsChat ? iD : null,
-             maskAttributeFn: HD,
-             maskInputFn: null
-           }
-         } : {
-           enable_recording_console_log: !0,
-           session_recording: {
-             blockSelector: [...xD, (ED = DD.ownOrigins, `img[src^="http"]${ED.map((DD=>`:not([src^="${DD}/"])`)).join("")}`)].join(", "),
-             maskTextSelector: DD.showsChat ? JD : `${JD}, ${BD}`,
-             maskAttributeFn: LD,
- ... (5 more removed lines; see GitHub link above)
+       return UU.anonymised ? {
+         enable_recording_console_log: !1,
+         session_recording: {
+           blockSelector: [...eU, ZU].join(", "),
+           maskTextSelector: "*",
+           maskTextFn: UU.showsChat ? JU : null,
+           maskAttributeFn: xU,
+           maskInputFn: null
+         }
+       } : {
+         enable_recording_console_log: !0,
+         session_recording: {
+           blockSelector: [...eU, (pU = UU.ownOrigins, `img[src^="http"]${pU.map((UU=>`:not([src^="${UU}/"])`)).join("")}`)].join(", "),
+           maskTextSelector: UU.showsChat ? LU : `${LU}, ${NU}`,
+           maskAttributeFn: jU,
+           maskInputFn: UU.showsInputs ? iU : null
+ ... (7 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L321-L334` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L364) · [Before (L321-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L321-L334)

```diff
-           return null === aD || (DD.anonymised && qD(aD), "$snapshot" === aD.event ? function(DD, ED) {
-             const {
-               $snapshot_data: aD,
-               $window_id: cD
-             } = DD.properties;
-             try {
-               ED({
-                 windowId: cD,
-                 events: aD
-               })
-             } catch (mD) {
-               console.error("Session replay couldn't take a page recording batch.", mD)
-             }
-           }(aD, DD.onDomBatch) : DD.onTimelineEvent(aD)), null
+           return null === aU || (UU.anonymised && YU(aU), "$snapshot" === aU.event ? tU(aU, UU.onDomBatch) : UU.onTimelineEvent(aU)), null
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L360-L373` → after: `L390-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L390-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L390-L411) · [Before (L360-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L373)

```diff
-     var lD = aD(6455),
-       hD = aD(7570),
-       YD = aD(7581),
-       UD = aD(918),
-       pD = aD(925),
-       gD = aD(6435),
-       ZD = aD(2388),
-       OD = aD(14290),
-       dD = aD(14287),
-       DE = aD(104),
-       EE = aD(938),
-       aE = aD(1062),
-       cE = aD(944),
-       mE = aD(7599);
+ 
+     function gU() {
+       const UU = oU().rrwebPlugins,
+         pU = UU.getRecordConsolePlugin;
+       UU.getRecordConsolePlugin = () => pU({
+         level: ["warn", "error", "assert"]
+       })
+     }
+     var mU = aU(6571),
+       wU = aU(7640),
+       OU = aU(7650),
+       Up = aU(993),
+       pp = aU(996),
+       ap = aU(6551),
+       Ep = aU(2395),
+       cp = aU(14422),
+ ... (6 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L383` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L421) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L383)

```diff
-       const ED = (0, EE.d)();
+       const pU = (0, Hp.b)();
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L385` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L423) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L385)

```diff
-         ["device_pixel_ratio", Math.round(100 * (0, cE.e)()) / 100],
+         ["device_pixel_ratio", Math.round(100 * (0, hp.c)()) / 100],
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L387` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L425) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L387)

```diff
-         ["display_gamut", null !== (DD = ["rec2020", "p3"].find((DD => matchMedia(`(color-gamut: ${DD})`).matches))) && void 0 !== DD ? DD : "srgb"],
+         ["display_gamut", null !== (UU = ["rec2020", "p3"].find((UU => matchMedia(`(color-gamut: ${UU})`).matches))) && void 0 !== UU ? UU : "srgb"],
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L398-L400` → after: `L436-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L436-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L436-L438) · [Before (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L398-L400)

```diff
-         ["gpu_family", (0, pD.t)()],
-         ["gpu_class", (0, UD.r)(DD)],
-         ["gpu_model", (0, pD.w)()]
+         ["gpu_family", (0, pp.x)()],
+         ["gpu_class", (0, Up.t)(UU)],
+         ["gpu_model", (0, pp.A)()]
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L405` → after: `L443-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L443-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L443-L477) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L405)

```diff
-       return void 0 !== DD && TE.test(DD) ? DD : null
+       return void 0 !== UU && Ap.test(UU) ? UU : null
+     }
+ 
+     function bp(UU) {
+       var pU, aU;
+       const EU = (0, dp.getOperatingSystem)(),
+         cU = Vp(null === UU || void 0 === UU ? void 0 : UU.platformVersion),
+         XU = null === UU ? null : (0, cp.e)(UU),
+         dU = Vp(null === XU || void 0 === XU ? void 0 : XU.version),
+         HU = (0, cp.k)({
+           os: EU,
+           userAgent: navigator.userAgent,
+           agent: (0, dp.getUserAgentDetails)(),
+           appIosVersion: sp.m,
+           hintsPlatformVersion: null !== cU && void 0 !== cU ? cU : void 0
+         }),
+ ... (19 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L412` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L484) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L412)

```diff
-         Promise.all([(0, dD.e)(), (0, mE.v)()]).then((DD => {
+         Promise.all([(0, Xp.e)(), (0, Dp.s)()]).then((UU => {
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L414-L437` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L486) · [Before (L414-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L414-L437)

```diff
-           this.tag(function(DD) {
-             var ED, aD;
-             const cD = (0, DE.getOperatingSystem)(),
-               mD = IE(null === DD || void 0 === DD ? void 0 : DD.platformVersion),
-               kD = null === DD ? null : (0, OD.c)(DD),
-               TD = IE(null === kD || void 0 === kD ? void 0 : kD.version),
-               vD = (0, OD.f)({
-                 os: cD,
-                 userAgent: navigator.userAgent,
-                 agent: (0, DE.getUserAgentDetails)(),
-                 appIosVersion: aE.o,
-                 hintsPlatformVersion: null !== mD && void 0 !== mD ? mD : void 0
-               }),
-               nD = "none" === vD.source || "frozen_user_agent" === vD.source ? null : vD;
-             return vE([
-               ["android_model", (0, mE.f)()],
- ... (8 more removed lines; see GitHub link above)
+           this.tag(bp("string" === typeof pU ? null : pU))
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L439-L447` → after: `L488-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L488-L489) · [Before (L439-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L439-L447)

```diff
-           this.tag(function() {
-             var DD, ED;
-             const aD = null !== (DD = null === (ED = ZD.appBridge.appHello) || void 0 === ED ? void 0 : ED.build) && void 0 !== DD ? DD : "";
-             return vE([
-               ["app_version", (0, hD.d)()],
-               ["app_build", kE.test(aD) ? aD : null]
-             ])
-           }())
-         })), (0, gD.k)((DD => {
+           this.tag(Cp())
+         })), (0, ap.m)((UU => {
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L452` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L494) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452)

```diff
-         const ED = (0, lD.h)(DD, "vs");
+         const pU = (0, mU.g)(UU, "kh");
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L457` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L499) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L457)

```diff
-           ["refresh_hz_band", (0, YD.g)(aD)]
+           ["refresh_hz_band", (0, OU.l)(aU)]
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L464-L465` → after: `L506-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L506-L507) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L464-L465)

```diff
-     var yE = aD(436),
-       SE = aD(806);
+     var Tp = aU(463),
+       fp = aU(871);
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L491` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L533) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L491)

```diff
-         panel_entry_reason: null !== (ED = aD.recording_reason) && void 0 !== ED ? ED : "unknown",
+         panel_entry_reason: null !== (pU = aU.recording_reason) && void 0 !== pU ? pU : "unknown",
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L509` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L551) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L509)

```diff
-       for (const [cD, mD] of Object.entries(ED)) aD[`${DD}${cD}`] = mD;
+       for (const [EU, cU] of Object.entries(pU)) aU[`${UU}${EU}`] = cU;
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L512-L513` → after: `L554-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L554-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L554-L587) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L512-L513)

```diff
-     var eE = aD(1254),
-       bE = aD(7969);
+ 
+     function Fp(UU, pU) {
+       const {
+         recording: aU
+       } = UU, EU = {
+         ...aU.tags,
+         site_used: fp.siteUsed,
+         subsite_used: null !== fp.subsiteUsed && void 0 !== fp.subsiteUsed ? fp.subsiteUsed : "",
+         is_iframed: fp.isIframed,
+         entry_path: location.pathname,
+         ...Wp(),
+         ...lp(aU, pU),
+         client_build: Tp.b
+       };
+       cU.f.register(EU), null !== UU.videoStatus && cU.f.register({
+         replay_video_status: UU.videoStatus
+ ... (18 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L525` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L599) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L525)

```diff
-           suppressed: null !== (cD = null === (mD = aD) || void 0 === mD ? void 0 : mD.suppressed) && void 0 !== cD ? cD : 0
+           suppressed: null !== (EU = null === (cU = aU) || void 0 === cU ? void 0 : cU.suppressed) && void 0 !== EU ? EU : 0
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L545` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L619) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L545)

```diff
-       return cD.pathname = `${cD.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(ED)}`, cD.searchParams.set("timestamp", String(Math.round(aD - 5e3))), cD.toString()
+       return EU.pathname = `${EU.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(pU)}`, EU.searchParams.set("timestamp", String(Math.round(aU - 5e3))), EU.toString()
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L560` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L634) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L560)

```diff
-           error_fingerprint: null !== (mD = ED.fingerprint) && void 0 !== mD ? mD : null,
+           error_fingerprint: null !== (cU = pU.fingerprint) && void 0 !== cU ? cU : null,
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L606` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L680) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L606)

```diff
-           this.unboundKeyPresses.set(aD, (null !== (ED = this.unboundKeyPresses.get(aD)) && void 0 !== ED ? ED : 0) + cD)
+           this.unboundKeyPresses.set(aU, (null !== (pU = this.unboundKeyPresses.get(aU)) && void 0 !== pU ? pU : 0) + EU)
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L618` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L692) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L618)

```diff
-             first_game: null !== (DD = this.gamesJoined[0]) && void 0 !== DD ? DD : "",
+             first_game: null !== (UU = this.gamesJoined[0]) && void 0 !== UU ? UU : "",
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L653-L654` → after: `L727-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L727-L728) · [Before (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L653-L654)

```diff
-         const aD = null !== (ED = this.firstGame.leftAtMs) && void 0 !== ED ? ED : DD;
-         return null !== aD && aD - this.firstGame.joinedAtMs < cD.v
+         const aU = null !== (pU = this.firstGame.leftAtMs) && void 0 !== pU ? pU : UU;
+         return null !== aU && aU - this.firstGame.joinedAtMs < EU.r
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L657-L660` → after: `L731-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L731-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L731-L734) · [Before (L657-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L657-L660)

```diff
-     var NE = aD(715),
-       GE = aD(453),
-       tE = aD(148),
-       KE = aD(1366),
+     var Lp = aU(768),
+       Gp = aU(473),
+       Sp = aU(153),
+       ip = aU(1398),
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L666-L673` → after: `L737-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L737-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L737-L769) · [Before (L666-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L666-L673)

```diff
-       JE = aD(1815),
-       RE = aD(1656),
-       XE = aD(2069),
-       oE = aD(3205),
-       LE = aD(2238),
-       xE = aD(43598),
-       iE = aD(43591),
-       zE = aD(1723);
+       Qp = aU(2760),
+       tp = aU(1849),
+       Jp = aU(31),
+       yp = aU(1846),
+       kp = aU(1715),
+       op = aU(2061),
+       gp = aU(3261),
+       mp = aU(2231),
+       wp = aU(43801),
+       Op = aU(43793),
+       Ua = aU(1784);
+ 
+     function pa(UU) {
+       var pU, aU;
+       if ("undefined" === typeof PerformanceObserver || null === (pU = null === (aU = PerformanceObserver.supportedEntryTypes) || void 0 === aU ? void 0 : aU.includes("long-animation-frame")) || void 0 === pU || !pU) return;
+       let EU = null;
+ ... (17 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L686-L716` → after: `L782-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L782-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L782-L791) · [Before (L686-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L686-L716)

```diff
-             const ED = DD.error;
-             this.captureError("error", DD.message, DD.filename ? `${DD.filename}:${DD.lineno}:${DD.colno}` : null, ED instanceof Error ? ED.name : null, (0, iE.d)(DD))
-           })), window.addEventListener("unhandledrejection", (DD => {
-             const ED = DD.reason;
-             this.captureError("unhandled_rejection", ED instanceof Error ? ED.message : String(ED), null, ED instanceof Error ? ED.name : null, (0, iE.d)(DD))
-           })), BE.l.subscribe("unrecoverableError", (DD => {
-             this.captureError("unrecoverable", DD, null, null, !0)
-           })),
-           function(DD) {
-             var ED, aD;
-             if ("undefined" === typeof PerformanceObserver || null === (ED = null === (aD = PerformanceObserver.supportedEntryTypes) || void 0 === aD ? void 0 : aD.includes("long-animation-frame")) || void 0 === ED || !ED) return;
-             let cD = null;
-             new PerformanceObserver((ED => {
-               for (const kD of ED.getEntries()) {
-                 var aD, mD;
-                 const ED = kD,
- ... (15 more removed lines; see GitHub link above)
+           const pU = UU.error;
+           this.captureError("error", UU.message, UU.filename ? `${UU.filename}:${UU.lineno}:${UU.colno}` : null, pU instanceof Error ? pU.name : null, (0, Op.e)(UU))
+         })), window.addEventListener("unhandledrejection", (UU => {
+           const pU = UU.reason;
+           this.captureError("unhandled_rejection", pU instanceof Error ? pU.message : String(pU), null, pU instanceof Error ? pU.name : null, (0, Op.e)(UU))
+         })), Jp.n.subscribe("unrecoverableError", (UU => {
+           this.captureError("unrecoverable", UU, null, null, !0)
+         })), pa((UU => {
+           this.onFrameHitch(UU)
+         }))
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L721` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L796) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L721)

```diff
-         const ED = (0, RE.zb)().gameRender();
+         const pU = (0, kp.Bb)().gameRender();
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L729` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L804) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L729)

```diff
-         const aD = null !== (DD = ED.contextEvents) && void 0 !== DD ? DD : ED.canvas;
+         const aU = null !== (UU = pU.contextEvents) && void 0 !== UU ? UU : pU.canvas;
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L739` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L814) · [Before (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L739)

```diff
-         const vD = this.errorThrottle.allow(`${DD}:${TD}`, Date.now());
+         const HU = this.errorThrottle.allow(`${UU}:${dU}`, Date.now());
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L744` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L819) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L744)

```diff
-         }), this.replay.addReplayMarker(cD.t.error, {
+         }), this.replay.addReplayMarker(EU.o.error, {
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L756` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L831) · [Before (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L756)

```diff
-         (0, LE.t)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(ED));
+         (0, mp.s)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(pU));
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L759` → after: `L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L834) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L759)

```diff
-           ys: Math.round(ED),
+           wh: Math.round(pU),
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L766-L768` → after: `L841-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L841-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L841-L843) · [Before (L766-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L766-L768)

```diff
-     var lE = aD(10390),
-       hE = aD(442),
-       YE = aD(1415);
+     var Ea = aU(10472),
+       ca = aU(467),
+       Xa = aU(1436);
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L841` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L916) · [Before (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L841)

```diff
-         ED - (null !== aD && void 0 !== aD ? aD : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && cD && mD && kD && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
+         pU - (null !== aU && void 0 !== aU ? aU : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && EU && cU && XU && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L855-L856` → after: `L930-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L930-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L930-L931) · [Before (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L855-L856)

```diff
-     const OE = lE.i.indexOf("first_input"),
-       dE = lE.i.indexOf("first_move"),
+     const Da = Ea.e.indexOf("first_input"),
+       va = Ea.e.indexOf("first_move"),
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L864` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L939) · [Before (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L864)

```diff
-         this.replay = DD, this.quitContext = ED, this.deps = aD, this.ladder = new UE(lE.e, "first_move"), this.frustration = void 0, this.frustrationThrottle = new WE({
+         this.replay = UU, this.quitContext = pU, this.deps = aU, this.ladder = new da(Ea.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new xp({
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L876` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L951) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L876)

```diff
-         this.reachStep("page_loaded"), BE.l.subscribe("sessionReplayStayOpened", (DD => {
+         this.reachStep("page_loaded"), Jp.n.subscribe("sessionReplayStayOpened", (UU => {
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L878` → after: `L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L953) · [Before (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L878)

```diff
-         })), BE.l.subscribe("pointerLockUpdate", (DD => {
+         })), Jp.n.subscribe("pointerLockUpdate", (UU => {
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L880` → after: `L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L955) · [Before (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L880)

```diff
-         })), BE.l.subscribe("localBlockMined", (() => {
+         })), Jp.n.subscribe("localBlockMined", (() => {
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L882` → after: `L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L957) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L882)

```diff
-         })), BE.l.subscribe("blockChangeRefused", (() => {
+         })), Jp.n.subscribe("blockChangeRefused", (() => {
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L884` → after: `L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L959) · [Before (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L884)

```diff
-         })), BE.l.subscribe("controlsTutorialShown", (DD => {
+         })), Jp.n.subscribe("controlsTutorialShown", (UU => {
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L886` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L961) · [Before (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L886)

```diff
-         })), BE.l.subscribe("showShopTouchTutorial", (() => {
+         })), Jp.n.subscribe("showShopTouchTutorial", (() => {
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L888` → after: `L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L963) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L888)

```diff
-         })), BE.l.subscribe("appManagerUpdated|menuStack", (DD => {
+         })), Jp.n.subscribe("appManagerUpdated|menuStack", (UU => {
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L908` → after: `L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L983) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L908)

```diff
-           ladder: new UE(lE.i, "first_move"),
+           ladder: new da(Ea.e, "first_move"),
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L931` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1006) · [Before (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L931)

```diff
-           lastInputAtMs: Math.max(null !== (DD = this.quitContext.getLastInputAtMs()) && void 0 !== DD ? DD : 0, null !== (ED = null === (aD = this.currentStay) || void 0 === aD ? void 0 : aD.playableAtMs) && void 0 !== ED ? ED : 0),
+           lastInputAtMs: Math.max(null !== (UU = this.quitContext.getLastInputAtMs()) && void 0 !== UU ? UU : 0, null !== (pU = null === (aU = this.currentStay) || void 0 === aU ? void 0 : aU.playableAtMs) && void 0 !== pU ? pU : 0),
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L954` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1029) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L954)

```diff
-         const aD = (0, YE.O)(DD);
+         const aU = (0, Xa.M)(UU);
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L957-L958` → after: `L1032-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1032-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1032-L1033) · [Before (L957-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L957-L958)

```diff
-         const cD = "pause" === aD.kind || aD.page === hE.p.SETTINGS;
-         this.menuOpened("pause" === aD.kind ? "pause" : aD.page, cD ? "first_settings_open" : null), cD && !(0, YE.d)(ED) && null !== this.currentStay && this.noteFrustration("menu_toggling")
+         const EU = "pause" === aU.kind || aU.page === ca.t.SETTINGS;
+         this.menuOpened("pause" === aU.kind ? "pause" : aU.page, EU ? "first_settings_open" : null), EU && !(0, Xa.h)(pU) && null !== this.currentStay && this.noteFrustration("menu_toggling")
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L964` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1039) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L964)

```diff
-         const ED = `controls_tutorial_${DD}`;
+         const pU = `controls_tutorial_${UU}`;
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L973` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1048) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L973)

```diff
-         null !== DD && DD.unboundKeyPresses < lE.j && (DD.unboundKeyPresses++, this.deps.publishStayProgress({
+         null !== UU && UU.unboundKeyPresses < Ea.f && (UU.unboundKeyPresses++, this.deps.publishStayProgress({
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L993` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1068) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L993)

```diff
-           furthest_step: null !== (DD = this.ladder.furthest) && void 0 !== DD ? DD : "",
+           furthest_step: null !== (UU = this.ladder.furthest) && void 0 !== UU ? UU : "",
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L998-L999` → after: `L1073-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1073-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1073-L1074) · [Before (L998-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L998-L999)

```diff
-         null !== this.ladder.reach(DD) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(cD.t.step, {
-           step: lE.e.indexOf(DD)
+         null !== this.ladder.reach(UU) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(EU.o.step, {
+           step: Ea.b.indexOf(UU)
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1006` → after: `L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1081) · [Before (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1006)

```diff
-           furthestStep: null !== (aD = ED.ladder.furthest) && void 0 !== aD ? aD : void 0,
+           furthestStep: null !== (aU = pU.ladder.furthest) && void 0 !== aU ? aU : void 0,
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1032` → after: `L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1107) · [Before (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1032)

```diff
-           cD = null !== (DD = null === (ED = this.currentStay) || void 0 === ED ? void 0 : ED.playableAtMs) && void 0 !== DD ? DD : null;
+           EU = null !== (UU = null === (pU = this.currentStay) || void 0 === pU ? void 0 : pU.playableAtMs) && void 0 !== UU ? UU : null;
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1039-L1040` → after: `L1114-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1114-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1114-L1115) · [Before (L1039-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1039-L1040)

```diff
-         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(cD.t.frustration, {
-           signal: lE.h.indexOf(DD)
+         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(EU.o.frustration, {
+           signal: Ea.c.indexOf(UU)
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1052` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1127) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1052)

```diff
-         if (0 === this.moveSubscriptions.length && (null !== (DD = null === (ED = this.currentStay) || void 0 === ED ? void 0 : ED.ladder.furthestStepIndex) && void 0 !== DD ? DD : 1 / 0) < dE) {
+         if (0 === this.moveSubscriptions.length && (null !== (UU = null === (pU = this.currentStay) || void 0 === pU ? void 0 : pU.ladder.furthestStepIndex) && void 0 !== UU ? UU : 1 / 0) < va) {
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1056` → after: `L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1131) · [Before (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1056)

```diff
-           this.moveSubscriptions = [BE.l.subscribe("usedKeyboard", DD), BE.l.subscribe("stickMoved", DD)]
+           this.moveSubscriptions = [Jp.n.subscribe("usedKeyboard", UU), Jp.n.subscribe("stickMoved", UU)]
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1060` → after: `L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1135) · [Before (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1060)

```diff
-         for (const DD of this.moveSubscriptions) BE.l.unsubscribe(DD);
+         for (const UU of this.moveSubscriptions) Jp.n.unsubscribe(UU);
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1069` → after: `L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1157) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1069)

```diff
-       return null !== (ED = ca.find((ED => DD.includes(ED)))) && void 0 !== ED ? ED : "none"
+       return null !== (pU = Va.find((pU => UU.includes(pU)))) && void 0 !== pU ? pU : "none"
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1120-L1128` → after: `L1219-L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1219-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1219-L1220) · [Before (L1120-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1120-L1128)

```diff
-         const ED = function(DD, ED) {
-             var aD, cD;
-             const mD = [];
-             return ka(ED.lastHitchAtMs, DD.nowMs, 15e3) && mD.push("quit_after_hitch"), ka(ED.lastDeathAtMs, DD.nowMs, 15e3) && mD.push("quit_after_death"), DD.loading ? mD.push("quit_during_load") : "page" !== DD.quitFrom || DD.inGame && !DD.menuOpen || mD.push("quit_in_menu"),  … [truncated]
-           }(DD, this.history),
-           aD = function(DD, ED) {
-             var aD;
-             return ka(ED.lastDeathAtMs, DD, 1e4) || ka(null !== (aD = ED.lastErrorAtMs) && void 0 !== aD ? aD : null, DD, 1e4)
-           }(DD.nowMs, this.history),
+         const pU = ra(UU, this.history),
+           aU = Ta(UU.nowMs, this.history),
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1138-L1139` → after: `L1230-L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1230-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1230-L1231) · [Before (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1138-L1139)

```diff
-         ED.includes("quit_during_load") && (cD.last_load_step = null !== (mD = this.lastLoadStep) && void 0 !== mD ? mD : "none");
-         null !== DD.gameName && (cD.game_name_with_variation = DD.gameName, cD.game_name = (0, tE.Gb)(DD.gameName));
+         pU.includes("quit_during_load") && (EU.last_load_step = null !== (cU = this.lastLoadStep) && void 0 !== cU ? cU : "none");
+         null !== UU.gameName && (EU.game_name_with_variation = UU.gameName, EU.game_name = (0, Sp.Mb)(UU.gameName));
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1248` → after: `L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1340) · [Before (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1248)

```diff
-     var na = aD(10402);
+     var qa = aU(10481);
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1263-L1264` → after: `L1355-L1356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1355-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1355-L1356) · [Before (L1263-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1263-L1264)

```diff
-             in_game: "inGame" === QE.d.get("gameState"),
-             menu_open: (0, LE.t)(),
+             in_game: "inGame" === ep.e.get("gameState"),
+             menu_open: (0, mp.s)(),
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1267` → after: `L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1359) · [Before (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1267)

```diff
-         })), BE.l.subscribe("leaveGame", (() => {
+         })), Jp.n.subscribe("leaveGame", (() => {
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1275` → after: `L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1367) · [Before (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1275)

```diff
-         const cD = (0, JE.e)().gameNameWithVariation;
+         const EU = (0, yp.b)().gameNameWithVariation;
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1277-L1278` → after: `L1369-L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1369-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1369-L1370) · [Before (L1277-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1277-L1278)

```diff
-         const mD = null !== (ED = (0, na.e)(DD)) && void 0 !== ED ? ED : DD;
-         this.counts.set(mD, (null !== (aD = this.counts.get(mD)) && void 0 !== aD ? aD : 0) + 1), this.timer ??= setTimeout((() => {
+         const cU = null !== (pU = (0, qa.j)(UU)) && void 0 !== pU ? pU : UU;
+         this.counts.set(cU, (null !== (aU = this.counts.get(cU)) && void 0 !== aU ? aU : 0) + 1), this.timer ??= setTimeout((() => {
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1296` → after: `L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1388) · [Before (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1296)

```diff
-           game_name: null === this.game ? null : (0, tE.Gb)(this.game),
+           game_name: null === this.game ? null : (0, Sp.Mb)(this.game),
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1302` → after: `L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1394) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1302)

```diff
-     var Ia = aD(412);
+     var Ra = aU(434);
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1306` → after: `L1398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1398) · [Before (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1306)

```diff
-       return null !== (ED = null === (aD = Ia.p[DD]) || void 0 === aD ? void 0 : aD.toLowerCase()) && void 0 !== ED ? ED : String(DD)
+       return null !== (pU = null === (aU = Ra.l[UU]) || void 0 === aU ? void 0 : aU.toLowerCase()) && void 0 !== pU ? pU : String(UU)
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1351` → after: `L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1443) · [Before (L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1351)

```diff
-     var Sa = aD(759);
+     var Ia = aU(823);
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1391` → after: `L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1483) · [Before (L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391)

```diff
-         const DD = (0, Sa.d)();
+         const UU = (0, Ia.c)();
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1418-L1443` → after: `L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1537) · [Before (L1418-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1418-L1443)

```diff
-           ! function(DD) {
-             var ED;
-             let aD = !1;
-             const cD = (ED, cD, mD) => {
-               aD || (aD = !0, DD(ED, cD, mD))
-             };
-             if ("undefined" !== typeof PerformanceObserver && null !== (ED = PerformanceObserver.supportedEntryTypes) && void 0 !== ED && ED.includes("first-input")) {
-               const DD = new PerformanceObserver((ED => {
-                 const [aD] = ED.getEntries();
-                 DD.disconnect(), cD(aD.name, aD.startTime, !0)
-               }));
-               return void DD.observe({
-                 type: "first-input",
-                 buffered: !0
-               })
-             }
- ... (10 more removed lines; see GitHub link above)
+           Ba(((UU, pU, aU) => {
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1472` → after: `L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1566) · [Before (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472)

```diff
-             load_ms: Math.round(null !== (DD = null === (ED = Va()) || void 0 === ED ? void 0 : ED.loadEventStart) && void 0 !== DD ? DD : performance.now())
+             load_ms: Math.round(null !== (UU = null === (pU = ua()) || void 0 === pU ? void 0 : pU.loadEventStart) && void 0 !== UU ? UU : performance.now())
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1482` → after: `L1582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1582) · [Before (L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1482)

```diff
-         this.replay = DD, this.quitContext = ED, this.settings = QE.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
+         this.replay = UU, this.quitContext = pU, this.settings = ep.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1485` → after: `L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1585) · [Before (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1485)

```diff
-         BE.l.subscribe("purchaseStarted", (DD => {
+         Jp.n.subscribe("purchaseStarted", (UU => {
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1492` → after: `L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1592) · [Before (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1492)

```diff
-         })), BE.l.subscribe("purchaseEnded", (DD => {
+         })), Jp.n.subscribe("purchaseEnded", (UU => {
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1499` → after: `L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1599) · [Before (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1499)

```diff
-         })), BE.l.subscribe("adRequested", (DD => {
+         })), Jp.n.subscribe("adRequested", (UU => {
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1509` → after: `L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1609) · [Before (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1509)

```diff
-         })), BE.l.subscribe("appManagerUpdated|soundOnFromAd", (DD => {
+         })), Jp.n.subscribe("appManagerUpdated|soundOnFromAd", (UU => {
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1511-L1512` → after: `L1611-L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1611-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1611-L1612) · [Before (L1511-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1511-L1512)

```diff
-         })), BE.l.subscribe("appManagerUpdated|clientEscMenuOptions", (DD => {
-           QE.d.isApplyingDefaults ? this.settings = DD : this.onSettingsChanged(DD)
+         })), Jp.n.subscribe("appManagerUpdated|clientEscMenuOptions", (UU => {
+           ep.e.isApplyingDefaults ? this.settings = UU : this.onSettingsChanged(UU)
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1520-L1521` → after: `L1620-L1621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1620-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1620-L1621) · [Before (L1520-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1520-L1521)

```diff
-           ad_kind: null !== (DD = null === cD || void 0 === cD ? void 0 : cD.adKind) && void 0 !== DD ? DD : "unknown",
-           provider: null !== (ED = null === cD || void 0 === cD ? void 0 : cD.provider) && void 0 !== ED ? ED : null,
+           ad_kind: null !== (UU = null === EU || void 0 === EU ? void 0 : EU.adKind) && void 0 !== UU ? UU : "unknown",
+           provider: null !== (pU = null === EU || void 0 === EU ? void 0 : EU.provider) && void 0 !== pU ? pU : null,
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1538` → after: `L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1638) · [Before (L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1538)

```diff
-           in_game: "inGame" === QE.d.get("gameState")
+           in_game: "inGame" === ep.e.get("gameState")
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1542-L1546` → after: `L1642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1642) · [Before (L1542-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1542-L1546)

```diff
-         Object.assign(this.pendingSettings, function(DD, ED) {
-           const aD = {};
-           for (const cD of Object.keys(ED)) DD[cD] !== ED[cD] && (aD[cD] = ED[cD]);
-           return aD
-         }(this.settings, DD)), this.settings = DD, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
+         Object.assign(this.pendingSettings, Na(this.settings, UU)), this.settings = UU, null !== this.settingsTimer && clearTimeout(this.settingsTimer), this.settingsTimer = setTimeout((() => {
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1556-L1557` → after: `L1652-L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1652-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1652-L1653) · [Before (L1556-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1556-L1557)

```diff
-       switch ((0, NE.n)(DD)) {
-         case GE.c.DISCORD_GUILD:
+       switch ((0, Lp.k)(UU)) {
+         case Gp.e.DISCORD_GUILD:
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1559` → after: `L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1655) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1559)

```diff
-         case GE.c.DISCORD_DM:
+         case Gp.e.DISCORD_DM:
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1580` → after: `L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1676) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580)

```diff
-             BE.l.Ou("sessionReplayGameQuit", {
+             Jp.n.Ov("sessionReplayGameQuit", {
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1582` → after: `L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1678) · [Before (L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1582)

```diff
-               gameName: "string" === typeof cD ? cD : null
+               gameName: "string" === typeof EU ? EU : null
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1585-L1586` → after: `L1681-L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1681-L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1681-L1682) · [Before (L1585-L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1585-L1586)

```diff
-           isMenuOpen: LE.t,
-           isJoinAbandoned: oE.e,
+           isMenuOpen: mp.s,
+           isJoinAbandoned: gp.i,
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1588-L1599` → after: `L1684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1684) · [Before (L1588-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1588-L1599)

```diff
-         }), this.joinLoad = new ya(DD, this.leaves.quitContext), this.flows = function(DD, ED) {
-           return new Ea(DD, ED, {
-             now: () => performance.now(),
-             isTouchScreen: () => QE.d.get("isTouchScreen"),
-             getInputDevice: () => QE.d.get("activeInputDevice"),
-             isPointerLocked: () => null !== document.pointerLockElement,
-             isPageVisible: () => !document.hidden,
-             publishStayProgress: DD => {
-               BE.l.Ou("sessionReplayStayProgress", DD)
-             }
-           })
-         }(DD, this.leaves.quitContext), this.health = new fE(DD, this.leaves.quitContext, this.flows)
+         }), this.joinLoad = new Pa(UU, this.leaves.quitContext), this.flows = Ma(UU, this.leaves.quitContext), this.health = new aa(UU, this.leaves.quitContext, this.flows)
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1605-L1606` → after: `L1690-L1691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1690-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1690-L1691) · [Before (L1605-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1605-L1606)

```diff
-         const aD = QE.d.get("gameState");
-         "inGame" === aD ? this.joinConnectedGame() : "loadingScreen" !== aD && "findingLobby" !== aD || this.leaves.joinStarted(), this.subscribeToGameFlow(), new ba(this.replay, this.leaves.quitContext).start(), new Fa(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
+         const aU = ep.e.get("gameState");
+         "inGame" === aU ? this.joinConnectedGame() : "loadingScreen" !== aU && "findingLobby" !== aU || this.leaves.joinStarted(), this.subscribeToGameFlow(), new La(this.replay, this.leaves.quitContext).start(), new xa(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1609` → after: `L1694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1694) · [Before (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1609)

```diff
-           this.wW()
+           this.ZC()
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1620` → after: `L1705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1705) · [Before (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1620)

```diff
-           const cD = null !== (ED = null === (aD = this.flows.stay) || void 0 === aD ? void 0 : aD.playableAtMs) && void 0 !== ED ? ED : null;
+           const EU = null !== (pU = null === (aU = this.flows.stay) || void 0 === aU ? void 0 : aU.playableAtMs) && void 0 !== pU ? pU : null;
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1629` → after: `L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1714) · [Before (L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1629)

```diff
-         BE.l.subscribe("joinedGame", (DD => {
+         Jp.n.subscribe("joinedGame", (UU => {
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1634-L1635` → after: `L1719-L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1719-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1719-L1720) · [Before (L1634-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1634-L1635)

```diff
-           (0, oE.e)() || this.onJoinedGame(ED, aD)
-         })), BE.l.subscribe("leaveGame", (() => {
+           (0, gp.i)() || this.onJoinedGame(pU, aU)
+         })), Jp.n.subscribe("leaveGame", (() => {
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1637` → after: `L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1722) · [Before (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1637)

```diff
-           const aD = null !== (DD = null === (ED = this.flows.stay) || void 0 === ED ? void 0 : ED.name) && void 0 !== DD ? DD : null;
+           const aU = null !== (UU = null === (pU = this.flows.stay) || void 0 === pU ? void 0 : pU.name) && void 0 !== UU ? UU : null;
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1639` → after: `L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1724) · [Before (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1639)

```diff
-         })), BE.l.subscribe("replayViewer|replayLoaded", (() => {
+         })), Jp.n.subscribe("replayViewer|replayLoaded", (() => {
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1642` → after: `L1727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1727) · [Before (L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1642)

```diff
-         })), BE.l.subscribe("matchmakeAndPlayStepCompleted", (DD => {
+         })), Jp.n.subscribe("matchmakeAndPlayStepCompleted", (UU => {
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1647` → after: `L1732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1732) · [Before (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1647)

```diff
-         })), BE.l.subscribe("leftPlayPage", (() => {
+         })), Jp.n.subscribe("leftPlayPage", (() => {
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1649` → after: `L1734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1734) · [Before (L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1649)

```diff
-         })), BE.l.subscribe("joinFailed", (DD => {
+         })), Jp.n.subscribe("joinFailed", (UU => {
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1657` → after: `L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1742) · [Before (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1657)

```diff
-             game_name_with_variation: (0, JE.e)().requestedGameNameWithVariation,
+             game_name_with_variation: (0, yp.b)().requestedGameNameWithVariation,
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1660` → after: `L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1745) · [Before (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1660)

```diff
-         })), BE.l.subscribe("kickedForAfk", (() => {
+         })), Jp.n.subscribe("kickedForAfk", (() => {
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1662-L1663` → after: `L1747-L1748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1747-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1747-L1748) · [Before (L1662-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1662-L1663)

```diff
-           this.leaves.kickedForAfk(null !== (DD = null === (ED = this.flows.stay) || void 0 === ED ? void 0 : ED.name) && void 0 !== DD ? DD : null)
-         })), BE.l.subscribe("unwantedLeftGame", (DD => {
+           this.leaves.kickedForAfk(null !== (UU = null === (pU = this.flows.stay) || void 0 === pU ? void 0 : pU.name) && void 0 !== UU ? UU : null)
+         })), Jp.n.subscribe("unwantedLeftGame", (UU => {
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1670` → after: `L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1755) · [Before (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1670)

```diff
-         })), BE.l.subscribe("appManagerUpdated|gameState", (DD => {
+         })), Jp.n.subscribe("appManagerUpdated|gameState", (UU => {
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1672` → after: `L1757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1757) · [Before (L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1672)

```diff
-             entry_source: QE.d.get("gameEntrySource")
+             entry_source: ep.e.get("gameEntrySource")
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1676` → after: `L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1761) · [Before (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1676)

```diff
-         })), BE.l.subscribe("appManagerUpdated|gameEntrySource", (DD => {
+         })), Jp.n.subscribe("appManagerUpdated|gameEntrySource", (UU => {
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1680` → after: `L1765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1765) · [Before (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1680)

```diff
-         })), BE.l.subscribe("sessionReplayPlayerKill", (DD => {
+         })), Jp.n.subscribe("sessionReplayPlayerKill", (UU => {
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1690` → after: `L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1775) · [Before (L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1690)

```diff
-         (0, oE.e)() || (0, JE.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
+         (0, gp.i)() || (0, yp.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1700` → after: `L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1785) · [Before (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1700)

```diff
-         } = (0, JE.e)();
+         } = (0, yp.b)();
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1706-L1707` → after: `L1791-L1792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1791-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1791-L1792) · [Before (L1706-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1706-L1707)

```diff
-           cD = QE.d.get("gameEntrySource");
-         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, DD, "autoReconnect" === cD || "manualReconnect" === cD), "inGame" === QE.d.get("gameState") && this.flows.gamePlayable();
+           EU = ep.e.get("gameEntrySource");
+         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, UU, "autoReconnect" === EU || "manualReconnect" === EU), "inGame" === ep.e.get("gameState") && this.flows.gamePlayable();
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1710` → after: `L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1795) · [Before (L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1710)

```diff
-             game_name: (0, tE.Gb)(DD),
+             game_name: (0, Sp.Mb)(UU),
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1714` → after: `L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1799) · [Before (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1714)

```diff
-             is_custom_game: (0, HE.k)(DD),
+             is_custom_game: (0, jp.i)(UU),
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1723` → after: `L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1808) · [Before (L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1723)

```diff
-           $screen_name: kD.is_custom_game ? `custom: ${kD.game_analytics_id}` : kD.game_name
+           $screen_name: XU.is_custom_game ? `custom: ${XU.game_analytics_id}` : XU.game_name
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1753` → after: `L1838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1838) · [Before (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1753)

```diff
-             }), this.replay.addReplayMarker(cD.t.death, kD)
+             }), this.replay.addReplayMarker(EU.o.death, XU)
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1773` → after: `L1858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1858) · [Before (L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1773)

```diff
-         this.flows.My();
+         this.flows.rA();
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1775-L1776` → after: `L1860-L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1860-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1860-L1861) · [Before (L1775-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1775-L1776)

```diff
-         this.replay.addFpsSample(kD && aD && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / ED : null);
-         const TD = kD ? (0, qE.f)() : null;
+         this.replay.addFpsSample(XU && aU && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / pU : null);
+         const dU = XU ? (0, tp.c)() : null;
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1778` → after: `L1863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1863) · [Before (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1778)

```diff
-         (null !== TD && this.replay.addPingSample(TD), this.framesThisTick = 0, this.lastTickMs = DD, this.ticks++, this.ticks % 2 === 0) && (kD && (this.inputSinceActiveMarker || !0 === (null === (vD = (0, xE.d)()) || void 0 === vD ? void 0 : vD.isHeld())) && this.replay.addRepl … [truncated]
+         (null !== dU && this.replay.addPingSample(dU), this.framesThisTick = 0, this.lastTickMs = UU, this.ticks++, this.ticks % 2 === 0) && (XU && (this.inputSinceActiveMarker || !0 === (null === (HU = (0, wp.d)()) || void 0 === HU ? void 0 : HU.isHeld())) && this.replay.addRepl … [truncated]
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1782-L1786` → after: `L1867-L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1867-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1867-L1889) · [Before (L1782-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786)

```diff
-     var Ma = aD(43551),
-       Aa = aD(1546),
-       Pa = aD(1530),
-       Na = aD(43553),
-       Ga = aD(43646);
+     var ia = aU(43772),
+       ja = aU(1572),
+       ea = aU(1577),
+       Qa = aU(43774),
+       ta = aU(43847);
+ 
+     function Ja(UU) {
+       const pU = {
+         ...UU.properties
+       };
+       return void 0 !== UU.$set && (pU.$set = {
+         ...UU.properties.$set,
+         ...UU.$set
+       }), void 0 !== UU.$set_once && (pU.$set_once = {
+         ...UU.$set_once,
+         ...UU.properties.$set_once
+ ... (7 more added lines; see GitHub link above)
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1805` → after: `L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1908) · [Before (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805)

```diff
-       return Na.f.fetch(DD, {
+       return Qa.e.fetch(UU, {
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1811` → after: `L1914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1914) · [Before (L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1811)

```diff
-         signal: (0, Aa.F)(3e4)
+         signal: (0, ja.A)(3e4)
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1818` → after: `L1921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1921) · [Before (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1818)

```diff
-         this.uploadToken = DD, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (ED = … [truncated]
+         this.uploadToken = UU, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (pU = … [truncated]
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1834-L1852` → after: `L1937-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1937-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1939) · [Before (L1834-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1834-L1852)

```diff
-         const aD = function(DD) {
-             const ED = {
-               ...DD.properties
-             };
-             return void 0 !== DD.$set && (ED.$set = {
-               ...DD.properties.$set,
-               ...DD.$set
-             }), void 0 !== DD.$set_once && (ED.$set_once = {
-               ...DD.$set_once,
-               ...DD.properties.$set_once
-             }), void 0 !== DD.$unset && (ED.$unset = DD.$unset), {
-               uuid: DD.uuid,
-               event: DD.event,
-               timestampMs: DD.timestamp.getTime(),
-               properties: JSON.stringify(ED)
-             }
- ... (3 more removed lines; see GitHub link above)
+         const aU = Ja(UU),
+           EU = (0, Qa.h)(JSON.stringify(aU));
+         aU.properties.length > ia.l || aU.event.length > ia.j || ka(this.uploadToken) + EU > ia.e ? console.warn(`Session replay timeline event ${aU.event.slice(0,ia.j)} is too large for index-server; dropped.`) : (this.queue.push({
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1901` → after: `L1988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1988) · [Before (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1901)

```diff
-         for (; this.queue.length > 0 && ED.length < Ma.i && this.queue[0].uploadToken === DD.uploadToken && aD + this.queue[0].bytes <= 32768;) {
+         for (; this.queue.length > 0 && pU.length < ia.g && this.queue[0].uploadToken === UU.uploadToken && aU + this.queue[0].bytes <= 32768;) {
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1918-L1919` → after: `L2005-L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2005-L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2005-L2006) · [Before (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1918-L1919)

```diff
-         for (const kD of DD.events)(++kD.attempts < 3 ? cD : mD).push(kD);
-         mD.length > 0 && (this.settle(DD, mD), console.error(`Session replay timeline: dropped ${mD.length} events after 3 attempts.`)), this.rejournal(DD, cD), this.retries.push(...cD), this.trimToCap()
+         for (const XU of UU.events)(++XU.attempts < 3 ? EU : cU).push(XU);
+         cU.length > 0 && (this.settle(UU, cU), console.error(`Session replay timeline: dropped ${cU.length} events after 3 attempts.`)), this.rejournal(UU, EU), this.retries.push(...EU), this.trimToCap()
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1930` → after: `L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2017) · [Before (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1930)

```diff
-           mD = await this.post(this.url, cD, (0, Na.g)(cD), ED), kD = await (0, Ga.h)(mD)
+           cU = await this.post(this.url, EU, (0, Qa.h)(EU), pU), XU = await (0, ta.e)(cU)
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1934` → after: `L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2021) · [Before (L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1934)

```diff
-         return "dropped" === kD.outcome ? console.error(`Session replay timeline upload failed with ${mD.status}; dropped ${DD.events.length} events.`) : "refused" === kD.outcome && console.warn(`Session replay timeline refused: ${kD.reason}; dropping this recording's events.`),  … [truncated]
+         return "dropped" === XU.outcome ? console.error(`Session replay timeline upload failed with ${cU.status}; dropped ${UU.events.length} events.`) : "refused" === XU.outcome && console.warn(`Session replay timeline refused: ${XU.reason}; dropping this recording's events.`),  … [truncated]
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1937-L1939` → after: `L2024-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2024-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2024-L2026) · [Before (L1937-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1939)

```diff
-     var qa = aD(43530),
-       Ba = aD(7948),
-       Ja = aD(1665);
+     var wa = aU(43752),
+       Oa = aU(8080),
+       UE = aU(1718);
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1950-L2012` → after: `L2037-L2051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2037-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2037-L2051) · [Before (L1950-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1950-L2012)

```diff
-             post: Ha
-           } : {
-             journal: DD.timelineJournal
-           }), this.timeline.start(),
-           function(DD) {
-             const ED = {
-                 supportedCompression: [mD.d.GZipJS],
-                 hasFeatureFlags: !1,
-                 sessionRecording: {
-                   endpoint: "/s/"
-                 },
-                 siteApps: [],
-                 toolbarParams: {},
-                 toolbarVersion: "toolbar",
-                 isAuthenticated: !1
-               },
- ... (47 more removed lines; see GitHub link above)
+           post: oa
+         } : {
+           journal: UU.timelineJournal
+         }), this.timeline.start(), QU(UU.posthog.projectApiKey), cU.f.init(UU.posthog.projectApiKey, kU({
+           apiHost: UU.posthog.apiHost,
+           recordingId: aU.recordingId,
+           recordDom: HU,
+           ownOrigins: [window.location.origin, new URL(ea.clientSideServerUrls.s3Url, window.location.href).origin],
+           anonymised: aU.anonymised,
+           showsChat: (0, EU.E)(aU),
+           showsInputs: (0, EU.G)(aU),
+           allowAutomatedBrowsers: (0, Oa.b)((0, Oa.h)(), !1),
+           onTimelineEvent: UU => {
+             this.timeline.add(UU), "$pageview" === UU.event && UU.properties.$current_url && this.addReplayMarker("$pageview", {
+               href: UU.properties.$current_url
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2014-L2049` → after: `L2053-L2086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2053-L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2053-L2086) · [Before (L2014-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2014-L2049)

```diff
-           }(DD, vD), new uE(this).start(),
-           function(DD) {
-             if (DD) return;
-             const ED = DD => {
-                 mD.f.register({
-                   replay_visit_key: (0, bE.g)(DD)
-                 })
-               },
-               aD = (0, eE.v)();
-             null !== aD && ED(aD), (0, eE.u)(ED)
-           }(aD.anonymised), this.fpsMonitor = new kD.c({
-             onEpisodeStarted: DD => {
-               this.capture("low_fps_started", {
-                 avg_fps: Math.round(DD)
-               }), BE.l.Ou("sessionReplayLowFps", {
-                 low: !0
- ... (20 more removed lines; see GitHub link above)
+           },
+           onDomBatch: UU => {
+             this.takeDomBatch(UU)
+           }
+         })), HU && cU.f.startSessionRecording({
+           sampling: !0
+         }), this.expectedSessionId = aU.recordingId, cU.f.onSessionId((UU => {
+           UU !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${UU} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
+         })), Fp(UU, HU), new rp(this).start(), Zp(aU.anonymised), this.fpsMonitor = new XU.c({
+           onEpisodeStarted: UU => {
+             this.capture("low_fps_started", {
+               avg_fps: Math.round(UU)
+             }), Jp.n.Ov("sessionReplayLowFps", {
+               low: !0
+             })
+           },
+ ... (18 more added lines; see GitHub link above)
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2095` → after: `L2132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2132) · [Before (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2095)

```diff
-         this.heldMarkers.add(cD.t.videoPaused, {
+         this.heldMarkers.add(EU.o.videoPaused, {
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2118-L2124` → after: `L2155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2155) · [Before (L2118-L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2118-L2124)

```diff
-         this.recorderPatched || (this.recorderPatched = !0, function() {
-           const DD = fD().rrwebPlugins,
-             ED = DD.getRecordConsolePlugin;
-           DD.getRecordConsolePlugin = () => ED({
-             level: ["warn", "error", "assert"]
-           })
-         }(), this.markClockOnFullSnapshots())
+         this.recorderPatched || (this.recorderPatched = !0, gU(), this.markClockOnFullSnapshots())
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2134` → after: `L2165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2165) · [Before (L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2134)

```diff
-         this.clockMarked = this.addReplayMarker(cD.t.clock, {
+         this.clockMarked = this.addReplayMarker(EU.o.clock, {
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2197` → after: `L2228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2228) · [Before (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2197)

```diff
-   43530: (DD, ED, aD) => {
+   43752: (UU, pU, aU) => {
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2210` → after: `L2241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2241) · [Before (L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2210)

```diff
-   43553: (DD, ED, aD) => {
+   43774: (UU, pU, aU) => {
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2213-L2214` → after: `L2244-L2245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2244-L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2244-L2245) · [Before (L2213-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2213-L2214)

```diff
-       f: () => TD,
-       g: () => kD
+       e: () => dU,
+       h: () => XU
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2216` → after: `L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2247) · [Before (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2216)

```diff
-     var cD = aD(2320);
+     var EU = aU(2331);
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2240` → after: `L2271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2271) · [Before (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2240)

```diff
-           if (TD(), null !== (nD = ED.signal) && void 0 !== nD && nD.aborted || (0, cD.b)()) throw sD;
+           if (dU(), null !== (sU = pU.signal) && void 0 !== sU && sU.aborted || (0, EU.c)()) throw hU;
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2247` → after: `L2278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2278) · [Before (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2247)

```diff
-         return (null !== (ED = this.inFlightLabels.get(DD)) && void 0 !== ED ? ED : 0) > 0
+         return (null !== (pU = this.inFlightLabels.get(UU)) && void 0 !== pU ? pU : 0) > 0
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2260` → after: `L2291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2291) · [Before (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2260)

```diff
-         void 0 !== DD && this.inFlightLabels.set(DD, (null !== (aD = this.inFlightLabels.get(DD)) && void 0 !== aD ? aD : 0) + ED)
+         void 0 !== UU && this.inFlightLabels.set(UU, (null !== (aU = this.inFlightLabels.get(UU)) && void 0 !== aU ? aU : 0) + pU)
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2269` → after: `L2300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2300) · [Before (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2269)

```diff
-   43646: (DD, ED, aD) => {
+   43847: (UU, pU, aU) => {
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2272-L2273` → after: `L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2304) · [Before (L2272-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2272-L2273)

```diff
-       h: () => vD,
-       j: () => TD
+       g: () => dU
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2275-L2276` → after: `L2306-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2306-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2306-L2307) · [Before (L2275-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276)

```diff
-     var cD = aD(43553),
-       mD = aD(1546);
+     var EU = aU(43774),
+       cU = aU(1572);
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2280` → after: `L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2311) · [Before (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2280)

```diff
-       const kD = (0, cD.g)(JSON.stringify({
+       const XU = (0, EU.h)(JSON.stringify({
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2289` → after: `L2320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2320) · [Before (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2289)

```diff
-         const ED = (0, cD.g)(JSON.stringify(sD)) + 1;
+         const pU = (0, EU.h)(JSON.stringify(hU)) + 1;
```

#### 163. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2315` → after: `L2346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2346) · [Before (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2315)

```diff
-       const cD = (0, mD.F)(kD);
+       const EU = (0, cU.A)(XU);
```

#### 164. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2323` → after: `L2354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2354) · [Before (L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2323)

```diff
-             signal: void 0 === aD ? cD : (0, mD.r)([cD, aD])
+             signal: void 0 === aU ? EU : (0, cU.l)([EU, aU])
```

#### 165. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2329` → after: `L2360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2360) · [Before (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2329)

```diff
-         return "refused" === TD || "dropped" === TD ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==nD&&void 0!==nD?nD:kD.status}`), TD) : "sent" === TD ? "uploaded" : "retryLater"
+         return "refused" === dU || "dropped" === dU ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==sU&&void 0!==sU?sU:XU.status}`), dU) : "sent" === dU ? "uploaded" : "retryLater"
```

#### 166. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2335` → after: `L2366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2366) · [Before (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2335)

```diff
-   14287: (DD, ED, aD) => {
+   14415: (UU, pU, aU) => {
```

#### 167. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2347` → after: `L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2378) · [Before (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2347)

```diff
-           return `failed (${String(DD)})`
+           return `failed (${String(UU)})`
```

#### 168. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2352` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2383) · [Before (L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2352)

```diff
-   43551: (DD, ED, aD) => {
+   43772: (UU, pU, aU) => {
```

#### 169. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2355` → after: `L2386-L2387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2386-L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2386-L2387) · [Before (L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2355)

```diff
-       i: () => kD,
+       g: () => XU,
+       j: () => dU,
```
