# Changed — Bundle Modifications Report (Part 060 / 145)

- **Updated at**: `2026-12-21T13:26 JST`
- **Part**: `60 / 145` (**426** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 059](part-059.md) · [Part 061 →](part-061.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (wnn0nb.b9159c50 → dgk76.0ac415f8 · continued)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 37. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L460)

```diff
-           ee.fov !== Pe.targetFieldOfView && (ee.fov += (Pe.targetFieldOfView - ee.fov) * (ee.fov > Pe.targetFieldOfView ? .3 : .2), Math.abs(Pe.targetFieldOfView - ee.fov) < 5e-4 && (ee.fov = Pe.targetFieldOfView), Pe.needsRender = !0), Pe.needsRender && (Pe.AN.render(), Pe.need … [truncated]
+           kk.fov !== Rk.targetFieldOfView && (kk.fov += (Rk.targetFieldOfView - kk.fov) * (kk.fov > Rk.targetFieldOfView ? .3 : .2), Math.abs(Rk.targetFieldOfView - kk.fov) < 5e-4 && (kk.fov = Rk.targetFieldOfView), Rk.needsRender = !0), Rk.needsRender && (Rk.OR.render(), Rk.need … [truncated]
```

#### 38. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L476) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L476)

```diff
-             const Me = TP.current.mouseSensitivity * Te.d;
+             const rk = fR.current.mouseSensitivity * fk.g;
```

#### 39. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L484` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L484) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L484)

```diff
-             }(null !== ee && void 0 !== ee ? ee : TP.current.fittedView, Pe.movementX * Me, Pe.movementY * Me)))
+             }(null !== kk && void 0 !== kk ? kk : fR.current.fittedView, Rk.movementX * rk, Rk.movementY * rk)))
```

#### 40. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L487` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L487) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L487)

```diff
-           document.removeEventListener("pointerlockchange", Pe), document.removeEventListener("pointerlockerror", Ne), document.removeEventListener("pointermove", Me), document.pointerLockElement === ee && (0, Ee.e)()
+           document.removeEventListener("pointerlockchange", Rk), document.removeEventListener("pointerlockerror", jk), document.removeEventListener("pointermove", rk), document.pointerLockElement === kk && (0, vk.d)()
```

#### 41. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L494` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L494) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L494)

```diff
-         null !== ee && (ee.targetFieldOfView = AP * (VP ? Ge : 1))
+         null !== kk && (kk.targetFieldOfView = XR * (lR ? sk : 1))
```

#### 42. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L504` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L504) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L504)

```diff
-               se = (0, Ue.C)(ee, Ne, Me);
+               yk = (0, Jk.t)(kk, jk, rk);
```

#### 43. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L506-L507` → after: `L506-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L506-L507) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L506-L507)

```diff
-             const [Qe, xe, Re] = (0, Ue.v)((0, Ue.M)(ee, Ne)), Le = se >= 1;
-             (Le ? qe : Ye).push(Pe.positions[3 * le] + .5, Pe.positions[3 * le + 1] + .5, Pe.positions[3 * le + 2] + .5), (Le ? ye : te).push(Qe / 255, xe / 255, Re / 255, se)
+             const [Uk, Ak, Ck] = (0, Jk.o)((0, Jk.F)(kk, jk)), Ek = yk >= 1;
+             (Ek ? Yk : wk).push(Rk.positions[3 * ck] + .5, Rk.positions[3 * ck + 1] + .5, Rk.positions[3 * ck + 2] + .5), (Ek ? Qk : Tk).push(Uk / 255, Ak / 255, Ck / 255, yk)
```

#### 44. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L510` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L510) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L510)

```diff
-             PL: Float32Array.from(Ye),
+             EE: Float32Array.from(wk),
```

#### 45. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L548` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L548) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L548)

```diff
-           const qe = (Oe + 1) * De.d.ix * Math.sqrt(3);
+           const Yk = (Wk + 1) * Fk.e.zA * Math.sqrt(3);
```

#### 46. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L565-L566` → after: `L565-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L565-L566) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L565-L566)

```diff
-             width: `${We.width}px`,
-             height: `${We.height}px`
+             width: `${pk.width}px`,
+             height: `${pk.height}px`
```

#### 47. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L585) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L585)

```diff
-               null !== ee && document.pointerLockElement === ee ? (0, Ee.e)() : null === ee || void 0 === ee || ee.blur()
+               null !== kk && document.pointerLockElement === kk ? (0, vk.d)() : null === kk || void 0 === kk || kk.blur()
```

#### 48. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L588` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L588) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L588)

```diff
-             return sP && void 0 !== Pe ? (ee.preventDefault(), void ue(Pe)) : sP && (0, we.c)("replayPlayPause", ee.code) && !(0, we.c)("Zoom", ee.code) ? (ee.preventDefault(), void(ee.repeat || de())) : sP && ee.code === Ce ? (ee.preventDefault(), void Xe()) : sP && ee.code ===  … [truncated]
+             return UR && void 0 !== Rk ? (kk.preventDefault(), void Dk(Rk)) : UR && (0, Nk.d)("replayPlayPause", kk.code) && !(0, Nk.d)("Zoom", kk.code) ? (kk.preventDefault(), void(kk.repeat || Ik())) : UR && kk.code === mk ? (kk.preventDefault(), void Bk()) : UR && kk.code ===  … [truncated]
```

#### 49. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L614) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L614)

```diff
-                 pitch: Pe[1] < 0 ? be : -be
+                 pitch: Rk[1] < 0 ? kR : -kR
```

#### 50. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L624)

```diff
-             }(null !== Ne && void 0 !== Ne ? Ne : TP.current.fittedView, dP(UP), ee, Pe)))
+             }(null !== jk && void 0 !== jk ? jk : fR.current.fittedView, dR(JR), kk, Rk)))
```

#### 51. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L632` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L632) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L632)

```diff
-             }(null !== ee && void 0 !== ee ? ee : TP.current.fittedView, dP(UP))))
+             }(null !== kk && void 0 !== kk ? kk : fR.current.fittedView, dR(JR))))
```

#### 52. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L640` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L640) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L640)

```diff
-             count: (0, ke.I)(oP.value)
+             count: (0, zk.N)(iR.value)
```

#### 53. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L644` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L644) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L644)

```diff
-           children: [he, (0, oe.jsx)(Ae.Z, {
+           children: [Lk, (0, ik.jsx)(Xk._, {
```

#### 54. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L649` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L649) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L649)

```diff
-             children: (0, oe.jsx)(ne.b, {
+             children: (0, ik.jsx)(xk.e, {
```

#### 55. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L696` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L696) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L696)

```diff
-             side: null === qe ? null : null !== (Pe = null === (Ne = Le[Number(qe)]) || void 0 === Ne ? void 0 : Ne.direction) && void 0 !== Pe ? Pe : null,
+             side: null === Yk ? null : null !== (Rk = null === (jk = Ek[Number(Yk)]) || void 0 === jk ? void 0 : jk.direction) && void 0 !== Rk ? Rk : null,
```

#### 56. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L731` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L731) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L731)

```diff
-               r: Ne ? yP : yP - 1,
+               r: jk ? wR : wR - 1,
```

#### 57. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L737` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L737) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L737)

```diff
-                 children: `${te("View from")} ${Ne?"+":"\u2212"}${ee.name}`
+                 children: `${Tk("View from")} ${jk?"+":"\u2212"}${kk.name}`
```

#### 58. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L750) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L750)

```diff
-           }, `${Ne?"+":"-"}${ee.name}`)
+           }, `${jk?"+":"-"}${kk.name}`)
```

#### 59. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L774) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L774)

```diff
-         te = [0, 2].map((ee => Math.floor((Ye[ee] + qe[ee]) / De.d.ix))),
+         Tk = [0, 2].map((kk => Math.floor((wk[kk] + Yk[kk]) / Fk.e.zA))),
```

#### 60. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L781` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L781) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L781)

```diff
-         for (let Me = te[Pe] - Oe; Me <= te[Pe] + Oe + 1; Me++) Ne.push(Me * De.d.ix - qe[ee]);
+         for (let rk = Tk[Rk] - Wk; rk <= Tk[Rk] + Wk + 1; rk++) jk.push(rk * Fk.e.zA - Yk[kk]);
```

#### 61. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L784-L785` → after: `L784-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L784-L785) · [Before (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L784-L785)

```diff
-       for (const se of Le) he.push([new Qe.k(Re[0], me, se), new Qe.k(Re[Re.length - 1], me, se)]);
-       for (const se of Re) he.push([new Qe.k(se, me, Le[0]), new Qe.k(se, me, Le[Le.length - 1])]);
+       for (const yk of Ek) Lk.push([new Uk.j(Ck[0], Gk, yk), new Uk.j(Ck[Ck.length - 1], Gk, yk)]);
+       for (const yk of Ck) Lk.push([new Uk.j(yk, Gk, Ek[0]), new Uk.j(yk, Gk, Ek[Ek.length - 1])]);
```

#### 62. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L788-L789` → after: `L788-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L788-L789) · [Before (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L788-L789)

```diff
-       }, ee.AN);
-       ue.color = new se.d(.45, .6, .78), ue.pU = !1, ue.isVisible = xe, ee.chunkGrid = ue, ee.chunkGridCentre = te, ee.needsRender = !0
+       }, kk.OR);
+       Dk.color = new yk.d(.45, .6, .78), Dk.fN = !1, Dk.isVisible = Ak, kk.chunkGrid = Dk, kk.chunkGridCentre = Tk, kk.needsRender = !0
```

#### 63. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L793` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L793) · [Before (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L793)

```diff
-       ee.IU("matrix", function(ee, Pe) {
+       kk.mN("matrix", function(kk, Rk) {
```

#### 64. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L800) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L800)

```diff
-       }(Pe, Me), 16, !0), ee.IU("color", Ne, 4, !0), ee.isVisible = Me > 0
+       }(Rk, rk), 16, !0), kk.mN("color", jk, 4, !0), kk.isVisible = rk > 0
```

#### 65. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L813-L815` → after: `L813-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L813-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L813-L815) · [Before (L813-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L813-L815)

```diff
-         const ee = Ne.PL[3 * se] - Me[0],
-           Pe = Ne.PL[3 * se + 1] - Me[1],
-           qe = Ne.PL[3 * se + 2] - Me[2];
+         const kk = jk.EE[3 * yk] - rk[0],
+           Rk = jk.EE[3 * yk + 1] - rk[1],
+           Yk = jk.EE[3 * yk + 2] - rk[2];
```

#### 66. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L822` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L822) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L822)

```diff
-         te.set(Ne.PL.subarray(3 * ee, 3 * ee + 3), 3 * Pe), le.set(Ne.colours.subarray(4 * ee, 4 * ee + 4), 4 * Pe)
+         Tk.set(jk.EE.subarray(3 * kk, 3 * kk + 3), 3 * Rk), ck.set(jk.colours.subarray(4 * kk, 4 * kk + 4), 4 * Rk)
```

#### 67. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L827` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L827) · [Before (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L827)

```diff
-       const Ne = (Ne, Me, qe) => new Qe.k(0 === Ne ? ee[0] : Pe[0], 0 === Me ? ee[1] : Pe[1], 0 === qe ? ee[2] : Pe[2]),
+       const jk = (jk, rk, Yk) => new Uk.j(0 === jk ? kk[0] : Rk[0], 0 === rk ? kk[1] : Rk[1], 0 === Yk ? kk[2] : Rk[2]),
```

#### 68. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L906` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L906) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L906)

```diff
-   42040: (ee, Pe, Ne) => {
+   42283: (kk, Rk, jk) => {
```

#### 69. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L910-L912` → after: `L909-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L909-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L909-L911) · [Before (L910-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L910-L912)

```diff
-       c: () => Me,
-       d: () => qe,
-       h: () => Re,
+       F: () => Uk,
+       e: () => rk,
+       g: () => Yk,
```

#### 70. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L914-L917` → after: `L913-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L913-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L913-L917) · [Before (L914-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L914-L917)

```diff
-       n: () => te,
-       r: () => me,
-       u: () => he,
-       x: () => se
+       l: () => Ak,
+       o: () => Tk,
+       s: () => Gk,
+       v: () => Lk,
+       z: () => yk
```

#### 71. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L936` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L936) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L936)

```diff
-       return Pe < ye ? Pe : 0
+       return Rk < Qk ? Rk : 0
```

#### 72. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L965` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L965) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L965)

```diff
-   43584: (ee, Pe, Ne) => {
+   43772: (kk, Rk, jk) => {
```

#### 73. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L967) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L967)

```diff
-       e: () => Ye
+       d: () => wk
```

#### 74. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L969-L970` → after: `L969-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L969-L970) · [Before (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L969-L970)

```diff
-     var Me = Ne(4223),
-       qe = Ne(4231);
+     var rk = jk(4281),
+       Yk = jk(4290);
```

#### 75. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L978` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/334.js#L978) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/334.js#L978)

```diff
-       (0, qe.t)(Me.g.PointerLock, Me.i.Releasing, 0, 0, 0), ee()
+       (0, Yk.t)(rk.j.PointerLock, rk.m.Releasing, 0, 0, 0), kk()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (wnn0nb.b9159c50 → dgk76.0ac415f8)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 1. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/335.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/335.js#L4)

```diff
-   42385: (ee, Pe, Ne) => {
+   42618: (kk, Rk, jk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8-L16` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/335.js#L8-L16) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/335.js#L8-L16)

```diff
-     Ne(42381);
-     var Me = Ne(64),
-       qe = Ne(2072),
-       ye = Ne(1535),
-       Ye = Ne(1834),
-       te = Ne(1530),
-       le = Ne(7371),
-       se = Ne(2028),
-       Qe = Ne(1623);
+     jk(42611);
+     var rk = jk(76),
+       Yk = jk(2075),
+       Qk = jk(1528),
+       wk = jk(1828),
+       Tk = jk(1525),
+       ck = jk(7341),
+       yk = jk(2034),
+       Uk = jk(1606);
```

#### 3. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/335.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/335.js#L21)

```diff
-       void 0 === xe && (xe = null !== (ee = window.bloxdGiftCardCode) && void 0 !== ee ? ee : null, delete window.bloxdGiftCardCode);
+       void 0 === Ak && (Ak = null !== (kk = window.bloxdGiftCardCode) && void 0 !== kk ? kk : null, delete window.bloxdGiftCardCode);
```

#### 4. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L28-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/335.js#L28-L29) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/335.js#L28-L29)

```diff
-     var me = Ne(38758),
-       he = Ne(1411);
+     var Gk = jk(38958),
+       Lk = jk(1413);
```

#### 5. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/335.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/335.js#L35)

```diff
-       return (0, Me.useEffect)((() => Le), []), (0, he.jsxs)(le.c, {
+       return (0, rk.useEffect)((() => Ek), []), (0, Lk.jsxs)(ck.e, {
```

#### 6. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/335.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/335.js#L44)

```diff
-           }), (0, he.jsx)(Qe.e, {
+           }), (0, Lk.jsx)(Uk.b, {
```

#### 7. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/335.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/335.js#L51)

```diff
-                 (0, se.navigatePreserveSearch)(qe.h)
+                 (0, yk.navigatePreserveSearch)(Yk.n)
```

#### 8. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/335.js#L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/335.js#L55)

```diff
-         }), (0, he.jsx)(Ye.PopupHost, {}), te.d]
+         }), (0, Lk.jsx)(wk.PopupHost, {}), Tk.c]
```

#### 9. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/335.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/335.js#L59)

```diff
-   42381: () => {}
+   42611: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/336.js` (wnn0nb.b9159c50 → dgk76.0ac415f8)

- **File**: `bundles/bloxd.io/chunks/js/336.js` (71 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028)

#### 1. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L4)

```diff
-   42508: (ee, Pe, Ne) => {
+   42748: (kk, Rk, jk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L6)

```diff
-       b: () => se
+       e: () => yk
```

#### 3. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L8)

```diff
-     var Me = Ne(7343);
+     var rk = jk(7327);
```

#### 4. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L29)

```diff
-           Ne(null !== (Pe = ee.error) && void 0 !== Pe ? Pe : new Error("IndexedDB transaction aborted"))
+           jk(null !== (Rk = kk.error) && void 0 !== Rk ? Rk : new Error("IndexedDB transaction aborted"))
```

#### 5. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L116)

```diff
-           console.warn(`Session replay couldn't journal page recording chunk ${Pe.sequence}; a closing tab may lose it.`, Me), this.write(["recordings", "domTail"], (Me => {
+           console.warn(`Session replay couldn't journal page recording chunk ${Rk.sequence}; a closing tab may lose it.`, rk), this.write(["recordings", "domTail"], (rk => {
```

#### 6. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L166-L167` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L166-L167) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L166-L167)

```diff
-               sequence: null !== (Pe = null === (Ne = le.find((Pe => Pe.segmentId === ee.segmentId))) || void 0 === Ne ? void 0 : Ne.sequence) && void 0 !== Pe ? Pe : null,
-               progress: null !== (Me = se.find((Pe => Pe.segmentId === ee.segmentId))) && void 0 !== Me ? Me : null,
+               sequence: null !== (Rk = null === (jk = ck.find((Rk => Rk.segmentId === kk.segmentId))) || void 0 === jk ? void 0 : jk.sequence) && void 0 !== Rk ? Rk : null,
+               progress: null !== (rk = yk.find((Rk => Rk.segmentId === kk.segmentId))) && void 0 !== rk ? rk : null,
```

#### 7. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L228) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L228)

```diff
-           const Ne = indexedDB.open(Me.p, 5);
+           const jk = indexedDB.open(rk.l, 5);
```

#### 8. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L266` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L266) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L266)

```diff
-   42469: (ee, Pe, Ne) => {
+   42707: (kk, Rk, jk) => {
```

#### 9. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L268) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L268)

```diff
-       c: () => le,
+       d: () => ck,
```

#### 10. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L270) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L270)

```diff
-       i: () => te
+       h: () => Tk
```

#### 11. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L272) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L272)

```diff
-     var Me = Ne(42452);
+     var rk = jk(42689);
```

#### 12. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L276)

```diff
-       return new Blob([qe.encode(`${JSON.stringify(ee)}\n`), Pe], {
+       return new Blob([Yk.encode(`${JSON.stringify(kk)}\n`), Rk], {
```

#### 13. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L302-L304` → after: `L302-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L302-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L302-L304) · [Before (L302-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L302-L304)

```diff
-           const ee = Pe.byteLength <= Me.b ? await Me.c.fetch(this.relay.url, le, te.size, Ne) : await fetch(this.relay.url, le);
-           if (!ee.ok) throw new Error(`HTTP ${ee.status}`);
-           if (se = await ee.json(), "refused" !== se.outcome && ("forwarded" !== se.outcome || !Number.isInteger(se.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(se)}`)
+           const kk = Rk.byteLength <= rk.e ? await rk.h.fetch(this.relay.url, ck, Tk.size, jk) : await fetch(this.relay.url, ck);
+           if (!kk.ok) throw new Error(`HTTP ${kk.status}`);
+           if (yk = await kk.json(), "refused" !== yk.outcome && ("forwarded" !== yk.outcome || !Number.isInteger(yk.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(yk)}`)
```

#### 14. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L309)

```diff
-         return "refused" === se.outcome ? (console.info(`Session replay's part joiner refused to relay (${se.reason}); uploading straight to storage.`), this.refused = !0, null) : se.status
+         return "refused" === yk.outcome ? (console.info(`Session replay's part joiner refused to relay (${yk.reason}); uploading straight to storage.`), this.refused = !0, null) : yk.status
```

#### 15. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L338)

```diff
-   42483: (ee, Pe, Ne) => {
+   42723: (kk, Rk, jk) => {
```

#### 16. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L341-L342` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L341-L342) · [Before (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L341-L342)

```diff
-       e: () => Le,
-       h: () => le
+       c: () => Ek,
+       g: () => ck
```

#### 17. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L344-L346` → after: `L344-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L344-L346) · [Before (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L344-L346)

```diff
-     var Me = Ne(42452),
-       qe = Ne(1565),
-       ye = Ne(42477);
+     var rk = jk(42689),
+       Yk = jk(1556),
+       Qk = jk(42714);
```

#### 18. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L356) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L356)

```diff
-       for (const [Ye, te] of Object.entries(ee.fields)) qe.append(Ye, te), ye += (0, Me.d)(Ye) + (0, Me.d)(te);
+       for (const [wk, Tk] of Object.entries(kk.fields)) Yk.append(wk, Tk), Qk += (0, rk.j)(wk) + (0, rk.j)(Tk);
```

#### 19. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L366)

```diff
-       return new ye.c(`Segment ${ee} failed with ${Pe}${null===Ne?"":` (${Ne})`}`, Pe, Ne)
+       return new Qk.b(`Segment ${kk} failed with ${Rk}${null===jk?"":` (${jk})`}`, Rk, jk)
```

#### 20. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L385) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L385)

```diff
-       return null !== (Pe = null === (Ne = /<Code>([^<]+)<\/Code>/.exec(Me)) || void 0 === Ne ? void 0 : Ne[1]) && void 0 !== Pe ? Pe : null
+       return null !== (Rk = null === (jk = /<Code>([^<]+)<\/Code>/.exec(rk)) || void 0 === jk ? void 0 : jk[1]) && void 0 !== Rk ? Rk : null
```

#### 21. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L391` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L391) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L391)

```diff
-         this.segmentUploadUrl = ee, this.deadline = void 0, this.relay = void 0, this.deadline = Ne.deadline, this.relay = null !== (Pe = Ne.relay) && void 0 !== Pe ? Pe : null
+         this.segmentUploadUrl = kk, this.deadline = void 0, this.relay = void 0, this.deadline = jk.deadline, this.relay = null !== (Rk = jk.relay) && void 0 !== Rk ? Rk : null
```

#### 22. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L408)

```diff
-         if (!Pe.ok) throw new ye.c(`Segment presign failed with ${Pe.status}`, Pe.status);
+         if (!Rk.ok) throw new Qk.b(`Segment presign failed with ${Rk.status}`, Rk.status);
```

#### 23. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L429` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L429) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L429)

```diff
-           le = Pe.byteLength <= Me.b ? await Me.c.fetch(ee, Ye, Pe.byteLength, Ne) : await fetch(ee, Ye);
+           ck = Rk.byteLength <= rk.e ? await rk.h.fetch(kk, wk, Rk.byteLength, jk) : await fetch(kk, wk);
```

#### 24. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L446) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L446)

```diff
-         }, xe = Ye <= Me.b ? await Me.c.fetch(ee.url, se, Ye, Ne) : await fetch(ee.url, se);
+         }, Ak = wk <= rk.e ? await rk.h.fetch(kk.url, yk, wk, jk) : await fetch(kk.url, yk);
```

#### 25. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L453-L454` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L453-L454) · [Before (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L453-L454)

```diff
-         const Pe = (0, qe.x)(ee);
-         return void 0 === this.deadline ? Pe : (0, qe.q)([this.deadline, Pe])
+         const Rk = (0, Yk.v)(kk);
+         return void 0 === this.deadline ? Rk : (0, Yk.n)([this.deadline, Rk])
```

#### 26. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L483) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L483)

```diff
-   42420: (ee, Pe, Ne) => {
+   42653: (kk, Rk, jk) => {
```

#### 27. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L485` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L485) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L485)

```diff
-       d: () => Ye
+       e: () => wk
```

#### 28. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L487` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L487) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L487)

```diff
-     var Me = Ne(41092),
+     var rk = jk(41346),
```

#### 29. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L491` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L491) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L491)

```diff
-       return qe()('(()=>{var ee={9:(ee,Pe,Ne)=>{function Me(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function qe(ee){return ee instanceof Uint8Array&&(!Me()||!Buffer.isBuffer(ee))}function ye(ee){return ee i … [truncated]
+       return Yk()('(()=>{var kk={13:(kk,Rk,jk)=>{function rk(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Yk(kk){return kk instanceof Uint8Array&&(!rk()||!Buffer.isBuffer(kk))}function Qk(kk){return kk  … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L501)

```diff
-           const qe = null !== (Me = this.worker) && void 0 !== Me ? Me : this.start();
+           const Yk = null !== (rk = this.worker) && void 0 !== rk ? rk : this.start();
```

#### 31. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L526` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L526) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L526)

```diff
-           return this.broke(`didn't start: ${String(ee)}`), null
+           return this.broke(`didn't start: ${String(kk)}`), null
```

#### 32. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L555` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L555) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L555)

```diff
-         console.warn(`Session replay: page recording worker failed, packing on the main thread: ${ee}`), this.fail(new Error(`page recording worker failed: ${ee}`))
+         console.warn(`Session replay: page recording worker failed, packing on the main thread: ${kk}`), this.fail(new Error(`page recording worker failed: ${kk}`))
```

#### 33. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L568` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L568) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L568)

```diff
-   42401: (ee, Pe, Ne) => {
+   42631: (kk, Rk, jk) => {
```

#### 34. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L570` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L570) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L570)

```diff
-       e: () => qe
+       c: () => Yk
```

#### 35. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L572` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L572) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L572)

```diff
-     var Me = Ne(42406);
+     var rk = jk(42637);
```

#### 36. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L577` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L577) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L577)

```diff
-         bytes: (0, Me.c)(Pe),
+         bytes: (0, rk.b)(Rk),
```

#### 37. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L582` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L582) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L582)

```diff
-   42429: (ee, Pe, Ne) => {
+   42659: (kk, Rk, jk) => {
```

#### 38. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L584` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L584) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L584)

```diff
-       b: () => ye
+       d: () => Qk
```

#### 39. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L595)

```diff
-   42437: (ee, Pe, Ne) => {
+   42668: (kk, Rk, jk) => {
```

#### 40. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L597` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L597) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L597)

```diff
-       e: () => Ye
+       b: () => wk
```

#### 41. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L599-L601` → after: `L599-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L599-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L599-L601) · [Before (L599-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L599-L601)

```diff
-     var Me = Ne(42439),
-       qe = Ne(42448),
-       ye = Ne(1541);
+     var rk = jk(42673),
+       Yk = jk(42681),
+       Qk = jk(1543);
```

#### 42. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L605-L606` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L605-L606) · [Before (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L605-L606)

```diff
-         segmentUploadUrl: `${ye.clientSideServerUrls.indexUrl}${Me.m}`,
-         manifestUrl: `${ye.clientSideServerUrls.indexUrl}${Me.h}`,
+         segmentUploadUrl: `${Qk.clientSideServerUrls.indexUrl}${rk.k}`,
+         manifestUrl: `${Qk.clientSideServerUrls.indexUrl}${rk.f}`,
```

#### 43. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L608-L610` → after: `L608-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L608-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L608-L610) · [Before (L608-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L608-L610)

```diff
-           url: `${ye.clientSideServerUrls.indexUrl}${qe.n}`,
-           maxEvents: qe.e,
-           maxBodyBytes: qe.b
+           url: `${Qk.clientSideServerUrls.indexUrl}${Yk.o}`,
+           maxEvents: Yk.d,
+           maxBodyBytes: Yk.c
```

#### 44. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L615)

```diff
-   42452: (ee, Pe, Ne) => {
+   42689: (kk, Rk, jk) => {
```

#### 45. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L617-L619` → after: `L617-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L617-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L617-L619) · [Before (L617-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L617-L619)

```diff
-       b: () => qe,
-       c: () => Ye,
-       d: () => ye
+       e: () => Yk,
+       h: () => wk,
+       j: () => Qk
```

#### 46. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L621` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L621) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L621)

```diff
-     var Me = Ne(2289);
+     var rk = jk(2268);
```

#### 47. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L645) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L645)

```diff
-           if (Ye(), null !== (le = Pe.signal) && void 0 !== le && le.aborted || (0, Me.c)()) throw se;
+           if (wk(), null !== (ck = Rk.signal) && void 0 !== ck && ck.aborted || (0, rk.b)()) throw yk;
```

#### 48. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L652` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L652) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L652)

```diff
-         return (null !== (Pe = this.inFlightLabels.get(ee)) && void 0 !== Pe ? Pe : 0) > 0
+         return (null !== (Rk = this.inFlightLabels.get(kk)) && void 0 !== Rk ? Rk : 0) > 0
```

#### 49. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L665) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L665)

```diff
-         void 0 !== ee && this.inFlightLabels.set(ee, (null !== (Ne = this.inFlightLabels.get(ee)) && void 0 !== Ne ? Ne : 0) + Pe)
+         void 0 !== kk && this.inFlightLabels.set(kk, (null !== (jk = this.inFlightLabels.get(kk)) && void 0 !== jk ? jk : 0) + Rk)
```

#### 50. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L674` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L674) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L674)

```diff
-   42459: (ee, Pe, Ne) => {
+   42696: (kk, Rk, jk) => {
```

#### 51. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L676` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L676) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L676)

```diff
-       b: () => Ye
+       d: () => wk
```

#### 52. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L678-L679` → after: `L678-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L678-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L678-L679) · [Before (L678-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L678-L679)

```diff
-     var Me = Ne(42452),
-       qe = Ne(1565);
+     var rk = jk(42689),
+       Yk = jk(1556);
```

#### 53. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L684) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L684)

```diff
-         const Pe = await Me.c.fetch(ee, {
+         const Rk = await rk.h.fetch(kk, {
```

#### 54. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L690-L691` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L690-L691) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L690-L691)

```diff
-           signal: (0, qe.x)(ye)
-         }, (0, Me.d)(Ne));
+           signal: (0, Yk.v)(Qk)
+         }, (0, rk.j)(jk));
```

#### 55. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L695` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L695) · [Before (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L695)

```diff
-           return "rejected" in Pe ? (console.warn(`Session replay manifest refused: ${Pe.reason}`), Pe.retryable ? "retryLater" : "refused") : "uploaded"
+           return "rejected" in Rk ? (console.warn(`Session replay manifest refused: ${Rk.reason}`), Rk.retryable ? "retryLater" : "refused") : "uploaded"
```

#### 56. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L702) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L702)

```diff
-   42463: (ee, Pe, Ne) => {
+   42699: (kk, Rk, jk) => {
```

#### 57. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L704-L705` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L704-L705) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L704-L705)

```diff
-       b: () => te,
-       e: () => le
+       e: () => Tk,
+       f: () => ck
```

#### 58. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L707)

```diff
-     var Me = Ne(42452);
+     var rk = jk(42689);
```

#### 59. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L710)

```diff
-       Ye = (0, Me.d)(',"domSegments":[]');
+       wk = (0, rk.j)(',"domSegments":[]');
```

#### 60. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L726) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L726)

```diff
-       }), Qe = (0, Me.d)(JSON.stringify(se())), xe = [];
+       }), Uk = (0, rk.j)(JSON.stringify(yk())), Ak = [];
```

#### 61. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L734` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L734) · [Before (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L734)

```diff
-           return "domSegments" === Pe ? null !== (Ne = ee.manifest.domSegments) && void 0 !== Ne ? Ne : [] : "creatorGrants" === Pe ? ee.creatorGrants : ee.manifest[Pe]
+           return "domSegments" === Rk ? null !== (jk = kk.manifest.domSegments) && void 0 !== jk ? jk : [] : "creatorGrants" === Rk ? kk.creatorGrants : kk.manifest[Rk]
```

#### 62. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L736` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L736) · [Before (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L736)

```diff
-         he = (ee, Pe, Ne) => Ne + (ee.length > 0 ? 1 : "domSegments" === Pe.list ? Ye : 0);
+         Lk = (kk, Rk, jk) => jk + (kk.length > 0 ? 1 : "domSegments" === Rk.list ? wk : 0);
```

#### 63. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L738` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L738) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L738)

```diff
-         const ee = (0, Me.d)(JSON.stringify(qe.value));
+         const kk = (0, rk.j)(JSON.stringify(Yk.value));
```

#### 64. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L764` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L764) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L764)

```diff
-         }))), ...(null !== (Pe = ee.manifest.domSegments) && void 0 !== Pe ? Pe : []).map((ee => ({
+         }))), ...(null !== (Rk = kk.manifest.domSegments) && void 0 !== Rk ? Rk : []).map((kk => ({
```

#### 65. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L776` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L776) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L776)

```diff
-   42477: (ee, Pe, Ne) => {
+   42714: (kk, Rk, jk) => {
```

#### 66. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L778` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L778) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L778)

```diff
-       c: () => Me
+       b: () => rk
```

#### 67. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L787` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L787) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L787)

```diff
-   42448: (ee, Pe, Ne) => {
+   42681: (kk, Rk, jk) => {
```

#### 68. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L789-L793` → after: `L789-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L789-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L789-L793) · [Before (L789-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L789-L793)

```diff
-       b: () => qe,
-       e: () => ye,
-       i: () => Ye,
-       m: () => te,
-       n: () => Me
+       c: () => Yk,
+       d: () => Qk,
+       h: () => wk,
+       l: () => Tk,
+       o: () => rk
```

#### 69. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L801` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L801) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L801)

```diff
-   42439: (ee, Pe, Ne) => {
+   42673: (kk, Rk, jk) => {
```

#### 70. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L803` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L803) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L803)

```diff
-       b: () => te,
+       c: () => Tk,
```

#### 71. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L805-L808` → after: `L805-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L805-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/336.js#L805-L808) · [Before (L805-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/336.js#L805-L808)

```diff
-       h: () => qe,
-       j: () => ye,
-       m: () => Me,
-       o: () => Ye
+       f: () => Yk,
+       i: () => Qk,
+       k: () => rk,
+       m: () => wk
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/337.js` (wnn0nb.b9159c50 → dgk76.0ac415f8)

- **File**: `bundles/bloxd.io/chunks/js/337.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557)

#### 1. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L4)

```diff
-   43870: (ee, Pe, Ne) => {
+   44058: (kk, Rk, jk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L7-L14` → after: `L7-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L7-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L7-L15) · [Before (L7-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L7-L14)

```diff
-       F: () => oe,
-       H: () => ve,
-       J: () => Ee,
-       M: () => we,
-       P: () => Je,
-       T: () => Ie,
-       X: () => fe,
-       _: () => Ae,
+       E: () => kR,
+       I: () => ik,
+       K: () => Zk,
+       L: () => vk,
+       O: () => Nk,
+       R: () => Hk,
+       U: () => gk,
+       Y: () => hk,
+       Z: () => Xk,
```

#### 3. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L21-L22` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L21) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L21-L22)

```diff
-       m: () => We,
-       q: () => ge,
+       o: () => fk,
```

#### 4. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L27)

```diff
-     var Me = Ne(1889),
+     var rk = jk(1888),
```

#### 5. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L29-L33` → after: `L29-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L29-L33) · [Before (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L29-L33)

```diff
-       ye = Ne(1663),
-       Ye = Ne(4223),
-       te = Ne(7721),
-       le = Ne(7832),
-       se = Ne(6456);
+       Qk = jk(1650),
+       wk = jk(4281),
+       Tk = jk(7683),
+       ck = jk(7786),
+       yk = jk(6451);
```

#### 6. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L64)

```diff
-       return (0, ye.E)() && !je
+       return (0, Qk.A)() && !nk
```

#### 7. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L83)

```diff
-       (0, te.i)(Ye.u.Menu, (0, ye.E)() ? 0 : Ye.u.Menu)
+       (0, Tk.e)(wk.w.Menu, (0, Qk.A)() ? 0 : wk.w.Menu)
```

#### 8. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L114-L118` → after: `L114-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L114-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L114-L118) · [Before (L114-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L114-L118)

```diff
-       Re = !1, me || !0 !== (0, se.i)() || (me = !0, clearTimeout(Qe), Qe = setTimeout(re, he))
-     }
- 
-     function Ge() {
-       return (!Re || performance.now() - He > ue) && (Re = (0, le.E)().lockPointer(), He = performance.now()), Re
+       Ck = !1, Gk || !0 !== (0, yk.f)() || (Gk = !0, clearTimeout(Uk), Uk = setTimeout(uk, Lk))
+     }
+ 
+     function sk() {
+       return (!Ck || performance.now() - bk > Dk) && (Ck = (0, ck.L)().lockPointer(), bk = performance.now()), Ck
```

#### 9. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L126) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L126)

```diff
-       return Je() && !xe && !Xe && !Ze && !(0, Me.j)()
+       return Hk() && !Ak && !Bk && !qk && !(0, rk.l)()
```

#### 10. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L138) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L138)

```diff
-       de ? (0, se.g)() ? ce() : Ve = Fe : fe()
+       Ik ? (0, yk.e)() ? Ok() : dk = lk : hk()
```

#### 11. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L150-L154` → after: `L150-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L150-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L150-L154) · [Before (L150-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L150-L154)

```diff
-       Be() && !0 === (0, se.i)() && Ge()
-     }
- 
-     function ae() {
-       Se = !0, (0, le.E)().unlockPointer()
+       Pk() && !0 === (0, yk.f)() && sk()
+     }
+ 
+     function Mk() {
+       Sk = !0, (0, ck.L)().unlockPointer()
```

#### 12. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L165)

```diff
-       qe.l.Dx("pointerLockUpdate", xe)
+       Yk.l.EA("pointerLockUpdate", Ak)
```

#### 13. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L168)

```diff
-   42504: (ee, Pe, Ne) => {
+   42742: (kk, Rk, jk) => {
```

#### 14. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L170)

```diff
-       d: () => he,
+       A: () => Ak,
```

#### 15. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L173-L176` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L173-L174) · [Before (L173-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L173-L176)

```diff
-       m: () => Qe,
-       o: () => me,
-       p: () => Re,
-       q: () => se,
+       l: () => bk,
+       n: () => Uk,
```

#### 16. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L178` → after: `L176-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L176-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L176-L178) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L178)

```diff
-       v: () => xe
+       t: () => Ck,
+       w: () => yk,
+       y: () => Ek
```

#### 17. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L180)

```diff
-     var Me = Ne(41098);
+     var rk = jk(41349);
```

#### 18. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L199)

```diff
-       Ye = ee, le = null === ee ? qe : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qe
+       wk = kk, ck = null === kk ? Yk : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yk
```

#### 19. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L229) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L229)

```diff
-       return ue(null !== (ee = null === (Pe = Ye) || void 0 === Pe ? void 0 : Pe.recorder.current) && void 0 !== ee ? ee : null, le.busy(), le.memoryBytes())
+       return Dk(null !== (kk = null === (Rk = wk) || void 0 === Rk ? void 0 : Rk.recorder.current) && void 0 !== kk ? kk : null, ck.busy(), ck.memoryBytes())
```

#### 20. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L232)

```diff
-   43677: (ee, Pe, Ne) => {
+   43867: (kk, Rk, jk) => {
```

#### 21. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L234-L237` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L234-L235) · [Before (L234-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L234-L237)

```diff
-       $: () => He,
-       B: () => Ke,
-       D: () => Ze,
-       F: () => De,
+       C: () => dk,
+       E: () => lk,
```

#### 22. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L239-L241` → after: `L237-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L237-L239) · [Before (L239-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L239-L241)

```diff
-       I: () => Fe,
-       L: () => ue,
-       O: () => ze,
+       J: () => ak,
+       M: () => Zk,
+       Q: () => Gk,
```

#### 23. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L243` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L241-L242) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L243)

```diff
-       U: () => me,
+       S: () => Bk,
+       T: () => bk,
```

#### 24. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L245-L247` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L244-L245) · [Before (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L245-L247)

```diff
-       Y: () => Xe,
-       ab: () => de,
-       db: () => Se,
+       Z: () => Sk,
+       c: () => Yk,
```

#### 25. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L250` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L249-L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L250)

```diff
-       i: () => pe,
+       j: () => Ek,
+       k: () => Lk,
```

#### 26. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L252)

```diff
-       o: () => Le,
+       p: () => Jk,
```

#### 27. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L258` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L257-L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L258)

```diff
-       x: () => We
+       y: () => qk,
+       z: () => Fk
```

#### 28. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L260) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L260)

```diff
-     var Me = Ne(3928);
+     var rk = jk(3959);
```

#### 29. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L294)

```diff
-       return !ArrayBuffer.isView(ee) || ee instanceof DataView ? Array.isArray(ee) ? ee.map((ee => Pe(ee))) : ee : Array.from(ee, (ee => Pe(ee)))
+       return !ArrayBuffer.isView(kk) || kk instanceof DataView ? Array.isArray(kk) ? kk.map((kk => Rk(kk))) : kk : Array.from(kk, (kk => Rk(kk)))
```

#### 30. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L314-L410` → after: `L314-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L314-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L314-L410) · [Before (L314-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L314-L410)

```diff
-       return null === ee || "object" !== typeof ee ? ee : [Ye(ee.policy), Ye(ee.sY)]
-     }
- 
-     function Re(ee) {
-       return null === ee || "object" !== typeof ee ? ee : [ye(ee.jP, se), ye(ee.XY, se)]
-     }
- 
-     function Le(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.Rt), Ye(Pe.Lt)];
-       var Pe
-     }
- 
-     function me(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Pe.id, Pe.accepted];
-       var Pe
-     }
- ... (81 more removed lines; see GitHub link above)
+       return null === kk || "object" !== typeof kk ? kk : [wk(kk.policy), wk(kk.jw)]
+     }
+ 
+     function Ck(kk) {
+       return null === kk || "object" !== typeof kk ? kk : [Qk(kk.BR, yk), Qk(kk.Cw, yk)]
+     }
+ 
+     function Ek(kk) {
+       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.TT), wk(Rk.cT)];
+       var Rk
+     }
+ 
+     function Gk(kk) {
+       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Rk.id, Rk.accepted];
+       var Rk
+     }
+ ... (81 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L421-L431` → after: `L421-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L421-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/337.js#L421-L431) · [Before (L421-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/337.js#L421-L431)

```diff
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.xl), Ye(Pe.Rl)];
-       var Pe
-     }
- 
-     function Ue(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.pQ), Pe.accepted, Pe.AQ];
-       var Pe
-     }
- 
-     function we(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Pe.Qx, Pe.Rx, Pe.Lx];
+       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.Rc), wk(Rk.jc)];
+       var Rk
+     }
+ 
+     function Jk(kk) {
+       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.lU), Rk.accepted, Rk.SU];
+       var Rk
+     }
+ 
+     function Nk(kk) {
+       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Rk.eU, Rk.WU, Rk.OU];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (wnn0nb.b9159c50 → dgk76.0ac415f8)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (352 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 1. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4)

```diff
-   42525: (ee, Pe, Ne) => {
+   42769: (kk, Rk, jk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6-L7)

```diff
-       e: () => us,
-       h: () => BL
+       b: () => by,
+       c: () => sE
```

#### 3. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L123)

```diff
-     const tN = null != OP ? OP : {};
+     const cj = null != WR ? WR : {};
```

#### 4. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L161) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L161)

```diff
-       }))) && void 0 !== Pe ? Pe : "null"
+       }))) && void 0 !== Rk ? Rk : "null"
```

#### 5. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L195) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L195)

```diff
-       return {}.toString.call(ee) === `[object ${Pe}]`
+       return {}.toString.call(kk) === `[object ${Rk}]`
```

#### 6. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L275)

```diff
-       return Pe > Ne && (Me.warn("min cannot be greater than max."), Pe = Ne), kN(ee) ? ee > Ne ? (Me.warn(" cannot be  greater than max: " + Ne + ". Using max value instead."), Ne) : Pe > ee ? (Me.warn(" cannot be less than min: " + Pe + ". Using min value instead."), Pe) : ee : … [truncated]
+       return Rk > jk && (rk.warn("min cannot be greater than max."), Rk = jk), Fj(kk) ? kk > jk ? (rk.warn(" cannot be  greater than max: " + jk + ". Using max value instead."), jk) : Rk > kk ? (rk.warn(" cannot be less than min: " + Rk + ". Using min value instead."), Rk) : kk : … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L362)

```diff
-           return (null == ee ? void 0 : ee.brave) ? pM : null
+           return (null == kk ? void 0 : kk.brave) ? tr : null
```

#### 8. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L364)

```diff
-         return qe || ((null == Me ? void 0 : Me.detectGoogleSearchApp) && RN(ee, "GSA/") ? wM : RN(ee, " OPR/") && RN(ee, "Mini") ? "Opera Mini" : RN(ee, " OPR/") ? sM : rM.test(ee) ? MM : RN(ee, "IEMobile") || RN(ee, "WPDesktop") ? lM : RN(ee, "OculusBrowser") ? KM : RN(ee, "Sam … [truncated]
+         return Yk || ((null == rk ? void 0 : rk.detectGoogleSearchApp) && Ej(kk, "GSA/") ? Nr : Ej(kk, " OPR/") && Ej(kk, "Mini") ? "Opera Mini" : Ej(kk, " OPR/") ? Ur : ur.test(kk) ? Yr : Ej(kk, "IEMobile") || Ej(kk, "WPDesktop") ? yr : Ej(kk, "OculusBrowser") ? ar : Ej(kk, "Sam … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L366)

```diff
-         }(ee))(ee, Pe) ? RN(ee, ON) ? HM : NM : RN(ee, "PaleMoon/") ? JM : RN(ee, "Waterfox/") ? vM : RN(ee, xM) ? xM : RN(ee, "MSIE") || RN(ee, "Trident/") ? tM : RN(ee, "Gecko") ? xM : "")
+         }(kk))(kk, Rk) ? Ej(kk, Wj) ? Br : rr : Ej(kk, "PaleMoon/") ? Zr : Ej(kk, "Waterfox/") ? or : Ej(kk, Cr) ? Cr : Ej(kk, "MSIE") || Ej(kk, "Trident/") ? cr : Ej(kk, "Gecko") ? Cr : "")
```

#### 10. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L445` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L445) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L445)

```diff
-         return GM.test(ee) ? LM : gM.test(ee) ? mM : oM.test(ee) ? hM : new RegExp(FM, "i").test(ee) ? FM : new RegExp("(Windows Phone|WPDesktop)", "i").test(ee) ? dM : /iPad/.test(ee) ? eM : /iPod/.test(ee) ? "iPod Touch" : /iPhone/.test(ee) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\ … [truncated]
+         return sr.test(kk) ? Gr : Vr.test(kk) ? Lr : ir.test(kk) ? Dr : new RegExp(Sr, "i").test(kk) ? Sr : new RegExp("(Windows Phone|WPDesktop)", "i").test(kk) ? dr : /iPad/.test(kk) ? Rr : /iPod/.test(kk) ? "iPod Touch" : /iPhone/.test(kk) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\ … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L450` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L450) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L450)

```diff
-         return Me === eM || Me === bN || "Kobo" === Me || "Kindle Fire" === Me || Me === ZM ? aN : Me === LM || Me === hM || Me === mM || Me === FM ? "Console" : Me === PM ? "Wearable" : Me ? ON : "Android" === (null == Pe ? void 0 : Pe.userAgentDataPlatform) && (null !== (Ne = n … [truncated]
+         return rk === Rr || rk === kr || "Kobo" === rk || "Kindle Fire" === rk || rk === nr ? Mj : rk === Gr || rk === Dr || rk === Lr || rk === Sr ? "Console" : rk === jr ? "Wearable" : rk ? Wj : "Android" === (null == Rk ? void 0 : Rk.userAgentDataPlatform) && (null !== (jk = n … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L545)

```diff
-       return "string" == typeof(Ne = ee) && tq.test(Ne) ? ee : Pe();
+       return "string" == typeof(jk = kk) && cY.test(jk) ? kk : Rk();
```

#### 13. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L622` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L622) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L622)

```diff
-         return "symbol" == hq(Pe) ? Pe : Pe + ""
+         return "symbol" == DY(Rk) ? Rk : Rk + ""
```

#### 14. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L783` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L783) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L783)

```diff
-             for (const Pe of null !== (Ye = ee.errors) && void 0 !== Ye ? Ye : []) Me(Pe, te, "member")
+             for (const Rk of null !== (wk = kk.errors) && void 0 !== wk ? wk : []) rk(Rk, Tk, "member")
```

#### 15. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L791` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L791) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L791)

```diff
-           skipFirstLines: null !== (Pe = ee.skipFirstLines) && void 0 !== Pe ? Pe : 1
+           skipFirstLines: null !== (Rk = kk.skipFirstLines) && void 0 !== Rk ? Rk : 1
```

#### 16. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L803` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L803) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L803)

```diff
-                 return dN(Pe) ? Pe : void 0
+                 return dj(Rk) ? Rk : void 0
```

#### 17. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L870` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L870) · [Before (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L870)

```diff
-               mechanism: 0 == Ne ? ee : {},
+               mechanism: 0 == jk ? kk : {},
```

#### 18. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L883` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L883) · [Before (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L883)

```diff
-             return null !== (Pe = Qe(ee, Me)) && void 0 !== Pe ? Pe : this.coerceFallback(Re)
+             return null !== (Rk = Uk(kk, rk)) && void 0 !== Rk ? Rk : this.coerceFallback(Ck)
```

#### 19. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L909` → after: `L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L909) · [Before (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L909)

```diff
-         return Ne || Me ? [-1 !== ee.indexOf("@") ? ee.split("@")[0] : "?", Ne ? `safari-extension:${Pe}` : `safari-web-extension:${Pe}`] : [ee, Pe]
+         return jk || rk ? [-1 !== kk.indexOf("@") ? kk.split("@")[0] : "?", jk ? `safari-extension:${Rk}` : `safari-web-extension:${Rk}`] : [kk, Rk]
```

#### 20. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L972` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L972) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L972)

```diff
-       Me && ee.splice(Ne + Me === ee.length ? Ne : Pe.start, Me)
+       rk && kk.splice(jk + rk === kk.length ? jk : Rk.start, rk)
```

#### 21. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1022` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1022) · [Before (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1022)

```diff
-           return ee.message ? `${Pe}: ${ee.message}` : Pe
+           return kk.message ? `${Rk}: ${kk.message}` : Rk
```

#### 22. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1043` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1043) · [Before (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1043)

```diff
-             stack: null != Me ? Me : qe,
+             stack: null != rk ? rk : Yk,
```

#### 23. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1060` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1060) · [Before (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1060)

```diff
-             return "string" == typeof Ne && Ne.length > 0 ? Ne : void 0
+             return "string" == typeof jk && jk.length > 0 ? jk : void 0
```

#### 24. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1075` → after: `L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1075) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1075)

```diff
-             stack: null !== (Ne = this._buildLocationStack(ee)) && void 0 !== Ne ? Ne : Me.stack,
+             stack: null !== (jk = this._buildLocationStack(kk)) && void 0 !== jk ? jk : rk.stack,
```

#### 25. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1085-L1087` → after: `L1085-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1085-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1085-L1087) · [Before (L1085-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1085-L1087)

```diff
-             qe = null !== (Pe = Me.lineno) && void 0 !== Pe ? Pe : 0,
-             ye = null !== (Ne = Me.colno) && void 0 !== Ne ? Ne : 0;
-           if (jN(Me.filename) && 0 !== Me.filename.length && 0 !== qe) return `Error\n    at ${Me.filename}:${qe}:${ye}`
+             Yk = null !== (Rk = rk.lineno) && void 0 !== Rk ? Rk : 0,
+             Qk = null !== (jk = rk.colno) && void 0 !== jk ? jk : 0;
+           if (Kj(rk.filename) && 0 !== rk.filename.length && 0 !== Yk) return `Error\n    at ${rk.filename}:${Yk}:${Qk}`
```

#### 26. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1099-L1100` → after: `L1099-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1099-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1099-L1100) · [Before (L1099-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1099-L1100)

```diff
-           type: null != Me ? Me : "Error",
-           value: null != qe ? qe : ee,
+           type: null != rk ? rk : "Error",
+           value: null != Yk ? Yk : kk,
```

#### 27. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1120` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1120) · [Before (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1120)

```diff
-         if (Pe >= ee.length) return Me === Ne.length ? ee : ee.length > Pe ? `${ee.slice(0,Pe)}...` : ee
+         if (Rk >= kk.length) return rk === jk.length ? kk : kk.length > Rk ? `${kk.slice(0,Rk)}...` : kk
```

#### 28. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1134` → after: `L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1134) · [Before (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1134)

```diff
-             stack: null !== (Ne = this.getStack(ee)) && void 0 !== Ne ? Ne : null === (Me = Pe.syntheticException) || void 0 === Me ? void 0 : Me.stack,
+             stack: null !== (jk = this.getStack(kk)) && void 0 !== jk ? jk : null === (rk = Rk.syntheticException) || void 0 === rk ? void 0 : rk.stack,
```

#### 29. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1142` → after: `L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1142) · [Before (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1142)

```diff
-           return jN(Pe) && !KN(Pe) ? Pe : "Error"
+           return Kj(Rk) && !aj(Rk) ? Rk : "Error"
```

#### 30. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1146-L1147` → after: `L1146-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1146-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1146-L1147) · [Before (L1146-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1146-L1147)

```diff
-             let Pe = `'${ee.name}' captured as exception`;
-             return "message" in ee && "string" == typeof ee.message && (Pe += ` with message: '${ee.message}'`), Pe
+             let Rk = `'${kk.name}' captured as exception`;
+             return "message" in kk && "string" == typeof kk.message && (Rk += ` with message: '${kk.message}'`), Rk
```

#### 31. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1151` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1151) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1151)

```diff
-           return `${Pe&&"Object"!==Pe?`'${Pe}'`:"Object"} captured as exception with keys: ${ey(ee)}`
+           return `${Rk&&"Object"!==Rk?`'${Rk}'`:"Object"} captured as exception with keys: ${RQ(kk)}`
```

#### 32. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1188` → after: `L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1188) · [Before (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1188)

```diff
-             value: `${Me} captured as exception with keys: ${ey(ee)}`,
+             value: `${rk} captured as exception with keys: ${RQ(kk)}`,
```

#### 33. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1202` → after: `L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1202) · [Before (L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1202)

```diff
-             value: `Primitive value captured as exception: ${String(ee)}`,
+             value: `Primitive value captured as exception: ${String(kk)}`,
```

#### 34. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1226` → after: `L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1226) · [Before (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1226)

```diff
-             value: `Non-Error promise rejection captured with value: ${String(Me)}`,
+             value: `Non-Error promise rejection captured with value: ${String(rk)}`,
```

#### 35. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1250` → after: `L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1250) · [Before (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1250)

```diff
-         enabled: null !== (Pe = ee.enabled) && void 0 !== Pe ? Pe : ly.enabled,
+         enabled: null !== (Rk = kk.enabled) && void 0 !== Rk ? Rk : yQ.enabled,
```

#### 36. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1318` → after: `L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1318) · [Before (L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1318)

```diff
-       return 0 > Ne ? Pe : Ne
+       return 0 > jk ? Rk : jk
```

#### 37. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1334` → after: `L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1334) · [Before (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1334)

```diff
-       return "string" == typeof ee ? ee : void 0
+       return "string" == typeof kk ? kk : void 0
```

#### 38. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1343` → after: `L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1343) · [Before (L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1343)

```diff
-         throw sq(uy, `Native gzip produced invalid output: ${ee}`)
+         throw UY(bQ, `Native gzip produced invalid output: ${kk}`)
```

#### 39. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1428` → after: `L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1428) · [Before (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1428)

```diff
-       Ty = new RegExp(`^${Ey.source}`, "i"),
+       fQ = new RegExp(`^${vQ.source}`, "i"),
```

#### 40. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1455` → after: `L1455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1455) · [Before (L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1455)

```diff
-       }(Pe) ? zy : wy.test(Pe) ? Ne ? tY(Pe, {
+       }(Rk) ? pQ : NQ.test(Rk) ? jk ? yw(Rk, {
```

#### 41. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1458` → after: `L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1458) · [Before (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1458)

```diff
-       }) : zy : Pe
+       }) : pQ : Rk
```

#### 42. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1495` → after: `L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1495) · [Before (L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1495)

```diff
-       }) : wy.test(ee) ? zy : ee
+       }) : NQ.test(kk) ? pQ : kk
```

#### 43. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1538` → after: `L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1538) · [Before (L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1538)

```diff
-       if (eY(Ye) || eY(le.head) || eY(null !== (Ne = le.tail) && void 0 !== Ne ? Ne : "")) return zy + qe;
+       if (Rw(wk) || Rw(ck.head) || Rw(null !== (jk = ck.tail) && void 0 !== jk ? jk : "")) return pQ + Yk;
```

#### 44. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1549` → after: `L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1549) · [Before (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1549)

```diff
-       const me = null === Re ? xe.value : `${xe.value}?${Re.value}`;
+       const Gk = null === Ck ? Ak.value : `${Ak.value}?${Ck.value}`;
```

#### 45. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1551` → after: `L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1551) · [Before (L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1551)

```diff
-       const he = te ? null != Re ? Re : xe : Qe;
+       const Lk = Tk ? null != Ck ? Ck : Ak : Uk;
```

#### 46. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1644` → after: `L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1644) · [Before (L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1644)

```diff
-         return ee >= Me || -Me > ee ? (null == Pe || Pe.debug(`Attribute ${Ne} is outside the int64 range; encoding it as a string`), {
+         return kk >= rk || -rk > kk ? (null == Rk || Rk.debug(`Attribute ${jk} is outside the int64 range; encoding it as a string`), {
```

#### 47. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1662` → after: `L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1662) · [Before (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1662)

```diff
-           return ee >= 0x8000000000000000 || -0x8000000000000000 > ee ? (null == Pe || Pe.debug(`Attribute ${Ne} is outside the int64 range; encoding it as a string`), {
+           return kk >= 0x8000000000000000 || -0x8000000000000000 > kk ? (null == Rk || Rk.debug(`Attribute ${jk} is outside the int64 range; encoding it as a string`), {
```

#### 48. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1846` → after: `L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1846) · [Before (L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1846)

```diff
-         }(kN(Me) ? Me : void 0),
+         }(Fj(rk) ? rk : void 0),
```

#### 49. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1933` → after: `L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1933) · [Before (L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1933)

```diff
-       return Math.round((void 0 === Me ? ye : Math.min(ye, Math.max(Me, ee))) * Ne)
+       return Math.round((void 0 === rk ? Qk : Math.min(Qk, Math.max(rk, kk))) * jk)
```

#### 50. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1940` → after: `L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1940) · [Before (L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1940)

```diff
-         this._instance = ee, this._config = Pe, this._logger = Ne, this._getContext = Me, this._onReady = qe, this._waitForStoragePersist = ye, this._scopeName = Ye, this._flushTimer = new zY((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
+         this._instance = kk, this._config = Rk, this._logger = jk, this._getContext = rk, this._onReady = Yk, this._waitForStoragePersist = Qk, this._scopeName = wk, this._flushTimer = new zw((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1961` → after: `L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1961) · [Before (L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1961)

```diff
-           record: ZY(Me, null !== (Ne = null == Pe ? void 0 : Pe.context) && void 0 !== Ne ? Ne : this._getContext(), this._logger, null == Pe ? void 0 : Pe.occurredAtMs)
+           record: Kw(rk, null !== (jk = null == Rk ? void 0 : Rk.context) && void 0 !== jk ? jk : this._getContext(), this._logger, null == Rk ? void 0 : Rk.occurredAtMs)
```

#### 52. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1968` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1968) · [Before (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1968)

```diff
-         const Ne = dN(Pe) ? Pe : [Pe];
+         const jk = dj(Rk) ? Rk : [Rk];
```

#### 53. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1998` → after: `L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L1998) · [Before (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L1998)

```diff
-           let Ne = null !== (Pe = ee._instance.getPersistedProperty(lN.LogsQueue)) && void 0 !== Pe ? Pe : [];
+           let jk = null !== (Rk = kk._instance.getPersistedProperty(yj.LogsQueue)) && void 0 !== Rk ? Rk : [];
```

#### 54. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2008` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2008) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2008)

```diff
-               le = KY(te.map((ee => ee.record)), ee._buildResourceAttributes(), null !== (ye = ee._scopeName) && void 0 !== ye ? ye : ee._instance.getLibraryId(), ee._instance.getLibraryVersion()),
+               ck = pw(Tk.map((kk => kk.record)), kk._buildResourceAttributes(), null !== (Qk = kk._scopeName) && void 0 !== Qk ? Qk : kk._instance.getLibraryId(), kk._instance.getLibraryVersion()),
```

#### 55. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2011` → after: `L2011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2011) · [Before (L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2011)

```diff
-             if ("too-large" === se.kind && te.length > 1) ee._maxBatchRecordsPerPost = Math.max(1, Math.floor(te.length / 2)), ee._logger.warn(`Logs batch of size ${te.length} was too large for the ingestion endpoint, reducing batch size to ${ee._maxBatchRecordsPerPost}`);
+             if ("too-large" === yk.kind && Tk.length > 1) kk._maxBatchRecordsPerPost = Math.max(1, Math.floor(Tk.length / 2)), kk._logger.warn(`Logs batch of size ${Tk.length} was too large for the ingestion endpoint, reducing batch size to ${kk._maxBatchRecordsPerPost}`);
```

#### 56. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2014` → after: `L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2014) · [Before (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2014)

```diff
-               if ("too-large" === se.kind ? ee._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === se.kind && ee._config.maxBatchRecordsPerPost > ee._maxBatchRecordsPerPost && (ee._ … [truncated]
+               if ("too-large" === yk.kind ? kk._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === yk.kind && kk._config.maxBatchRecordsPerPost > kk._maxBatchRecordsPerPost && (kk._ … [truncated]
```

#### 57. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2024` → after: `L2024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2024) · [Before (L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2024)

```diff
-             qe = null !== (Ne = Pe._instance.getPersistedProperty(lN.LogsQueue)) && void 0 !== Ne ? Ne : [];
+             Yk = null !== (jk = Rk._instance.getPersistedProperty(yj.LogsQueue)) && void 0 !== jk ? jk : [];
```

#### 58. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2034` → after: `L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2034) · [Before (L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2034)

```diff
-         const Ne = null !== (Pe = this._instance.getPersistedProperty(lN.LogsQueue)) && void 0 !== Pe ? Pe : [];
+         const jk = null !== (Rk = this._instance.getPersistedProperty(yj.LogsQueue)) && void 0 !== Rk ? Rk : [];
```

#### 59. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2082` → after: `L2082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2082) · [Before (L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2082)

```diff
-       return Me && (qe = Object.keys(Me).sort().map((ee => `${JSON.stringify(ee)}:${JSON.stringify(Me[ee])}`)).join(",")), `${ee}\0${Pe}\0${null!=Ne?Ne:""}\0${qe}`
+       return rk && (Yk = Object.keys(rk).sort().map((kk => `${JSON.stringify(kk)}:${JSON.stringify(rk[kk])}`)).join(",")), `${kk}\0${Rk}\0${null!=jk?jk:""}\0${Yk}`
```

#### 60. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2147-L2148` → after: `L2147-L2148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2147-L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2147-L2148) · [Before (L2147-L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2147-L2148)

```diff
-         if ("number" != typeof Pe.value || !Number.isFinite(Pe.value)) return void this._logger.warn(`Dropping metric '${Pe.name}': value must be a finite number`);
-         if ("count" === Pe.type && 0 > Pe.value) return void this._logger.warn(`Dropping count '${Pe.name}': counters are monotonic, value must be >= 0`);
+         if ("number" != typeof Rk.value || !Number.isFinite(Rk.value)) return void this._logger.warn(`Dropping metric '${Rk.name}': value must be a finite number`);
+         if ("count" === Rk.type && 0 > Rk.value) return void this._logger.warn(`Dropping count '${Rk.name}': counters are monotonic, value must be >= 0`);
```

#### 61. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2153` → after: `L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2153) · [Before (L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2153)

```diff
-           return void this._logger.warn(`Dropping metric '${Pe.name}': attributes could not be serialized`, ee)
+           return void this._logger.warn(`Dropping metric '${Rk.name}': attributes could not be serialized`, kk)
```

#### 62. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2167` → after: `L2167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2167) · [Before (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2167)

```diff
-         void 0 === ye ? this._typeByName.set(Pe.name, Pe.type) : ye === Pe.type || this._typeCollisionWarned.has(Pe.name) || (this._typeCollisionWarned.add(Pe.name), this._logger.warn(`Metric name '${Pe.name}' is already used as a ${ye}; recording it as a ${Pe.type} too will blen … [truncated]
+         void 0 === Qk ? this._typeByName.set(Rk.name, Rk.type) : Qk === Rk.type || this._typeCollisionWarned.has(Rk.name) || (this._typeCollisionWarned.add(Rk.name), this._logger.warn(`Metric name '${Rk.name}' is already used as a ${Qk}; recording it as a ${Rk.type} too will blen … [truncated]
```

#### 63. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2176` → after: `L2176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2176) · [Before (L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2176)

```diff
-             ee.total = (null !== (Ne = ee.total) && void 0 !== Ne ? Ne : 0) + Pe;
+             kk.total = (null !== (jk = kk.total) && void 0 !== jk ? jk : 0) + Rk;
```

#### 64. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2202` → after: `L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2202) · [Before (L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2202)

```diff
-         const Ne = dN(Pe) ? Pe : [Pe];
+         const jk = dj(Rk) ? Rk : [Rk];
```

#### 65. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2279` → after: `L2279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2279) · [Before (L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2279)

```diff
-           const le = RY(null !== (Me = Ye.attributes) && void 0 !== Me ? Me : {}, this._logger),
+           const ck = Gw(null !== (rk = wk.attributes) && void 0 !== rk ? rk : {}, this._logger),
```

#### 66. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2287` → after: `L2287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2287) · [Before (L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2287)

```diff
-               asDouble: null !== (qe = Ye.total) && void 0 !== qe ? qe : 0
+               asDouble: null !== (Yk = wk.total) && void 0 !== Yk ? Yk : 0
```

#### 67. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2295` → after: `L2295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2295) · [Before (L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2295)

```diff
-               asDouble: null !== (ye = Ye.last) && void 0 !== ye ? ye : 0
+               asDouble: null !== (Qk = wk.last) && void 0 !== Qk ? Qk : 0
```

#### 68. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2318` → after: `L2318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2318) · [Before (L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2318)

```diff
-               ee.total = (null !== (Pe = ee.total) && void 0 !== Pe ? Pe : 0) + (null !== (Ne = qe.total) && void 0 !== Ne ? Ne : 0);
+               kk.total = (null !== (Rk = kk.total) && void 0 !== Rk ? Rk : 0) + (null !== (jk = Yk.total) && void 0 !== jk ? jk : 0);
```

#### 69. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2368` → after: `L2368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2368) · [Before (L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2368)

```diff
-             Ne.error(`You must initialize PostHog before calling ${ee}`)
+             jk.error(`You must initialize PostHog before calling ${kk}`)
```

#### 70. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2370` → after: `L2370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2370) · [Before (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2370)

```diff
-           createLogger: (Pe, Ne) => nY(`${ee} ${Pe}`, Ne)
+           createLogger: (Rk, jk) => Jw(`${kk} ${Rk}`, jk)
```

#### 71. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2441` → after: `L2441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2441) · [Before (L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2441)

```diff
-       } = null != Me ? Me : {};
+       } = null != rk ? rk : {};
```

#### 72. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2554` → after: `L2554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2554) · [Before (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2554)

```diff
-           const ee = `__ph_cookie_support_${Nt()}`;
+           const kk = `__ph_cookie_support_${YT()}`;
```

#### 73. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2601` → after: `L2601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2601) · [Before (L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2601)

```diff
-               return Pe ? "; domain=." + Pe : ""
+               return Rk ? "; domain=." + Rk : ""
```

#### 74. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2805` → after: `L2805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2805) · [Before (L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2805)

```diff
-         this.Kqe._set(this._storageKey, ee ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
+         this.fYk._set(this._storageKey, kk ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
```

#### 75. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2808` → after: `L2808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2808) · [Before (L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2808)

```diff
-         this.Kqe._remove(this._storageKey, this._config.cross_subdomain_cookie)
+         this.fYk._remove(this._storageKey, this._config.cross_subdomain_cookie)
```

#### 76. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2816` → after: `L2816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2816) · [Before (L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2816)

```diff
-         return Ne || (Pe ? Pe + ee : "__ph_opt_in_out_" + ee)
+         return jk || (Rk ? Rk + kk : "__ph_opt_in_out_" + kk)
```

#### 77. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2819` → after: `L2819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2819) · [Before (L2819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2819)

```diff
-         const ee = this.Kqe._get(this._storageKey);
+         const kk = this.fYk._get(this._storageKey);
```

#### 78. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2822` → after: `L2822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2822) · [Before (L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2822)

```diff
-       get Kqe() {
+       get fYk() {
```

#### 79. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2824-L2825` → after: `L2824-L2825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2824-L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2824-L2825) · [Before (L2824-L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2824-L2825)

```diff
-           Pe = "localStorage" === ee ? st : tt,
-           Ne = Pe._is_supported() ? Pe : Ft;
+           Rk = "localStorage" === kk ? AT : yT,
+           jk = Rk._is_supported() ? Rk : qT;
```

#### 80. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2828` → after: `L2828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2828) · [Before (L2828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2828)

```diff
-           const Pe = "localStorage" === ee ? tt : st;
+           const Rk = "localStorage" === kk ? yT : AT;
```

#### 81. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2844` → after: `L2844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2844) · [Before (L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2844)

```diff
-         return jN(ee) && ee ? ee : Pe
+         return Kj(kk) && kk ? kk : Rk
```

#### 82. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2907` → after: `L2907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2907) · [Before (L2907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2907)

```diff
-         Dt(ee) && ee.textContent && (Pe += null !== (Ne = nt(ee.textContent)) && void 0 !== Ne ? Ne : "")
+         ZT(kk) && kk.textContent && (Rk += null !== (jk = JT(kk.textContent)) && void 0 !== jk ? jk : "")
```

#### 83. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2943` → after: `L2943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2943) · [Before (L2943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2943)

```diff
-       it = (ee, Pe) => /[a-z0-9]/i.test(Pe) ? RN(Bt, Pe) ? new RegExp(`\\b${Pe}\\b`).test(ee) : ee.includes(Pe) : ee === Pe,
+       WT = (kk, Rk) => /[a-z0-9]/i.test(Rk) ? Ej(mT, Rk) ? new RegExp(`\\b${Rk}\\b`).test(kk) : kk.includes(Rk) : kk === Rk,
```

#### 84. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2950` → after: `L2950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2950) · [Before (L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2950)

```diff
-         Wt(ee) && ql(ee) && !yl(ee) && (Pe += ` ${Ut(ee)}`, Ne = Ne || ee.getAttribute("aria-label") || "", TY(ee.childNodes, Me))
+         FT(kk) && Qc(kk) && !wc(kk) && (Rk += ` ${NT(kk)}`, jk = jk || kk.getAttribute("aria-label") || "", iw(kk.childNodes, rk))
```

#### 85. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2953` → after: `L2953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2953) · [Before (L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2953)

```diff
-       const qe = (Ll(Pe) ? Pe : "").toLowerCase(),
+       const Yk = (Gc(Rk) ? Rk : "").toLowerCase(),
```

#### 86. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2967` → after: `L2967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2967) · [Before (L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2967)

```diff
-       if (JN(Pe) ? (Ne = !!Pe && bt, Me = void 0, qe = !1) : (Ne = null !== (ye = null == Pe ? void 0 : Pe.css_selector_ignorelist) && void 0 !== ye ? ye : bt, Me = null == Pe ? void 0 : Pe.content_ignorelist, qe = null !== (Ye = null == Pe ? void 0 : Pe.ignore_text_selection) && … [truncated]
+       if (Zj(Rk) ? (jk = !!Rk && kc, rk = void 0, Yk = !1) : (jk = null !== (Qk = null == Rk ? void 0 : Rk.css_selector_ignorelist) && void 0 !== Qk ? Qk : kc, rk = null == Rk ? void 0 : Rk.content_ignorelist, Yk = null !== (wk = null == Rk ? void 0 : Rk.ignore_text_selection) && … [truncated]
```

#### 87. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2987` → after: `L2987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L2987) · [Before (L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L2987)

```diff
-           if (ee.length > Ct) return UY.error(`[PostHog] content_ignorelist array cannot exceed ${Ct} items. Use css_selector_ignorelist for more complex matching.`), !1;
+           if (kk.length > hT) return Nw.error(`[PostHog] content_ignorelist array cannot exceed ${hT} items. Use css_selector_ignorelist for more complex matching.`), !1;
```

#### 88. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3111` → after: `L3111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L3111) · [Before (L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L3111)

```diff
-       return Pe = `${Pe} ${hl(ee)}`.trim(), Ll(Pe) ? Pe : ""
+       return Rk = `${Rk} ${Dc(kk)}`.trim(), Gc(Rk) ? Rk : ""
```

#### 89. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3120` → after: `L3120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L3120) · [Before (L3120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L3120)

```diff
-           Pe = `${Pe} ${Ne}`.trim(), ee.childNodes && ee.childNodes.length && (Pe = `${Pe} ${hl(ee)}`.trim())
+           Rk = `${Rk} ${jk}`.trim(), kk.childNodes && kk.childNodes.length && (Rk = `${Rk} ${Dc(kk)}`.trim())
```

#### 90. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3133` → after: `L3133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L3133) · [Before (L3133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L3133)

```diff
-       if (Pe) return dN(Pe) ? Pe : vt(Pe)
+       if (Rk) return dj(Rk) ? Rk : tT(Rk)
```

#### 91. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3141` → after: `L3141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L3141) · [Before (L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L3141)

```diff
-         return JN(Me) ? Me : !!FN(Me) || Ne
+         return Zj(rk) ? rk : !!Sj(rk) || jk
```

#### 92. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3220` → after: `L3220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L3220) · [Before (L3220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L3220)

```diff
-                 const Ne = dN(ee) ? ee : [ee];
+                 const jk = dj(kk) ? kk : [kk];
```

#### 93. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3268` → after: `L3268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L3268) · [Before (L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L3268)

```diff
-         const Re = ee.requestRouter.endpointFor("ui", `/project/${ee.config.token}/person/${ee.get_distinct_id()}`);
+         const Ck = kk.requestRouter.endpointFor("ui", `/project/${kk.config.token}/person/${kk.get_distinct_id()}`);
```

#### 94. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3330` → after: `L3330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L3330) · [Before (L3330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L3330)

```diff
-             pathname: null !== (Ne = null == OP ? void 0 : OP.location.pathname) && void 0 !== Ne ? Ne : "",
+             pathname: null !== (jk = null == WR ? void 0 : WR.location.pathname) && void 0 !== jk ? jk : "",
```

#### 95. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3806` → after: `L3806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L3806) · [Before (L3806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L3806)

```diff
-         $referring_domain: null == Me ? void 0 : Me == al ? al : null === (Ne = El(Me)) || void 0 === Ne ? void 0 : Ne.host
+         $referring_domain: null == rk ? void 0 : rk == Mc ? Mc : null === (jk = vc(rk)) || void 0 === jk ? void 0 : jk.host
```

#### 96. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3834` → after: `L3834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L3834) · [Before (L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L3834)

```diff
-       ys = ee => `${ee}_cookie_identity_change_pending`,
+       wy = kk => `${kk}_cookie_identity_change_pending`,
```

#### 97. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3860` → after: `L3860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L3860) · [Before (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L3860)

```diff
-         return FN(Pe) ? Pe : {}
+         return Sj(Rk) ? Rk : {}
```

#### 98. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3875` → after: `L3875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L3875) · [Before (L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L3875)

```diff
-           })(ee), this._disabled = ee.disable_persistence || !!Pe, this.Kqe = this._buildStorage(ee), this._splitStorage = this._resolveSplitStorage(ee), this.load(Me), this._markLoadedCrossTabFeatureFlagChangesPending(), ee.debug && UY.info("Persistence loaded", ee.persistence,  … [truncated]
+           })(kk), this._disabled = kk.disable_persistence || !!Rk, this.fYk = this._buildStorage(kk), this._splitStorage = this._resolveSplitStorage(kk), this.load(rk), this._markLoadedCrossTabFeatureFlagChangesPending(), kk.debug && Nw.info("Persistence loaded", kk.persistence,  … [truncated]
```

#### 99. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3920` → after: `L3920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L3920) · [Before (L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L3920)

```diff
-         const ye = Pe === ts ? Ne : st._parse(this._name);
+         const Qk = Rk === cy ? jk : AT._parse(this._name);
```

#### 100. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4011` → after: `L4011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4011) · [Before (L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4011)

```diff
-           const Me = new Set(dN(Pe) ? Pe : []),
+           const rk = new Set(dj(Rk) ? Rk : []),
```

#### 101. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4047-L4048` → after: `L4047-L4048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4047-L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4047-L4048) · [Before (L4047-L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4047-L4048)

```diff
-             const Me = FN(Pe) ? Pe : {},
-               ye = FN(qe) ? qe : {};
+             const rk = Sj(Rk) ? Rk : {},
+               Qk = Sj(Yk) ? Yk : {};
```

#### 102. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4061` → after: `L4061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4061) · [Before (L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4061)

```diff
-         return kN(Pe) && Pe > 0 ? Pe : 0
+         return Fj(Rk) && Rk > 0 ? Rk : 0
```

#### 103. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4118` → after: `L4118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4118) · [Before (L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4118)

```diff
-         return !He || je === Ve && Ke === Fe || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Zt._set(ys(this._name), !0), this._deleteProp(he), this._deleteProp(te), this._deleteProp(Le), this._deleteProp(le), this._deleteProp(Xe), this._deleteP … [truncated]
+         return !bk || nk === dk && Kk === lk || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, KT._set(wy(this._name), !0), this._deleteProp(Lk), this._deleteProp(Tk), this._deleteProp(Ek), this._deleteProp(ck), this._deleteProp(Bk), this._deleteP … [truncated]
```

#### 104. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4171` → after: `L4171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4171) · [Before (L4171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4171)

```diff
-                       ye = null !== (qe = te.$user_state) && void 0 !== qe ? qe : gP;
+                       Qk = null !== (Yk = Tk.$user_state) && void 0 !== Yk ? Yk : VR;
```

#### 105. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4218` → after: `L4218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4218) · [Before (L4218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4218)

```diff
-         return "localstorage" === ye && st._is_supported() ? (Ne = st, qe = !0) : "localstorage+cookie" === ye && Pe._is_supported() ? (Ne = Pe, qe = !0, Me = !0) : "sessionstorage" === ye && Zt._is_supported() ? Ne = Zt : "memory" === ye ? Ne = Ft : "cookie" === ye && tt._is_sup … [truncated]
+         return "localstorage" === Qk && AT._is_supported() ? (jk = AT, Yk = !0) : "localstorage+cookie" === Qk && Rk._is_supported() ? (jk = Rk, Yk = !0, rk = !0) : "sessionstorage" === Qk && KT._is_supported() ? jk = KT : "memory" === Qk ? jk = qT : "cookie" === Qk && yT._is_sup … [truncated]
```

#### 106. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4221` → after: `L4221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4221) · [Before (L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4221)

```diff
-         return `${this._name}__${ee}`
+         return `${this._name}__${kk}`
```

#### 107. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4248` → after: `L4248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4248) · [Before (L4248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4248)

```diff
-         const qe = this.Kqe._parse(this._name);
+         const Yk = this.fYk._parse(this._name);
```

#### 108. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4252` → after: `L4252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4252) · [Before (L4252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4252)

```diff
-             Pe = null !== (ye = null == Ne ? void 0 : Ne.$user_state) && void 0 !== ye ? ye : gP,
+             Rk = null !== (Qk = null == jk ? void 0 : jk.$user_state) && void 0 !== Qk ? Qk : VR,
```

#### 109. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4254` → after: `L4254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4254) · [Before (L4254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4254)

```diff
-             le = null !== (Ye = qe.$user_state) && void 0 !== Ye ? Ye : gP;
+             ck = null !== (wk = Yk.$user_state) && void 0 !== wk ? wk : VR;
```

#### 110. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4306` → after: `L4306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4306) · [Before (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4306)

```diff
-           Me = Ne ? st._parse(this._groupEntryName(Ne)) : this.Kqe._parse(this._name);
+           rk = jk ? AT._parse(this._groupEntryName(jk)) : this.fYk._parse(this._name);
```

#### 111. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4310` → after: `L4310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4310) · [Before (L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4310)

```diff
-             const Pe = this.Kqe._parse(this._name);
+             const Rk = this.fYk._parse(this._name);
```

#### 112. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4335` → after: `L4335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4335) · [Before (L4335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4335)

```diff
-         const Me = this._writeEntry(this.Kqe, this._name, this.props, ts);
+         const rk = this._writeEntry(this.fYk, this._name, this.props, cy);
```

#### 113. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4342` → after: `L4342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4342) · [Before (L4342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4342)

```diff
-         } = this._partitionProps(), Ne = this._writeEntry(this.Kqe, this._name, ee, ts);
+         } = this._partitionProps(), jk = this._writeEntry(this.fYk, this._name, kk, cy);
```

#### 114. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4373` → after: `L4373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4373) · [Before (L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4373)

```diff
-           ye ? Pe[ye][Me] = Ne : ee[Me] = Ne
+           Qk ? Rk[Qk][rk] = jk : kk[rk] = jk
```

#### 115. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4389` → after: `L4389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4389) · [Before (L4389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4389)

```diff
-         if (Me !== ts && !qe.rD && !ZN(qe.fingerprint)) return "skipped";
+         if (rk !== cy && !Yk.Cx && !nj(Yk.fingerprint)) return "skipped";
```

#### 116. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4392` → after: `L4392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4392) · [Before (L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4392)

```diff
-           if (ye = this._entryFingerprint(Ne, Me), ye === qe.fingerprint) return qe.rD = !1, "skipped"
+           if (Qk = this._entryFingerprint(jk, rk), Qk === Yk.fingerprint) return Yk.Cx = !1, "skipped"
```

#### 117. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4396` → after: `L4396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4396) · [Before (L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4396)

```diff
-         return ee._set(Pe, Ne, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (qe.rD = !1, Me !== ts && (qe.persisted = !0), ZN(ye) || (qe.fingerprint = ye), this._splitStorageEligible && (qe.storageValue = st._get(Pe)), "written") : (this._config.d … [truncated]
+         return kk._set(Rk, jk, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Yk.Cx = !1, rk !== cy && (Yk.persisted = !0), nj(Qk) || (Yk.fingerprint = Qk), this._splitStorageEligible && (Yk.storageValue = AT._get(Rk)), "written") : (this._config.d … [truncated]
```

#### 118. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4402` → after: `L4402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4402) · [Before (L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4402)

```diff
-         if (this._markAllCrossTabFeatureFlagChangesPending(), ZN(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.Kqe._remove(this._name, !1), this.Kqe._remove(this._name, !0), !ee && this._ownsSplitStorage)
+         if (this._markAllCrossTabFeatureFlagChangesPending(), nj(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.fYk._remove(this._name, !1), this.fYk._remove(this._name, !0), !kk && this._ownsSplitStorage)
```

#### 119. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4441` → after: `L4441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4441) · [Before (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4441)

```diff
-         return Ne && this.register(Pe), this._campaign_params_url = ee, Ne ? Pe : void 0
+         return jk && this.register(Rk), this._campaign_params_url = kk, jk ? Rk : void 0
```

#### 120. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4480` → after: `L4480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4480) · [Before (L4480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4480)

```diff
-               Ne[`$initial_${mN(Pe)}`] = ee
+               jk[`$initial_${Lj(Rk)}`] = kk
```

#### 121. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4507` → after: `L4507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4507) · [Before (L4507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4507)

```diff
-         const se = ye || Ye ? this._buildStorage(ee) : this.Kqe;
+         const yk = Qk || wk ? this._buildStorage(kk) : this.fYk;
```

#### 122. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4516-L4517` → after: `L4516-L4517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4516-L4517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4516-L4517) · [Before (L4516-L4517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4516-L4517)

```diff
-             this.clear(), this.Kqe = se, this._splitStorage = Qe, this.props = ee, this.save()
-           } else Ye && (this.Kqe = se, te || (delete this._slotState[ts], this._writeNow()))
+             this.clear(), this.fYk = yk, this._splitStorage = Uk, this.props = kk, this.save()
+           } else wk && (this.fYk = yk, Tk || (delete this._slotState[cy], this._writeNow()))
```

#### 123. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4573` → after: `L4573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4573) · [Before (L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4573)

```diff
-         Ne && (this._slotWriteState(Ne).rD = !0)
+         jk && (this._slotWriteState(jk).Cx = !0)
```

#### 124. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4619` → after: `L4619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4619) · [Before (L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4619)

```diff
-               ws.info(`${ee||"events"} is quota limited.`), this.serverLimits[ee] = (new Date).getTime() + 6e4
+               xy.info(`${kk||"events"} is quota limited.`), this.serverLimits[kk] = (new Date).getTime() + 6e4
```

#### 125. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4622` → after: `L4622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4622) · [Before (L4622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4622)

```diff
-             return void ws.warn(`could not rate limit - continuing. Error: "${null==ee?void 0:ee.message}"`, {
+             return void xy.warn(`could not rate limit - continuing. Error: "${null==kk?void 0:kk.message}"`, {
```

#### 126. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4642` → after: `L4642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4642) · [Before (L4642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4642)

```diff
-         } = this, Ye = (new Date).getTime(), te = null !== (Pe = null === (Ne = this.instance.persistence) || void 0 === Ne ? void 0 : Ne.get_property("$capture_rate_limit")) && void 0 !== Pe ? Pe : {
+         } = this, wk = (new Date).getTime(), Tk = null !== (Rk = null === (jk = this.instance.persistence) || void 0 === jk ? void 0 : jk.get_property("$capture_rate_limit")) && void 0 !== Rk ? Rk : {
```

#### 127. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4663` → after: `L4663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4663) · [Before (L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4663)

```diff
-         if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == eN ? void 0 : eN.pathname)) return `${null!==(ee=eN.origin)&&void 0!==ee?ee:""}${eN.pathname}`
+         if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == Rj ? void 0 : Rj.pathname)) return `${null!==(kk=Rj.origin)&&void 0!==kk?kk:""}${Rj.pathname}`
```

#### 128. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4670` → after: `L4670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4670) · [Before (L4670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4670)

```diff
-         } = this, ye = this._triggeringPage(), Ye = this._isPropertyAllowed("$session_id") ? null === (Pe = (Ne = this.instance).get_session_id) || void 0 === Pe ? void 0 : Pe.call(Ne) : void 0, te = [`${ee} event(s) dropped since the last warning`, ye ? `triggered on ${ye}` : vo … [truncated]
+         } = this, Qk = this._triggeringPage(), wk = this._isPropertyAllowed("$session_id") ? null === (Rk = (jk = this.instance).get_session_id) || void 0 === Rk ? void 0 : Rk.call(jk) : void 0, Tk = [`${kk} event(s) dropped since the last warning`, Qk ? `triggered on ${Qk}` : vo … [truncated]
```

#### 129. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4672` → after: `L4672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4672) · [Before (L4672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4672)

```diff
-           $$client_ingestion_warning_message: `posthog-js client rate limited: ${te}. Config is set to ${qe} events per second and ${Me} events burst limit.`
+           $$client_ingestion_warning_message: `posthog-js client rate limited: ${Tk}. Config is set to ${Yk} events per second and ${rk} events burst limit.`
```

#### 130. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4752` → after: `L4752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4752) · [Before (L4752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4752)

```diff
-     for (var cs = Is(Cs, 0)[1], as = new Gs(32768), bs = 0; 32768 > bs; ++bs) {
+     for (var ey = my(uy, 0)[1], Wy = new iy(32768), Oy = 0; 32768 > Oy; ++Oy) {
```

#### 131. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4754` → after: `L4754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4754) · [Before (L4754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4754)

```diff
-       as[bs] = ((65280 & (eQ = (61680 & (eQ = (52428 & eQ) >>> 2 | (13107 & eQ) << 2)) >>> 4 | (3855 & eQ) << 4)) >>> 8 | (255 & eQ) << 8) >>> 1
+       Wy[Oy] = ((65280 & (My = (61680 & (My = (52428 & My) >>> 2 | (13107 & My) << 2)) >>> 4 | (3855 & My) << 4)) >>> 8 | (255 & My) << 8) >>> 1
```

#### 132. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4765` → after: `L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4765) · [Before (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4765)

```diff
-               for (var se = qe << 4 | ee[qe], Qe = Pe - ee[qe], xe = te[ee[qe] - 1]++ << Qe, Re = xe | (1 << Qe) - 1; Re >= xe; ++xe) Ye[as[xe] >>> le] = se
+               for (var yk = Yk << 4 | kk[Yk], Uk = Rk - kk[Yk], Ak = Tk[kk[Yk] - 1]++ << Uk, Ck = Ak | (1 << Uk) - 1; Ck >= Ak; ++Ak) wk[Wy[Ak] >>> ck] = yk
```

#### 133. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4767` → after: `L4767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4767) · [Before (L4767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4767)

```diff
-           for (Ye = new Gs(Me), qe = 0; Me > qe; ++qe) Ye[qe] = as[te[ee[qe] - 1]++] >>> 15 - ee[qe];
+           for (wk = new iy(rk), Yk = 0; rk > Yk; ++Yk) wk[Yk] = Wy[Tk[kk[Yk] - 1]++] >>> 15 - kk[Yk];
```

#### 134. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4784` → after: `L4784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4784) · [Before (L4784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4784)

```diff
-         var Me = new(ee instanceof Gs ? Gs : ee instanceof rs ? rs : gs)(Ne - Pe);
+         var rk = new(kk instanceof iy ? iy : kk instanceof Vy ? Vy : fy)(jk - Rk);
```

#### 135. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4937` → after: `L4937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4937) · [Before (L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4937)

```diff
-         return `${qe}${Ye?`?${Ye}`:""}${Me?`#${Me}`:""}`
+         return `${Yk}${wk?`?${wk}`:""}${rk?`#${rk}`:""}`
```

#### 136. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4944-L4946` → after: `L4944-L4946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4944-L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4944-L4946) · [Before (L4944-L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4944-L4946)

```diff
-           const [Me, qe] = ee.split("="), ye = Ne && null !== (Pe = Ye[Me]) && void 0 !== Pe ? Pe : qe;
-           return delete Ye[Me], `${Me}=${ye}`
-         }))) && void 0 !== Me ? Me : [], le = function(ee) {
+           const [rk, Yk] = kk.split("="), Qk = jk && null !== (Rk = wk[rk]) && void 0 !== Rk ? Rk : Yk;
+           return delete wk[rk], `${rk}=${Qk}`
+         }))) && void 0 !== rk ? rk : [], ck = function(kk) {
```

#### 137. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4953` → after: `L4953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L4953) · [Before (L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L4953)

```diff
-         return le && te.push(le), te.length > 0 ? `${qe}?${te.join("&")}` : qe
+         return ck && Tk.push(ck), Tk.length > 0 ? `${Yk}?${Tk.join("&")}` : Yk
```

#### 138. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5068` → after: `L5068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5068) · [Before (L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5068)

```diff
-             Ne = (ee => "data=" + encodeURIComponent("string" == typeof ee ? ee : wl(ee)))(ee);
+             jk = (kk => "data=" + encodeURIComponent("string" == typeof kk ? kk : Nc(kk)))(kk);
```

#### 139. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5154` → after: `L5154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5154) · [Before (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5154)

```diff
-               return ee > 0 ? ee : void 0
+               return kk > 0 ? kk : void 0
```

#### 140. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5179` → after: `L5179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5179) · [Before (L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5179)

```diff
-         } = null != qe ? qe : {};
+         } = null != Yk ? Yk : {};
```

#### 141. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5206` → after: `L5206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5206) · [Before (L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5206)

```diff
-         } = null != Me ? Me : {}, te = new Headers;
+         } = null != rk ? rk : {}, Tk = new Headers;
```

#### 142. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5219` → after: `L5219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5219) · [Before (L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5219)

```diff
-                 Pe.abort(sq("AbortError", "PostHog request timed out" + ((Ne = ee.timeout) ? ` after ${Ne}ms` : "")))
+                 Rk.abort(UY("AbortError", "PostHog request timed out" + ((jk = kk.timeout) ? ` after ${jk}ms` : "")))
```

#### 143. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5247` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5247) · [Before (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5247)

```diff
-             Me = null != Ye ? Ye : ZN(ye) ? 0 : void 0;
+             rk = null != wk ? wk : nj(Qk) ? 0 : void 0;
```

#### 144. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5278` → after: `L5278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5278) · [Before (L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5278)

```diff
-           } = null != Me ? Me : {};
+           } = null != rk ? rk : {};
```

#### 145. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5280` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5280) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5280)

```diff
-           const te = ye instanceof Blob ? ye : new Blob([ye], {
+           const Tk = Qk instanceof Blob ? Qk : new Blob([Qk], {
```

#### 146. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5285` → after: `L5285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5285) · [Before (L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5285)

```diff
-           if (dN(le) && le.length > 1 && (null != Ye ? Ye : 0) > 16384) {
+           if (dj(ck) && ck.length > 1 && (null != wk ? wk : 0) > 16384) {
```

#### 147. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5287` → after: `L5287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5287) · [Before (L5287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5287)

```diff
-               Ne = Pe => dN(ee.data) ? Pe : Xq(Xq({}, ee.data), {}, {
+               jk = Rk => dj(kk.data) ? Rk : IY(IY({}, kk.data), {}, {
```

#### 148. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5296` → after: `L5296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5296) · [Before (L5296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5296)

```diff
-           UY.warn(`Beacon of ~${null!=Ye?Ye:0} bytes was rejected by the browser, falling back to ${PN?"fetch":"XHR"}`), PN ? nQ(Xq(Xq({}, ee), {}, {
+           Nw.warn(`Beacon of ~${null!=wk?wk:0} bytes was rejected by the browser, falling back to ${jj?"fetch":"XHR"}`), jj ? tU(IY(IY({}, kk), {}, {
```

#### 149. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5332` → after: `L5332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5332) · [Before (L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5332)

```diff
-       })) : (Pe.transport = Pe.transport || ee.config.api_transport, Pe.headers = Xq(Xq({}, ee.config.request_headers), Pe.headers), Pe.compression = "best-available" === Pe.compression ? null !== (Me = ee.compression) && void 0 !== Me ? Me : Pe.compressionFallback : Pe.compressi … [truncated]
+       })) : (Rk.transport = Rk.transport || kk.config.api_transport, Rk.headers = IY(IY({}, kk.config.request_headers), Rk.headers), Rk.compression = "best-available" === Rk.compression ? null !== (rk = kk.compression) && void 0 !== rk ? rk : Rk.compressionFallback : Rk.compressi … [truncated]
```

#### 150. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5335` → after: `L5335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5335) · [Before (L5335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5335)

```diff
-           callback: null != Pe ? Pe : Pe => {
+           callback: null != Rk ? Rk : Rk => {
```

#### 151. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5341` → after: `L5341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5341) · [Before (L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5341)

```diff
-         const Ye = null !== (Ne = ye.transport) && void 0 !== Ne ? Ne : "fetch";
+         const wk = null !== (jk = Qk.transport) && void 0 !== jk ? jk : "fetch";
```

#### 152. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5344` → after: `L5344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5344) · [Before (L5344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5344)

```diff
-           const Me = (dN(ee) ? ee : [ee]).map((ee => Xq(Xq({}, ee), ee.timestamp instanceof Date && !isNaN(ee.timestamp.getTime()) ? {
+           const rk = (dj(kk) ? kk : [kk]).map((kk => IY(IY({}, kk), kk.timestamp instanceof Date && !isNaN(kk.timestamp.getTime()) ? {
```

#### 153. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5349` → after: `L5349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5349) · [Before (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5349)

```diff
-             api_key: null !== (Pe = null == qe || null === (Ne = qe.properties) || void 0 === Ne ? void 0 : Ne.token) && void 0 !== Pe ? Pe : null == qe ? void 0 : qe.token,
+             api_key: null !== (Rk = null == Yk || null === (jk = Yk.properties) || void 0 === jk ? void 0 : jk.token) && void 0 !== Rk ? Rk : null == Yk ? void 0 : Yk.token,
```

#### 154. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5365` → after: `L5365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5365) · [Before (L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5365)

```diff
-           }(te, (ee => ee.transport === Ye))) || void 0 === qe ? void 0 : qe.method) && void 0 !== Me ? Me : te[0].method;
+           }(Tk, (kk => kk.transport === wk))) || void 0 === Yk ? void 0 : Yk.method) && void 0 !== rk ? rk : Tk[0].method;
```

#### 155. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5445` → after: `L5445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5445) · [Before (L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5445)

```diff
-             ye = ((qe ? qe.batchKey : null) || qe.url) + (qe.batchGroup ? `:${qe.batchGroup}` : "");
+             Qk = ((Yk ? Yk.batchKey : null) || Yk.url) + (Yk.batchGroup ? `:${Yk.batchGroup}` : "");
```

#### 156. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5490` → after: `L5490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5490) · [Before (L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5490)

```diff
-               if ((0 === ee.statusCode ? 3 : 10) > (null != Ne ? Ne : 0)) return void this._enqueue(Xq({
+               if ((0 === kk.statusCode ? 3 : 10) > (null != jk ? jk : 0)) return void this._enqueue(IY({
```

#### 157. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5493` → after: `L5493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5493) · [Before (L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5493)

```diff
-               0 === ee.statusCode && UY.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=Ne?Ne:0} retries.`)
+               0 === kk.statusCode && Nw.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=jk?jk:0} retries.`)
```

#### 158. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5507` → after: `L5507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5507) · [Before (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5507)

```diff
-             }(Ne), null != Pe ? Pe : 0),
+             }(jk), null != Rk ? Rk : 0),
```

#### 159. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5513` → after: `L5513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5513) · [Before (L5513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5513)

```diff
-           let ye = `Enqueued failed request for retry in ${Me}`;
+           let Qk = `Enqueued failed request for retry in ${rk}`;
```

#### 160. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5558` → after: `L5558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5558) · [Before (L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5558)

```diff
-             this._context.lastScrollY = Math.ceil(ye), this._context.maxScrollY = Math.max(ye, null !== (ee = this._context.maxScrollY) && void 0 !== ee ? ee : 0), this._context.maxScrollHeight = Math.max(Ye, null !== (Pe = this._context.maxScrollHeight) && void 0 !== Pe ? Pe : 0 … [truncated]
+             this._context.lastScrollY = Math.ceil(Qk), this._context.maxScrollY = Math.max(Qk, null !== (kk = this._context.maxScrollY) && void 0 !== kk ? kk : 0), this._context.maxScrollHeight = Math.max(wk, null !== (Rk = this._context.maxScrollHeight) && void 0 !== Rk ? Rk : 0 … [truncated]
```

#### 161. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5640` → after: `L5640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5640) · [Before (L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5640)

```diff
-             "$current_url" === Ne && (Ne = "url"), ee[`$session_entry_${mN(Ne)}`] = Pe
+             "$current_url" === jk && (jk = "url"), kk[`$session_entry_${Lj(jk)}`] = Rk
```

#### 162. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5675` → after: `L5675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5675) · [Before (L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5675)

```diff
-           ee && !Pe ? this._windowId = ee : Zt._remove(this._window_id_storage_key), Zt._set(this._primary_window_exists_storage_key, !0)
+           kk && !Rk ? this._windowId = kk : KT._remove(this._window_id_storage_key), KT._set(this._primary_window_exists_storage_key, !0)
```

#### 163. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5720` → after: `L5720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5720) · [Before (L5720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5720)

```diff
-           [ae]: [this._sessionActivityTimestamp, null !== (ee = this._sessionId) && void 0 !== ee ? ee : null, this._sessionStartTimestamp]
+           [Mk]: [this._sessionActivityTimestamp, null !== (kk = this._sessionId) && void 0 !== kk ? kk : null, this._sessionStartTimestamp]
```

#### 164. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5724` → after: `L5724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5724) · [Before (L5724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5724)

```diff
-         const [ee] = this._getSessionId(), Pe = DN(ee) ? ee : 0, Ne = DN(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
+         const [kk] = this._getSessionId(), Rk = Hj(kk) ? kk : 0, jk = Hj(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
```

#### 165. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5788` → after: `L5788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5788) · [Before (L5788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5788)

```diff
-           me = Re ? Le : DN(le) && Math.abs(Me - le) > OQ;
+           Gk = Ck ? Ek : Hj(ck) && Math.abs(rk - ck) > gU;
```

#### 166. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5813-L5814` → after: `L5813-L5814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5813-L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5813-L5814) · [Before (L5813-L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5813-L5814)

```diff
-         const Ve = DN(Qe) && ee && !me ? Qe : Me,
-           Fe = DN(le) ? le : (new Date).getTime();
+         const dk = Hj(Uk) && kk && !Gk ? Uk : rk,
+           lk = Hj(ck) ? ck : (new Date).getTime();
```

#### 167. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5826` → after: `L5826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5826) · [Before (L5826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5826)

```diff
-           changeReason: he ? Se : void 0,
+           changeReason: Lk ? Sk : void 0,
```

#### 168. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5858` → after: `L5858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5858) · [Before (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5858)

```diff
-           return jN(Ne) && Ne.length > 0 ? Ne : void 0
+           return Kj(jk) && jk.length > 0 ? jk : void 0
```

#### 169. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5866-L5867` → after: `L5866-L5867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5866-L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5866-L5867) · [Before (L5866-L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5866-L5867)

```diff
-       let Ne = `$survey_${Pe}/${ee.id}`;
-       return ee.current_iteration && ee.current_iteration > 0 && (Ne = `$survey_${Pe}/${ee.id}/${ee.current_iteration}`), Ne
+       let jk = `$survey_${Rk}/${kk.id}`;
+       return kk.current_iteration && kk.current_iteration > 0 && (jk = `$survey_${Rk}/${kk.id}/${kk.current_iteration}`), jk
```

#### 170. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5943` → after: `L5943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5943) · [Before (L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5943)

```diff
-         return Pe || (Pe = this.apiHost.replace(`.${lx}`, ".posthog.com")), "https://app.posthog.com" === Pe ? "https://us.posthog.com" : Pe
+         return Rk || (Rk = this.apiHost.replace(`.${TA}`, ".posthog.com")), "https://app.posthog.com" === Rk ? "https://us.posthog.com" : Rk
```

#### 171. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5987` → after: `L5987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5987) · [Before (L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5987)

```diff
-         if (Pe && (Pe = "/" === Pe[0] ? Pe : `/${Pe}`), "ui" === ee) return this._prepareEndpoint(ee, Pe, this.uiHost + Pe);
+         if (Rk && (Rk = "/" === Rk[0] ? Rk : `/${Rk}`), "ui" === kk) return this._prepareEndpoint(kk, Rk, this.uiHost + Rk);
```

#### 172. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5991` → after: `L5991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5991) · [Before (L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5991)

```diff
-           if (Ne) return this._prepareEndpoint(ee, Pe, `${Ne}${Pe}`)
+           if (jk) return this._prepareEndpoint(kk, Rk, `${jk}${Rk}`)
```

#### 173. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5997` → after: `L5997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5997) · [Before (L5997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5997)

```diff
-             return this._prepareEndpoint(ee, Pe, `https://${this.region}-assets.${Ne}`);
+             return this._prepareEndpoint(kk, Rk, `https://${this.region}-assets.${jk}`);
```

#### 174. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5999` → after: `L5999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L5999) · [Before (L5999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L5999)

```diff
-             return this._prepareEndpoint(ee, Pe, `https://${this.region}.${Ne}`)
+             return this._prepareEndpoint(kk, Rk, `https://${this.region}.${jk}`)
```

#### 175. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6006` → after: `L6006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6006) · [Before (L6006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6006)

```diff
-           const Pe = (ee => ((ee, Pe) => `seenSurvey_${function(ee){return ee.current_iteration&&ee.current_iteration>0?`${ee.id}_${ee.current_iteration}`:ee.id}(Pe)}`)(0, ee))(ee);
+           const Rk = (kk => ((kk, Rk) => `seenSurvey_${function(kk){return kk.current_iteration&&kk.current_iteration>0?`${kk.id}_${kk.current_iteration}`:kk.id}(Rk)}`)(0, kk))(kk);
```

#### 176. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6037` → after: `L6037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6037) · [Before (L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6037)

```diff
-         for (const [qe, ye] of Object.entries(null !== (ee = this._instance.config.integrations) && void 0 !== ee ? ee : {})) {
+         for (const [Yk, Qk] of Object.entries(null !== (kk = this._instance.config.integrations) && void 0 !== kk ? kk : {})) {
```

#### 177. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6107` → after: `L6107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6107) · [Before (L6107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6107)

```diff
-           return null !== (ee = this.instance.get_property("$device_id")) && void 0 !== ee ? ee : this.distinctId
+           return null !== (kk = this.instance.get_property("$device_id")) && void 0 !== kk ? kk : this.distinctId
```

#### 178. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6111` → after: `L6111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6111) · [Before (L6111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6111)

```diff
-           return "string" == typeof ee ? ee : void 0
+           return "string" == typeof kk ? kk : void 0
```

#### 179. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6121` → after: `L6121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6121) · [Before (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6121)

```diff
-           return null !== (ee = null === (Pe = this.instance.persistence) || void 0 === Pe ? void 0 : Pe.get_initial_props()) && void 0 !== ee ? ee : {}
+           return null !== (kk = null === (Rk = this.instance.persistence) || void 0 === Rk ? void 0 : Rk.get_initial_props()) && void 0 !== kk ? kk : {}
```

#### 180. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6131-L6134` → after: `L6131-L6134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6131-L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6131-L6134) · [Before (L6131-L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6131-L6134)

```diff
-               sessionId: null !== (Pe = null == ye ? void 0 : ye.sessionId) && void 0 !== Pe ? Pe : "",
-               windowId: null !== (Ne = null == ye ? void 0 : ye.windowId) && void 0 !== Ne ? Ne : "",
-               sessionStartTimestamp: null !== (Me = null == ye ? void 0 : ye.sessionStartTimestamp) && void 0 !== Me ? Me : 0,
-               lastActivityTimestamp: null !== (qe = null == ye ? void 0 : ye.lastActivityTimestamp) && void 0 !== qe ? qe : 0
+               sessionId: null !== (Rk = null == Qk ? void 0 : Qk.sessionId) && void 0 !== Rk ? Rk : "",
+               windowId: null !== (jk = null == Qk ? void 0 : Qk.windowId) && void 0 !== jk ? jk : "",
+               sessionStartTimestamp: null !== (rk = null == Qk ? void 0 : Qk.sessionStartTimestamp) && void 0 !== rk ? rk : 0,
+               lastActivityTimestamp: null !== (Yk = null == Qk ? void 0 : Qk.lastActivityTimestamp) && void 0 !== Yk ? Yk : 0
```

#### 181. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6157` → after: `L6157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6157) · [Before (L6157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6157)

```diff
-             case Vx:
+             case IA:
```

#### 182. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6161` → after: `L6161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6161) · [Before (L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6161)

```diff
-             case Fx:
+             case dA:
```

#### 183. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6164` → after: `L6164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6164) · [Before (L6164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6164)

```diff
-             case Sx:
+             case lA:
```

#### 184. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6167` → after: `L6167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6167) · [Before (L6167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6167)

```diff
-             case dx:
+             case BA:
```

#### 185. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6188` → after: `L6188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6188) · [Before (L6188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6188)

```diff
-             const qe = null !== (Me = Ne.target) && void 0 !== Me ? Me : "api",
+             const Yk = null !== (rk = jk.target) && void 0 !== rk ? rk : "api",
```

#### 186. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6251` → after: `L6251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6251) · [Before (L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6251)

```diff
-           defaults: null != ee ? ee : "unset",
+           defaults: null != kk ? kk : "unset",
```

#### 187. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6385` → after: `L6385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6385) · [Before (L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6385)

```diff
-           ee ? (Pe = `persistence is set to '${this.config.persistence}'`, Ne = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", Me = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID t … [truncated]
+           kk ? (Rk = `persistence is set to '${this.config.persistence}'`, jk = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", rk = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID t … [truncated]
```

#### 188. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6420` → after: `L6420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6420) · [Before (L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6420)

```diff
-           const Ne = null !== (Pe = ee.__defaultExtensionClasses) && void 0 !== Pe ? Pe : {};
+           const jk = null !== (Rk = kk.__defaultExtensionClasses) && void 0 !== Rk ? Rk : {};
```

#### 189. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6434` → after: `L6434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6434) · [Before (L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6434)

```diff
-           }, this.on("eventCaptured", (ee => UY.info(`send "${null==ee?void 0:ee.event}"`, ee)))
+           }, this.on("eventCaptured", (kk => Nw.info(`send "${null==kk?void 0:kk.event}"`, kk)))
```

#### 190. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6439` → after: `L6439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6439) · [Before (L6439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6439)

```diff
-             const ye = null !== (qe = Kx[Me]) && void 0 !== qe ? qe : new ee;
+             const Qk = null !== (Yk = nA[rk]) && void 0 !== Yk ? Yk : new kk;
```

#### 191. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6451` → after: `L6451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6451) · [Before (L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6451)

```diff
-           if (this.__loaded) return te !== (null === (le = this.config) || void 0 === le ? void 0 : le.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project  … [truncated]
+           if (this.__loaded) return Tk !== (null === (ck = this.config) || void 0 === ck ? void 0 : ck.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project  … [truncated]
```

#### 192. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6499-L6500` → after: `L6499-L6500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6499-L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6499-L6500) · [Before (L6499-L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6499-L6500)

```diff
-                 Me = Pe.bootstrap.isIdentifiedID ? Ne : ee;
-               this.persistence.set_property(XP, Pe.bootstrap.isIdentifiedID ? GP : gP), this.register({
+                 rk = Rk.bootstrap.isIdentifiedID ? jk : kk;
+               this.persistence.set_property(IR, Rk.bootstrap.isIdentifiedID ? sR : VR), this.register({
```

#### 193. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6540` → after: `L6540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6540) · [Before (L6540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6540)

```diff
-               UY.error(`Failed to set up extension "${ee.name}"`, Ne);
+               Nw.error(`Failed to set up extension "${kk.name}"`, jk);
```

#### 194. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6545` → after: `L6545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6545) · [Before (L6545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6545)

```diff
-                 UY.error(`Failed to dispose extension "${ee.name}"`, Pe)
+                 Nw.error(`Failed to dispose extension "${kk.name}"`, Rk)
```

#### 195. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6552` → after: `L6552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6552) · [Before (L6552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6552)

```diff
-           const ye = null !== (Pe = null === (Ne = this.config.__extensionClasses) || void 0 === Ne ? void 0 : Ne.featureFlags) && void 0 !== Pe ? Pe : null === (Me = ee.__defaultExtensionClasses) || void 0 === Me ? void 0 : Me.featureFlags;
+           const Qk = null !== (Rk = null === (jk = this.config.__extensionClasses) || void 0 === jk ? void 0 : jk.featureFlags) && void 0 !== Rk ? Rk : null === (rk = kk.__defaultExtensionClasses) || void 0 === rk ? void 0 : rk.featureFlags;
```

#### 196. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6588` → after: `L6588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6588) · [Before (L6588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6588)

```diff
-           Me.exceptions && this._extensions.push(this.exceptions = null !== (ye = this.exceptions) && void 0 !== ye ? ye : new Me.exceptions(this)), Me.historyAutocapture && this._extensions.push(this.historyAutocapture = new Me.historyAutocapture(this)), Me.tracingHeaders && thi … [truncated]
+           rk.exceptions && this._extensions.push(this.exceptions = null !== (Qk = this.exceptions) && void 0 !== Qk ? Qk : new rk.exceptions(this)), rk.historyAutocapture && this._extensions.push(this.historyAutocapture = new rk.historyAutocapture(this)), rk.tracingHeaders && thi … [truncated]
```

#### 197. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6590` → after: `L6590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6590) · [Before (L6590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6590)

```diff
-           })), Me.autocapture && this._enrollExtension(this.autocapture = new Me.autocapture(this), qe), Me.surveys && this._enrollExtension(this.surveys = null !== (Ye = this.surveys) && void 0 !== Ye ? Ye : new Me.surveys(this), qe), Me.logs && this._enrollExtension(this.logs = … [truncated]
+           })), rk.autocapture && this._enrollExtension(this.autocapture = new rk.autocapture(this), Yk), rk.surveys && this._enrollExtension(this.surveys = null !== (wk = this.surveys) && void 0 !== wk ? wk : new rk.surveys(this), Yk), rk.logs && this._enrollExtension(this.logs = … [truncated]
```

#### 198. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6621` → after: `L6621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6621) · [Before (L6621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6621)

```diff
-           }), this.config.__preview_deferred_init_extensions && UY.info(`PostHog extensions initialized (${Ne}ms)`)
+           }), this.config.__preview_deferred_init_extensions && Nw.info(`PostHog extensions initialized (${jk}ms)`)
```

#### 199. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6648` → after: `L6648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6648) · [Before (L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6648)

```diff
-             ("string" == typeof Pe ? ee === Pe : Pe.test(ee)) && this.setInternalOrTestUser()
+             ("string" == typeof Rk ? kk === Rk : Rk.test(kk)) && this.setInternalOrTestUser()
```

#### 200. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6781` → after: `L6781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6781) · [Before (L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6781)

```diff
-           return jN(Pe) && ee.pattern.test(Pe) ? Pe : void 0
+           return Kj(Rk) && kk.pattern.test(Rk) ? Rk : void 0
```

#### 201. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6790` → after: `L6790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6790) · [Before (L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6790)

```diff
-           const Ye = jN(ee) && Ux.test(ee) ? ee : void 0,
+           const wk = Kj(kk) && XA.test(kk) ? kk : void 0,
```

#### 202. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6801` → after: `L6801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6801) · [Before (L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6801)

```diff
-           } : this._storeMetaIdentifier(qe, `fb.1.${Date.now()}.${Ye}`, ye) : ye ? {
+           } : this._storeMetaIdentifier(Yk, `fb.1.${Date.now()}.${wk}`, Qk) : Qk ? {
```

#### 203. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6925` → after: `L6925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6925) · [Before (L6925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6925)

```diff
-               [`${ns}/${ee}`]: (new Date).toISOString()
+               [`${ty}/${kk}`]: (new Date).toISOString()
```

#### 204. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6941` → after: `L6941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6941) · [Before (L6941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6941)

```diff
-             const Ye = null !== (Me = null === (qe = xe.$set) || void 0 === qe ? void 0 : qe[Pe.property]) && void 0 !== Me ? Me : FN(null === (ye = xe.properties) || void 0 === ye ? void 0 : ye.$set) ? xe.properties.$set[Pe.property] : void 0;
+             const wk = null !== (rk = null === (Yk = Ak.$set) || void 0 === Yk ? void 0 : Yk[Rk.property]) && void 0 !== rk ? rk : Sj(null === (Qk = Ak.properties) || void 0 === Qk ? void 0 : Qk.$set) ? Ak.properties.$set[Rk.property] : void 0;
```

#### 205. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6945` → after: `L6945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6945) · [Before (L6945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6945)

```diff
-           const Ke = null !== (Me = null == Ne ? void 0 : Ne._url) && void 0 !== Me ? Me : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
+           const Kk = null !== (rk = null == jk ? void 0 : jk._url) && void 0 !== rk ? rk : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
```

#### 206. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6956` → after: `L6956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6956) · [Before (L6956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6956)

```diff
-               batchGroup: xe.properties.$session_id + (xe.properties.$window_id ? `-${xe.properties.$window_id}` : "")
+               batchGroup: Ak.properties.$session_id + (Ak.properties.$window_id ? `-${Ak.properties.$window_id}` : "")
```

#### 207. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6973` → after: `L6973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6973) · [Before (L6973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6973)

```diff
-             !We.transport && !We.callback && SN(null !== (De = this.config.request_headers) && void 0 !== De ? De : {}) && this._isPageUnloading && (ee = "sendBeacon"), this._send_retriable_request(We, ee)
+             !pk.transport && !pk.callback && qj(null !== (Fk = this.config.request_headers) && void 0 !== Fk ? Fk : {}) && this._isPageUnloading && (kk = "sendBeacon"), this._send_retriable_request(pk, kk)
```

#### 208. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6986` → after: `L6986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L6986) · [Before (L6986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L6986)

```diff
-           return null !== (ee = this._browserClientAdapter) && void 0 !== ee ? ee : this._browserClientAdapter = new jx(this)
+           return null !== (kk = this._browserClientAdapter) && void 0 !== kk ? kk : this._browserClientAdapter = new qA(this)
```

#### 209. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7100` → after: `L7100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7100) · [Before (L7100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7100)

```diff
-           FN(Le) && !SN(Le) && (te.$groups = Xq(Xq({}, FN(me) ? me : {}), Le)), TY(["$referrer", "$referring_domain"], (ee => {
+           Sj(Ek) && !qj(Ek) && (Tk.$groups = IY(IY({}, Sj(Gk) ? Gk : {}), Ek)), iw(["$referrer", "$referring_domain"], (kk => {
```

#### 210. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7182` → after: `L7182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7182) · [Before (L7182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7182)

```diff
-           return null !== (ee = null === (Pe = this.featureFlags) || void 0 === Pe ? void 0 : Pe.getAllFeatureFlags()) && void 0 !== ee ? ee : []
+           return null !== (kk = null === (Rk = this.featureFlags) || void 0 === Rk ? void 0 : Rk.getAllFeatureFlags()) && void 0 !== kk ? kk : []
```

#### 211. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7186` → after: `L7186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7186) · [Before (L7186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7186)

```diff
-           return null !== (Ne = null === (Me = this.featureFlags) || void 0 === Me ? void 0 : Me.isFeatureEnabled(ee, Pe)) && void 0 !== Ne ? Ne : null == Pe ? void 0 : Pe.defaultValue
+           return null !== (jk = null === (rk = this.featureFlags) || void 0 === rk ? void 0 : rk.isFeatureEnabled(kk, Rk)) && void 0 !== jk ? jk : null == Rk ? void 0 : Rk.defaultValue
```

#### 212. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7222` → after: `L7222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7222) · [Before (L7222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7222)

```diff
-           return null !== (Pe = null === (Ne = this.sessionManager) || void 0 === Ne ? void 0 : Ne.onSessionId(ee)) && void 0 !== Pe ? Pe : () => {}
+           return null !== (Rk = null === (jk = this.sessionManager) || void 0 === jk ? void 0 : jk.onSessionId(kk)) && void 0 !== Rk ? Rk : () => {}
```

#### 213. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7259` → after: `L7259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7259) · [Before (L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7259)

```diff
-           return null !== (Pe = null === (Ne = this.surveys) || void 0 === Ne ? void 0 : Ne.canRenderSurvey(ee)) && void 0 !== Pe ? Pe : {
+           return null !== (Rk = null === (jk = this.surveys) || void 0 === jk ? void 0 : jk.canRenderSurvey(kk)) && void 0 !== Rk ? Rk : {
```

#### 214. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7267` → after: `L7267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7267) · [Before (L7267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7267)

```diff
-           return null !== (Ne = null === (Me = this.surveys) || void 0 === Me ? void 0 : Me.canRenderSurveyAsync(ee, Pe)) && void 0 !== Ne ? Ne : Promise.resolve({
+           return null !== (jk = null === (rk = this.surveys) || void 0 === rk ? void 0 : rk.canRenderSurveyAsync(kk, Rk)) && void 0 !== jk ? jk : Promise.resolve({
```

#### 215. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7273` → after: `L7273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7273) · [Before (L7273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7273)

```diff
-           return !ee || KN(ee) ? (UY.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === ee ? (UY.critical(`The string "${ee}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : ![" … [truncated]
+           return !kk || aj(kk) ? (Nw.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === kk ? (Nw.critical(`The string "${kk}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : ![" … [truncated]
```

#### 216. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7344` → after: `L7344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7344) · [Before (L7344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7344)

```diff
-           const Ne = (dN(ee) ? ee : [ee]).filter((ee => jN(ee) && ee.length > 0));
+           const jk = (dj(kk) ? kk : [kk]).filter((kk => Kj(kk) && kk.length > 0));
```

#### 217. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7395` → after: `L7395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7395) · [Before (L7395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7395)

```diff
-           const Pe = JN(ee) ? ee : null == ee ? void 0 : ee.resetDeviceID,
+           const Rk = Zj(kk) ? kk : null == kk ? void 0 : kk.resetDeviceID,
```

#### 218. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7428` → after: `L7428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7428) · [Before (L7428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7428)

```diff
-                 $device_id: ee ? Pe : Qe
+                 $device_id: kk ? Rk : Uk
```

#### 219. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7517` → after: `L7517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7517) · [Before (L7517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7517)

```diff
-           return null !== (ee = null === (Pe = this.sessionManager) || void 0 === Pe ? void 0 : Pe.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== ee ? ee : ""
+           return null !== (kk = null === (Rk = this.sessionManager) || void 0 === Rk ? void 0 : Rk.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== kk ? kk : ""
```

#### 220. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7525` → after: `L7525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7525) · [Before (L7525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7525)

```diff
-           let Me = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${Pe}`);
+           let rk = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${Rk}`);
```

#### 221. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7528` → after: `L7528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7528) · [Before (L7528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7528)

```diff
-             const Pe = null !== (qe = ee.timestampLookBack) && void 0 !== qe ? qe : 10;
+             const Rk = null !== (Yk = kk.timestampLookBack) && void 0 !== Yk ? Yk : 10;
```

#### 222. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7530` → after: `L7530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7530) · [Before (L7530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7530)

```diff
-             Me += `?t=${Math.max(Math.floor(((new Date).getTime()-Ne)/1e3)-Pe,0)}`
+             rk += `?t=${Math.max(Math.floor(((new Date).getTime()-jk)/1e3)-Rk,0)}`
```

#### 223. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7618` → after: `L7618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7618) · [Before (L7618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7618)

```diff
-           return null !== (Pe = null === (Ne = this.logs) || void 0 === Ne ? void 0 : Ne.logger) && void 0 !== Pe ? Pe : ee._noopLogger
+           return null !== (Rk = null === (jk = this.logs) || void 0 === jk ? void 0 : jk.logger) && void 0 !== Rk ? Rk : kk._noopLogger
```

#### 224. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7644` → after: `L7644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7644) · [Before (L7644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7644)

```diff
-           let Pe = null !== (ee = this.config.name) && void 0 !== ee ? ee : ox;
+           let Rk = null !== (kk = this.config.name) && void 0 !== kk ? kk : vA;
```

#### 225. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7688` → after: `L7688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7688) · [Before (L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7688)

```diff
-               const Pe = null !== (Ye = null === (te = this.config.__extensionClasses) || void 0 === te ? void 0 : te.sessionRecording) && void 0 !== Ye ? Ye : null === (le = ee.__defaultExtensionClasses) || void 0 === le ? void 0 : le.sessionRecording;
+               const Rk = null !== (wk = null === (Tk = this.config.__extensionClasses) || void 0 === Tk ? void 0 : Tk.sessionRecording) && void 0 !== wk ? wk : null === (ck = kk.__defaultExtensionClasses) || void 0 === ck ? void 0 : ck.sessionRecording;
```

#### 226. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7693` → after: `L7693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7693) · [Before (L7693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7693)

```diff
-             this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (Ne = this.sessionRecording) || void 0 === Ne || Ne.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (xe = this.surveys) || void  … [truncated]
+             this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (jk = this.sessionRecording) || void 0 === jk || jk.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (Ak = this.surveys) || void  … [truncated]
```

#### 227. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7749` → after: `L7749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7749) · [Before (L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7749)

```diff
-             return ye ? ee[Pe] : !!Ye && (qe && qe.warn(`Config field '${Ne}' is deprecated. Please use '${Pe}' instead. The old field will be removed in a future major version.`), ee[Ne])
+             return Qk ? kk[Rk] : !!wk && (Yk && Yk.warn(`Config field '${jk}' is deprecated. Please use '${Rk}' instead. The old field will be removed in a future major version.`), kk[jk])
```

#### 228. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7755` → after: `L7755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7755) · [Before (L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7755)

```diff
-           const Ne = Object.keys(null !== (Pe = ee.properties) && void 0 !== Pe ? Pe : {}).filter(pN),
+           const jk = Object.keys(null !== (Rk = kk.properties) && void 0 !== Rk ? Rk : {}).filter(tj),
```

#### 229. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7760-L7761` → after: `L7760-L7761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7760-L7761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7760-L7761) · [Before (L7760-L7761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7760-L7761)

```diff
-               const Pe = `Event '${ee.event}' was rejected in beforeSend function`;
-               return vN(ee.event) ? UY.warn(`${Pe}. This can cause unexpected behavior.`) : UY.info(Pe), null
+               const Rk = `Event '${kk.event}' was rejected in beforeSend function`;
+               return oj(kk.event) ? Nw.warn(`${Rk}. This can cause unexpected behavior.`) : Nw.info(Rk), null
```

#### 230. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7763` → after: `L7763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7763) · [Before (L7763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7763)

```diff
-             qe.properties && !SN(qe.properties) || UY.warn(`Event '${ee.event}' has no properties after beforeSend function, this is likely an error.`)
+             Yk.properties && !qj(Yk.properties) || Nw.warn(`Event '${kk.event}' has no properties after beforeSend function, this is likely an error.`)
```

#### 231. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7765` → after: `L7765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7765) · [Before (L7765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7765)

```diff
-             return UY.error(`Error in beforeSend function for event '${ee.event}':`, Pe), null
+             return Nw.error(`Error in beforeSend function for event '${kk.event}':`, Rk), null
```

#### 232. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7768` → after: `L7768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7768) · [Before (L7768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7768)

```diff
-             if (qe.properties && WN(qe.properties[ye])) return UY.warn(`Event '${ee.event}' had its '${ye}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
+             if (Yk.properties && zj(Yk.properties[Qk])) return Nw.warn(`Event '${kk.event}' had its '${Qk}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
```

#### 233. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7811` → after: `L7811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7811) · [Before (L7811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7811)

```diff
-         const Pe = FN(ee) ? ee : {};
+         const Rk = Sj(kk) ? kk : {};
```

#### 234. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7853` → after: `L7853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7853) · [Before (L7853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7853)

```diff
-           const Ne = null !== (Pe = this._refreshConfig().css_selector_ignorelist) && void 0 !== Pe ? Pe : Gt,
+           const jk = null !== (Rk = this._refreshConfig().css_selector_ignorelist) && void 0 !== Rk ? Rk : uT,
```

#### 235. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7863` → after: `L7863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7863) · [Before (L7863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7863)

```diff
-             qe = Jt(ye) ? ye.host : ye && Wt(ye) ? ye : null
+             Yk = oT(Qk) ? Qk.host : Qk && FT(Qk) ? Qk : null
```

#### 236. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7894` → after: `L7894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L7894) · [Before (L7894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L7894)

```diff
-             const ee = null !== (qe = this._refreshConfig().css_selector_ignorelist) && void 0 !== qe ? qe : Gt;
+             const kk = null !== (Yk = this._refreshConfig().css_selector_ignorelist) && void 0 !== Yk ? Yk : uT;
```

#### 237. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8016` → after: `L8016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8016) · [Before (L8016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8016)

```diff
-           const Ye = null !== (Pe = this._isDisabledServerSide) && void 0 !== Pe ? Pe : !!Ne;
+           const wk = null !== (Rk = this._isDisabledServerSide) && void 0 !== Rk ? Rk : !!jk;
```

#### 238. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8053` → after: `L8053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8053) · [Before (L8053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8053)

```diff
-               if (ot(le, null !== (Ye = null == Ne ? void 0 : Ne.css_selector_ignorelist) && void 0 !== Ye ? Ye : Gt)) return !1;
+               if (VT(ck, null !== (wk = null == jk ? void 0 : jk.css_selector_ignorelist) && void 0 !== wk ? wk : uT)) return !1;
```

#### 239. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8177` → after: `L8177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8177) · [Before (L8177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8177)

```diff
-                         for (const Pe of ee.attr_class) Me += `.${Pe.replace(/"/g,"")}`
+                         for (const Rk of kk.attr_class) rk += `.${Rk.replace(/"/g,"")}`
```

#### 240. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8182-L8183` → after: `L8182-L8183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8182-L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8182-L8183) · [Before (L8182-L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8182-L8183)

```diff
-                           "nth-child": null !== (Pe = ee.nth_child) && void 0 !== Pe ? Pe : 0,
-                           "nth-of-type": null !== (Ne = ee.nth_of_type) && void 0 !== Ne ? Ne : 0
+                           "nth-child": null !== (Rk = kk.nth_child) && void 0 !== Rk ? Rk : 0,
+                           "nth-of-type": null !== (jk = kk.nth_of_type) && void 0 !== jk ? jk : 0
```

#### 241. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8200` → after: `L8200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8200) · [Before (L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8200)

```diff
-                         return `${Pe}="${Ne}"`
+                         return `${Rk}="${jk}"`
```

#### 242. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8250` → after: `L8250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8250) · [Before (L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8250)

```diff
-                 Ne.$selected_content = Pe, Ne.$clipboard_text_length = null !== (Qe = null == ee ? void 0 : ee.length) && void 0 !== Qe ? Qe : 0
+                 jk.$selected_content = Rk, jk.$clipboard_text_length = null !== (Uk = null == kk ? void 0 : kk.length) && void 0 !== Uk ? Uk : 0
```

#### 243. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8275` → after: `L8275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8275) · [Before (L8275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8275)

```diff
-         if (VN(ee)) return null !== (Pe = ee.__posthog_layer__) && void 0 !== Pe ? Pe : ee.__rrweb_layer__
+         if (lj(kk)) return null !== (Rk = kk.__posthog_layer__) && void 0 !== Rk ? Rk : kk.__rrweb_layer__
```

#### 244. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8347` → after: `L8347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8347) · [Before (L8347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8347)

```diff
-           this._isSurveysEnabled = JN(Pe) ? Pe : Pe.length > 0, Rx.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
+           this._isSurveysEnabled = Zj(Rk) ? Rk : Rk.length > 0, AA.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
```

#### 245. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8421` → after: `L8421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8421) · [Before (L8421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8421)

```diff
-         const qe = null === (Ne = null !== (Me = this._client) && void 0 !== Me ? Me : this._initialClientState) || void 0 === Ne ? void 0 : Ne.kv.get(YP);
+         const Yk = null === (jk = null !== (rk = this._client) && void 0 !== rk ? rk : this._initialClientState) || void 0 === jk ? void 0 : jk.kv.get(TR);
```

#### 246. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8445` → after: `L8445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8445) · [Before (L8445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8445)

```diff
-         const Me = null !== (Ne = this._client) && void 0 !== Ne ? Ne : this._initialClientState;
+         const rk = null !== (jk = this._client) && void 0 !== jk ? jk : this._initialClientState;
```

#### 247. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8504` → after: `L8504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8504) · [Before (L8504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8504)

```diff
-           const ee = `Surveys API could not be loaded, status: ${Ne}`;
+           const kk = `Surveys API could not be loaded, status: ${jk}`;
```

#### 248. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8540` → after: `L8540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8540) · [Before (L8540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8540)

```diff
-         const Ne = null === (ee = null !== (Pe = this._client) && void 0 !== Pe ? Pe : this._initialClientState) || void 0 === ee ? void 0 : ee.kv.get(tP);
+         const jk = null === (kk = null !== (Rk = this._client) && void 0 !== Rk ? Rk : this._initialClientState) || void 0 === kk ? void 0 : kk.kv.get(cR);
```

#### 249. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8550` → after: `L8550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8550) · [Before (L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8550)

```diff
-           current_iteration: null !== (Ne = null == Pe ? void 0 : Pe.iteration) && void 0 !== Ne ? Ne : null
+           current_iteration: null !== (jk = null == Rk ? void 0 : Rk.iteration) && void 0 !== jk ? jk : null
```

#### 250. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8580` → after: `L8580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8580) · [Before (L8580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8580)

```diff
-         const qe = null === (Pe = null !== (Ne = this._client) && void 0 !== Ne ? Ne : this._initialClientState) || void 0 === Pe ? void 0 : Pe.kv.get(YP);
+         const Yk = null === (Rk = null !== (jk = this._client) && void 0 !== jk ? jk : this._initialClientState) || void 0 === Rk ? void 0 : Rk.kv.get(TR);
```

#### 251. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8597` → after: `L8597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8597) · [Before (L8597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8597)

```diff
-               const Ne = null != Pe ? Pe : {
+               const jk = null != Rk ? Rk : {
```

#### 252. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8617` → after: `L8617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8617) · [Before (L8617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8617)

```diff
-           Pe = null !== (Me = Ne.find((Pe => Pe.id === ee))) && void 0 !== Me ? Me : null
+           Rk = null !== (rk = jk.find((Rk => Rk.id === kk))) && void 0 !== rk ? rk : null
```

#### 253. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8664` → after: `L8664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8664) · [Before (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8664)

```diff
-             const qe = null !== (Me = Pe.find((Pe => Pe.id === ee))) && void 0 !== Me ? Me : null;
+             const Yk = null !== (rk = Rk.find((Rk => Rk.id === kk))) && void 0 !== rk ? rk : null;
```

#### 254. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8684` → after: `L8684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8684) · [Before (L8684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8684)

```diff
-         if (!mx.includes(qe.type)) return void Rx.warn(`Surveys of type ${qe.type} cannot be rendered in the app`);
+         if (!EA.includes(Yk.type)) return void AA.warn(`Surveys of type ${Yk.type} cannot be rendered in the app`);
```

#### 255. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8688` → after: `L8688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8688) · [Before (L8688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8688)

```diff
-             Rx.info(`Rendering survey ${qe.id} with delay of ${qe.appearance.surveyPopupDelaySeconds} seconds`);
+             AA.info(`Rendering survey ${Yk.id} with delay of ${Yk.appearance.surveyPopupDelaySeconds} seconds`);
```

#### 256. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8691` → after: `L8691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8691) · [Before (L8691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8691)

```diff
-               this._renderTimeouts.delete(ee), !this._disposed && this._configSource.isCapturing() && (Rx.info(`Rendering survey ${qe.id} with delay of ${null===(Pe=qe.appearance)||void 0===Pe?void 0:Pe.surveyPopupDelaySeconds} seconds`), null === (Me = this._surveyManager) || vo … [truncated]
+               this._renderTimeouts.delete(kk), !this._disposed && this._configSource.isCapturing() && (AA.info(`Rendering survey ${Yk.id} with delay of ${null===(Rk=Yk.appearance)||void 0===Rk?void 0:Rk.surveyPopupDelaySeconds} seconds`), null === (rk = this._surveyManager) || vo … [truncated]
```

#### 257. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8922` → after: `L8922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8922) · [Before (L8922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8922)

```diff
-                 const Me = null !== (Ne = this._actionToItems.get(Pe.name)) && void 0 !== Ne ? Ne : [];
+                 const rk = null !== (jk = this._actionToItems.get(Rk.name)) && void 0 !== jk ? jk : [];
```

#### 258. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8931` → after: `L8931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L8931) · [Before (L8931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L8931)

```diff
-             const qe = null !== (Me = ee.get(Ne)) && void 0 !== Me ? Me : [];
+             const Yk = null !== (rk = kk.get(jk)) && void 0 !== rk ? rk : [];
```

#### 259. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9025` → after: `L9025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L9025) · [Before (L9025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L9025)

```diff
-           return Ne && "object" == typeof Ne ? Ne : {}
+           return jk && "object" == typeof jk ? jk : {}
```

#### 260. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9048` → after: `L9048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L9048) · [Before (L9048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L9048)

```diff
-           return kN(Pe) ? Pe : void 0
+           return Fj(Rk) ? Rk : void 0
```

#### 261. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9061` → after: `L9061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L9061) · [Before (L9061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L9061)

```diff
-           return ye && qe === ye ? Me : []
+           return Qk && Yk === Qk ? rk : []
```

#### 262. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9281-L9282` → after: `L9281-L9282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9281-L9282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L9281-L9282) · [Before (L9281-L9282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L9281-L9282)

```diff
-             Me = null !== (ee = this._dueRefreshIntervalMs) && void 0 !== ee ? ee : Ne;
-           ZN(Ne) || ZN(Me) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (Pe = this._lastRefreshAt) && void 0 !== Pe ? Pe : 0) < Me || (this._dueRefreshIntervalMs = this._hadUserInteraction || !t … [truncated]
+             rk = null !== (kk = this._dueRefreshIntervalMs) && void 0 !== kk ? kk : jk;
+           nj(jk) || nj(rk) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (Rk = this._lastRefreshAt) && void 0 !== Rk ? Rk : 0) < rk || (this._dueRefreshIntervalMs = this._hadUserInteraction || !t … [truncated]
```

#### 263. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9316` → after: `L9316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L9316) · [Before (L9316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L9316)

```diff
-           Ne = !this._config.remoteRequestsDisabled && this._document && !ZN(Pe) && Pe > 0 ? Pe : void 0;
+           jk = !this._config.remoteRequestsDisabled && this._document && !nj(Rk) && Rk > 0 ? Rk : void 0;
```

#### 264. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9343` → after: `L9343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L9343) · [Before (L9343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L9343)

```diff
-         this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "fN"), this._settleReloads(this._activeReloads, "fN"), this._client && (this._clearDebouncer(), null … [truncated]
+         this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "ij"), this._settleReloads(this._activeReloads, "ij"), this._client && (this._clearDebouncer(), null … [truncated]
```

#### 265. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9378` → after: `L9378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L9378) · [Before (L9378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L9378)

```diff
-           me = se ? Ye : Ne && !dN(ye) ? Object.keys(ye || {}) : Array.from(new Set([...Object.keys(Me), ...Object.keys(qe)])),
+           Gk = yk ? wk : jk && !dj(Qk) ? Object.keys(Qk || {}) : Array.from(new Set([...Object.keys(rk), ...Object.keys(Yk)])),
```

#### 266. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9381` → after: `L9381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L9381) · [Before (L9381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L9381)

```diff
-           He = se || Ne ? me : Array.from(new Set([...Object.keys(he), ...Object.keys(ue)])),
+           bk = yk || jk ? Gk : Array.from(new Set([...Object.keys(Lk), ...Object.keys(Dk)])),
```

#### 267. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9417` → after: `L9417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L9417) · [Before (L9417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L9417)

```diff
-           for (const [Me, qe] of Object.entries(Ne)) Pe[`$feature/${Me}`] = qe;
+           for (const [rk, Yk] of Object.entries(jk)) Rk[`$feature/${rk}`] = Yk;
```

#### 268. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9446` → after: `L9446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L9446) · [Before (L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L9446)

```diff
-           Me = null !== (ee = null === (Pe = Ne.bootstrap) || void 0 === Pe ? void 0 : Pe.featureFlags) && void 0 !== ee ? ee : {};
+           rk = null !== (kk = null === (Rk = jk.bootstrap) || void 0 === Rk ? void 0 : Rk.featureFlags) && void 0 !== kk ? kk : {};
```

#### 269. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9449` → after: `L9449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L9449) · [Before (L9449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L9449)

```diff
-           const ee = null !== (qe = null === (ye = Ne.bootstrap) || void 0 === ye ? void 0 : ye.featureFlagPayloads) && void 0 !== qe ? qe : {},
+           const kk = null !== (Yk = null === (Qk = jk.bootstrap) || void 0 === Qk ? void 0 : Qk.featureFlagPayloads) && void 0 !== Yk ? Yk : {},
```

#### 270. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9462-L9463` → after: `L9462-L9463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9462-L9463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L9462-L9463) · [Before (L9462-L9463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L9462-L9463)

```diff
-         const ye = (null == Ne ? void 0 : Ne.merge) && null !== (Me = this._prop("$enabled_feature_flags")) && void 0 !== Me ? Me : {},
-           Ye = (null == Ne ? void 0 : Ne.merge) && null !== (qe = this._prop("$feature_flag_payloads")) && void 0 !== qe ? qe : {},
+         const Qk = (null == jk ? void 0 : jk.merge) && null !== (rk = this._prop("$enabled_feature_flags")) && void 0 !== rk ? rk : {},
+           wk = (null == jk ? void 0 : jk.merge) && null !== (Yk = this._prop("$feature_flag_payloads")) && void 0 !== Yk ? Yk : {},
```

#### 271. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9500-L9501` → after: `L9500-L9501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9500-L9501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L9500-L9501) · [Before (L9500-L9501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L9500-L9501)

```diff
-             le = ZN(qe) ? null !== (ye = null == ee ? void 0 : ee.enabled) && void 0 !== ye && ye : !!qe,
-             se = ZN(qe) ? null == ee ? void 0 : ee.variant : "string" == typeof qe ? qe : void 0,
+             ck = nj(Yk) ? null !== (Qk = null == kk ? void 0 : kk.enabled) && void 0 !== Qk && Qk : !!Yk,
+             yk = nj(Yk) ? null == kk ? void 0 : kk.variant : "string" == typeof Yk ? Yk : void 0,
```

#### 272. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9505` → after: `L9505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L9505) · [Before (L9505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L9505)

```diff
-               variant: le ? null != se ? se : null == ee ? void 0 : ee.variant : void 0
+               variant: ck ? null != yk ? yk : null == kk ? void 0 : kk.variant : void 0
```

#### 273. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9633` → after: `L9633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L9633) · [Before (L9633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L9633)

```diff
-             const qe = null !== (Pe = ee.json) && void 0 !== Pe ? Pe : {},
+             const Yk = null !== (Rk = kk.json) && void 0 !== Rk ? Rk : {},
```

#### 274. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9639` → after: `L9639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L9639) · [Before (L9639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L9639)

```diff
-             ee.error ? te.push(ee.error instanceof Error && "AbortError" === ee.error.name ? "timeout" : ee.error instanceof Error ? gR : "unknown_error") : 200 !== ee.statusCode && te.push(`api_error_${ee.statusCode}`), qe.errorsWhileComputingFlags && te.push("errors_while_compu … [truncated]
+             kk.error ? Tk.push(kk.error instanceof Error && "AbortError" === kk.error.name ? "timeout" : kk.error instanceof Error ? fC : "unknown_error") : 200 !== kk.statusCode && Tk.push(`api_error_${kk.statusCode}`), Yk.errorsWhileComputingFlags && Tk.push("errors_while_compu … [truncated]
```

#### 275. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9652` → after: `L9652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L9652) · [Before (L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L9652)

```diff
-         let he = null !== (Pe = this._config.requestMaxRetries) && void 0 !== Pe ? Pe : 1;
+         let Lk = null !== (Rk = this._config.requestMaxRetries) && void 0 !== Rk ? Rk : 1;
```

#### 276. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9687` → after: `L9687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/338.js#L9687) · [Before (L9687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/338.js#L9687)

```diff
-         return null !== (Ne = null == Me ? void 0 : Me.variant) && void 0 !== Ne ? Ne : null == Me ? void 0 : Me.enabled
+         return null !== (jk = null == rk ? void 0 : rk.variant) && void 0 !== jk ? jk : null == rk ? void 0 : rk.enabled
```
