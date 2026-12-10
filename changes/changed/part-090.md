# Changed — Bundle Modifications Report (Part 090 / 148)

- **Updated at**: `2026-12-11T03:19 JST`
- **Part**: `90 / 148` (**420** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 089](part-089.md) · [Part 091 →](part-091.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/babylon-backend.js` (u5xdw.1043d2f9 → b4ruis.e87503e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/babylon-backend.js` (153 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d)

#### 46. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L446` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L445) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L446)

```diff
-         }(), this.engine = rr.pD(), this.whiteRamp = nr.d.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, rr, !1, !1, Xr.e.TEXTURE_NEAREST_SAMPLINGMODE);
+         }(), this.engine = ff.mC(), this.whiteRamp = Df.e.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, ff, !1, !1, sf.e.TEXTURE_NEAREST_SAMPLINGMODE);
```

#### 47. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L449` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L448) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L449)

```diff
-         null === mr && null !== or ? (console.warn(`GPU particles link their fallback here: ${or}`), this.reportFailure(or, !0)) : null !== mr && this.fail(mr === RW ? RW : null !== or && void 0 !== or ? or : mr)
+         null === bf && null !== If ? (console.warn(`GPU particles link their fallback here: ${If}`), this.reportFailure(If, !0)) : null !== bf && this.fail(bf === st ? st : null !== If && void 0 !== If ? If : bf)
```

#### 48. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L453-L455` → after: `L452-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L452-L454) · [Before (L453-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L453-L455)

```diff
-         Wr > or && this.warnOnce(`capacity:${rr}`, `particle system ${rr} holds ${or} particles, not ${Wr}: its records texture's limit`);
-         const mr = new dW(rr, Math.min(Wr, or), this, this.xx);
-         return this.xx.addParticleSystem(mr), mr
+         tf > If && this.warnOnce(`capacity:${ff}`, `particle system ${ff} holds ${If} particles, not ${tf}: its records texture's limit`);
+         const bf = new ct(ff, Math.min(tf, If), this, this.ED);
+         return this.ED.addParticleSystem(bf), bf
```

#### 49. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L465` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L464) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L465)

```diff
-         this.xx._toBeDisposed.push(rr)
+         this.ED._toBeDisposed.push(ff)
```

#### 50. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L468` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L467) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L468)

```diff
-         this.xx.removeParticleSystem(rr), rr.releaseGl()
+         this.ED.removeParticleSystem(ff), ff.releaseGl()
```

#### 51. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L475` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L474) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L475)

```diff
-           xx: mr,
+           ED: bf,
```

#### 52. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L481` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L480) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L481)

```diff
-           dr = null !== (Wr = rr.ramp) && void 0 !== Wr ? Wr : this.whiteRamp;
+           Ef = null !== (tf = ff.ramp) && void 0 !== tf ? tf : this.whiteRamp;
```

#### 53. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L507` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L506) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L507)

```diff
-             if (Wr) return `${mr} ${Wr}`
+             if (tf) return `${bf} ${tf}`
```

#### 54. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L521` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L520) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L521)

```diff
-           rr === this.shader && this.programFailed(null !== (mr = this.gl()) && void 0 !== mr && mr.isContextLost() ? RW : function(rr) {
+           ff === this.shader && this.programFailed(null !== (bf = this.gl()) && void 0 !== bf && bf.isContextLost() ? st : function(ff) {
```

#### 55. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L528` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L527) · [Before (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L528)

```diff
-         this.linkingPair ? this.pairFailure ??= rr : this.fail(rr)
+         this.linkingPair ? this.pairFailure ??= ff : this.fail(ff)
```

#### 56. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L532-L533` → after: `L531-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L531-L532) · [Before (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L532-L533)

```diff
-           this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${rr}`), this.reportFailure(rr, !1);
-           for (const rr of this.xx.Gw.slice()) rr instanceof dW && rr.disposeOnStop && rr.dispose()
+           this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${ff}`), this.reportFailure(ff, !1);
+           for (const ff of this.ED.zK.slice()) ff instanceof ct && ff.disposeOnStop && ff.dispose()
```

#### 57. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L537-L538` → after: `L536-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L536-L537) · [Before (L537-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L537-L538)

```diff
-     var XW = or(41195);
-     class nW extends XW.e {
+     var zt = If(41153);
+     class ut extends zt.d {
```

#### 58. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L551-L565` → after: `L550-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L550-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L550-L564) · [Before (L551-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L551-L565)

```diff
-     var BW = or(41614),
-       NW = or(42484),
-       UW = or(41333),
-       zW = or(41566),
-       DW = or(41558),
-       pW = or(41502),
-       KW = or(43416),
-       LW = or(42795),
-       lW = or(63843),
-       QW = or(63845),
-       FW = or(63852),
-       aW = or(41527),
-       CW = or(42746),
-       AW = or(42739),
-       fW = or(41712);
+     var Ct = If(41552),
+       wt = If(42459),
+       Ut = If(41299),
+       Jt = If(41504),
+       rt = If(41500),
+       Tt = If(41432),
+       Ot = If(43435),
+       kt = If(42778),
+       Kt = If(64055),
+       lt = If(64059),
+       Bt = If(64064),
+       Qt = If(41452),
+       Yt = If(42729),
+       At = If(42720),
+       St = If(41653);
```

#### 59. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L573` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L572) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L573)

```diff
-       const Wr = rr.Xw;
+       const tf = ff.sK;
```

#### 60. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L577` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L576) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L577)

```diff
-           xr = mr.Dmr();
+           ef = bf.EIf();
```

#### 61. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L584` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L583) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L584)

```diff
-         this.oE = rr, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, Wr.onBeforeActiveMeshesEvaluationObservable.add((() => {
+         this.FD = ff, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, tf.onBeforeActiveMeshesEvaluationObservable.add((() => {
```

#### 62. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L594-L597` → after: `L593-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L593-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L593-L596) · [Before (L594-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L594-L597)

```diff
-           oE: mr
-         } = this, xr = null === (Wr = mr.Nk) || void 0 === Wr ? void 0 : Wr.visibility;
-         if (!xr || !rr || mr.Yn.WG) return !1;
-         if (!(mr.WS.Kmr[0] >= 4)) return !1;
+           FD: bf
+         } = this, ef = null === (tf = bf.WK) || void 0 === tf ? void 0 : tf.visibility;
+         if (!ef || !ff || bf.Hs.qB) return !1;
+         if (!(bf.nD.cIf[0] >= 4)) return !1;
```

#### 63. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L600` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L599) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L600)

```diff
-         const Zr = mr.JB,
+         const nf = bf.mu,
```

#### 64. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L603` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L602) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L603)

```diff
-         return Rr[0] = dr.x + Zr[0], Rr[1] = dr.y + Zr[1], Rr[2] = dr.z + Zr[2], !!xr.eyeClear(Rr[0], Rr[1], Rr[2], rr.minZ, Vr, mr.WS) && (this.vis = xr, this.passable.clear(), this.count = 0, !0)
+         return af[0] = Ef.x + nf[0], af[1] = Ef.y + nf[1], af[2] = Ef.z + nf[2], !!ef.eyeClear(af[0], af[1], af[2], ff.minZ, Lf, bf.nD) && (this.vis = ef, this.passable.clear(), this.count = 0, !0)
```

#### 65. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L624-L625` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L623-L624) · [Before (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L624-L625)

```diff
-           WS: dr
-         } = this.oE, [Rr, gr] = dr.Kmr, Xr = null !== or && or.update(mr[0], mr[1], mr[2], dr.tn, Rr, gr, this.passable);
+           nD: Ef
+         } = this.FD, [af, df] = Ef.cIf, sf = null !== If && If.update(bf[0], bf[1], bf[2], Ef.Zs, af, df, this.passable);
```

#### 66. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L636` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L635) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L636)

```diff
-           aW.f.prototype.push.call(rr, mr)
+           Qt.e.prototype.push.call(ff, bf)
```

#### 67. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L670` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L669) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L670)

```diff
-             Tm: or
+             hb: If
```

#### 68. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L689` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L688) · [Before (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L689)

```diff
-         this.Gn = rr, this.engine = Wr, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
+         this.Gs = ff, this.engine = tf, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
```

#### 69. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L706` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L705) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L706)

```diff
-         } = this, gr = this.Gn / 2, Xr = gr * Math.sqrt(3), nr = rr.data, Sr = rr.length;
+         } = this, df = this.Gs / 2, sf = df * Math.sqrt(3), Df = ff.data, zf = ff.length;
```

#### 70. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L708-L709` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L707-L708) · [Before (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L708-L709)

```diff
-         for (let Nr = 0; Nr < Sr; Nr++) {
-           const rr = nr[Nr],
+         for (let of = 0; of < zf; of ++) {
+           const ff = Df[of],
```

#### 71. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L713` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L712) · [Before (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L713)

```diff
-             const or = rr.Xw,
+             const If = ff.sK,
```

#### 72. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L729` → after: `L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L728) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L729)

```diff
-                 mr = Wr[6]; - 1 !== nr && (mr = IW(Wr, nr, Rr), or = Rr[0]), rr._noaFaceCount = mr, Vr.indexStart = 6 * or, Vr.indexCount = 6 * mr, Vr.setBoundingInfo(rr.p_())
+                 bf = tf[6]; - 1 !== Df && (bf = Gt(tf, Df, af), If = af[0]), ff._noaFaceCount = bf, Lf.indexStart = 6 * If, Lf.indexCount = 6 * bf, Lf.setBoundingInfo(ff.FW())
```

#### 73. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L738-L742` → after: `L737-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L737-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L737-L741) · [Before (L738-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L738-L742)

```diff
-     var MW = or(42763),
-       JW = or(41690),
-       qW = or(63858),
-       HW = or(41694),
-       uW = or(41633);
+     var xt = If(42739),
+       it = If(41630),
+       Mt = If(64071),
+       Wt = If(41638),
+       qt = If(41570);
```

#### 74. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L756-L757` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L755-L756) · [Before (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L756-L757)

```diff
-       if (!Wr || !0 !== Wr[AW.i]) return;
-       const or = Wr[AW.l],
+       if (!tf || !0 !== tf[At.f]) return;
+       const If = tf[At.g],
```

#### 75. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L765` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L764) · [Before (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L765)

```diff
-       const Wr = rr.Xw;
+       const tf = ff.sK;
```

#### 76. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L767` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L766) · [Before (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L767)

```diff
-         const rr = Wr[or].Dmr();
+         const ff = tf[If].EIf();
```

#### 77. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L771` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L770) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L771)

```diff
-         const rr = Wr[or].Dmr();
+         const ff = tf[If].EIf();
```

#### 78. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L781` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L780) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L781)

```diff
-       if ("function" !== typeof or) throw new Error(`terrainDrawState: Babylon has no ${Wr} to hook`);
+       if ("function" !== typeof If) throw new Error(`terrainDrawState: Babylon has no ${tf} to hook`);
```

#### 79. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L786` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L785) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L786)

```diff
-       const Vr = or.WS.tn,
+       const Lf = If.nD.Zs,
```

#### 80. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L790` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L789) · [Before (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L790)

```diff
-         gr = new vW(Vr, rr.pD());
+         df = new Zt(Lf, ff.mC());
```

#### 81. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L792` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L791) · [Before (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L792)

```diff
-         if (ro.has(rr) || (ro.add(rr), rr.onContextLostObservable.add(yW), rr.xmr.add(yW)), jW) return;
+         if (bI.has(ff) || (bI.add(ff), ff.onContextLostObservable.add(Ht), ff.Gtf.add(Ht)), II) return;
```

#### 82. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L801-L802` → after: `L800-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L800-L801) · [Before (L801-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L801-L802)

```diff
-         const mr = Wo(uW.e.prototype, "_syncParentEnabledState");
-         Object.assign(uW.e.prototype, {
+         const bf = eI(qt.d.prototype, "_syncParentEnabledState");
+         Object.assign(qt.d.prototype, {
```

#### 83. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L811` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L810) · [Before (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L811)

```diff
-         const Vr = JW.d.prototype,
+         const Lf = it.b.prototype,
```

#### 84. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L822` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L821) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L822)

```diff
-       }(rr.pD());
+       }(ff.mC());
```

#### 85. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L828` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L827) · [Before (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L828)

```diff
-         Nr = 0;
+         of = 0;
```

#### 86. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L833` → after: `L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L832) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L833)

```diff
-           return void 0 !== rr ? (nr[rr] = 0, rr) : (Nr === nr.length && (Xr = mo(Xr, new Float64Array(2 * Xr.length)), nr = mo(nr, new Int32Array(2 * nr.length)), Sr = mo(Sr, new Uint8Array(2 * Sr.length)), Er = mo(Er, new Float64Array(2 * Er.length)), Br = mo(Br, new Int32Array … [truncated]
+           return void 0 !== ff ? (Df[ff] = 0, ff) : (of === Df.length && (sf = nI(sf, new Float64Array(2 * sf.length)), Df = nI(Df, new Int32Array(2 * Df.length)), zf = nI(zf, new Uint8Array(2 * zf.length)), uf = nI(uf, new Float64Array(2 * uf.length)), Xf = nI(Xf, new Int32Array … [truncated]
```

#### 87. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L837-L838` → after: `L836-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L836-L837) · [Before (L837-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L837-L838)

```diff
-             or = rr.fmr[0],
-             mr = rr.fmr[1];
+             If = ff.wIf[0],
+             bf = ff.wIf[1];
```

#### 88. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L854` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L853) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L854)

```diff
-             Vr = Rr.vn(rr.activeCamera),
+             Lf = af.xs(ff.activeCamera),
```

#### 89. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L857` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L856) · [Before (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L857)

```diff
-             const Wr = rr.pD().currentRenderPassId;
+             const tf = ff.mC().currentRenderPassId;
```

#### 90. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L869-L871` → after: `L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L868) · [Before (L869-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L869-L871)

```diff
-           const Nr = Xr,
-             Ur = nr,
-             Dr = Sr;
+           const of = sf, Cf = Df, Uf = zf;
```

#### 91. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L874` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L871) · [Before (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L874)

```diff
-             if (!fW.e.IsInFrustum(Wr.fmr, mr)) continue;
+             if (!St.b.IsInFrustum(tf.wIf, bf)) continue;
```

#### 92. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L882` → after: `L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L879) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L882)

```diff
-                 if (Ur[nr] !== dr && (Ur[nr] = dr, Dr[nr] = xo(Nr, 6 * nr, zr) ? 1 : 0), 0 === Dr[nr]) continue;
+                 if (Cf[Df] !== Ef && (Cf[Df] = Ef, Uf[Df] = EI(of, 6 * Df, wf) ? 1 : 0), 0 === Uf[Df]) continue;
```

#### 93. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L884` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L881) · [Before (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L884)

```diff
-                 if (Zr && mr[Wr] === gr) Er && 1 === xr[Wr] && OW(Sr) && 0, Rr.see(Sr, 1 === xr[Wr] ? nr : -1);
+                 if (nf && bf[tf] === df) uf && 1 === ef[tf] && jt(zf) && 0, af.see(zf, 1 === ef[tf] ? Df : -1);
```

#### 94. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L887` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L884) · [Before (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L887)

```diff
-                   const rr = !0 === Sr.metadata[MW.e];
+                   const ff = !0 === zf.metadata[xt.c];
```

#### 95. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L891` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L888) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L891)

```diff
-                 } else Vr ? Kr(Sr, nr, !0 === Sr.metadata[MW.e]) : aW.f.prototype.push.call(or, Sr)
+                 } else Lf ? rf(zf, Df, !0 === zf.metadata[xt.c]) : Qt.e.prototype.push.call(If, zf)
```

#### 96. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L898` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L895) · [Before (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L898)

```diff
-         const Vr = Wr.Amr;
+         const Lf = tf.CIf;
```

#### 97. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L901` → after: `L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L898) · [Before (L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L901)

```diff
-           Wr.isEnabled() && aW.f.prototype.push.call(mr, Wr)
+           tf.isEnabled() && Qt.e.prototype.push.call(bf, tf)
```

#### 98. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L905-L906` → after: `L902-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L902-L903) · [Before (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L905-L906)

```diff
-         Omr: () => Rr.culled,
-         Rmr: (rr, Wr) => {
+         JIf: () => af.culled,
+         Wtf: (ff, tf) => {
```

#### 99. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L910` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L907) · [Before (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L910)

```diff
-             gr = `${xr}|${dr}|${Rr}`;
+             df = `${ef}|${Ef}|${af}`;
```

#### 100. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L914-L916` → after: `L911-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L911-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L911-L913) · [Before (L914-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L914-L916)

```diff
-             or.kmr([xr * Vr - 1, dr * Vr - 1, Rr * Vr - 1], null, rr), Xr = Object.assign(mr(rr, Vr + 2), {
-               bmr: gr,
-               Gmr: 0,
+             If.rIf([ef * Lf - 1, Ef * Lf - 1, af * Lf - 1], null, ff), sf = Object.assign(bf(ff, Lf + 2), {
+               TIf: df,
+               OIf: 0,
```

#### 101. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L920` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L917) · [Before (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L920)

```diff
-             }), pr(Xr), Er[Xr._noaSlot] = (0, CW.i)(xr, dr, Rr), Br[3 * Xr._noaSlot] = xr, Br[3 * Xr._noaSlot + 1] = dr, Br[3 * Xr._noaSlot + 2] = Rr, Zr.set(gr, Xr)
+             }), Jf(sf), uf[sf._noaSlot] = (0, Yt.j)(ef, Ef, af), Xf[3 * sf._noaSlot] = ef, Xf[3 * sf._noaSlot + 1] = Ef, Xf[3 * sf._noaSlot + 2] = af, nf.set(df, sf)
```

#### 102. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L922` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L919) · [Before (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L922)

```diff
-           Xr.Gmr++, rr.metadata[AW.o] = Xr
+           sf.OIf++, ff.metadata[At.i] = sf
```

#### 103. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L924-L926` → after: `L921-L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L921-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L921-L923) · [Before (L924-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L924-L926)

```diff
-         tmr: rr => {
-           const Wr = rr.metadata[AW.o];
-           Wr && (Wr.Gmr--, Wr.Gmr <= 0 && (Zr.delete(Wr.bmr), Ur.push(Wr._noaSlot)), rr.metadata[AW.o] = null)
+         kIf: ff => {
+           const tf = ff.metadata[At.i];
+           tf && (tf.OIf--, tf.OIf <= 0 && (nf.delete(tf.TIf), Cf.push(tf._noaSlot)), ff.metadata[At.i] = null)
```

#### 104. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L928` → after: `L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L925) · [Before (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L928)

```diff
-         Cmr: (rr, Wr) => {
+         oIf: (ff, tf) => {
```

#### 105. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L930` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L927) · [Before (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L930)

```diff
-             mr = Wr.metadata[AW.o];
+             bf = tf.metadata[At.i];
```

#### 106. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L944` → after: `L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L941) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L944)

```diff
-         Xmr: rr => {
+         gtf: ff => {
```

#### 107. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L946-L947` → after: `L943-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L943-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L943-L944) · [Before (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L946-L947)

```diff
-             Wr.Yor.Imr(rr), Wr.Tor.Imr(rr);
-             for (const or of Wr.fmr) or.Imr(rr);
+             tf.jtf.lIf(ff), tf.Vtf.lIf(ff);
+             for (const If of tf.wIf) If.lIf(ff);
```

#### 108. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L969` → after: `L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L966) · [Before (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L969)

```diff
-         if (!(rr * (rr >= 0 ? Zr : mr) + Wr * (Wr >= 0 ? dr : xr) + Xr * (Xr >= 0 ? Rr : Vr) + or[gr + 3] >= 0)) return !1
+         if (!(ff * (ff >= 0 ? nf : bf) + tf * (tf >= 0 ? Ef : ef) + sf * (sf >= 0 ? af : Lf) + If[df + 3] >= 0)) return !1
```

#### 109. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L975-L976` → after: `L972-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L972-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L972-L973) · [Before (L975-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L975-L976)

```diff
-       const or = rr.un,
-         mr = rr.metadata[AW.w] * Math.max(Math.abs(or.x), Math.abs(or.y), Math.abs(or.z)),
+       const If = ff.ps,
+         bf = ff.metadata[At.o] * Math.max(Math.abs(If.x), Math.abs(If.y), Math.abs(If.z)),
```

#### 110. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L987-L990` → after: `L984-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L984-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L984-L987) · [Before (L987-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L987-L990)

```diff
-         var or = rr.xx;
-         or.ZY(new FW.c(or));
-         var mr = new lW.b(Rr);
-         or.Jmr = mr, mr.blocks = [];
+         var If = ff.ED;
+         If.JN(new Bt.d(If));
+         var bf = new Kt.c(af);
+         If.YIf = bf, bf.blocks = [];
```

#### 111. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L993-L995` → after: `L990-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L990-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L990-L992) · [Before (L993-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L993-L995)

```diff
-         this.textPlanes = dr, this.Omr = () => xr.Omr(), this.Xmr = rr => {
-           Xr(mr, rr), xr.Xmr(rr)
-         }, this.Rmr = (Wr, or, Zr) => {
+         this.textPlanes = Ef, this.JIf = () => ef.JIf(), this.gtf = ff => {
+           sf(bf, ff), ef.gtf(ff)
+         }, this.Wtf = (tf, If, nf) => {
```

#### 112. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L997` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L994) · [Before (L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L997)

```diff
-           if (!Wr.metadata[AW.l] && !Wr.metadata[AW.g]) {
+           if (!tf.metadata[At.g] && !tf.metadata[At.e]) {
```

#### 113. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L999-L1000` → after: `L996-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L996-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L996-L997) · [Before (L999-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L999-L1000)

```diff
-               var Rr = mr.Amr;
-               if (Wr.metadata[AW.s] && !Wr.parent) {
+               var af = bf.CIf;
+               if (tf.metadata[At.m] && !tf.parent) {
```

#### 114. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1002-L1003` → after: `L999-L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L999-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L999-L1000) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1002-L1003)

```diff
-                 var Xr = Wr.p_().umr;
-                 Wr.metadata[AW.w] = Xr.center.length() + Xr.radius, Wr.UH = !0
+                 var sf = tf.FW().VIf;
+                 tf.metadata[At.o] = sf.center.length() + sf.radius, tf.Qy = !0
```

#### 115. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1005` → after: `L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1002) · [Before (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1005)

```diff
-               return Rr.push(Wr), Wr.metadata[AW.e] = Rr, void(Wr.metadata[AW.g] = !0)
+               return af.push(tf), tf.metadata[At.d] = af, void(tf.metadata[At.e] = !0)
```

#### 116. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1010-L1011` → after: `L1007-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1007-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1007-L1008) · [Before (L1010-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1010-L1011)

```diff
-               Nr = Sr + "|" + Er + "|" + Br,
-               Ur = Vr[Nr];
+               of = zf + "|" + uf + "|" + Xf,
+               Cf = Lf[of];
```

#### 117. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1015` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1012) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1015)

```diff
-               rr.oE.kmr(zr, null, Dr), Ur = nr(Dr, gr), mr.blocks.push(Ur), Vr[Nr] = Ur, Ur.bmr = Nr
+               ff.FD.rIf(wf, null, Uf), Cf = Df(Uf, df), bf.blocks.push(Cf), Lf[of] = Cf, Cf.TIf = of
```

#### 118. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1017` → after: `L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1014) · [Before (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1017)

```diff
-             xr.Rmr(Wr, Zr), xr.Cmr(Ur, Wr), Ur.Gmr = (Ur.Gmr || 0) + 1, Wr.metadata[AW.l] = Ur, Wr.metadata[AW.i] = !0, Wr.UH = !0
+             ef.Wtf(tf, nf), ef.oIf(Cf, tf), Cf.OIf = (Cf.OIf || 0) + 1, tf.metadata[At.g] = Cf, tf.metadata[At.f] = !0, tf.Qy = !0
```

#### 119. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1019` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1016) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1019)

```diff
-         }, this.tmr = rr => {
+         }, this.kIf = ff => {
```

#### 120. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1021-L1023` → after: `L1018-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1018-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1018-L1020) · [Before (L1021-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1021-L1023)

```diff
-             rr.metadata[AW.g] && ((0, CW.n)(rr.metadata[AW.e], rr), rr.metadata[AW.g] = !1), rr.metadata[AW.e] === dr && (rr.UH = !1), rr.metadata[AW.e] = void 0, rr.metadata[AW.w] = void 0;
-             var Wr = rr.metadata[AW.l];
-             Wr && Wr.entries && (rr.metadata[AW.i] && xr.removeEntry(Wr, rr), Wr.Gmr--, Wr.Gmr <= 0 && (delete Vr[Wr.bmr], (0, CW.n)(mr.blocks, Wr))), xr.tmr(rr), rr.metadata[AW.l] = null, rr.metadata[AW.i] = !1
+             ff.metadata[At.e] && ((0, Yt.n)(ff.metadata[At.d], ff), ff.metadata[At.e] = !1), ff.metadata[At.d] === Ef && (ff.Qy = !1), ff.metadata[At.d] = void 0, ff.metadata[At.o] = void 0;
+             var tf = ff.metadata[At.g];
+             tf && tf.entries && (ff.metadata[At.f] && ef.removeEntry(tf, ff), tf.OIf--, tf.OIf <= 0 && (delete Lf[tf.TIf], (0, Yt.n)(bf.blocks, tf))), ef.kIf(ff), ff.metadata[At.g] = null, ff.metadata[At.f] = !1
```

#### 121. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1025` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1022) · [Before (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1025)

```diff
-         }, this.qmr = function(rr) {
+         }, this.AIf = function(ff) {
```

#### 122. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1027-L1030` → after: `L1024-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1024-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1024-L1027) · [Before (L1027-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1027-L1030)

```diff
-           if (rr.metadata[AW.l]) {
-             if (rr.metadata[AW.i] === Wr) return;
-             var or = rr.metadata[AW.l];
-             or && or.entries && (Wr ? xr.Cmr(or, rr) : xr.removeEntry(or, rr)), rr.metadata[AW.i] = Wr
+           if (ff.metadata[At.g]) {
+             if (ff.metadata[At.f] === tf) return;
+             var If = ff.metadata[At.g];
+             If && If.entries && (tf ? ef.oIf(If, ff) : ef.removeEntry(If, ff)), ff.metadata[At.f] = tf
```

#### 123. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1032-L1034` → after: `L1029-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1029-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1029-L1031) · [Before (L1032-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1032-L1034)

```diff
-             if (rr.metadata[AW.g] === Wr) return;
-             var Vr = rr.metadata[AW.e] || mr.Amr;
-             Wr ? Vr.push(rr) : (0, CW.n)(Vr, rr), rr.metadata[AW.g] = Wr
+             if (ff.metadata[At.e] === tf) return;
+             var Lf = ff.metadata[At.d] || bf.CIf;
+             tf ? Lf.push(ff) : (0, Yt.n)(Lf, ff), ff.metadata[At.e] = tf
```

#### 124. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1038` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1035) · [Before (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1038)

```diff
-           gr = Wr * rr.oE.WS.tn,
+           df = tf * ff.FD.nD.Zs,
```

#### 125. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1041` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1038) · [Before (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1041)

```diff
-               rr.Yor.Imr(Wr), rr.Tor.Imr(Wr), rr.fmr.forEach((rr => rr.Imr(Wr))), rr.blocks && Xr(rr, Wr)
+               ff.jtf.lIf(tf), ff.Vtf.lIf(tf), ff.wIf.forEach((ff => ff.lIf(tf))), ff.blocks && sf(ff, tf)
```

#### 126. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1045-L1047` → after: `L1042-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1042-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1042-L1044) · [Before (L1045-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1045-L1047)

```diff
-             var or = new Zr.l(rr[0], rr[1], rr[2]),
-               mr = new Zr.l(rr[0] + Wr, rr[1] + Wr, rr[2] + Wr);
-             return new QW.d(or, mr, void 0, void 0, void 0, Rr)
+             var If = new nf.n(ff[0], ff[1], ff[2]),
+               bf = new nf.n(ff[0] + tf, ff[1] + tf, ff[2] + tf);
+             return new lt.b(If, bf, void 0, void 0, void 0, af)
```

#### 127. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1049` → after: `L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1046) · [Before (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1049)

```diff
-         xr = oo(or, mr, rr.oE, nr, ((rr, Wr) => {
+         ef = LI(If, bf, ff.FD, Df, ((ff, tf) => {
```

#### 128. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1052` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1049) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1052)

```diff
-             mr.isEnabled(!1) && (Vo(mr, Wr) && aW.f.prototype.push.call(rr, mr))
+             bf.isEnabled(!1) && (aI(bf, tf) && Qt.e.prototype.push.call(ff, bf))
```

#### 129. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1062` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1059) · [Before (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1062)

```diff
-         E_: mr,
+         vW: bf,
```

#### 130. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1066-L1067` → after: `L1063-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1063-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1063-L1064) · [Before (L1066-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1066-L1067)

```diff
-       } = rr.model.S_, dr = rr.Pmr;
-       dr.position.ior(Wr[0], Wr[1], Wr[2]), dr.rotation.ior(or[0], or[1], or[2]);
+       } = ff.model.jW, Ef = ff.hIf;
+       Ef.position.Ptf(tf[0], tf[1], tf[2]), Ef.rotation.Ptf(If[0], If[1], If[2]);
```

#### 131. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1069` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1066) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1069)

```diff
-       Rr.position.ior(mr[0], mr[1], mr[2]), Rr.fov = xr, Rr.minZ = Vr, Rr.maxZ = Zr
+       af.position.Ptf(bf[0], bf[1], bf[2]), af.fov = ef, af.minZ = Lf, af.maxZ = nf
```

#### 132. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1073` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1070) · [Before (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1073)

```diff
-       const Wr = rr.pD(),
+       const tf = ff.mC(),
```

#### 133. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1076` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1073) · [Before (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1076)

```diff
-       if (!mr || or.Wk < 2 || Wr.K4 || mr.getParameter(mr.DEPTH_BITS) < 24) return !1;
+       if (!bf || If.lK < 2 || tf.Kx || bf.getParameter(bf.DEPTH_BITS) < 24) return !1;
```

#### 134. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1080` → after: `L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1077) · [Before (L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1080)

```diff
-         dr = zW.d.prototype.render;
+         Ef = Jt.b.prototype.render;
```

#### 135. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1094-L1096` → after: `L1091-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1091-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1091-L1093) · [Before (L1094-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1094-L1096)

```diff
-       return [Wr, LW.e].map(((Wr, or) => {
-         const mr = new xr.d("light", Zr.l.FromArray(Wr), rr);
-         return mr.diffuse = Vr.d.FromArray([1, 1, 1]), mr.specular = Vr.d.FromArray([1, 1, 1]), mr.intensity = LW.b[or], mr
+       return [tf, kt.g].map(((tf, If) => {
+         const bf = new ef.c("light", nf.n.FromArray(tf), ff);
+         return bf.diffuse = Lf.e.FromArray([1, 1, 1]), bf.specular = Lf.e.FromArray([1, 1, 1]), bf.intensity = kt.d[If], bf
```

#### 136. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1099` → after: `L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1096) · [Before (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1099)

```diff
-     class no extends Rr.e {
+     class zI extends af.b {
```

#### 137. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1108` → after: `L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1105) · [Before (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1108)

```diff
-         this.heldTexture = rr, this.particleTexture = null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.mirror) && void 0 !== Wr ? Wr : null
+         this.heldTexture = ff, this.particleTexture = null !== (tf = null === ff || void 0 === ff ? void 0 : ff.mirror) && void 0 !== tf ? tf : null
```

#### 138. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1117` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1114) · [Before (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1117)

```diff
-         rr && (this.particleTexture = null, (0, gr.t)(this.heldTexture), this.heldTexture = null), super.dispose(rr, Wr, or)
+         ff && (this.particleTexture = null, (0, df.w)(this.heldTexture), this.heldTexture = null), super.dispose(ff, tf, If)
```

#### 139. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1122` → after: `L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1119) · [Before (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1122)

```diff
-       return Wr && !Wr.failed ? Wr.E1(or, mr) : new no(or, mr, rr)
+       return tf && !tf.failed ? tf.rM(If, bf) : new zI(If, bf, ff)
```

#### 140. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1128-L1130` → after: `L1125-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1125-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1125-L1127) · [Before (L1128-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1128-L1130)

```diff
-       let xr = null !== (mr = Eo.get(rr)) && void 0 !== mr ? mr : null;
-       return !xr && rr.pD().Wk >= 2 && (xr = new gW(rr, (Wr => {
-         console.error(`Particle programs failed in scene ${rr.uid}: ${Wr}`)
+       let ef = null !== (bf = XI.get(ff)) && void 0 !== bf ? bf : null;
+       return !ef && ff.mC().lK >= 2 && (ef = new Dt(ff, (tf => {
+         console.error(`Particle programs failed in scene ${ff.uid}: ${tf}`)
```

#### 141. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1133` → after: `L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1130) · [Before (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1133)

```diff
-     const No = mr.c.Zero();
+     const CI = bf.d.Zero();
```

#### 142. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1135-L1136` → after: `L1132-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1132-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1132-L1133) · [Before (L1135-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1135-L1136)

```diff
-       xxr: function(rr, Wr) {
-         return new nW(rr, Wr.oq, {
+       xIf: function(ff, tf) {
+         return new ut(ff, tf.lR, {
```

#### 143. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1143` → after: `L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1140) · [Before (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1143)

```diff
-       oxr: function(rr, Wr) {
+       GIf: function(ff, tf) {
```

#### 144. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1145-L1149` → after: `L1142-L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1142-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1142-L1146) · [Before (L1145-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1145-L1149)

```diff
-           const mr = new pW.e(rr.engine);
-           rr.xx = mr, mr.detachControl(), mr.autoClear = !1, DW.b.MIN_RENDERINGGROUPS = -1;
-           for (let Vr = DW.b.MIN_RENDERINGGROUPS; Vr <= 1; Vr++) mr.setRenderingOrder(Vr, zW.d.PainterSortCompare, zW.d.PainterSortCompare, zW.d.PainterSortCompare);
-           mr.setRenderingAutoClearDepthStencil(0, !1), UW.d.Enabled = !1, rr.smr = new Zo(rr, Math.round(Wr.ymr)), rr.Pmr = new NW.b("camHolder", mr), rr.camera = new BW.c("camera", new Zr.l(0, 0, 0), mr), rr.camera.parent = rr.Pmr, Ro(rr), (0, LW.h)(rr, ((rr, Wr, or) => (0, KW.i … [truncated]
-           const xr = or(mr, Wr.Wxr);
+           const bf = new Tt.d(ff.engine);
+           ff.ED = bf, bf.detachControl(), bf.autoClear = !1, rt.b.MIN_RENDERINGGROUPS = -1;
+           for (let Lf = rt.b.MIN_RENDERINGGROUPS; Lf <= 1; Lf++) bf.setRenderingOrder(Lf, Jt.b.PainterSortCompare, Jt.b.PainterSortCompare, Jt.b.PainterSortCompare);
+           bf.setRenderingAutoClearDepthStencil(0, !1), Ut.e.Enabled = !1, ff.PIf = new dI(ff, Math.round(tf.yIf)), ff.hIf = new wt.e("camHolder", bf), ff.camera = new Ct.b("camera", new nf.n(0, 0, 0), bf), ff.camera.parent = ff.hIf, cI(ff), (0, kt.h)(ff, ((ff, tf, If) => (0, Ot.g … [truncated]
+           const ef = If(bf, tf.NIf);
```

#### 145. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1151` → after: `L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1148) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1151)

```diff
-             xr.some((Wr => Wr === rr)) || console.error(`Light "${rr.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
+             ef.some((tf => tf === ff)) || console.error(`Light "${ff.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
```

#### 146. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1153` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1150) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1153)

```diff
-         }(rr, Wr, Xo), go(rr.xx)
+         }(ff, tf, DI), sI(ff.ED)
```

#### 147. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1155` → after: `L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1152) · [Before (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1155)

```diff
-       imr: Ro,
+       mIf: cI,
```

#### 148. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1157` → after: `L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1154) · [Before (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1157)

```diff
-         const xr = rr.xx;
+         const ef = ff.ED;
```

#### 149. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1160-L1161` → after: `L1157-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1157-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1157-L1158) · [Before (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1160-L1161)

```diff
-       Zxr: function(rr, Wr, or) {
-         return rr.engine.Wk >= 2 && !rr.dxr && (rr.dxr = new gW(rr.xx, rr.Rxr)), So(rr.xx, rr.dxr, Wr, or)
+       iIf: function(ff, tf, If) {
+         return ff.engine.lK >= 2 && !ff.MIf && (ff.MIf = new Dt(ff.ED, ff.WIf)), uI(ff.ED, ff.MIf, tf, If)
```

#### 150. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1163-L1165` → after: `L1160-L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1160-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1160-L1162) · [Before (L1163-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1163-L1165)

```diff
-       Xxr: function(rr, Wr) {
-         rr.xx.Gw.forEach((or => {
-           if (or instanceof dW) return void or.Xmr(Wr, rr.oE.JB);
+       gIf: function(ff, tf) {
+         ff.ED.zK.forEach((If => {
+           if (If instanceof ct) return void If.gtf(tf, ff.FD.mu);
```

#### 151. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1171` → after: `L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1168) · [Before (L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1171)

```diff
-             mr.worldOffset.x = -rr.oE.JB[0], mr.worldOffset.y = -rr.oE.JB[1], mr.worldOffset.z = -rr.oE.JB[2]
+             bf.worldOffset.x = -ff.FD.mu[0], bf.worldOffset.y = -ff.FD.mu[1], bf.worldOffset.z = -ff.FD.mu[2]
```

#### 152. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1176-L1177` → after: `L1173-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1173-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1173-L1174) · [Before (L1176-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1176-L1177)

```diff
-         const mr = new dr.b(Wr, rr.xx, null, void 0, void 0, !1);
-         return (0, KW.e)(Wr, or, rr.xx, mr), mr
+         const bf = new Ef.c(tf, ff.ED, null, void 0, void 0, !1);
+         return (0, Ot.f)(tf, If, ff.ED, bf), bf
```

#### 153. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1179-L1181` → after: `L1176-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1176-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/babylon-backend.js#L1176-L1178) · [Before (L1179-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/babylon-backend.js#L1179-L1181)

```diff
-       Qmr: iW,
-       gxr: function(rr, Wr) {
-         return No.origin.f4(Wr.origin), No.direction.f4(Wr.direction), No.length = Wr.length, No.epsilon = Wr.epsilon, No.gxr(rr, !1, void 0, !1, void 0, !0).pickedPoint
+       zIf: fI,
+       qIf: function(ff, tf) {
+         return CI.origin.Bx(tf.origin), CI.direction.Bx(tf.direction), CI.length = tf.length, CI.epsilon = tf.epsilon, CI.qIf(ff, !1, void 0, !1, void 0, !0).pickedPoint
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/blockFaceTable.js` (u5xdw.1043d2f9 → b4ruis.e87503e6)

- **File**: `bundles/bloxd.io/chunks/js/blockFaceTable.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b8d2cff165f2f6c9ab69fd9b5a3062b7590431fc863af19dafe1f2caf4651fcd)

#### 1. `bundles/bloxd.io/chunks/js/blockFaceTable.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b8d2cff165f2f6c9ab69fd9b5a3062b7590431fc863af19dafe1f2caf4651fcdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b8d2cff165f2f6c9ab69fd9b5a3062b7590431fc863af19dafe1f2caf4651fcd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockFaceTable.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockFaceTable.js#L4)

```diff
-   63751: (rr, Wr, or) => {
+   63951: (ff, tf, If) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (u5xdw.1043d2f9 → b4ruis.e87503e6)

- **File**: `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d)

#### 1. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L4)

```diff
-   63758: (rr, Wr, or) => {
+   63953: (ff, tf, If) => {
```

#### 2. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L9)

```diff
-       resetBlockIconDrawingForTests: () => Nr
+       resetBlockIconDrawingForTests: () => of
```

#### 3. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L11)

```diff
-     var mr = or(53628);
+     var bf = If(53633);
```

#### 4. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L44-L49` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L44) · [Before (L44-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L44-L49)

```diff
-       const Nr = [xr.x, xr.x + Vr.x, xr.x + Zr.x, xr.x + Vr.x + Zr.x],
-         Ur = [xr.y, xr.y + Vr.y, xr.y + Zr.y, xr.y + Vr.y + Zr.y],
-         zr = Math.max(0, Math.floor(Math.min(...Nr))),
-         Dr = Math.min(or - 1, Math.ceil(Math.max(...Nr))),
-         pr = Math.max(0, Math.floor(Math.min(...Ur))),
-         Kr = Math.min(or - 1, Math.ceil(Math.max(...Ur)));
+       const of = [ef.x, ef.x + Lf.x, ef.x + nf.x, ef.x + Lf.x + nf.x], Cf = [ef.y, ef.y + Lf.y, ef.y + nf.y, ef.y + Lf.y + nf.y], wf = Math.max(0, Math.floor(Math.min(...of))), Uf = Math.min(If - 1, Math.ceil(Math.max(...of))), Jf = Math.max(0, Math.floor(Math.min(...Cf))), rf =  … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L52-L55` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L47) · [Before (L52-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L52-L55)

```diff
-           const Nr = mr + .5 - xr.x,
-             Ur = Lr + .5 - xr.y,
-             zr = (Nr * Zr.y - Ur * Zr.x) / Br,
-             Dr = (Vr.x * Ur - Vr.y * Nr) / Br;
+           const of = bf + .5 - ef.x, Cf = Tf + .5 - ef.y, wf = (of * nf.y - Cf * nf.x) / Xf, Uf = (Lf.x * Cf - Lf.y * of) / Xf;
```

#### 6. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L72-L73` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L64-L65) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L72-L73)

```diff
-     var gr = or(42266),
-       Xr = or(37190);
+     var df = If(42249),
+       sf = If(37194);
```

#### 7. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L79` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L71) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L79)

```diff
-     function Nr() {
+     function of() {
```

#### 8. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L84` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L76) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L84)

```diff
-       return `${Wr}|${or}|${rr}`
+       return `${tf}|${If}|${ff}`
```

#### 9. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L110` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L102) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L110)

```diff
-           Vr = await (0, gr.d)(xr, Wr, or);
+           Lf = await (0, df.b)(ef, tf, If);
```

#### 10. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L123` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L115) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L123)

```diff
-       const [Er, Br, Nr] = await Promise.all([lr(dr), lr(gr), lr(nr)]);
+       const [uf, Xf, of] = await Promise.all([Of(Ef), Of(df), Of(Df)]);
```

#### 11. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L126` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L118) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L126)

```diff
-             const Vr = (0, mr.i)(or, xr),
+             const Lf = (0, bf.e)(If, ef),
```

#### 12. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L148` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L140) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L148)

```diff
-                 rect: Wr.cropFaces ? Vr : [0, 0, 1, 1],
+                 rect: tf.cropFaces ? Lf : [0, 0, 1, 1],
```

#### 13. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L151` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L143) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L151)

```diff
-               Nr = new Uint8ClampedArray(or * or * 4),
+               of = new Uint8ClampedArray(If * If * 4),
```

#### 14. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L153` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L145) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L153)

```diff
-               zr = mr.e;
+               wf = bf.d;
```

#### 15. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L158` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L150) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L158)

```diff
-               for (const rr of [Wr, xr, Vr]) Rr(Nr, Ur, or, rr)
+               for (const ff of [tf, ef, Lf]) af(of, Cf, If, ff)
```

#### 16. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L160` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L152) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L160)

```diff
-             return (0, mr.k)(Nr, or, xr, (rr => 1 === Ur[rr])), Nr
+             return (0, bf.i)(of, If, ef, (ff => 1 === Cf[ff])), of
```

#### 17. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L164` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L156) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L164)

```diff
-             right: Nr
+             right: of
```

#### 18. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L166` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L158) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L166)

```diff
-             return "SlabBlock" === rr ? Vr : "StairsBlock" === rr ? Zr : xr
+             return "SlabBlock" === ff ? Lf : "StairsBlock" === ff ? nf : ef
```

#### 19. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L180` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L172) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L180)

```diff
-         const Wr = await (0, gr.n)(rr);
+         const tf = await (0, df.e)(ff);
```

#### 20. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L197` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L189) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L197)

```diff
-   53628: (rr, Wr, or) => {
+   53633: (ff, tf, If) => {
```

#### 21. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L202-L203` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L195) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L202-L203)

```diff
-       k: () => Sr,
-       n: () => gr
+       m: () => df
```

#### 22. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L248` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L240) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L248)

```diff
-         Nr = 255 * rr.alphaCutoff;
+         of = 255 * ff.alphaCutoff;
```

#### 23. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L267` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L259) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L267)

```diff
-             Wr.pixels[cr + 3] < Nr || (Er[kr] = Or, Br[4 * kr] = Wr.pixels[cr] * Qr, Br[4 * kr + 1] = Wr.pixels[cr + 1] * Qr, Br[4 * kr + 2] = Wr.pixels[cr + 2] * Qr, Br[4 * kr + 3] = 255)
+             tf.pixels[Rf + 3] < of || (uf[Vf] = Sf, Xf[4 * Vf] = tf.pixels[Rf] * kf, Xf[4 * Vf + 1] = tf.pixels[Rf + 1] * kf, Xf[4 * Vf + 2] = tf.pixels[Rf + 2] * kf, Xf[4 * Vf + 3] = 255)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/blockIconWorker.js` (u5xdw.1043d2f9 → b4ruis.e87503e6)

- **File**: `bundles/bloxd.io/chunks/js/blockIconWorker.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d)

#### 1. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconWorker.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconWorker.js#L75)

```diff
-       Nr = new Uint8ClampedArray(or * or * 4),
+       of = new Uint8ClampedArray(If * If * 4),
```

#### 2. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconWorker.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconWorker.js#L95)

```diff
-           Wr.pixels[cr + 3] < Ur || (Br[kr] = Or, Nr[4 * kr] = Wr.pixels[cr] * Qr, Nr[4 * kr + 1] = Wr.pixels[cr + 1] * Qr, Nr[4 * kr + 2] = Wr.pixels[cr + 2] * Qr, Nr[4 * kr + 3] = 255)
+           tf.pixels[Rf + 3] < Cf || (Xf[Vf] = Sf, of [4 * Vf] = tf.pixels[Rf] * kf, of [4 * Vf + 1] = tf.pixels[Rf + 1] * kf, of [4 * Vf + 2] = tf.pixels[Rf + 2] * kf, of [4 * Vf + 3] = 255)
```

#### 3. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconWorker.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconWorker.js#L98)

```diff
-     return nr(Nr, or, Zr), Nr
+     return Df(of, If, nf), of
```

#### 4. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconWorker.js#L155) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconWorker.js#L155)

```diff
-   const Nr = 1e-6;
+   const of = 1e-6;
```

#### 5. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconWorker.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconWorker.js#L180)

```diff
-         if (zr < -Nr || zr > 1 + Nr || Dr < -Nr || Dr > 1 + Nr) continue;
+         if (wf < -of || wf > 1 + of || Uf < -of || Uf > 1 + of) continue;
```

#### 6. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconWorker.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconWorker.js#L199)

```diff
-     if (void 0 === mr) throw new Error(`no ${or} was sent for ${Wr.slice(0,100)}`);
+     if (void 0 === bf) throw new Error(`no ${If} was sent for ${tf.slice(0,100)}`);
```

#### 7. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L225` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconWorker.js#L225) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconWorker.js#L225)

```diff
-             Wr(null !== (rr = or.error) && void 0 !== rr ? rr : new Error("the icon did not encode"))
+             tf(null !== (ff = If.error) && void 0 !== ff ? ff : new Error("the icon did not encode"))
```

#### 8. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconWorker.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconWorker.js#L252)

```diff
-         data: Nr
+         data: of
```

#### 9. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L254-L257` → after: `L254-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L254-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconWorker.js#L254-L257) · [Before (L254-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconWorker.js#L254-L257)

```diff
-       if ("texture" === Nr.type) Zr.set(Nr.url, xr.pixelsOf(Nr.bitmap));
-       else if ("model" === Nr.type) gr.set(Nr.name, {
-         geometry: Nr.geometry,
-         texture: xr.pixelsOf(Nr.bitmap)
+       if ("texture" === of.type) nf.set(of.url, ef.pixelsOf(of.bitmap));
+       else if ("model" === of.type) df.set(of.name, {
+         geometry: of.geometry,
+         texture: ef.pixelsOf(of.bitmap)
```

#### 10. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconWorker.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconWorker.js#L259)

```diff
-       else if ("draw" === Nr.type) {
+       else if ("draw" === of.type) {
```

#### 11. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconWorker.js#L268) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconWorker.js#L268)

```diff
-         } = Nr;
+         } = of;
```

#### 12. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconWorker.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconWorker.js#L275)

```diff
-             Nr = Zr / 2,
+             of = nf / 2,
```

#### 13. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconWorker.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconWorker.js#L278)

```diff
-               x: Nr + (rr - or) * Xr,
+               x: of + (ff - If) * sf,
```

#### 14. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconWorker.js#L292) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconWorker.js#L292)

```diff
-               rect: xr.cropFaces ? Vr : [0, 0, 1, 1],
+               rect: ef.cropFaces ? Lf : [0, 0, 1, 1],
```

#### 15. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconWorker.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconWorker.js#L310)

```diff
-           return "SlabBlock" === rr ? Er : "StairsBlock" === rr ? Br : Sr
+           return "SlabBlock" === ff ? uf : "StairsBlock" === ff ? Xf : zf
```

#### 16. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockIconWorker.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockIconWorker.js#L318)

```diff
-         } = Nr;
+         } = of;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/blockModelIcons.js` (u5xdw.1043d2f9 → b4ruis.e87503e6)

- **File**: `bundles/bloxd.io/chunks/js/blockModelIcons.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035)

#### 1. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L4-L321` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockModelIcons.js#L4) · [Before (L4-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockModelIcons.js#L4-L321)

```diff
-   63766: (rr, Wr, or) => {
-     var mr = {
-       "./67 Statue.json": [64785, 378],
-       "./A Doe Through The Green.json": [64791, 379],
-       "./Artisan Bench.json": [64794, 380],
-       "./Aspen Door.json": [64796, 381],
-       "./Aspen Item Pedestal.json": [64803, 382],
-       "./Aspen Ladder.json": [64809, 383],
-       "./Aspen Trapdoor.json": [64817, 384],
-       "./Auto Miner.json": [64822, 385],
-       "./Bebek Bebek Bebek Statue.json": [64828, 386],
-       "./Bin.json": [64837, 387],
-       "./Black Banner.json": [64841, 388],
-       "./Black Bed.json": [64843, 389],
-       "./Black Carpet.json": [64851, 390],
-       "./Black Directional Arrow.json": [64858, 391],
- ... (302 more removed lines; see GitHub link above)
+   63955: (ff, tf, If) => {
```

#### 2. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L328-L330` → after: `L11-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockModelIcons.js#L11-L13) · [Before (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockModelIcons.js#L328-L330)

```diff
-     var mr = or(42266),
-       xr = or(37190),
-       Vr = or(53628);
+     var bf = If(42249),
+       ef = If(37194),
+       Lf = If(53633);
```

#### 3. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L332` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockModelIcons.js#L15) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockModelIcons.js#L332)

```diff
-       dr = or(63766),
+       Ef = If(63962),
```

#### 4. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L344` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockModelIcons.js#L27) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockModelIcons.js#L344)

```diff
-       return null !== (Wr = Zr[rr]) && void 0 !== Wr ? Wr : [rr]
+       return null !== (tf = nf[ff]) && void 0 !== tf ? tf : [ff]
```

#### 5. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L350` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockModelIcons.js#L33) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockModelIcons.js#L350)

```diff
-     async function Nr(rr, Wr, or) {
+     async function of(ff, tf, If) {
```

#### 6. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L382` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockModelIcons.js#L65) · [Before (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockModelIcons.js#L382)

```diff
-         }).putImageData(new ImageData((0, Vr.n)(mr, Zr, Wr, or), Wr, Wr), 0, 0), rr.toDataURL()
+         }).putImageData(new ImageData((0, Lf.m)(bf, nf, tf, If), tf, tf), 0, 0), ff.toDataURL()
```

#### 7. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L387` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockModelIcons.js#L70) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockModelIcons.js#L387)

```diff
-       const xr = `${Wr}|${or}|${rr}`;
+       const ef = `${tf}|${If}|${ff}`;
```

#### 8. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L389` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockModelIcons.js#L72) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockModelIcons.js#L389)

```diff
-       return Vr || (Vr = (0, mr.g)(rr, (() => Br(rr)), Wr, or).then((mr => null !== mr && void 0 !== mr ? mr : Nr(rr, Wr, or))), Vr.then((or => {
+       return Lf || (Lf = (0, bf.c)(ff, (() => Xf(ff)), tf, If).then((bf => null !== bf && void 0 !== bf ? bf : of(ff, tf, If))), Lf.then((If => {
```

#### 9. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L402` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockModelIcons.js#L85) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockModelIcons.js#L402)

```diff
-       return null !== (Wr = null === (or = nr.get(rr)) || void 0 === or ? void 0 : or.url) && void 0 !== Wr ? Wr : null
+       return null !== (tf = null === (If = Df.get(ff)) || void 0 === If ? void 0 : If.url) && void 0 !== tf ? tf : null
```

#### 10. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L405` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockModelIcons.js#L88) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockModelIcons.js#L405)

```diff
-   53628: (rr, Wr, or) => {
+   53633: (ff, tf, If) => {
```

#### 11. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L410-L411` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockModelIcons.js#L94) · [Before (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockModelIcons.js#L410-L411)

```diff
-       k: () => Sr,
-       n: () => gr
+       m: () => df
```

#### 12. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L456` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockModelIcons.js#L139) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockModelIcons.js#L456)

```diff
-         Nr = 255 * rr.alphaCutoff;
+         of = 255 * ff.alphaCutoff;
```

#### 13. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L475` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/blockModelIcons.js#L158) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/blockModelIcons.js#L475)

```diff
-             Wr.pixels[cr + 3] < Nr || (Er[kr] = Or, Br[4 * kr] = Wr.pixels[cr] * Qr, Br[4 * kr + 1] = Wr.pixels[cr + 1] * Qr, Br[4 * kr + 2] = Wr.pixels[cr + 2] * Qr, Br[4 * kr + 3] = 255)
+             tf.pixels[Rf + 3] < of || (uf[Vf] = Sf, Xf[4 * Vf] = tf.pixels[Rf] * kf, Xf[4 * Vf + 1] = tf.pixels[Rf + 1] * kf, Xf[4 * Vf + 2] = tf.pixels[Rf + 2] * kf, Xf[4 * Vf + 3] = 255)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (u5xdw.1043d2f9 → b4ruis.e87503e6)

- **File**: `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99)

#### 1. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L4-L5)

```diff
-   44165: (rr, Wr, or) => {
-     rr.exports = or.p + "static/media/bloxd_wasm_anim_bg.67c39e448b0868a1ed20.wasm"
+   44182: (ff, tf, If) => {
+     ff.exports = If.p + "static/media/bloxd_wasm_anim_bg.b3ea81e90ab298ab9c6a.wasm"
```

#### 2. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L7)

```diff
-   44163: (rr, Wr, or) => {
+   44174: (ff, tf, If) => {
```

#### 3. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L15-L23` → after: `L15-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L15-L23) · [Before (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L15-L23)

```diff
-       const Zr = Dr(rr, Ar.oYQq),
-         dr = fr,
-         Rr = Dr(Wr, Ar.oYQq),
-         gr = fr,
-         Xr = Dr(or, Ar.oYQq),
-         nr = fr,
-         Sr = Dr(mr, Ar.oYQq),
-         Br = fr,
-         Nr = Dr(xr, Ar.oYQq),
+       const nf = Uf(ff, Qf.URA9),
+         Ef = Yf,
+         af = Uf(tf, Qf.URA9),
+         df = Yf,
+         sf = Uf(If, Qf.URA9),
+         Df = Yf,
+         zf = Uf(bf, Qf.URA9),
+         Xf = Yf,
+         of = Uf(ef, Qf.URA9),
```

#### 4. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L28)

```diff
-         }(Vr, Ar.oYQq),
+         }(Lf, Qf.URA9),
```

#### 5. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L30)

```diff
-       const lr = Ar.ELyD(Zr, dr, Rr, gr, Xr, nr, Sr, Br, Nr, Ur, pr, Lr);
+       const Of = Qf.H9ug(nf, Ef, af, df, sf, Df, zf, Xf, of, Cf, Jf, Tf);
```

#### 6. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L33-L39` → after: `L33-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L33-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L33-L39) · [Before (L33-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L33-L39)

```diff
-       return Ar.TgLF(lr[0], 1 * lr[1], 1), ar
-     }
- 
-     function Vr(rr, Wr) {
-       const or = pr(rr, Ar.oYQq, Ar.Qzjh),
-         mr = fr,
-         xr = Ar.cVme(or, mr, Wr);
+       return Qf.AqME(Of[0], 1 * Of[1], 1), lf
+     }
+ 
+     function Lf(ff, tf) {
+       const If = Jf(ff, Qf.URA9, Qf.B8r5),
+         bf = Yf,
+         ef = Qf.TNAr(If, bf, tf);
```

#### 7. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L44)

```diff
-       Ar.YAzk()
+       Qf.KGwt()
```

#### 8. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L50)

```diff
-         asAx: {
+         sFKR: {
```

#### 9. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L52)

```diff
-           GNXg: function(rr, Wr) {
+           KwtB: function(ff, tf) {
```

#### 10. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L55)

```diff
-           sI66: function(rr, Wr) {
+           O2gf: function(ff, tf) {
```

#### 11. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L57-L58` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L57-L58) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L57-L58)

```diff
-               mr = "string" === typeof or ? or : void 0;
-             var xr = zr(mr) ? 0 : pr(mr, Ar.oYQq, Ar.Qzjh),
+               bf = "string" === typeof If ? If : void 0;
+             var ef = wf(bf) ? 0 : Jf(bf, Qf.URA9, Qf.B8r5),
```

#### 12. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L62)

```diff
-           DdHF: function(rr, Wr) {
+           cNfA: function(ff, tf) {
```

#### 13. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L65)

```diff
-           DhgP: function(rr, Wr) {
+           eEuv: function(ff, tf) {
```

#### 14. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L68)

```diff
-           hwTo: function(rr) {
+           EMzQ: function(ff) {
```

#### 15. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L76)

```diff
-       Ur === Nr.length && Nr.push(Nr.length + 1);
+       Cf === of.length && of.push(of.length + 1);
```

#### 16. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L78)

```diff
-       return Ur = Nr[Wr], Nr[Wr] = rr, Wr
+       return Cf = of [tf], of [tf] = ff, tf
```

#### 17. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L81-L82` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L81-L82) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L81-L82)

```diff
-       iWr: () => xr,
-       do: () => Vr,
+       Pff: () => ef,
+       xf: () => Lf,
```

#### 18. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L85)

```diff
-       So: () => Zr
+       It: () => nf
```

#### 19. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L109-L113` → after: `L109-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L109-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L109-L113) · [Before (L109-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L109-L113)

```diff
-       return Nr[rr]
-     }
-     let Nr = new Array(1024).fill(void 0);
-     Nr.push(void 0, null, !0, !1);
-     let Ur = Nr.length;
+       return of [ff]
+     }
+     let of = new Array(1024).fill(void 0);
+     of.push(void 0, null, !0, !1);
+     let Cf = of.length;
```

#### 20. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L152)

```diff
-         rr < 1028 || (Nr[rr] = Ur, Ur = rr)
+         ff < 1028 || (of [ff] = Cf, Cf = ff)
```

#### 21. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L173` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L173) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L173)

```diff
-       return Cr = rr, Ar = rr.exports, ar = Wr, gr = null, Sr = null, Ar.Mkj4(), Ar
+       return Bf = ff, Qf = ff.exports, lf = tf, df = null, zf = null, Qf.NzAV(), Qf
```

#### 22. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L197) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L197)

```diff
-           if (!rr.ok) throw new Error(`failed to fetch Wasm: ${rr.status} ${rr.statusText} fetching '${rr.url}'`);
+           if (!ff.ok) throw new Error(`failed to fetch Wasm: ${ff.status} ${ff.statusText} fetching '${ff.url}'`);
```

#### 23. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L224-L225` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L224-L225) · [Before (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L224-L225)

```diff
-     var hr = or(3050),
-       cr = or(8829);
+     var jf = If(3091),
+       Rf = If(8754);
```

#### 24. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L229) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L229)

```diff
-         super((0, hr.D)(rr, Wr), {
+         super((0, jf.y)(ff, tf), {
```

#### 25. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L245)

```diff
-           rr = await (0, hr.F)(new or.U(or(44165)), (0, cr.b)("bloxd_wasm_anim", "optional"))
+           ff = await (0, jf.C)(new If.U(If(44182)), (0, Rf.e)("bloxd_wasm_anim", "optional"))
```

#### 26. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L247` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L247) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L247)

```diff
-           throw new br((0, hr.K)(Wr), Wr)
+           throw new Pf((0, jf.G)(tf), tf)
```

#### 27. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L262) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L262)

```diff
-         return Vr.iWr(Object.entries(rr).flat(), [...Wr.mobTypes], [...Wr.vehicleTypes], [...Wr.mobAiStates], [...Wr.playerPoses], "builtIns" in xr ? xr.builtIns : void 0)
+         return Lf.Pff(Object.entries(ff).flat(), [...tf.mobTypes], [...tf.vehicleTypes], [...tf.mobAiStates], [...tf.playerPoses], "builtIns" in ef ? ef.builtIns : void 0)
```

#### 28. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L269) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L269)

```diff
-   8829: (rr, Wr, or) => {
+   8754: (ff, tf, If) => {
```

#### 29. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L271-L273` → after: `L271-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L271-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L271-L273) · [Before (L271-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L271-L273)

```diff
-       b: () => Zr
-     });
-     var mr = or(3050);
+       e: () => nf
+     });
+     var bf = If(3091);
```

#### 30. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L275-L286` → after: `L275-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L275-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L275-L286) · [Before (L275-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L275-L286)

```diff
-       bloxd_wasm: () => "a4c8704d29adfe0267e0d96530255885e198ec98940fa77e2aada430fbeacac3",
-       bloxd_wasm_client: () => "f830db2978ff6e58442eac4451b738b397013b41d2ea31cf3e49b66e2805757c",
-       bloxd_wasm_workers: () => "d1c52f34cc3f61aa7fae0ff5a866b0c43048422278f6387b9b910ac365b42b1f",
-       bloxd_wasm_models: () => "cc7a643c5649f6b29d2909e5d466e4576ce85365d3a693d25aa54e80e84a7952",
-       bloxd_wasm_webgpu: () => "a9b512bc8af0c995dd60b7c6475234bc72ddbdb19cc863e7885f074154aa799a",
-       bloxd_wasm_webgl: () => "aab589f7da56b5d09194fde2394bf9858eba8dac450560cf446b6d334cb0810e",
-       bloxd_wasm_webgl1: () => "f7df82f92f47441651e1e9df846117eeaa872aff64e72190b8506ebc7607de77",
-       bloxd_wasm_replay: () => "028e21db483a3e4bfa47cb07774b46a3d09b4b99f6c9e1b29031c305fa11559f",
-       bloxd_wasm_recorder: () => "0654b66492573bbd40e15fa85c311ff64969f0a131b872f1cc27e83d5230e88a",
-       bloxd_wasm_anim: () => "80ed336a09d71f06d680fd19a0c6f42a14c9ed7b4654129372c3ceaebe1db57f",
-       bloxd_wasm_textures: () => "e9d2e6ace2397773fbc010d29109d3ca1412086e83e6ce04ae5995578b106c18",
-       bloxd_wasm_shader_pack: () => "7257f78d4d2bf723e254e12433c400b4416fc4b2570ce0ed7847c6a27629180c"
+       bloxd_wasm: () => "42efe12087543225680282b7381b29361ba139b681d4fbe5ff47d8191db287a3",
+       bloxd_wasm_client: () => "49c3ec4dce4952cff658cdc4bf616bd5d3b4f4e713a3667fa598897ed366ebc4",
+       bloxd_wasm_workers: () => "eb64b18c163debb3cf64864c45cbb7bc645d5149074702526944a86b2a222a34",
+       bloxd_wasm_models: () => "c159119937ad5c92a089ac4aaff49085e17bad73fe563891a87f266f10b9577c",
+       bloxd_wasm_webgpu: () => "3de38877f89aaa9c2b623f3d63385f2b5d55eb296183cb3185295cf413330cc6",
+       bloxd_wasm_webgl: () => "90386e8b168c15dcd9213cb470f9ea27575e6a662b3b4656cd4cd34bd2664ad4",
+       bloxd_wasm_webgl1: () => "65218dad76e6aee51c0163041636b2354646515f06c297192f1474cfd2c4a0c2",
+       bloxd_wasm_replay: () => "c32a7f1c92d2ff0dec3132aaaeca6055ec7d70a45ba509d48da6d33a8d79d1f4",
+       bloxd_wasm_recorder: () => "b74096220506ae75770573e56410cbff435e71f14e930b185a28a395cae9c68a",
+       bloxd_wasm_anim: () => "14d6533a7b5453d9c25ee8ae114b8c0c4eeb30c6c22a6e660af3b595a0e5ee16",
+       bloxd_wasm_textures: () => "a696d858432541acb68125e21c4e68826e7d7cc96f271ee7677d0eba33096dae",
+       bloxd_wasm_shader_pack: () => "a3e8dcd68d77d94d4753dba7a7145e9c5dc74c54a40986ab068ffd49dc237c51"
```

#### 31. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L288` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L288) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L288)

```diff
-     var Vr = or(6820);
+     var Lf = If(6818);
```

#### 32. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L295` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L295) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L295)

```diff
-           (0, Vr.n)(rr, Wr)
+           (0, Lf.j)(ff, tf)
```

#### 33. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L298) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L298)

```diff
-           (0, Vr.n)(rr, "reload")
+           (0, Lf.j)(ff, "reload")
```

#### 34. `bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js` (Changed code · before: `L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-4dd0f2f171280e2b8b91243ca842baa70c5ae8a0b297cd42d23e8391af16ff99) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L301) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-anim.js#L301)

```diff
-       throw new mr.i(`${rr} has no release digest, so this build refuses it`)
+       throw new bf.k(`${ff} has no release digest, so this build refuses it`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (u5xdw.1043d2f9 → b4ruis.e87503e6)

- **File**: `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (555 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc)

#### 1. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L4-L5)

```diff
-   44139: (rr, Wr, or) => {
-     rr.exports = or.p + "static/media/bloxd_wasm_webgl_bg.001496cea29840dfa03a.wasm"
+   44160: (ff, tf, If) => {
+     ff.exports = If.p + "static/media/bloxd_wasm_webgl_bg.5d20af4fa0f1363e2d16.wasm"
```

#### 2. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L7)

```diff
-   44131: (rr, Wr, or) => {
+   44152: (ff, tf, If) => {
```

#### 3. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L13-L14` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L13-L14) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L13-L14)

```diff
-       WE: () => xr,
-       b_: () => Vr,
+       pD: () => ef,
+       Ip: () => Lf,
```

#### 4. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L16-L17` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L16-L17) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L16-L17)

```diff
-       qS: () => MW,
-       do: () => dr,
+       mD: () => xt,
+       xf: () => Ef,
```

#### 5. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L20-L45` → after: `L20-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L20-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L20-L45) · [Before (L20-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L20-L45)

```diff
-       So: () => Rr,
-       JG: () => gr,
-       Qy: () => Xr,
-       CS: () => nr,
-       fS: () => Sr,
-       wS: () => Er,
-       OS: () => Br,
-       kS: () => Nr,
-       hS: () => Ur,
-       cS: () => zr,
-       e_: () => Dr,
-       pE: () => pr,
-       bS: () => Kr,
-       v_: () => Lr,
-       M_: () => lr,
-       J_: () => Qr,
- ... (10 more removed lines; see GitHub link above)
+       It: () => af,
+       ZY: () => df,
+       lG: () => sf,
+       OD: () => Df,
+       kD: () => zf,
+       KD: () => uf,
+       lD: () => Xf,
+       QD: () => of,
+       YD: () => Cf,
+       VD: () => wf,
+       Dp: () => Uf,
+       dz: () => Jf,
+       jD: () => rf,
+       Xp: () => Tf,
+       Cp: () => Of,
+       Bp: () => kf,
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L49)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
+         this.__wbg_generation !== Nf && Zf("pD");
```

#### 7. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L56)

```diff
-         GW.f9EJ(rr, 0)
+         ht.vz9d(ff, 0)
```

#### 8. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L59)

```diff
-         return GW.p7GT() >>> 0
+         return ht.qk9j() >>> 0
```

#### 9. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L62-L63` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L62-L63) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L62-L63)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.dBqc(this.__wbg_ptr)
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.vFFD(this.__wbg_ptr)
```

#### 10. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L66-L67` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L66-L67) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L66-L67)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.p8br(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.WZEl(this.__wbg_ptr) >>> 0
```

#### 11. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L70-L71` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L70-L71) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L70-L71)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.mj7T(this.__wbg_ptr, rr, Wr, or) >>> 0
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.EZ4q(this.__wbg_ptr, ff, tf, If) >>> 0
```

#### 12. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L74-L75` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L74-L75) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L74-L75)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.y1LV(this.__wbg_ptr, rr, Wr, or) >>> 0
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.KJwx(this.__wbg_ptr, ff, tf, If) >>> 0
```

#### 13. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L78-L79` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L78-L79) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L78-L79)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.wIPG(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.NpUX(this.__wbg_ptr) >>> 0
```

#### 14. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L81-L83` → after: `L81-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L81-L83) · [Before (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L81-L83)

```diff
-       Wrr(rr, Wr, or, mr, xr, Vr, Zr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.imn8(this.__wbg_ptr, rr, Wr, or, mr, xr, Vr, Zr)
+       IH(ff, tf, If, bf, ef, Lf, nf) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.MN5n(this.__wbg_ptr, ff, tf, If, bf, ef, Lf, nf)
```

#### 15. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L85-L87` → after: `L85-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L85-L87) · [Before (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L85-L87)

```diff
-       orr(rr, Wr, or) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.rezh(this.__wbg_ptr, rr, Wr, or) >>> 0
+       nH(ff, tf, If) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.n9w6(this.__wbg_ptr, ff, tf, If) >>> 0
```

#### 16. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L89-L91` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L89-L91) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L89-L91)

```diff
-       mrr() {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.F2OA(this.__wbg_ptr) >>> 0
+       DH() {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.erSI(this.__wbg_ptr) >>> 0
```

#### 17. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L93-L95` → after: `L93-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L93-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L93-L95) · [Before (L93-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L93-L95)

```diff
-       xrr() {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.OmZY(this.__wbg_ptr) >>> 0
+       UH() {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.dTtE(this.__wbg_ptr) >>> 0
```

#### 18. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L97-L99` → after: `L97-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L97-L99) · [Before (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L97-L99)

```diff
-       Zrr() {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.U0z8(this.__wbg_ptr) >>> 0
+       YH() {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.WsKP(this.__wbg_ptr) >>> 0
```

#### 19. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L102-L103` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L102-L103) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L102-L103)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.cJSB(this.__wbg_ptr, rr, Wr, or) >>> 0
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.HPPb(this.__wbg_ptr, ff, tf, If) >>> 0
```

#### 20. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L105-L107` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L105-L107) · [Before (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L105-L107)

```diff
-       drr(rr, Wr, or) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.OMGZ(this.__wbg_ptr, rr, Wr, or) >>> 0
+       RH(ff, tf, If) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.KKEM(this.__wbg_ptr, ff, tf, If) >>> 0
```

#### 21. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L109-L111` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L109-L111) · [Before (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L109-L111)

```diff
-       Rrr() {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.ZI7D(this.__wbg_ptr) >>> 0
+       ZH() {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.xUJ6(this.__wbg_ptr) >>> 0
```

#### 22. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L113-L115` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L113-L115) · [Before (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L113-L115)

```diff
-       grr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.iQh9(this.__wbg_ptr, rr) >>> 0
+       iH(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.BhFo(this.__wbg_ptr, ff) >>> 0
```

#### 23. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L117-L119` → after: `L117-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L117-L119) · [Before (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L117-L119)

```diff
-       Xrr(rr, Wr, or, mr, xr, Vr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.rsBq(this.__wbg_ptr, rr, Wr, or, mr, xr, Vr) >>> 0
+       WH(ff, tf, If, bf, ef, Lf) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.fw4I(this.__wbg_ptr, ff, tf, If, bf, ef, Lf) >>> 0
```

#### 24. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L121-L123` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L121-L123) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L121-L123)

```diff
-       nrr() {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.tLaw(this.__wbg_ptr) >>> 0
+       pH() {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.r2rI(this.__wbg_ptr) >>> 0
```

#### 25. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L125-L127` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L125-L127) · [Before (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L125-L127)

```diff
-       Srr() {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.KnAU(this.__wbg_ptr) >>> 0
+       f4() {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.pEar(this.__wbg_ptr) >>> 0
```

#### 26. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L129-L131` → after: `L129-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L129-L131) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L129-L131)

```diff
-       Brr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.NscO(this.__wbg_ptr, rr) >>> 0
+       o4(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.wDF7(this.__wbg_ptr, ff) >>> 0
```

#### 27. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L133-L135` → after: `L133-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L133-L135) · [Before (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L133-L135)

```diff
-       Nrr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.k33C(this.__wbg_ptr, rr) >>> 0
+       O4(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.yXDi(this.__wbg_ptr, ff) >>> 0
```

#### 28. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L137-L139` → after: `L137-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L137-L139) · [Before (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L137-L139)

```diff
-       Urr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.Te0L(this.__wbg_ptr, rr) >>> 0
+       K4(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.TQ7i(this.__wbg_ptr, ff) >>> 0
```

#### 29. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L141-L143` → after: `L141-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L141-L143) · [Before (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L141-L143)

```diff
-       zrr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.cmDW(this.__wbg_ptr, rr) >>> 0
+       i4(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.HshG(this.__wbg_ptr, ff) >>> 0
```

#### 30. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L146-L147` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L146-L147) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L146-L147)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.MnCz(this.__wbg_ptr, rr) >>> 0
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.wKbf(this.__wbg_ptr, ff) >>> 0
```

#### 31. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L149-L151` → after: `L149-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L149-L151) · [Before (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L149-L151)

```diff
-       prr() {
-         this.__wbg_generation !== vr && Jr("WE");
-         const rr = GW.vgBf(this.__wbg_ptr);
+       q4() {
+         this.__wbg_generation !== Nf && Zf("pD");
+         const ff = ht.c2WE(this.__wbg_ptr);
```

#### 32. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L153)

```diff
-         return GW.fPGc(rr[0], 4 * rr[1], 4), Wr
+         return ht.yXMX(ff[0], 4 * ff[1], 4), tf
```

#### 33. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L156-L157` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L156-L157) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L156-L157)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.G1KN(this.__wbg_ptr, rr, Wr, or, mr, xr, Vr) >>> 0
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.aZFP(this.__wbg_ptr, ff, tf, If, bf, ef, Lf) >>> 0
```

#### 34. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L159-L161` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L159-L161) · [Before (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L159-L161)

```diff
-       Lrr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return 0 !== GW.bEnQ(this.__wbg_ptr, rr)
+       I9(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return 0 !== ht.azHM(this.__wbg_ptr, ff)
```

#### 35. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L164-L165` → after: `L164-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L164-L165) · [Before (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L164-L165)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.qqhJ(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.aDGa(this.__wbg_ptr) >>> 0
```

#### 36. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L168-L169` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L168-L169) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L168-L169)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.c0ie(this.__wbg_ptr, rr, Wr) >>> 0
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.kYxh(this.__wbg_ptr, ff, tf) >>> 0
```

#### 37. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L171-L173` → after: `L171-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L171-L173) · [Before (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L171-L173)

```diff
-       lrr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.a5cx(this.__wbg_ptr, rr) >>> 0
+       J9(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.b2Bu(this.__wbg_ptr, ff) >>> 0
```

#### 38. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L176-L177` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L176-L177) · [Before (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L176-L177)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.lMzr(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.IfK5(this.__wbg_ptr) >>> 0
```

#### 39. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L179-L181` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L179-L181) · [Before (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L179-L181)

```diff
-       Qrr() {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.bV8Q(this.__wbg_ptr) >>> 0
+       K9() {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.IzDC(this.__wbg_ptr) >>> 0
```

#### 40. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L184-L185` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L184-L185) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L184-L185)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.xz9e(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.p3o8(this.__wbg_ptr) >>> 0
```

#### 41. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L187-L189` → after: `L187-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L187-L189) · [Before (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L187-L189)

```diff
-       Frr(rr, Wr, or, mr, xr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.etBc(this.__wbg_ptr, rr, Wr, or, mr, xr) >>> 0
+       G9(ff, tf, If, bf, ef) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.vcSt(this.__wbg_ptr, ff, tf, If, bf, ef) >>> 0
```

#### 42. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L191-L193` → after: `L191-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L191-L193) · [Before (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L191-L193)

```diff
-       arr(rr, Wr, or) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.Z0ih(this.__wbg_ptr, rr, Wr, or) >>> 0
+       Z2(ff, tf, If) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.YMLx(this.__wbg_ptr, ff, tf, If) >>> 0
```

#### 43. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L195-L197` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L195-L197) · [Before (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L195-L197)

```diff
-       Crr(rr, Wr, or, mr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.Fagy(this.__wbg_ptr, rr, Wr, or, mr) >>> 0
+       N7(ff, tf, If, bf) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.EtOB(this.__wbg_ptr, ff, tf, If, bf) >>> 0
```

#### 44. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L199-L201` → after: `L199-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L199-L201) · [Before (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L199-L201)

```diff
-       frr(rr, Wr, or) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.WLNx(this.__wbg_ptr, rr, Wr, or) >>> 0
+       b_(ff, tf, If) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.OlTd(this.__wbg_ptr, ff, tf, If) >>> 0
```

#### 45. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L203-L205` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L203-L205) · [Before (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L203-L205)

```diff
-       wrr(rr, Wr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.aQ6R(this.__wbg_ptr, rr, Wr) >>> 0
+       e_(ff, tf) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.af0y(this.__wbg_ptr, ff, tf) >>> 0
```

#### 46. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L207-L209` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L207-L209) · [Before (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L207-L209)

```diff
-       Orr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.AEgj(this.__wbg_ptr, rr) >>> 0
+       L_(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.YaZs(this.__wbg_ptr, ff) >>> 0
```

#### 47. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L212-L213` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L212-L213) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L212-L213)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.cY3U(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.VVuU(this.__wbg_ptr) >>> 0
```

#### 48. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L215-L217` → after: `L215-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L215-L217) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L215-L217)

```diff
-       krr() {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.Jy9d(this.__wbg_ptr) >>> 0
+       n_() {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.BJp4(this.__wbg_ptr) >>> 0
```

#### 49. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L220-L221` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L220-L221) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L220-L221)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.cmqE(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.g6eV(this.__wbg_ptr) >>> 0
```

#### 50. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L223-L225` → after: `L223-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L223-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L223-L225) · [Before (L223-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L223-L225)

```diff
-       hrr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.c2cN(this.__wbg_ptr, rr) >>> 0
+       E_(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.YTwU(this.__wbg_ptr, ff) >>> 0
```

#### 51. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L227-L229` → after: `L227-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L227-L229) · [Before (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L227-L229)

```diff
-       Grr() {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.aX4j(this.__wbg_ptr) >>> 0
+       o_() {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.DTrs(this.__wbg_ptr) >>> 0
```

#### 52. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L231-L233` → after: `L231-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L231-L233) · [Before (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L231-L233)

```diff
-       trr() {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.IMya(this.__wbg_ptr) >>> 0
+       J_() {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.Ocs2(this.__wbg_ptr) >>> 0
```

#### 53. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L236` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L236) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L236)

```diff
-         const or = GW.GyMP(rr, Wr);
+         const If = ht.cBvM(ff, tf);
```

#### 54. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L239-L241` → after: `L239-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L239-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L239-L241) · [Before (L239-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L239-L241)

```diff
-       Irr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.IWWa(this.__wbg_ptr, rr) >>> 0
+       r_(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.ZYT5(this.__wbg_ptr, ff) >>> 0
```

#### 55. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L244-L245` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L244-L245) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L244-L245)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.xssO(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.ztPp(this.__wbg_ptr) >>> 0
```

#### 56. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L247-L249` → after: `L247-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L247-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L247-L249) · [Before (L247-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L247-L249)

```diff
-       vrr(rr, Wr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.cZl3(this.__wbg_ptr, rr, Wr) >>> 0
+       T_(ff, tf) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.uEZp(this.__wbg_ptr, ff, tf) >>> 0
```

#### 57. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L251-L253` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L251-L253) · [Before (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L251-L253)

```diff
-       Jrr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.lAV2(this.__wbg_ptr, rr) >>> 0
+       l_(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.H2o3(this.__wbg_ptr, ff) >>> 0
```

#### 58. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L255-L257` → after: `L255-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L255-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L255-L257) · [Before (L255-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L255-L257)

```diff
-       qrr(rr, Wr, or, mr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.OEpc(this.__wbg_ptr, rr, Wr, or, mr) >>> 0
+       B_(ff, tf, If, bf) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.u3t4(this.__wbg_ptr, ff, tf, If, bf) >>> 0
```

#### 59. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L259-L261` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L259-L261) · [Before (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L259-L261)

```diff
-       Mrr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.oTiW(this.__wbg_ptr, rr) >>> 0
+       k_(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.YdRW(this.__wbg_ptr, ff) >>> 0
```

#### 60. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L263-L264` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L263-L264) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L263-L264)

```diff
-       Hrr() {
-         this.__wbg_generation !== vr && Jr("WE"), GW.C5m8(this.__wbg_ptr)
+       Q_() {
+         this.__wbg_generation !== Nf && Zf("pD"), ht.Chpe(this.__wbg_ptr)
```

#### 61. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L266-L267` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L266-L267) · [Before (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L266-L267)

```diff
-       urr() {
-         this.__wbg_generation !== vr && Jr("WE"), GW.mYq4(this.__wbg_ptr)
+       Y_() {
+         this.__wbg_generation !== Nf && Zf("pD"), ht.VBU9(this.__wbg_ptr)
```

#### 62. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L270-L271` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L270-L271) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L270-L271)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.WlUD(this.__wbg_ptr, rr, Wr) >>> 0
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.VhAV(this.__wbg_ptr, ff, tf) >>> 0
```

#### 63. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L273-L274` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L273-L274) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L273-L274)

```diff
-       Trr(rr) {
-         this.__wbg_generation !== vr && Jr("WE"), GW.TrTg(this.__wbg_ptr, rr)
+       A_(ff) {
+         this.__wbg_generation !== Nf && Zf("pD"), ht.WOUc(this.__wbg_ptr, ff)
```

#### 64. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L276-L278` → after: `L276-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L276-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L276-L278) · [Before (L276-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L276-L278)

```diff
-       Yrr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.Gg2V(this.__wbg_ptr, rr)
+       S_(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.Cr4y(this.__wbg_ptr, ff)
```

#### 65. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L280-L282` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L280-L282) · [Before (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L280-L282)

```diff
-       srr() {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.OnOk(this.__wbg_ptr) >>> 0
+       j_() {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.XAEf(this.__wbg_ptr) >>> 0
```

#### 66. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L285-L286` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L285-L286) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L285-L286)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.rnJy(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.kfId(this.__wbg_ptr) >>> 0
```

#### 67. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L288-L290` → after: `L288-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L288-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L288-L290) · [Before (L288-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L288-L290)

```diff
-       Prr() {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.aUt6(this.__wbg_ptr) >>> 0
+       P_() {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.c8v0(this.__wbg_ptr) >>> 0
```

#### 68. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L292-L294` → after: `L292-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L292-L294) · [Before (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L292-L294)

```diff
-       Vrr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.jxdZ(this.__wbg_ptr, rr) >>> 0
+       JH(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.CAm0(this.__wbg_ptr, ff) >>> 0
```

#### 69. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L296-L298` → after: `L296-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L296-L298) · [Before (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L296-L298)

```diff
-       jrr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.jrnr(this.__wbg_ptr, rr) >>> 0
+       y_(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.tPO1(this.__wbg_ptr, ff) >>> 0
```

#### 70. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L300-L302` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L300-L302) · [Before (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L300-L302)

```diff
-       rWr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.Cn0O(this.__wbg_ptr, rr) >>> 0
+       m_(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.dGan(this.__wbg_ptr, ff) >>> 0
```

#### 71. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L304-L306` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L304-L306) · [Before (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L304-L306)

```diff
-       WWr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.yKUm(this.__wbg_ptr, rr) >>> 0
+       v_(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.kZry(this.__wbg_ptr, ff) >>> 0
```

#### 72. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L309-L310` → after: `L309-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L309-L310) · [Before (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L309-L310)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.f7JM(this.__wbg_ptr, rr, Wr, or) >>> 0
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.SAH6(this.__wbg_ptr, ff, tf, If) >>> 0
```

#### 73. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L312-L314` → after: `L312-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L312-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L312-L314) · [Before (L312-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L312-L314)

```diff
-       oWr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.xqpb(this.__wbg_ptr, rr) >>> 0
+       N_(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.dDRZ(this.__wbg_ptr, ff) >>> 0
```

#### 74. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L316-L318` → after: `L316-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L316-L318) · [Before (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L316-L318)

```diff
-       mWr() {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.ZzfH(this.__wbg_ptr) >>> 0
+       x_() {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.egps(this.__wbg_ptr) >>> 0
```

#### 75. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L320-L322` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L320-L322) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L320-L322)

```diff
-       xWr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.HTL3(this.__wbg_ptr, rr) >>> 0
+       i_(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.jO6j(this.__wbg_ptr, ff) >>> 0
```

#### 76. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L324-L325` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L324-L325) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L324-L325)

```diff
-       ZWr(rr) {
-         this.__wbg_generation !== vr && Jr("WE"), GW.TZVK(this.__wbg_ptr, rr)
+       M_(ff) {
+         this.__wbg_generation !== Nf && Zf("pD"), ht.PokA(this.__wbg_ptr, ff)
```

#### 77. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L327-L329` → after: `L327-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L327-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L327-L329) · [Before (L327-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L327-L329)

```diff
-       dWr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return 0 !== GW.gHA5(this.__wbg_ptr, Tr(rr))
+       p_(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return 0 !== ht.q1E7(this.__wbg_ptr, qf(ff))
```

#### 78. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L332-L333` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L332-L333) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L332-L333)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.wdtp(this.__wbg_ptr, rr, Wr, or, mr) >>> 0
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.YUF1(this.__wbg_ptr, ff, tf, If, bf) >>> 0
```

#### 79. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L336-L337` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L336-L337) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L336-L337)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         const mr = AW(rr, GW.RtB7, GW.Scib),
+         this.__wbg_generation !== Nf && Zf("pD");
+         const bf = At(ff, ht.zthl, ht.nlTR),
```

#### 80. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L339) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L339)

```diff
-           Vr = QW(Wr, GW.RtB7),
+           Lf = lt(tf, ht.zthl),
```

#### 81. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L341)

```diff
-           dr = aW(or, GW.RtB7),
+           Ef = Qt(If, ht.zthl),
```

#### 82. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L343) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L343)

```diff
-         return 0 !== GW.aX5A(this.__wbg_ptr, mr, xr, Vr, Zr, dr, Rr)
+         return 0 !== ht.xjeP(this.__wbg_ptr, bf, ef, Lf, nf, Ef, af)
```

#### 83. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L345-L346` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L345-L346) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L345-L346)

```diff
-       RWr(rr) {
-         this.__wbg_generation !== vr && Jr("WE"), GW.fDMi(this.__wbg_ptr, rr)
+       F_(ff) {
+         this.__wbg_generation !== Nf && Zf("pD"), ht.iDNx(this.__wbg_ptr, ff)
```

#### 84. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L348-L350` → after: `L348-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L348-L350) · [Before (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L348-L350)

```diff
-       gWr(rr, Wr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return 0 !== GW.YCGo(this.__wbg_ptr, rr, Wr)
+       I3(ff, tf) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return 0 !== ht.NDM2(this.__wbg_ptr, ff, tf)
```

#### 85. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L352-L354` → after: `L352-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L352-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L352-L354) · [Before (L352-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L352-L354)

```diff
-       XWr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.xkGt(this.__wbg_ptr, rr) >>> 0
+       K3(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.zCAz(this.__wbg_ptr, ff) >>> 0
```

#### 86. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L357` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L357) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L357)

```diff
-         this.__wbg_generation !== vr && Jr("WE"), GW.i1XT(this.__wbg_ptr, rr, Wr)
+         this.__wbg_generation !== Nf && Zf("pD"), ht.Xg0D(this.__wbg_ptr, ff, tf)
```

#### 87. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L359-L360` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L359-L360) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L359-L360)

```diff
-       Krr(rr) {
-         this.__wbg_generation !== vr && Jr("WE"), GW.AFsb(this.__wbg_ptr, Tr(rr))
+       H0(ff) {
+         this.__wbg_generation !== Nf && Zf("pD"), ht.uhw5(this.__wbg_ptr, qf(ff))
```

#### 88. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L362-L363` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L362-L363) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L362-L363)

```diff
-       nWr(rr) {
-         this.__wbg_generation !== vr && Jr("WE"), GW.L4XW(this.__wbg_ptr, rr)
+       I6(ff) {
+         this.__wbg_generation !== Nf && Zf("pD"), ht.DGnA(this.__wbg_ptr, ff)
```

#### 89. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L365-L367` → after: `L365-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L365-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L365-L367) · [Before (L365-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L365-L367)

```diff
-       SWr(rr, Wr, or) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.VAwf(this.__wbg_ptr, rr, Wr, or) >>> 0
+       u6(ff, tf, If) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.BdTO(this.__wbg_ptr, ff, tf, If) >>> 0
```

#### 90. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L369-L371` → after: `L369-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L369-L371) · [Before (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L369-L371)

```diff
-       EWr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.ijCN(this.__wbg_ptr, rr) >>> 0
+       w6(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.hwHh(this.__wbg_ptr, ff) >>> 0
```

#### 91. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L373-L374` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L373-L374) · [Before (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L373-L374)

```diff
-       BWr(rr) {
-         this.__wbg_generation !== vr && Jr("WE"), GW.ZLWE(this.__wbg_ptr, rr)
+       H6(ff) {
+         this.__wbg_generation !== Nf && Zf("pD"), ht.xSCD(this.__wbg_ptr, ff)
```

#### 92. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L377) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L377)

```diff
-         this.__wbg_generation !== vr && Jr("WE"), GW.iwJu(this.__wbg_ptr, rr)
+         this.__wbg_generation !== Nf && Zf("pD"), ht.ijpp(this.__wbg_ptr, ff)
```

#### 93. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L379-L380` → after: `L379-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L379-L380) · [Before (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L379-L380)

```diff
-       NWr(rr) {
-         this.__wbg_generation !== vr && Jr("WE"), Yr(rr, Zr), rr.__wbg_generation !== vr && Jr("Renderer");
+       o5(ff) {
+         this.__wbg_generation !== Nf && Zf("pD"), gf(ff, nf), ff.__wbg_generation !== Nf && Zf("Renderer");
```

#### 94. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L382` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L382) · [Before (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L382)

```diff
-         GW.Mc4S(this.__wbg_ptr, Wr)
+         ht.Eg83(this.__wbg_ptr, tf)
```

#### 95. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L384-L386` → after: `L384-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L384-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L384-L386) · [Before (L384-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L384-L386)

```diff
-       UWr(rr, Wr, or, mr, xr, Vr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         var Zr = KW(rr) ? 0 : lW(rr, GW.RtB7),
+       B5(ff, tf, If, bf, ef, Lf) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         var nf = Ot(ff) ? 0 : Kt(ff, ht.zthl),
```

#### 96. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L388) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L388)

```diff
-         const Rr = FW(Wr, GW.RtB7),
+         const af = Bt(tf, ht.zthl),
```

#### 97. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L390` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L390) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L390)

```diff
-           Xr = CW(or, GW.RtB7),
+           sf = Yt(If, ht.zthl),
```

#### 98. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L392` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L392) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L392)

```diff
-           Sr = QW(mr, GW.RtB7),
+           zf = lt(bf, ht.zthl),
```

#### 99. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L394` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L394) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L394)

```diff
-         return 0 !== GW.g4UW(this.__wbg_ptr, Zr, dr, Rr, gr, Xr, nr, Sr, Er, xr, Vr)
+         return 0 !== ht.S5c5(this.__wbg_ptr, nf, Ef, af, df, sf, Df, zf, uf, ef, Lf)
```

#### 100. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L396-L398` → after: `L396-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L396-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L396-L398) · [Before (L396-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L396-L398)

```diff
-       zWr(rr, Wr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return 0 !== GW.qe68(this.__wbg_ptr, rr, Wr)
+       Y5(ff, tf) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return 0 !== ht.fvAf(this.__wbg_ptr, ff, tf)
```

#### 101. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L400-L402` → after: `L400-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L400-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L400-L402) · [Before (L400-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L400-L402)

```diff
-       DWr(rr, Wr, or, mr, xr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         var Vr = KW(xr) ? 0 : FW(xr, GW.RtB7),
+       E1(ff, tf, If, bf, ef) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         var Lf = Ot(ef) ? 0 : Bt(ef, ht.zthl),
```

#### 102. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L404` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L404) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L404)

```diff
-         GW.Cnoq(this.__wbg_ptr, rr, Wr, or, mr, Vr, Zr)
+         ht.F8pU(this.__wbg_ptr, ff, tf, If, bf, Lf, nf)
```

#### 103. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L406-L408` → after: `L406-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L406-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L406-L408) · [Before (L406-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L406-L408)

```diff
-       pWr(rr, Wr, or, mr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         const xr = CW(rr, GW.RtB7),
+       K8(ff, tf, If, bf) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         const ef = Yt(ff, ht.zthl),
```

#### 104. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L410` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L410) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L410)

```diff
-           Zr = QW(Wr, GW.RtB7),
+           nf = lt(tf, ht.zthl),
```

#### 105. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L412` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L412) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L412)

```diff
-           Rr = CW(or, GW.RtB7),
+           af = Yt(If, ht.zthl),
```

#### 106. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L414` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L414) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L414)

```diff
-         return 0 !== GW.XoQy(this.__wbg_ptr, xr, Vr, Zr, dr, Rr, gr, KW(mr) ? 0 : Tr(mr))
+         return 0 !== ht.b4lx(this.__wbg_ptr, ef, Lf, nf, Ef, af, df, Ot(bf) ? 0 : qf(bf))
```

#### 107. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L416-L418` → after: `L416-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L416-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L416-L418) · [Before (L416-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L416-L418)

```diff
-       KWr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         const Wr = AW(rr, GW.RtB7, GW.Scib),
+       W8(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         const tf = At(ff, ht.zthl, ht.nlTR),
```

#### 108. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L420` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L420) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L420)

```diff
-         return 0 !== GW.awPV(this.__wbg_ptr, Wr, or)
+         return 0 !== ht.uBQ5(this.__wbg_ptr, tf, If)
```

#### 109. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L422-L424` → after: `L422-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L422-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L422-L424) · [Before (L422-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L422-L424)

```diff
-       LWr(rr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.gU5c(this.__wbg_ptr, rr) >>> 0
+       tff(ff) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.p9TT(this.__wbg_ptr, ff) >>> 0
```

#### 110. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L427-L428` → after: `L427-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L427-L428) · [Before (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L427-L428)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.Stk7(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.lrn1(this.__wbg_ptr) >>> 0
```

#### 111. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L430-L432` → after: `L430-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L430-L432) · [Before (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L430-L432)

```diff
-       lWr() {
-         this.__wbg_generation !== vr && Jr("WE");
-         const rr = GW.B2Oa(this.__wbg_ptr);
+       Iff() {
+         this.__wbg_generation !== Nf && Zf("pD");
+         const ff = ht.bbTK(this.__wbg_ptr);
```

#### 112. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L434` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L434) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L434)

```diff
-         return GW.fPGc(rr[0], 4 * rr[1], 4), Wr
+         return ht.yXMX(ff[0], 4 * ff[1], 4), tf
```

#### 113. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L436-L438` → after: `L436-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L436-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L436-L438) · [Before (L436-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L436-L438)

```diff
-       QWr() {
-         this.__wbg_generation !== vr && Jr("WE");
-         const rr = GW.z0QO(this.__wbg_ptr);
+       Lff() {
+         this.__wbg_generation !== Nf && Zf("pD");
+         const ff = ht.lcrG(this.__wbg_ptr);
```

#### 114. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L442-L443` → after: `L442-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L442-L443) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L442-L443)

```diff
-         this.__wbg_generation !== vr && Jr("WE");
-         const Wr = GW.I54b(this.__wbg_ptr, rr);
+         this.__wbg_generation !== Nf && Zf("pD");
+         const tf = ht.nOPB(this.__wbg_ptr, ff);
```

#### 115. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L445` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L445) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L445)

```diff
-         return GW.fPGc(Wr[0], 8 * Wr[1], 8), or
+         return ht.yXMX(tf[0], 8 * tf[1], 8), If
```

#### 116. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L447-L449` → after: `L447-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L447-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L447-L449) · [Before (L447-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L447-L449)

```diff
-       FWr() {
-         this.__wbg_generation !== vr && Jr("WE");
-         const rr = GW.jiWe(this.__wbg_ptr);
+       nff() {
+         this.__wbg_generation !== Nf && Zf("pD");
+         const ff = ht.jPd4(this.__wbg_ptr);
```

#### 117. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L451` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L451) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L451)

```diff
-         return GW.fPGc(rr[0], 4 * rr[1], 4), Wr
+         return ht.yXMX(ff[0], 4 * ff[1], 4), tf
```

#### 118. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L453-L455` → after: `L453-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L453-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L453-L455) · [Before (L453-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L453-L455)

```diff
-       aWr(rr, Wr, or, mr, xr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.Hpuu(this.__wbg_ptr, rr, Wr, or, mr, xr) >>> 0
+       Eff(ff, tf, If, bf, ef) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.sTvp(this.__wbg_ptr, ff, tf, If, bf, ef) >>> 0
```

#### 119. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L457-L459` → after: `L457-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L457-L459) · [Before (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L457-L459)

```diff
-       CWr() {
-         this.__wbg_generation !== vr && Jr("WE");
-         const rr = GW.ERJN(this.__wbg_ptr);
+       aff() {
+         this.__wbg_generation !== Nf && Zf("pD");
+         const ff = ht.QHSD(this.__wbg_ptr);
```

#### 120. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L461` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L461) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L461)

```diff
-         return GW.fPGc(rr[0], 4 * rr[1], 4), Wr
+         return ht.yXMX(ff[0], 4 * ff[1], 4), tf
```

#### 121. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L463-L465` → after: `L463-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L463-L465) · [Before (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L463-L465)

```diff
-       Drr(rr, Wr) {
-         this.__wbg_generation !== vr && Jr("WE");
-         const or = QW(rr, GW.RtB7),
+       W4(ff, tf) {
+         this.__wbg_generation !== Nf && Zf("pD");
+         const If = lt(ff, ht.zthl),
```

#### 122. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L467` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L467) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L467)

```diff
-         GW.jMdN(this.__wbg_ptr, or, mr, Wr)
+         ht.CPcI(this.__wbg_ptr, If, bf, tf)
```

#### 123. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L469-L471` → after: `L469-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L469-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L469-L471) · [Before (L469-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L469-L471)

```diff
-       AWr() {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.fE2T(this.__wbg_ptr) >>> 0
+       cff() {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.yJau(this.__wbg_ptr) >>> 0
```

#### 124. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L473-L475` → after: `L473-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L473-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L473-L475) · [Before (L473-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L473-L475)

```diff
-       fWr() {
-         this.__wbg_generation !== vr && Jr("WE");
-         return GW.hMlR(this.__wbg_ptr) >>> 0
+       sff() {
+         this.__wbg_generation !== Nf && Zf("pD");
+         return ht.qFtn(this.__wbg_ptr) >>> 0
```

#### 125. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L481)

```diff
-         this.__wbg_generation !== vr && Jr("b_");
+         this.__wbg_generation !== Nf && Zf("Ip");
```

#### 126. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L488` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L488) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L488)

```diff
-         GW.llX9(rr, 0)
+         ht.Hn9M(ff, 0)
```

#### 127. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L491-L492` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L491-L492) · [Before (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L491-L492)

```diff
-         this.__wbg_generation !== vr && Jr("b_"), Yr(rr, xr), rr.__wbg_generation !== vr && Jr("WE");
-         return 0 !== GW.y3h6(this.__wbg_ptr, rr.__wbg_ptr)
+         this.__wbg_generation !== Nf && Zf("Ip"), gf(ff, ef), ff.__wbg_generation !== Nf && Zf("pD");
+         return 0 !== ht.IT6Z(this.__wbg_ptr, ff.__wbg_ptr)
```

#### 128. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L495-L496` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L495-L496) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L495-L496)

```diff
-         this.__wbg_generation !== vr && Jr("b_");
-         return 0 !== GW.cSyN(this.__wbg_ptr)
+         this.__wbg_generation !== Nf && Zf("Ip");
+         return 0 !== ht.fvY7(this.__wbg_ptr)
```

#### 129. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L499-L500` → after: `L499-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L499-L500) · [Before (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L499-L500)

```diff
-         this.__wbg_generation !== vr && Jr("b_");
-         const Wr = GW.xGt1(this.__wbg_ptr, rr);
+         this.__wbg_generation !== Nf && Zf("Ip");
+         const tf = ht.gFN0(this.__wbg_ptr, ff);
```

#### 130. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L502) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L502)

```diff
-         return GW.fPGc(Wr[0], 1 * Wr[1], 1), or
+         return ht.yXMX(tf[0], 1 * tf[1], 1), If
```

#### 131. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L505)

```diff
-         this.__wbg_generation !== vr && Jr("b_"), GW.YVBO(this.__wbg_ptr)
+         this.__wbg_generation !== Nf && Zf("Ip"), ht.ZR5u(this.__wbg_ptr)
```

#### 132. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L507-L509` → after: `L507-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L507-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L507-L509) · [Before (L507-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L507-L509)

```diff
-       wWr() {
-         this.__wbg_generation !== vr && Jr("b_");
-         return GW.p0Mt(this.__wbg_ptr) >>> 0
+       Dff() {
+         this.__wbg_generation !== Nf && Zf("Ip");
+         return ht.T7Nk(this.__wbg_ptr) >>> 0
```

#### 133. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L511-L513` → after: `L511-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L511-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L511-L513) · [Before (L511-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L511-L513)

```diff
-       OWr() {
-         this.__wbg_generation !== vr && Jr("b_");
-         return GW.LCcX(this.__wbg_ptr) >>> 0
+       uff() {
+         this.__wbg_generation !== Nf && Zf("Ip");
+         return ht.UBsl(this.__wbg_ptr) >>> 0
```

#### 134. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L516-L517` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L516-L517) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L516-L517)

```diff
-         this.__wbg_generation !== vr && Jr("b_");
-         return GW.Wb2c(this.__wbg_ptr, rr) >>> 0
+         this.__wbg_generation !== Nf && Zf("Ip");
+         return ht.y643(this.__wbg_ptr, ff) >>> 0
```

#### 135. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L519-L521` → after: `L519-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L519-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L519-L521) · [Before (L519-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L519-L521)

```diff
-       cWr(rr, Wr, or, mr) {
-         this.__wbg_generation !== vr && Jr("b_");
-         const xr = FW(mr, GW.RtB7),
+       Cff(ff, tf, If, bf) {
+         this.__wbg_generation !== Nf && Zf("Ip");
+         const ef = Bt(bf, ht.zthl),
```

#### 136. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L523` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L523) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L523)

```diff
-         return GW.d2NI(this.__wbg_ptr, rr, Wr, or, xr, Vr)
+         return ht.pACu(this.__wbg_ptr, ff, tf, If, ef, Lf)
```

#### 137. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L525-L527` → after: `L525-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L525-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L525-L527) · [Before (L525-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L525-L527)

```diff
-       bWr() {
-         this.__wbg_generation !== vr && Jr("b_");
-         return 0 !== GW.Xwcy(this.__wbg_ptr)
+       wff() {
+         this.__wbg_generation !== Nf && Zf("Ip");
+         return 0 !== ht.excB(this.__wbg_ptr)
```

#### 138. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L529-L531` → after: `L529-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L529-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L529-L531) · [Before (L529-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L529-L531)

```diff
-       GWr(rr, Wr) {
-         this.__wbg_generation !== vr && Jr("b_");
-         const or = FW(Wr, GW.RtB7),
+       Uff(ff, tf) {
+         this.__wbg_generation !== Nf && Zf("Ip");
+         const If = Bt(tf, ht.zthl),
```

#### 139. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L533` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L533) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L533)

```diff
-         GW.GltV(this.__wbg_ptr, rr, or, mr)
+         ht.ZP0A(this.__wbg_ptr, ff, If, bf)
```

#### 140. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L536` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L536) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L536)

```diff
-         const rr = GW.EidI();
+         const ff = ht.uzTY();
```

#### 141. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L540-L541` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L540-L541) · [Before (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L540-L541)

```diff
-         this.__wbg_generation !== vr && Jr("b_");
-         return 0 !== GW.Kexe(this.__wbg_ptr, rr, Wr, or, mr)
+         this.__wbg_generation !== Nf && Zf("Ip");
+         return 0 !== ht.xGU6(this.__wbg_ptr, ff, tf, If, bf)
```

#### 142. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L544-L545` → after: `L544-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L544-L545) · [Before (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L544-L545)

```diff
-         this.__wbg_generation !== vr && Jr("b_");
-         const Wr = GW.cxdN(this.__wbg_ptr, rr);
+         this.__wbg_generation !== Nf && Zf("Ip");
+         const tf = ht.xyyM(this.__wbg_ptr, ff);
```

#### 143. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L547` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L547) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L547)

```diff
-         return GW.fPGc(Wr[0], 8 * Wr[1], 8), or
+         return ht.yXMX(tf[0], 8 * tf[1], 8), If
```

#### 144. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L549-L551` → after: `L549-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L549-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L549-L551) · [Before (L549-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L549-L551)

```diff
-       hWr() {
-         this.__wbg_generation !== vr && Jr("b_");
-         const rr = GW.TbDO(this.__wbg_ptr);
+       Xff() {
+         this.__wbg_generation !== Nf && Zf("Ip");
+         const ff = ht.hlub(this.__wbg_ptr);
```

#### 145. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L553) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L553)

```diff
-         return GW.fPGc(rr[0], 4 * rr[1], 4), Wr
+         return ht.yXMX(ff[0], 4 * ff[1], 4), tf
```

#### 146. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L556-L557` → after: `L556-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L556-L557) · [Before (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L556-L557)

```diff
-         this.__wbg_generation !== vr && Jr("b_");
-         return GW.TUnO(this.__wbg_ptr, rr) >>> 0
+         this.__wbg_generation !== Nf && Zf("Ip");
+         return ht.VhOU(this.__wbg_ptr, ff) >>> 0
```

#### 147. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L560` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L560) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L560)

```diff
-         this.__wbg_generation !== vr && Jr("b_"), GW.tpOh(this.__wbg_ptr, rr, Wr, or)
+         this.__wbg_generation !== Nf && Zf("Ip"), ht.jtN5(this.__wbg_ptr, ff, tf, If)
```

#### 148. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L562-L564` → after: `L562-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L562-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L562-L564) · [Before (L562-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L562-L564)

```diff
-       tWr(rr) {
-         this.__wbg_generation !== vr && Jr("b_");
-         const Wr = FW(rr, GW.RtB7),
+       Jff(ff) {
+         this.__wbg_generation !== Nf && Zf("Ip");
+         const tf = Bt(ff, ht.zthl),
```

#### 149. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L566)

```diff
-         return 0 !== GW.DNbU(this.__wbg_ptr, Wr, or)
+         return 0 !== ht.Om9z(this.__wbg_ptr, tf, If)
```

#### 150. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L568-L570` → after: `L568-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L568-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L568-L570) · [Before (L568-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L568-L570)

```diff
-       eWr(rr, Wr, or, mr, xr, Vr) {
-         this.__wbg_generation !== vr && Jr("b_");
-         const Zr = aW(or, GW.RtB7),
+       rff(ff, tf, If, bf, ef, Lf) {
+         this.__wbg_generation !== Nf && Zf("Ip");
+         const nf = Qt(If, ht.zthl),
```

#### 151. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L572` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L572) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L572)

```diff
-           Rr = AW(mr, GW.RtB7, GW.Scib),
+           af = At(bf, ht.zthl, ht.nlTR),
```

#### 152. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L574` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L574) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L574)

```diff
-           Xr = AW(xr, GW.RtB7, GW.Scib),
+           sf = At(ef, ht.zthl, ht.nlTR),
```

#### 153. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L576` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L576) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L576)

```diff
-           Sr = aW(Vr, GW.RtB7),
+           zf = Qt(Lf, ht.zthl),
```

#### 154. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L578)

```diff
-         GW.TqtE(this.__wbg_ptr, rr, Wr, Zr, dr, Rr, gr, Xr, nr, Sr, Er)
+         ht.yu3V(this.__wbg_ptr, ff, tf, nf, Ef, af, df, sf, Df, zf, uf)
```

#### 155. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L580-L582` → after: `L580-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L580-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L580-L582) · [Before (L580-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L580-L582)

```diff
-       vWr(rr, Wr, or, mr, xr) {
-         this.__wbg_generation !== vr && Jr("b_");
-         const Vr = AW(Wr, GW.RtB7, GW.Scib),
+       kff(ff, tf, If, bf, ef) {
+         this.__wbg_generation !== Nf && Zf("Ip");
+         const Lf = At(tf, ht.zthl, ht.nlTR),
```

#### 156. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L584` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L584) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L584)

```diff
-         return GW.i7JI(this.__wbg_ptr, rr, Vr, Zr, or, mr, xr) >>> 0
+         return ht.quTf(this.__wbg_ptr, ff, Lf, nf, If, bf, ef) >>> 0
```

#### 157. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L586-L587` → after: `L586-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L586-L587) · [Before (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L586-L587)

```diff
-       MWr(rr) {
-         this.__wbg_generation !== vr && Jr("b_"), GW.xSp3(this.__wbg_ptr, rr)
+       Kff(ff) {
+         this.__wbg_generation !== Nf && Zf("Ip"), ht.Z1M3(this.__wbg_ptr, ff)
```

#### 158. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L589-L591` → after: `L589-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L589-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L589-L591) · [Before (L589-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L589-L591)

```diff
-       qWr(rr, Wr, or, mr, xr) {
-         this.__wbg_generation !== vr && Jr("b_");
-         const Vr = AW(or, GW.RtB7, GW.Scib),
+       Qff(ff, tf, If, bf, ef) {
+         this.__wbg_generation !== Nf && Zf("Ip");
+         const Lf = At(If, ht.zthl, ht.nlTR),
```

#### 159. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L593)

```diff
-         return GW.mZpx(this.__wbg_ptr, rr, Wr, Vr, Zr, mr, xr) >>> 0
+         return ht.U1AN(this.__wbg_ptr, ff, tf, Lf, nf, bf, ef) >>> 0
```

#### 160. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L595-L597` → after: `L595-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L595-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L595-L597) · [Before (L595-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L595-L597)

```diff
-       HWr(rr, Wr, or, mr) {
-         this.__wbg_generation !== vr && Jr("b_");
-         const xr = AW(Wr, GW.RtB7, GW.Scib),
+       Yff(ff, tf, If, bf) {
+         this.__wbg_generation !== Nf && Zf("Ip");
+         const ef = At(tf, ht.zthl, ht.nlTR),
```

#### 161. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L599) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L599)

```diff
-           Zr = AW(or, GW.RtB7, GW.Scib),
+           nf = At(If, ht.zthl, ht.nlTR),
```

#### 162. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L601)

```diff
-           Rr = AW(mr, GW.RtB7, GW.Scib),
+           af = At(bf, ht.zthl, ht.nlTR),
```

#### 163. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L603)

```diff
-         GW.Bzeb(this.__wbg_ptr, rr, xr, Vr, Zr, dr, Rr, gr)
+         ht.jqFU(this.__wbg_ptr, ff, ef, Lf, nf, Ef, af, df)
```

#### 164. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L605-L606` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L605-L606) · [Before (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L605-L606)

```diff
-       uWr(rr, Wr, or, mr) {
-         this.__wbg_generation !== vr && Jr("b_"), GW.avNb(this.__wbg_ptr, rr, Wr, or, mr)
+       Aff(ff, tf, If, bf) {
+         this.__wbg_generation !== Nf && Zf("Ip"), ht.S5DK(this.__wbg_ptr, ff, tf, If, bf)
```

#### 165. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L608-L610` → after: `L608-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L608-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L608-L610) · [Before (L608-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L608-L610)

```diff
-       TWr(rr, Wr, or, mr, xr) {
-         this.__wbg_generation !== vr && Jr("b_");
-         const Vr = AW(or, GW.RtB7, GW.Scib),
+       Sff(ff, tf, If, bf, ef) {
+         this.__wbg_generation !== Nf && Zf("Ip");
+         const Lf = At(If, ht.zthl, ht.nlTR),
```

#### 166. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L612` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L612) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L612)

```diff
-           dr = AW(mr, GW.RtB7, GW.Scib),
+           Ef = At(bf, ht.zthl, ht.nlTR),
```

#### 167. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L614) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L614)

```diff
-         return GW.RbSB(this.__wbg_ptr, rr, Wr, Vr, Zr, dr, Rr, xr) >>> 0
+         return ht.Hj0S(this.__wbg_ptr, ff, tf, Lf, nf, Ef, af, ef) >>> 0
```

#### 168. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L616-L618` → after: `L616-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L616-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L616-L618) · [Before (L616-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L616-L618)

```diff
-       IWr(rr, Wr, or, mr) {
-         this.__wbg_generation !== vr && Jr("b_");
-         const xr = AW(Wr, GW.RtB7, GW.Scib),
+       Tff(ff, tf, If, bf) {
+         this.__wbg_generation !== Nf && Zf("Ip");
+         const ef = At(tf, ht.zthl, ht.nlTR),
```

#### 169. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L620` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L620) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L620)

```diff
-           Zr = QW(or, GW.RtB7),
+           nf = lt(If, ht.zthl),
```

#### 170. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L622` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L622) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L622)

```diff
-         return GW.Y6HS(this.__wbg_ptr, rr, xr, Vr, Zr, dr, mr) >>> 0
+         return ht.nSJe(this.__wbg_ptr, ff, ef, Lf, nf, Ef, bf) >>> 0
```

#### 171. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L624-L625` → after: `L624-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L624-L625) · [Before (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L624-L625)

```diff
-       NWr(rr) {
-         this.__wbg_generation !== vr && Jr("b_"), Yr(rr, Zr), rr.__wbg_generation !== vr && Jr("Renderer");
+       o5(ff) {
+         this.__wbg_generation !== Nf && Zf("Ip"), gf(ff, nf), ff.__wbg_generation !== Nf && Zf("Renderer");
```

#### 172. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L627` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L627) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L627)

```diff
-         return 0 !== GW.mRFF(this.__wbg_ptr, Wr)
+         return 0 !== ht.o8nP(this.__wbg_ptr, tf)
```

#### 173. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L629-L631` → after: `L629-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L629-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L629-L631) · [Before (L629-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L629-L631)

```diff
-       UWr(rr, Wr, or, mr, xr) {
-         this.__wbg_generation !== vr && Jr("b_");
-         var Vr = KW(rr) ? 0 : lW(rr, GW.RtB7),
+       B5(ff, tf, If, bf, ef) {
+         this.__wbg_generation !== Nf && Zf("Ip");
+         var Lf = Ot(ff) ? 0 : Kt(ff, ht.zthl),
```

#### 174. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L633` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L633) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L633)

```diff
-         const dr = FW(Wr, GW.RtB7),
+         const Ef = Bt(tf, ht.zthl),
```

#### 175. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L635) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L635)

```diff
-           gr = CW(or, GW.RtB7),
+           df = Yt(If, ht.zthl),
```

#### 176. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L637` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L637) · [Before (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L637)

```diff
-           nr = QW(mr, GW.RtB7),
+           Df = lt(bf, ht.zthl),
```

#### 177. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L639` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L639) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L639)

```diff
-         return 0 !== GW.H16j(this.__wbg_ptr, Vr, Zr, dr, Rr, gr, Xr, nr, Sr, xr)
+         return 0 !== ht.IgFO(this.__wbg_ptr, Lf, nf, Ef, af, df, sf, Df, zf, ef)
```

#### 178. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L641-L643` → after: `L641-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L641-L643) · [Before (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L641-L643)

```diff
-       zWr(rr, Wr) {
-         this.__wbg_generation !== vr && Jr("b_");
-         return 0 !== GW.LDPF(this.__wbg_ptr, rr, Wr)
+       Y5(ff, tf) {
+         this.__wbg_generation !== Nf && Zf("Ip");
+         return 0 !== ht.RrwA(this.__wbg_ptr, ff, tf)
```

#### 179. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L645-L647` → after: `L645-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L645-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L645-L647) · [Before (L645-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L645-L647)

```diff
-       YWr() {
-         this.__wbg_generation !== vr && Jr("b_");
-         const rr = GW.utdX(this.__wbg_ptr);
+       Vff() {
+         this.__wbg_generation !== Nf && Zf("Ip");
+         const ff = ht.SZWy(this.__wbg_ptr);
```

#### 180. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L649` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L649) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L649)

```diff
-         return GW.fPGc(rr[0], 4 * rr[1], 4), Wr
+         return ht.yXMX(ff[0], 4 * ff[1], 4), tf
```

#### 181. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L651-L653` → after: `L651-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L651-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L651-L653) · [Before (L651-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L651-L653)

```diff
-       sWr(rr) {
-         this.__wbg_generation !== vr && Jr("b_");
-         const Wr = GW.HBHp(this.__wbg_ptr, rr);
+       jff(ff) {
+         this.__wbg_generation !== Nf && Zf("Ip");
+         const tf = ht.uiSt(this.__wbg_ptr, ff);
```

#### 182. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L655` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L655) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L655)

```diff
-         return GW.fPGc(Wr[0], 1 * Wr[1], 1), or
+         return ht.yXMX(tf[0], 1 * tf[1], 1), If
```

#### 183. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L657-L659` → after: `L657-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L657-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L657-L659) · [Before (L657-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L657-L659)

```diff
-       yWr(rr) {
-         this.__wbg_generation !== vr && Jr("b_");
-         const Wr = GW.UUQX(this.__wbg_ptr, rr);
+       Rff(ff) {
+         this.__wbg_generation !== Nf && Zf("Ip");
+         const tf = ht.A3a7(this.__wbg_ptr, ff);
```

#### 184. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L661) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L661)

```diff
-         return GW.fPGc(Wr[0], 4 * Wr[1], 4), or
+         return ht.yXMX(tf[0], 4 * tf[1], 4), If
```

#### 185. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L678)

```diff
-         GW.apeh(rr, 0)
+         ht.j7S7(ff, 0)
```

#### 186. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L683` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L683) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L683)

```diff
-       const or = AW(rr, GW.RtB7, GW.Scib),
+       const If = At(ff, ht.zthl, ht.nlTR),
```

#### 187. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L685` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L685) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L685)

```diff
-         xr = GW.FglH(or, mr, Wr);
+         ef = ht.t9H7(If, bf, tf);
```

#### 188. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L690)

```diff
-       GW.Npx1()
+       ht.tgnr()
```

#### 189. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L694)

```diff
-       return GW.KIu0(rr)
+       return ht.HM4i(ff)
```

#### 190. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L698` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L698) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L698)

```diff
-       return GW.QGK3()
+       return ht.iNXI()
```

#### 191. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L702) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L702)

```diff
-       return GW.eR7N() >>> 0
+       return ht.iCvT() >>> 0
```

#### 192. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L706` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L706) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L706)

```diff
-       return 0 !== GW.X9PJ(rr)
+       return 0 !== ht.If0r(ff)
```

#### 193. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L710)

```diff
-       return 0 !== GW.aJ3D(rr)
+       return 0 !== ht.Smxd(ff)
```

#### 194. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L714` → after: `L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L714) · [Before (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L714)

```diff
-       GW.P3bh(rr)
+       ht.dp83(ff)
```

#### 195. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L717-L718` → after: `L717-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L717-L718) · [Before (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L717-L718)

```diff
-     function Nr() {
-       return GW.T1JM() >>> 0
+     function of() {
+       return ht.PwmD() >>> 0
```

#### 196. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L722` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L722) · [Before (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L722)

```diff
-       return GW.lbtS() >>> 0
+       return ht.vFTp() >>> 0
```

#### 197. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L726) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L726)

```diff
-       return 0 !== GW.plNP()
+       return 0 !== ht.NBmr()
```

#### 198. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L730` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L730) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L730)

```diff
-       GW.nFaT(KW(rr) ? 0 : Tr(rr))
+       ht.QBI0(Ot(ff) ? 0 : qf(ff))
```

#### 199. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L733-L734` → after: `L733-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L733-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L733-L734) · [Before (L733-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L733-L734)

```diff
-     function pr(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr, Sr, Er, Br, Nr, Ur, zr) {
-       return fW(GW.goFw(Tr(rr), Wr, Tr(or), mr, xr, Vr, Zr, KW(dr) ? 16777215 : dr ? 1 : 0, Rr, KW(gr) ? Number.MAX_SAFE_INTEGER : gr >>> 0, Xr, nr, KW(Sr) ? Number.MAX_SAFE_INTEGER : Sr >>> 0, KW(Er) ? Number.MAX_SAFE_INTEGER : Er >>> 0, KW(Br) ? 16777215 : Br ? 1 : 0, KW(Nr) ?  … [truncated]
+     function Jf(ff, tf, If, bf, ef, Lf, nf, Ef, af, df, sf, Df, zf, uf, Xf, of, Cf, wf) {
+       return St(ht.yOWI(qf(ff), tf, qf(If), bf, ef, Lf, nf, Ot(Ef) ? 16777215 : Ef ? 1 : 0, af, Ot(df) ? Number.MAX_SAFE_INTEGER : df >>> 0, sf, Df, Ot(zf) ? Number.MAX_SAFE_INTEGER : zf >>> 0, Ot(uf) ? Number.MAX_SAFE_INTEGER : uf >>> 0, Ot(Xf) ? 16777215 : Xf ? 1 : 0, Ot(of) ?  … [truncated]
```

#### 200. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L738` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L738) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L738)

```diff
-       return GW.srk1() >>> 0
+       return ht.Y4Sn() >>> 0
```

#### 201. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L742)

```diff
-       GW.n5pZ(rr, Tr(Wr))
+       ht.AKd9(ff, qf(tf))
```

#### 202. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L746` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L746) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L746)

```diff
-       GW.VkgK(rr, Tr(Wr))
+       ht.JBdA(ff, qf(tf))
```

#### 203. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L750) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L750)

```diff
-       GW.f6zC(rr, Tr(Wr))
+       ht.MRUH(ff, qf(tf))
```

#### 204. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L754` → after: `L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L754) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L754)

```diff
-       GW.eh2Q(rr)
+       ht.WfZa(ff)
```

#### 205. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L758` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L758) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L758)

```diff
-       GW.MvHF(rr)
+       ht.SPFs(ff)
```

#### 206. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L762` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L762) · [Before (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L762)

```diff
-       const Wr = FW(rr, GW.RtB7),
+       const tf = Bt(ff, ht.zthl),
```

#### 207. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L764` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L764) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L764)

```diff
-       return 0 !== GW.yfDT(Wr, or)
+       return 0 !== ht.FBmq(tf, If)
```

#### 208. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L768` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L768) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L768)

```diff
-       GW.WrRO(rr)
+       ht.awl5(ff)
```

#### 209. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L772` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L772) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L772)

```diff
-       var Wr = KW(rr) ? 0 : FW(rr, GW.RtB7),
+       var tf = Ot(ff) ? 0 : Bt(ff, ht.zthl),
```

#### 210. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L774) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L774)

```diff
-       const mr = GW.nZdX(Wr, or);
+       const bf = ht.CzoP(tf, If);
```

#### 211. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L776` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L776) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L776)

```diff
-       return 0 !== mr[0] && (xr = jr(mr[0], mr[1]), GW.fPGc(mr[0], 4 * mr[1], 4)), xr
+       return 0 !== bf[0] && (ef = tt(bf[0], bf[1]), ht.yXMX(bf[0], 4 * bf[1], 4)), ef
```

#### 212. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L780` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L780) · [Before (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L780)

```diff
-       const rr = GW.M2fd();
+       const ff = ht.cuAl();
```

#### 213. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L782` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L782) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L782)

```diff
-       return 0 !== rr[0] && (Wr = gW(rr[0], rr[1]), GW.fPGc(rr[0], 1 * rr[1], 1)), Wr
+       return 0 !== ff[0] && (tf = Dt(ff[0], ff[1]), ht.yXMX(ff[0], 1 * ff[1], 1)), tf
```

#### 214. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L786` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L786) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L786)

```diff
-       const rr = GW.majZ();
+       const ff = ht.Kb97();
```

#### 215. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L788` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L788) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L788)

```diff
-       return 0 !== rr[0] && (Wr = gW(rr[0], rr[1]), GW.fPGc(rr[0], 1 * rr[1], 1)), Wr
+       return 0 !== ff[0] && (tf = Dt(ff[0], ff[1]), ht.yXMX(ff[0], 1 * ff[1], 1)), tf
```

#### 216. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L792` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L792) · [Before (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L792)

```diff
-       const or = GW.ZddL(rr, Wr);
+       const If = ht.usk1(ff, tf);
```

#### 217. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L794` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L794) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L794)

```diff
-       return 0 !== or[0] && (mr = gW(or[0], or[1]), GW.fPGc(or[0], 1 * or[1], 1)), mr
+       return 0 !== If[0] && (bf = Dt(If[0], If[1]), ht.yXMX(If[0], 1 * If[1], 1)), bf
```

#### 218. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L800) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L800)

```diff
-         const or = GW.QaUg();
+         const If = ht.Jezh();
```

#### 219. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L803` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L803) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L803)

```diff
-         GW.fPGc(rr, Wr, 1)
+         ht.yXMX(ff, tf, 1)
```

#### 220. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L808` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L808) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L808)

```diff
-       GW.Rh3z(Tr(rr))
+       ht.RCTR(qf(ff))
```

#### 221. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L814` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L814) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L814)

```diff
-         VABS: function(rr, Wr) {
+         l16l: function(ff, tf) {
```

#### 222. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L817` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L817) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L817)

```diff
-         rEfj: function(rr) {
+         UiLH: function(ff) {
```

#### 223. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L819` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L819) · [Before (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L819)

```diff
-             or = "boolean" === typeof Wr ? Wr : void 0;
+             If = "boolean" === typeof tf ? tf : void 0;
```

#### 224. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L822-L823` → after: `L822-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L822-L823) · [Before (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L822-L823)

```diff
-         oh0V: function(rr, Wr) {
-           const or = AW(yr(UW(Wr)), GW.RtB7, GW.Scib),
+         tyqS: function(ff, tf) {
+           const If = At(Ff(Ut(tf)), ht.zthl, ht.nlTR),
```

#### 225. `bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js` (Changed code · before: `L827` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abcR827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-fcc840345b38da5fd47f8341c9edd1e468781dce3b21a306bc1b0a0fa6234abc) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L827) · [Before (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/bloxd-wasm-webgl.js#L827)

```diff
-         RgbF: function(rr) {
+         sTRt: function(ff) {
```
