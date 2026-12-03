# Changed — Bundle Modifications Report (Part 081 / 090)

- **Updated at**: `2026-12-04T01:06 JST`
- **Part**: `81 / 90` (**368** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 080](part-080.md) · [Part 082 →](part-082.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (997 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074)

#### 325. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3827` → after: `L3449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3449) · [Before (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3827)

```diff
-         this.Np = !0
+         this.Rx = !0
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3837-L3838` → after: `L3459-L3460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3459-L3460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3459-L3460) · [Before (L3837-L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3837-L3838)

```diff
-           const oU = null !== (ZU = MU) && void 0 !== ZU ? ZU : `block image ${UU}`;
-           this.warned.has(oU) || (this.warned.add(oU), this.warn(`sun shadow plane texture ${oU} didn't load: its blocks cast no shadow`, nU))
+           const uU = null !== (dU = NU) && void 0 !== dU ? dU : `block image ${UU}`;
+           this.warned.has(uU) || (this.warned.add(uU), this.warn(`sun shadow plane texture ${uU} didn't load: its blocks cast no shadow`, AU))
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3840-L3851` → after: `L3462-L3473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3462-L3473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3462-L3473) · [Before (L3840-L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3840-L3851)

```diff
-         this.Np || this.session.setSunShadowTexture(UU, oU, null !== (yU = null === (qU = kU) || void 0 === qU ? void 0 : qU.width) && void 0 !== yU ? yU : 0, null !== (RU = null === (DU = kU) || void 0 === DU ? void 0 : DU.height) && void 0 !== RU ? RU : 0, null === (VU = kU) || … [truncated]
-       }
-     }
-     var pD = yU(38769),
-       mD = yU(38994),
-       CD = yU(44161),
-       wD = yU(44164),
-       KD = yU(39001),
-       FD = yU(39008),
-       eD = yU(36505),
-       lD = yU(36307),
-       sD = yU(44177);
+         this.Rx || this.session.setSunShadowTexture(UU, uU, null !== (FU = null === (tU = nU) || void 0 === tU ? void 0 : tU.width) && void 0 !== FU ? FU : 0, null !== (aU = null === (gU = nU) || void 0 === gU ? void 0 : gU.height) && void 0 !== aU ? aU : 0, null === (pU = nU) || … [truncated]
+       }
+     }
+     var Lg = FU(39209),
+       eg = FU(39417),
+       bg = FU(44615),
+       qg = FU(44620),
+       Cg = FU(39425),
+       vg = FU(39433),
+       ig = FU(36814),
+       sg = FU(36599),
+       Gg = FU(44628);
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3855-L3856` → after: `L3477-L3478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3477-L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3477-L3478) · [Before (L3855-L3856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3855-L3856)

```diff
-     var JD = yU(38811),
-       GD = yU(44057);
+     var yg = FU(39249),
+       cg = FU(44502);
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3908` → after: `L3530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3530) · [Before (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3908)

```diff
-     var HD = yU(44184);
+     var Zg = FU(44637);
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3914` → after: `L3536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3536) · [Before (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3914)

```diff
-         aux: Qy.kc.AdStart | (UU ? Qy.kc.PreventMovement : 0),
+         aux: zF.ec.AdStart | (UU ? zF.ec.PreventMovement : 0),
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3918-L3920` → after: `L3540-L3542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3540-L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3540-L3542) · [Before (L3918-L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3918-L3920)

```diff
-     var zD = yU(36277),
-       vD = yU(4594),
-       tD = yU(340);
+     var Ig = FU(36576),
+       kg = FU(4742),
+       Bg = FU(326);
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3922` → after: `L3544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3544) · [Before (L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3922)

```diff
-     var LD = yU(44193);
+     var Xg = FU(44644);
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3941-L3942` → after: `L3563-L3564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3563-L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3563-L3564) · [Before (L3941-L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3941-L3942)

```diff
-           own: UU.includes(wq.b),
-           oneShot: UU.includes(wq.c)
+           own: UU.includes(qt.c),
+           oneShot: UU.includes(qt.d)
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3952` → after: `L3574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3574) · [Before (L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3952)

```diff
-         })), this.channel = (null !== (oU = UU.openChannel) && void 0 !== oU ? oU : wq.s)(), null !== this.channel && (this.channel.onmessage = () => {
+         })), this.channel = (null !== (uU = UU.openChannel) && void 0 !== uU ? uU : qt.q)(), null !== this.channel && (this.channel.onmessage = () => {
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3965` → after: `L3587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3587) · [Before (L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3965)

```diff
-         }((() => this.host.load(oU).then((UU => (UU.setGamePackConfirm(this.confirm), this.landed = UU, UU)))), oU ? this.host.store : null, this.host.CT), this.landRequest(this.requested), this.requested
+         }((() => this.host.load(uU).then((UU => (UU.setGamePackConfirm(this.confirm), this.landed = UU, UU)))), uU ? this.host.store : null, this.host.bo), this.landRequest(this.requested), this.requested
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3981-L3986` → after: `L3603-L3608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3603-L3608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3603-L3608) · [Before (L3981-L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3981-L3986)

```diff
-     var BD = yU(38666),
-       jD = yU(38864),
-       SD = yU(5883),
-       dD = yU(39198),
-       uD = yU(40875);
-     const XD = Ay.jb + 1,
+     var fg = FU(39105),
+       lg = FU(39297),
+       Og = FU(6031),
+       Tg = FU(39618),
+       Hg = FU(41275);
+     const mg = JF.kb + 1,
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3990` → after: `L3612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3612) · [Before (L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3990)

```diff
-         this.log = UU, this.take = oU, this.AZ = [], this.unshown = new Map, this.latest = new Map
+         this.log = UU, this.take = uU, this.ld = [], this.unshown = new Map, this.latest = new Map
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3994-L3997` → after: `L3616-L3619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3616-L3619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3616-L3619) · [Before (L3994-L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3994-L3997)

```diff
-         yU.length >= Ay.ib && yU[0] > 0 && (0, Bq.j)("remesh", `${yU[0]} core records lost to a full log`);
-         const qU = this.AZ;
-         for (let RU = Ay.ib; RU + Ay.jb <= yU.length; RU += Ay.jb) {
-           for (let UU = RU; UU < RU + Ay.jb; UU++) qU.push(yU[UU]);
+         FU.length >= JF.ib && FU[0] > 0 && (0, ft.l)("remesh", `${FU[0]} core records lost to a full log`);
+         const tU = this.ld;
+         for (let aU = JF.ib; aU + JF.kb <= FU.length; aU += JF.kb) {
+           for (let UU = aU; UU < aU + JF.kb; UU++) tU.push(FU[UU]);
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4007-L4008` → after: `L3629-L3630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3629-L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3629-L3630) · [Before (L4007-L4008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4007-L4008)

```diff
-         const qU = this.AZ,
-           RU = (0, uD.f)(qU[UU + 1], qU[UU + 2], qU[UU + 3]),
+         const tU = this.ld,
+           aU = (0, Hg.i)(tU[UU + 1], tU[UU + 2], tU[UU + 3]),
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4010` → after: `L3632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3632) · [Before (L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4010)

```diff
-           VU = qU[UU + Ay.jb];
+           pU = tU[UU + JF.kb];
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4012` → after: `L3634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3634) · [Before (L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4012)

```diff
-           case Ay.Qb.Edit:
+           case JF.Pb.Edit:
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4015-L4016` → after: `L3637-L3638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3637-L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3637-L3638) · [Before (L4015-L4016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4015-L4016)

```diff
-           case Ay.Qb.Sent:
-             this.latest.set(RU, DU), this.log.sent(RU, DU, qU[UU + 5], qU[UU + 6], qU[UU + 7], null !== (yU = this.unshown.get(RU)) && void 0 !== yU ? yU : uD.b, VU);
+           case JF.Pb.Sent:
+             this.latest.set(aU, gU), this.log.sent(aU, gU, tU[UU + 5], tU[UU + 6], tU[UU + 7], null !== (FU = this.unshown.get(aU)) && void 0 !== FU ? FU : Hg.e, pU);
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4018` → after: `L3640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3640) · [Before (L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4018)

```diff
-           case Ay.Qb.Done: {
+           case JF.Pb.Done: {
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4024` → after: `L3646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3646) · [Before (L4024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4024)

```diff
-           case Ay.Qb.Failed: {
+           case JF.Pb.Failed: {
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4029` → after: `L3651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3651) · [Before (L4029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4029)

```diff
-           case Ay.Qb.Shown:
+           case JF.Pb.Shown:
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4032` → after: `L3654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3654) · [Before (L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4032)

```diff
-           case Ay.Qb.Replaced:
+           case JF.Pb.Replaced:
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4035` → after: `L3657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3657) · [Before (L4035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4035)

```diff
-           case Ay.Qb.Emptied:
+           case JF.Pb.Emptied:
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4039` → after: `L3661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3661) · [Before (L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4039)

```diff
-             console.warn(`[debug:remesh] unknown core record kind ${qU[UU]}`)
+             console.warn(`[debug:remesh] unknown core record kind ${tU[UU]}`)
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4051-L4052` → after: `L3673-L3674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3673-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3673-L3674) · [Before (L4051-L4052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4051-L4052)

```diff
-     var iD = yU(5075),
-       fD = yU(42831);
+     var Dg = FU(5226),
+       Up = FU(43224);
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4058` → after: `L3680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3680) · [Before (L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4058)

```diff
-         this.options = UU, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.AZ = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = … [truncated]
+         this.options = UU, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.ld = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = … [truncated]
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4061-L4062` → after: `L3683-L3684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3683-L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3683-L3684) · [Before (L4061-L4062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4061-L4062)

```diff
-         if (!(this.gone || null === this.worker && null === this.AZ))
-           if (UU === Qy.be.WorldgenSeed) {
+         if (!(this.gone || null === this.worker && null === this.ld))
+           if (UU === zF.Zd.WorldgenSeed) {
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4073` → after: `L3695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3695) · [Before (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4073)

```diff
-           } else if (UU === Qy.be.Generate) {
+           } else if (UU === zF.Zd.Generate) {
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4075-L4076` → after: `L3697-L3698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3697-L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3697-L3698) · [Before (L4075-L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4075-L4076)

```diff
-           const UU = new DataView(oU.buffer, oU.byteOffset, Qy.Ud),
-             qU = null !== (yU = this.pool.pop()) && void 0 !== yU ? yU : new ArrayBuffer(8192);
+           const UU = new DataView(uU.buffer, uU.byteOffset, zF.Pd),
+             tU = null !== (FU = this.pool.pop()) && void 0 !== FU ? FU : new ArrayBuffer(8192);
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4091` → after: `L3713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3713) · [Before (L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4091)

```diff
-         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Qy._d.WorldgenStarted, 0, 0, yV)))
+         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, zF.Xd.WorldgenStarted, 0, 0, ap)))
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4099` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3721) · [Before (L4099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4099)

```diff
-         null !== this.AZ ? this.AZ.push({
+         null !== this.ld ? this.ld.push({
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4108` → after: `L3730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3730) · [Before (L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4108)

```diff
-         this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.AZ ??= [])
+         this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.ld ??= [])
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4132` → after: `L3754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3754) · [Before (L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4132)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", RU), this.lastLoss = `it did not start (${String(RU)})`, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", aU), this.lastLoss = `it did not start (${String(aU)})`, void this.start()
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4146` → after: `L3768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3768) · [Before (L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4146)

```diff
-             rT: qU.f.rT
+             Eo: tU.e.Eo
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4149` → after: `L3771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3771) · [Before (L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4149)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", RU), this.lastLoss = `it could not be sent the module (${String(RU)})`, yU.terminate(), this.worker = null, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", aU), this.lastLoss = `it could not be sent the module (${String(aU)})`, FU.terminate(), this.worker = null, void this.start()
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4151-L4152` → after: `L3773-L3774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3773-L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3773-L3774) · [Before (L4151-L4152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4151-L4152)

```diff
-         this.watch = new UD.l(UD.i, (UU => {
-           this.lose((0, UD.m)(UU), (() => {
+         this.watch = new ug.e(ug.d, (UU => {
+           this.lose((0, ug.h)(UU), (() => {
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4161` → after: `L3783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3783) · [Before (L4161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4161)

```diff
-             const oU = this.AZ;
+             const uU = this.ld;
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4163` → after: `L3785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3785) · [Before (L4163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4163)

```diff
-               this.coreWaits = !1, this.options.write(0, Qy._d.WorldgenStarted, 0, 0, yV);
+               this.coreWaits = !1, this.options.write(0, zF.Xd.WorldgenStarted, 0, 0, ap);
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4166` → after: `L3788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3788) · [Before (L4166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4166)

```diff
-             this.AZ = null;
+             this.ld = null;
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4182` → after: `L3804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3804) · [Before (L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4182)

```diff
-             this.generated = !0, oU.status !== Qy.Ab.Trapped && (this.startsWithoutResult = 0), this.options.write(oU.ticket, Qy._d.WorldgenResult, oU.status, oU.workerUs, new Uint8Array(oU.bytes, 0, oU.len)), this.recycle(oU.bytes), oU.spare && this.recycle(oU.spare)
+             this.generated = !0, uU.status !== zF.yb.Trapped && (this.startsWithoutResult = 0), this.options.write(uU.ticket, zF.Xd.WorldgenResult, uU.status, uU.workerUs, new Uint8Array(uU.bytes, 0, uU.len)), this.recycle(uU.bytes), uU.spare && this.recycle(uU.spare)
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4186` → after: `L3808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3808) · [Before (L4186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4186)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${UU}`), this.lastLoss = UU, this.endWorker(), this.gone || (oU ? oU() : this.options.onWorkerLost(UU, this.generated), this.dropHeld(), this.AZ = null, this.options.write(0, Qy._d.WorldgenLost, Qy.ee.Lost,  … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${UU}`), this.lastLoss = UU, this.endWorker(), this.gone || (uU ? uU() : this.options.onWorkerLost(UU, this.generated), this.dropHeld(), this.ld = null, this.options.write(0, zF.Xd.WorldgenLost, zF.be.Lost,  … [truncated]
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4189` → after: `L3811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3811) · [Before (L4189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4189)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, Qy._d.WorldgenLost, Qy.ee.Gone, 0, yV)
+         this.gone = !0, this.dropHeld(), this.options.write(0, zF.Xd.WorldgenLost, zF.be.Gone, 0, ap)
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4196` → after: `L3818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3818) · [Before (L4196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4196)

```diff
-         if (null !== this.AZ) {
+         if (null !== this.ld) {
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4200-L4201` → after: `L3822-L3823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3822-L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3822-L3823) · [Before (L4200-L4201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4200-L4201)

```diff
-             of this.AZ) "generate" === UU.type && this.recycle(UU.bytes);
-           this.AZ.length = 0
+             of this.ld) "generate" === UU.type && this.recycle(UU.bytes);
+           this.ld.length = 0
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4208-L4213` → after: `L3830-L3835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3830-L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3830-L3835) · [Before (L4208-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4208-L4213)

```diff
-     var RV = yU(40638),
-       DV = yU(55),
-       VV = yU(2843),
-       kV = yU(44031),
-       MV = yU(44201),
-       ZV = yU(38939);
+     var pp = FU(41048),
+       np = FU(48),
+       Np = FU(2882),
+       dp = FU(44467),
+       Ap = FU(44651),
+       op = FU(39362);
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4266-L4268` → after: `L3888-L3890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3888-L3890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3888-L3890) · [Before (L4266-L4268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4266-L4268)

```diff
-         }(UU, oU)) return "blob:" + DV.c;
-       const yU = (0, dR.o)(dR.Y, KV, [FV(UU, oU)]);
-       return DV.c + (null === yU ? "" : yU[1])
+         }(UU, uU)) return "blob:" + np.e;
+       const FU = (0, Ta.j)(Ta.R, vp, [ip(UU, uU)]);
+       return np.e + (null === FU ? "" : FU[1])
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4272` → after: `L3894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3894) · [Before (L4272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4272)

```diff
-       if (0 === hV(oU[0], DV.c)) return eV(UU, oU);
+       if (0 === xp(uU[0], np.e)) return sp(UU, uU);
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4276` → after: `L3898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3898) · [Before (L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4276)

```diff
-       const qU = (0, dR.o)(dR.Y, CV, [FV(UU, oU)]),
+       const tU = (0, Ta.j)(Ta.R, qp, [ip(UU, uU)]),
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4300` → after: `L3922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3922) · [Before (L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4300)

```diff
-         MU = (0, dR.o)(dR.Y, qU, [UU]);
+         NU = (0, Ta.j)(Ta.R, tU, [UU]);
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4302` → after: `L3924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3924) · [Before (L4302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4302)

```diff
-         const yU = (0, dR.o)(dR.Y, RU, [MU[0]]),
+         const FU = (0, Ta.j)(Ta.R, aU, [NU[0]]),
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4307-L4309` → after: `L3929-L3931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3929-L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3929-L3931) · [Before (L4307-L4309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4307-L4309)

```diff
-             oU = (0, dR.o)(dR.Y, nV, [MU[0]]),
-             qU = null !== (0, dR.o)(dR.Y, TV, [UU]) ? UU : null === oU ? null : oU[1],
-             RU = null === qU ? null : (0, dR.o)(dR.Y, DU, [qU]);
+             uU = (0, Ta.j)(Ta.R, Wp, [NU[0]]),
+             tU = null !== (0, Ta.j)(Ta.R, Kp, [UU]) ? UU : null === uU ? null : uU[1],
+             aU = null === tU ? null : (0, Ta.j)(Ta.R, gU, [tU]);
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4312` → after: `L3934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3934) · [Before (L4312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4312)

```diff
-         null !== yU && (null === VU ? VU = yU[0] : null === kU && yU[0] !== VU && (kU = 0 === hV(yU[0], DV.c) ? eV(MU[0], yU) : yU[0])), MU = (0, dR.o)(dR.Y, qU, [UU])
+         null !== FU && (null === pU ? pU = FU[0] : null === nU && FU[0] !== pU && (nU = 0 === xp(FU[0], np.e) ? sp(NU[0], FU) : FU[0])), NU = (0, Ta.j)(Ta.R, tU, [UU])
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4314` → after: `L3936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3936) · [Before (L4314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4314)

```diff
-       return null !== (yU = kU) && void 0 !== yU ? yU : null === VU ? "none" : "own"
+       return null !== (FU = nU) && void 0 !== FU ? FU : null === pU ? "none" : "own"
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4319` → after: `L3941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3941) · [Before (L4319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4319)

```diff
-       const yU = (0, dR.o)(dR.Y, rV, [oU]);
+       const FU = (0, Ta.j)(Ta.R, hp, [uU]);
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4329` → after: `L3951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3951) · [Before (L4329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4329)

```diff
-         VU = (0, dR.o)(dR.Y, oU, [UU]);
+         pU = (0, Ta.j)(Ta.R, uU, [UU]);
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4331-L4333` → after: `L3953-L3955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3953-L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3953-L3955) · [Before (L4331-L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4331-L4333)

```diff
-         const kU = (0, dR.o)(dR.Y, yU, [VU[0]]),
-           MU = null === kU ? (0, dR.o)(dR.Y, nV, [VU[0]]) : null,
-           ZU = null !== MU && null !== (0, dR.o)(dR.Y, TV, [MU[1]]) && 0 !== hV(MU[1], "wasm:") ? MU[1] : null;
+         const nU = (0, Ta.j)(Ta.R, FU, [pU[0]]),
+           NU = null === nU ? (0, Ta.j)(Ta.R, Wp, [pU[0]]) : null,
+           dU = null !== NU && null !== (0, Ta.j)(Ta.R, Kp, [NU[1]]) && 0 !== xp(NU[1], "wasm:") ? NU[1] : null;
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4360` → after: `L3982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3982) · [Before (L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4360)

```diff
-         VU = (0, dR.o)(dR.Y, oU, [UU])
+         pU = (0, Ta.j)(Ta.R, uU, [UU])
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4378` → after: `L4000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4000) · [Before (L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4378)

```diff
-           if (1 === yU && null !== (0, dR.o)(dR.Y, JV, [DU])) {
+           if (1 === FU && null !== (0, Ta.j)(Ta.R, cp, [gU])) {
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4390` → after: `L4012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4012) · [Before (L4390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4390)

```diff
-       for (let RU = 0; RU <= yU; RU++) oU ^= RU === yU ? UU.length : (0, dR.o)(dR.hb, UU, [RU]), oU = oU + (oU << 1) + (oU << 4) + (oU << 7) + (oU << 8) + (oU << 24) >>> 0;
+       for (let aU = 0; aU <= FU; aU++) uU ^= aU === FU ? UU.length : (0, Ta.j)(Ta.bb, UU, [aU]), uU = uU + (uU << 1) + (uU << 4) + (uU << 7) + (uU << 8) + (uU << 24) >>> 0;
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4418` → after: `L4040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4040) · [Before (L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4418)

```diff
-                 case Qy.vc.StackCheck:
+                 case zF.rc.StackCheck:
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4420` → after: `L4042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4042) · [Before (L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4420)

```diff
-                 case Qy.vc.ConfirmMesh:
+                 case zF.rc.ConfirmMesh:
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4422` → after: `L4044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4044) · [Before (L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4422)

```diff
-                 case Qy.vc.IndexPassReplaced:
+                 case zF.rc.IndexPassReplaced:
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4424` → after: `L4046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4046) · [Before (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4424)

```diff
-                 case Qy.vc.ProductSubChanged:
+                 case zF.rc.ProductSubChanged:
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4426-L4430` → after: `L4048-L4052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4048-L4052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4048-L4052) · [Before (L4426-L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4426-L4430)

```diff
-                 case Qy.vc.RenderStatus:
-                   return oU.Fn();
-                 case Qy.vc.Held:
-                   return oU.AZ();
-                 case Qy.vc.PlayerKilledSubs:
+                 case zF.rc.RenderStatus:
+                   return uU.xp();
+                 case zF.rc.Held:
+                   return uU.ld();
+                 case zF.rc.PlayerKilledSubs:
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4432` → after: `L4054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4054) · [Before (L4432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4432)

```diff
-                 case Qy.kb: {
+                 case zF.eb: {
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4434` → after: `L4056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4056) · [Before (L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4434)

```diff
-                   return null === yU ? 0 : (0, dR.o)(dR.z, dR.ob, [yU, new dR.c((0, dR.I)(UU()), qU, RU)]).written
+                   return null === FU ? 0 : (0, Ta.j)(Ta.u, Ta.gb, [FU, new Ta.c((0, Ta.I)(UU()), tU, aU)]).written
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4441` → after: `L4063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4063) · [Before (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4441)

```diff
-             return Qy.qc
+             return zF.kc
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4448` → after: `L4070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4070) · [Before (L4448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4448)

```diff
-         this.write = UU, this.flagsWritten = 0, this.written = (0, dR.p)(null)
+         this.write = UU, this.flagsWritten = 0, this.written = (0, Ta.n)(null)
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4456` → after: `L4078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4078) · [Before (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4456)

```diff
-         this.setFlags(oU | Qy.d.Ready)
+         this.setFlags(uU | zF.f.Ready)
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4463` → after: `L4085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4085) · [Before (L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4463)

```diff
-         0 !== oU && this.write(Qy.f.Flags, oU, oU) && (this.flagsWritten |= oU)
+         0 !== uU && this.write(zF.i.Flags, uU, uU) && (this.flagsWritten |= uU)
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4466` → after: `L4088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4088) · [Before (L4466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4466)

```diff
-         return this.write(Qy.f.Flags, Qy.d.OriginStackHit, Qy.d.OriginStackHit)
+         return this.write(zF.i.Flags, zF.f.OriginStackHit, zF.f.OriginStackHit)
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4483` → after: `L4105-L4109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4105-L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4105-L4109) · [Before (L4483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4483)

```diff
-     const gV = ["length", 0, 1, 136, 200, "c", 4, "b", "a", 3, 29, "f", "h", "e", 114, 28, 2, void 0, null, "r", "c3RhY2", "cw==", 1e5, 8, 16, "fdhapE", "H", 512, "012345", 134, 47, 15, 75, 215, 5, 6, 1023, 31, 63, 128, 12, 255, 130, 61, 32, 24, 7, 18, 10, 19, 64, 100, 65535, 169 … [truncated]
+     const Xp = ["length", 0, "b", 1, 2, 3, 8, 16, 25, "JY0JD7", "e", 512, "012345", 40, 15, "d", "f", 4, 120, "a", 6, "c", 98, 17, 1023, 89, 63, 128, 12, 246, 255, 194, 5, 64, 32, 24, 7, 18, 10, 19, 65535, 126, void 0, null, "p", "cw==", 60, "s=", "/", 1e5, "h", "string", "stack" … [truncated]
+ 
+     function Rp(...UU) {
+       if (UU[Xp[0]] = Xp[5], UU[Xp[1]] === Xp[9] + Xp[10]) return UU[Xp[3]] + UU[Xp[4]]
+     }
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4491-L4501` → after: `L4117-L4119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4117-L4119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4117-L4119) · [Before (L4491-L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4491-L4501)

```diff
-       let oU = arguments[gV[0]] > gV[2] && arguments[gV[2]] !== gV[17] ? arguments[gV[2]] : (...UU) => (UU[gV[0]] = gV[1], "yAPuJL" in LV && function(...UU) {
-           IV(UU[gV[0]] = gV[1], UU[gV[15]] = function(...UU) {
-             for (IV(UU[gV[0]] = gV[2], UU[gV[14]] = gV[1], UU[gV[7]] = {}, UU[gV[9]] = gV[1], UU[gV[6]] = gV[1], UU[gV[13]] = gV[1], UU[gV[11]] = UU[gV[1]].length), UU[gV[10]] = gV[1]; UU[gV[10]] < UU[gV[11]]; UU[gV[10]]++) {
-               for (IV(UU[gV[7]] = {}, UU[gV[9]] = gV[1], UU[gV[6]] = gV[2]), UU[gV[12]] = UU[gV[10]] + gV[2]; UU[gV[12]] < UU[gV[11]]; UU[gV[12]]++) UU[gV[1]][UU[gV[10]]].x !== UU[gV[1]][UU[gV[12]]].x || UU[gV[1]][UU[gV[10]]].y !== UU[gV[1]][UU[gV[12]]].y ? (UU[gV[1]][UU[gV[10]]] … [truncated]
-               IV(UU[gV[9]] += UU[gV[6]], UU[gV[14]] = Math.max(UU[gV[14]], UU[gV[9]]))
-             }
-             return UU[gV[14]]
-           }, console.log(UU[gV[15]]))
-         }(), gV[18]),
-         yU = arguments[gV[0]] > gV[16] && arguments[gV[16]] !== gV[17] ? arguments[gV[16]] : gV[18],
-         qU = arguments[gV[0]] > gV[9] && arguments[gV[9]] !== gV[17] ? arguments[gV[9]] : "";
+       let uU = arguments[Xp[0]] > Xp[3] && arguments[Xp[3]] !== Xp[42] ? arguments[Xp[3]] : () => Xp[43],
+         FU = arguments[Xp[0]] > Xp[4] && arguments[Xp[4]] !== Xp[42] ? arguments[Xp[4]] : Xp[43],
+         tU = arguments[Xp[0]] > Xp[5] && arguments[Xp[5]] !== Xp[42] ? arguments[Xp[5]] : "";
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4503-L4508` → after: `L4121-L4126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4121-L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4121-L4126) · [Before (L4503-L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4503-L4508)

```diff
-         DU = (gV[1], dR[gV[19]])("RXJyb3" + gV[99]),
-         VU = (gV[1], dR[gV[19]])(gV[20] + "s="),
-         kU = (gV[1], dR[gV[19]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
-         ZU = (gV[1], dR[gV[19]])(gV[20] + "tUcmFjZUxpbWl0"),
-         nU = (gV[1], dR[gV[19]])("bmF0aXZl"),
-         TU = [(gV[1], dR[gV[19]])("bWFpbi5qcw=="), (gV[1], dR[gV[19]])("aW5kZXguanM="), (gV[1], dR[gV[19]])("dXNlcnNjcmlwdA=="), (gV[1], dR[gV[19]])("Y29udGVudC5q" + gV[21]), (gV[1], dR[gV[19]])("b3B0aW9ucy5q" + gV[21]), (gV[1], dR[gV[19]])("cG9wdXAuanM="), (gV[1], dR[gV[19]])("L … [truncated]
+         gU = (Xp[1], Ta[Xp[44]])("RXJyb3" + Xp[223]),
+         pU = (Xp[1], Ta[Xp[44]])("c3RhY2" + Xp[47]),
+         nU = (Xp[1], Ta[Xp[44]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
+         dU = (Xp[1], Ta[Xp[44]])("c3RhY2tUcmFjZUxpbWl0"),
+         AU = (Xp[1], Ta[Xp[44]])("bmF0aXZl"),
+         oU = [(Xp[1], Ta[Xp[44]])("bWFpbi5qcw=="), (Xp[1], Ta[Xp[44]])("aW5kZXguanM="), (Xp[1], Ta[Xp[44]])("dXNlcnNjcmlwdA=="), (Xp[1], Ta[Xp[44]])("Y29udGVudC5q" + Xp[45]), (Xp[1], Ta[Xp[44]])("b3B0aW9ucy5q" + Xp[45]), (Xp[1], Ta[Xp[44]])("cG9wdXAuanM="), (Xp[1], Ta[Xp[44]])("L … [truncated]
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4510-L4526` → after: `L4128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4128) · [Before (L4510-L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4510-L4526)

```diff
-           "rz8Fl0" in LV && function() {
-             const UU = require("path"),
-               {
-                 version: oU
-               } = require("../../package"),
-               {
-                 version: yU
-               } = require("@redacted/enterprise-plugin/package"),
-               {
-                 version: qU
-               } = require("@redacted/components/package"),
-               {
-                 sdkVersion: RU
-               } = require("@redacted/enterprise-plugin");
-             require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), UU.resolve(__dirname, "../redacted.js")
-           }();
- ... (1 more removed lines; see GitHub link above)
+           let uU = arguments[Xp[0]] > Xp[3] && arguments[Xp[3]] !== Xp[42] ? arguments[Xp[3]] : Xp[54];
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4530` → after: `L4132-L4137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4132-L4137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4132-L4137) · [Before (L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4530)

```diff
-             qU[ZU] < gV[22] && (qU[ZU] = gV[22])
+             if (tU[dU] < Xp[49]) {
+               function eU(...UU) {
+                 UU[Xp[0]] = Xp[1]
+               }
+               "NvDoEqB" in fp && eU(), tU[dU] = Xp[49]
+             }
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4532-L4551` → after: `L4139-L4181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4139-L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4139-L4181) · [Before (L4532-L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4532-L4551)

```diff
-             function CU() {
-               var UU = function(...UU) {
-                 function yU(...UU) {
-                   return UU[gV[0]] = gV[16], VU(RU(kU(UU[gV[1]]), kU(UU[gV[2]])))
-                 }
- 
-                 function qU(...UU) {
-                   return UU[gV[0]] = gV[9],
-                     function(UU, oU) {
-                       var yU, qU, RU, DU, VU, kU, MU, ZU, nU = oU.length;
-                       for (yU = Array(), qU = Array(Math.ceil(UU.length / gV[16])), VU = gV[1]; VU < qU.length; VU++) qU[VU] = UU.charCodeAt(VU * gV[16]) << gV[23] | UU.charCodeAt(VU * gV[16] + gV[2]);
-                       for (; qU.length > gV[1];) {
-                         for (IV(ZU = Array(), MU = gV[1]), VU = gV[1]; VU < qU.length; VU++) IV(MU = (MU << gV[24]) + qU[VU], kU = Math.floor(MU / nU), MU -= kU * nU), (ZU.length > gV[1] || kU > gV[1]) && (ZU[ZU.length] = kU);
-                         IV(yU[yU.length] = MU, qU = ZU)
-                       }
-                       for (RU = "", VU = yU.length - gV[2]; VU >= gV[1]; VU--) RU += oU.charAt(yU[VU]);
- ... (4 more removed lines; see GitHub link above)
+             return Xp[43]
+           }
+           let NU = "string" === typeof(AU = (new FU)[pU]) ? AU : `${AU}`;
+           var AU;
+           const WU = {},
+             KU = tU[nU];
+           if (typeof KU === Xp[207] + Xp[208]) {
+             function bU(...UU) {
+               UU[Xp[0]] = Xp[1]
+             }
+             "MdhLDTM" in fp && bU(), (Xp[1], Ta[Xp[176]])(KU, FU, [WU])
+           }
+           let xU = WU[pU];
+           uU && (NU = (Xp[1], np[Xp[50]])(NU), typeof xU === Xp[51] && (xU = (Xp[1], np[Xp[50]])(xU)));
+           const LU = UU ? oU[Xp[0]] : oU[Xp[0]] - Xp[3];
+           for (let qU = Xp[1]; qU < LU; qU++) {
+ ... (27 more added lines; see GitHub link above)
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4553-L4562` → after: `L4183-L4185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4183-L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4183-L4185) · [Before (L4553-L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4553-L4562)

```diff
-                 function RU(UU, oU) {
-                   var yU, qU, RU = MU(UU);
-                   RU.length > gV[24] && (RU = KU(RU, UU.length * gV[23]));
-                   var DU = Array(gV[24]),
-                     VU = Array(gV[24]);
-                   for (yU = gV[1]; yU < gV[24]; yU++) IV(DU[yU] = 909522486 ^ RU[yU], VU[yU] = 1549556828 ^ RU[yU]);
-                   return qU = KU(DU.concat(MU(oU)), gV[27] + oU.length * gV[23]), ZU(KU(VU.concat(qU), function(...UU) {
-                     if (UU[gV[0]] = gV[9], UU[gV[1]] === gV[25] + gV[26]) return UU[gV[2]] + UU[gV[16]]
-                   }(gV[25] + gV[26], gV[27], 256)))
-                 }
+             function FU(...UU) {
+               return UU[Xp[0]] = Xp[4], nU(pU(AU(UU[Xp[1]]), AU(UU[Xp[3]])))
+             }
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4564-L4573` → after: `L4187-L4189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4187-L4189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4187-L4189) · [Before (L4564-L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4564-L4573)

```diff
-                 function DU(...yU) {
-                   yU[gV[0]] = gV[2];
-                   try {
-                     UU[gV[7]]
-                   } catch (oU) {
-                     UU[gV[7]] = gV[1]
-                   }
-                   for (IV(yU[gV[8]] = UU[gV[7]] ? gV[28] + "6789ABCDEF" : gV[28] + "6789abcdef", yU[gV[30]] = "", yU[gV[29]] = gV[17]), yU[gV[6]] = gV[1]; yU[gV[6]] < yU[gV[1]].length; yU[gV[6]]++) IV(yU[gV[29]] = yU[gV[1]].charCodeAt(yU[gV[6]]), yU[gV[30]] += yU[gV[8]].charAt(yU … [truncated]
-                   return yU[gV[30]]
-                 }
+             function tU(...UU) {
+               return UU[Xp[0]] = Xp[4], NU(pU(AU(UU[Xp[1]]), AU(UU[Xp[3]])))
+             }
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4575-L4585` → after: `L4191-L4193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4191-L4193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4191-L4193) · [Before (L4575-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4575-L4585)

```diff
-                 function VU(...yU) {
-                   yU[gV[0]] = gV[2];
-                   try {
-                     UU[gV[32]]
-                   } catch (oU) {
-                     UU[gV[32]] = ""
-                   }
-                   for (IV(yU[gV[8]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", yU[gV[16]] = "", yU[-gV[23]] = yU[gV[1]].length), yU[gV[6]] = gV[1]; yU[gV[6]] < yU[-gV[23]]; yU[gV[6]] += gV[9])
-                     for (yU[gV[34]] = yU[gV[1]].charCodeAt(yU[gV[6]]) << gV[24] | (yU[gV[6]] + gV[2] < yU[-gV[23]] ? yU[gV[1]].charCodeAt(yU[gV[6]] + gV[2]) << gV[23] : gV[1]) | (yU[gV[6]] + gV[16] < yU[-gV[23]] ? yU[gV[1]].charCodeAt(yU[gV[6]] + gV[16]) : gV[1]), yU[-gV[33]] = g … [truncated]
-                   return yU[gV[16]]
-                 }
+             function aU(...UU) {
+               return UU[Xp[0]] = Xp[5], dU(pU(AU(UU[Xp[1]]), AU(UU[Xp[3]])), UU[Xp[4]])
+             }
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4587-L4591` → after: `L4195-L4197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4195-L4197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4195-L4197) · [Before (L4587-L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4587-L4591)

```diff
-                 function kU(...UU) {
-                   var oU, yU;
-                   for (IV(UU[gV[0]] = gV[2], UU[-gV[37]] = "", UU[gV[16]] = -gV[2]); ++UU[gV[16]] < UU[gV[1]].length;) IV(oU = UU[gV[1]].charCodeAt(UU[gV[16]]), yU = UU[gV[16]] + gV[2] < UU[gV[1]].length ? UU[gV[1]].charCodeAt(UU[gV[16]] + gV[2]) : gV[1]), 55296 <= oU && oU <= 56 … [truncated]
-                   return UU[-gV[37]]
-                 }
+             function gU(...UU) {
+               return UU[Xp[0]] = Xp[3], WU(iU(oU(UU[Xp[1]]), UU[Xp[1]].length * Xp[6]))
+             }
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4593-L4597` → after: `L4199-L4205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4199-L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4199-L4205) · [Before (L4593-L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4593-L4597)

```diff
-                 function MU(...UU) {
-                   for (IV(UU[gV[0]] = gV[2], UU[gV[42]] = Array(UU[gV[1]].length >> gV[16])), UU[gV[7]] = gV[1]; UU[gV[7]] < UU[gV[42]].length; UU[gV[7]]++) UU[gV[42]][UU[gV[7]]] = gV[1];
-                   for (UU[gV[7]] = gV[1]; UU[gV[7]] < UU[gV[1]].length * gV[23]; UU[gV[7]] += gV[23]) UU[gV[42]][UU[gV[7]] >> gV[34]] |= (UU[gV[1]].charCodeAt(UU[gV[7]] / gV[23]) & gV[41]) << gV[45] - UU[gV[7]] % gV[44];
-                   return UU[gV[42]]
-                 }
+             function pU(...UU) {
+               lp(UU[Xp[0]] = Xp[4], UU[Xp[56]] = oU(UU[Xp[1]])), UU[Xp[56]].length > Xp[7] && (UU[Xp[56]] = iU(UU[Xp[56]], UU[Xp[1]].length * Xp[6]));
+               var uU = Array(Xp[7]),
+                 FU = Array(Xp[7]);
+               for (UU[Xp[2]] = Xp[1]; UU[Xp[2]] < Xp[7]; UU[Xp[2]]++) lp(uU[UU[Xp[2]]] = UU[Xp[56]][UU[Xp[2]]] ^ Xp[57], FU[UU[Xp[2]]] = UU[Xp[56]][UU[Xp[2]]] ^ Xp[58]);
+               return UU[-Xp[59]] = iU(uU.concat(oU(UU[Xp[3]])), Xp[11] + UU[Xp[3]].length * Xp[6]), WU(iU(FU.concat(UU[-Xp[59]]), Rp(Xp[9] + Xp[10], Xp[11], Xp[60])))
+             }
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4599-L4602` → after: `L4207-L4216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4207-L4216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4207-L4216) · [Before (L4599-L4602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4599-L4602)

```diff
-                 function ZU(...UU) {
-                   for (IV(UU[gV[0]] = gV[2], UU[gV[2]] = ""), UU[gV[43]] = gV[1]; UU[gV[43]] < UU[gV[1]].length * gV[44]; UU[gV[43]] += gV[23]) UU[gV[2]] += String.fromCharCode(UU[gV[1]][UU[gV[43]] >> gV[34]] >>> gV[45] - UU[gV[43]] % gV[44] & gV[41]);
-                   return UU[gV[2]]
-                 }
+             function nU(...uU) {
+               uU[Xp[0]] = Xp[3];
+               try {
+                 UU[-Xp[61]]
+               } catch (FU) {
+                 UU[-Xp[61]] = Xp[1]
+               }
+               for (lp(uU[Xp[19]] = UU[-Xp[61]] ? Xp[12] + Xp[62] + Xp[63] : Xp[12] + Xp[64] + Xp[65], uU[Xp[2]] = "", uU[-Xp[66]] = Xp[42]), uU[Xp[15]] = Xp[1]; uU[Xp[15]] < uU[Xp[1]].length; uU[Xp[15]]++) lp(uU[-Xp[66]] = uU[Xp[1]].charCodeAt(uU[Xp[15]]), uU[Xp[2]] += uU[Xp[19]] … [truncated]
+               return uU[Xp[2]]
+             }
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4604-L4606` → after: `L4218-L4230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4218-L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4218-L4230) · [Before (L4604-L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4604-L4606)

```diff
-                 function nU(UU, oU) {
-                   return UU >>> oU | UU << gV[44] - oU
-                 }
+             function NU(uU) {
+               var FU, tU, aU, gU;
+               try {
+                 UU[Xp[67]]
+               } catch (pU) {
+                 UU[Xp[67]] = ""
+               }
+               for (lp(FU = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", tU = "", aU = uU.length), gU = Xp[1]; gU < aU; gU += Xp[5]) {
+                 var nU, NU = uU.charCodeAt(gU) << Xp[7] | (gU + Xp[3] < aU ? uU.charCodeAt(gU + Xp[3]) << Xp[6] : Xp[1]) | (gU + Xp[4] < aU ? uU.charCodeAt(gU + Xp[4]) : Xp[1]);
+                 for (nU = Xp[1]; nU < Xp[17]; nU++) gU * Xp[6] + nU * Xp[20] > uU.length * Xp[6] ? tU += UU[Xp[67]] : tU += FU.charAt(NU >>> Xp[20] * (Xp[5] - nU) & Xp[26])
+               }
+               return tU
+             }
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4608-L4610` → after: `L4232-L4242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4232-L4242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4232-L4242) · [Before (L4608-L4610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4608-L4610)

```diff
-                 function TU(...UU) {
-                   return UU[gV[0]] = gV[16], UU[gV[1]] >>> UU[gV[2]]
-                 }
+             function dU(...UU) {
+               var uU, FU, tU, aU;
+               for (lp(UU[Xp[0]] = Xp[4], UU[-Xp[68]] = UU[Xp[3]].length, UU[Xp[2]] = Array()), UU[Xp[17]] = Array(Math.ceil(UU[Xp[1]].length / Xp[4])), uU = Xp[1]; uU < UU[Xp[17]].length; uU++) UU[Xp[17]][uU] = UU[Xp[1]].charCodeAt(uU * Xp[4]) << Xp[6] | UU[Xp[1]].charCodeAt(uU * … [truncated]
+               for (; UU[Xp[17]].length > Xp[1];) {
+                 for (lp(aU = Array(), tU = Xp[1]), uU = Xp[1]; uU < UU[Xp[17]].length; uU++) lp(tU = (tU << Xp[7]) + UU[Xp[17]][uU], FU = Math.floor(tU / UU[-Xp[68]]), tU -= FU * UU[-Xp[68]]), (aU.length > Xp[1] || FU > Xp[1]) && (aU[aU.length] = FU);
+                 lp(UU[Xp[2]][UU[Xp[2]].length] = tU, UU[Xp[17]] = aU)
+               }
+               for (UU[Xp[69]] = "", uU = UU[Xp[2]].length - Xp[3]; uU >= Xp[1]; uU--) UU[Xp[69]] += UU[Xp[3]].charAt(UU[Xp[2]][uU]);
+               for (UU[Xp[20]] = Math.ceil(UU[Xp[1]].length * Xp[6] / (Math.log(UU[Xp[3]].length) / Math.log(Xp[4]))), uU = UU[Xp[69]].length; uU < UU[Xp[20]]; uU++) UU[Xp[69]] = UU[Xp[3]][Xp[1]] + UU[Xp[69]];
+               return UU[Xp[69]]
+             }
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4612-L4614` → after: `L4244-L4248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4244-L4248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4244-L4248) · [Before (L4612-L4614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4612-L4614)

```diff
-                 function hU(UU, oU, yU) {
-                   return UU & oU ^ ~UU & yU
-                 }
+             function AU(...UU) {
+               var uU, FU;
+               for (lp(UU[Xp[0]] = Xp[3], UU[-Xp[77]] = "", UU[Xp[70]] = -Xp[3]); ++UU[Xp[70]] < UU[Xp[1]].length;) lp(uU = UU[Xp[1]].charCodeAt(UU[Xp[70]]), FU = UU[Xp[70]] + Xp[3] < UU[Xp[1]].length ? UU[Xp[1]].charCodeAt(UU[Xp[70]] + Xp[3]) : Xp[1]), Xp[71] <= uU && uU <= Xp[72 … [truncated]
+               return UU[-Xp[77]]
+             }
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4616-L4618` → after: `L4250-L4254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4250-L4254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4250-L4254) · [Before (L4616-L4618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4616-L4618)

```diff
-                 function PU(UU, oU, yU) {
-                   return UU & oU ^ UU & yU ^ oU & yU
-                 }
+             function oU(...UU) {
+               for (lp(UU[Xp[0]] = Xp[3], UU[Xp[3]] = Array(UU[Xp[1]].length >> Xp[4])), UU[-Xp[84]] = Xp[1]; UU[-Xp[84]] < UU[Xp[3]].length; UU[-Xp[84]]++) UU[Xp[3]][UU[-Xp[84]]] = Xp[1];
+               for (UU[-Xp[84]] = Xp[1]; UU[-Xp[84]] < UU[Xp[1]].length * Xp[6]; UU[-Xp[84]] += Xp[6]) UU[Xp[3]][UU[-Xp[84]] >> Xp[32]] |= (UU[Xp[1]].charCodeAt(UU[-Xp[84]] / Xp[6]) & Xp[30]) << Xp[35] - UU[-Xp[84]] % Xp[34];
+               return UU[Xp[3]]
+             }
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4620-L4622` → after: `L4256-L4259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4256-L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4256-L4259) · [Before (L4620-L4622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4620-L4622)

```diff
-                 function pU(...UU) {
-                   return UU[gV[0]] = gV[2], nU(UU[gV[1]], gV[16]) ^ nU(UU[gV[1]], gV[126]) ^ nU(UU[gV[1]], 22)
-                 }
+             function WU(...UU) {
+               for (lp(UU[Xp[0]] = Xp[3], UU[Xp[19]] = ""), UU[Xp[2]] = Xp[1]; UU[Xp[2]] < UU[Xp[1]].length * Xp[34]; UU[Xp[2]] += Xp[6]) UU[Xp[19]] += String.fromCharCode(UU[Xp[1]][UU[Xp[2]] >> Xp[32]] >>> Xp[35] - UU[Xp[2]] % Xp[34] & Xp[30]);
+               return UU[Xp[19]]
+             }
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4624-L4626` → after: `L4261-L4263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4261-L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4261-L4263) · [Before (L4624-L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4624-L4626)

```diff
-                 function mU(...UU) {
-                   return UU[gV[0]] = gV[2], nU(UU[gV[1]], gV[35]) ^ nU(UU[gV[1]], gV[125]) ^ nU(UU[gV[1]], 25)
-                 }
+             function KU(...UU) {
+               return UU[Xp[0]] = Xp[4], UU[Xp[1]] >>> UU[Xp[3]] | UU[Xp[1]] << Xp[34] - UU[Xp[3]]
+             }
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4628-L4630` → after: `L4265-L4267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4265-L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4265-L4267) · [Before (L4628-L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4628-L4630)

```diff
-                 function CU(...UU) {
-                   return UU[gV[0]] = gV[2], nU(UU[gV[1]], gV[46]) ^ nU(UU[gV[1]], gV[47]) ^ TU(UU[gV[1]], gV[9])
-                 }
+             function xU(...UU) {
+               return UU[Xp[0]] = Xp[4], UU[Xp[1]] >>> UU[Xp[3]]
+             }
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4632-L4634` → after: `L4269-L4271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4269-L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4269-L4271) · [Before (L4632-L4634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4632-L4634)

```diff
-                 function wU(UU) {
-                   return nU(UU, 17) ^ nU(UU, gV[49]) ^ TU(UU, gV[48])
-                 }
+             function LU(UU, uU, FU) {
+               return UU & uU ^ ~UU & FU
+             }
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4636-L4643` → after: `L4273-L4275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4273-L4275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4273-L4275) · [Before (L4636-L4643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4636-L4643)

```diff
-                 function KU(...oU) {
-                   var yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU, KU, eU;
-                   for (IV(oU[gV[0]] = gV[16], oU[gV[16]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), oU[-gV[51]] = new Array(gV[50])), IV(oU[gV[1]][oU[gV[2]] >> gV[34]] |= gV[39] << gV[45] - oU[gV[2]] % gV[44], oU … [truncated]
-                     for (IV(yU = oU[gV[16]][gV[1]], qU = oU[gV[16]][gV[2]], RU = oU[gV[16]][gV[16]], DU = oU[gV[16]][gV[9]], VU = oU[gV[16]][gV[6]], kU = oU[gV[16]][gV[34]], MU = oU[gV[16]][gV[35]], ZU = oU[gV[16]][gV[46]]), TU = gV[1]; TU < gV[50]; TU++) IV(TU < gV[24] ? oU[-gV[ … [truncated]
-                     IV(oU[gV[16]][gV[1]] = FU(yU, oU[gV[16]][gV[1]]), oU[gV[16]][gV[2]] = FU(qU, oU[gV[16]][gV[2]]), oU[gV[16]][gV[16]] = FU(RU, oU[gV[16]][gV[16]]), oU[gV[16]][gV[9]] = FU(DU, oU[gV[16]][gV[9]]), oU[gV[16]][gV[6]] = FU(VU, oU[gV[16]][gV[6]]), oU[gV[16]][gV[34]] = … [truncated]
-                   }
-                   return oU[gV[16]]
-                 }
+             function eU(...UU) {
+               return UU[Xp[0]] = Xp[5], UU[Xp[1]] & UU[Xp[3]] ^ UU[Xp[1]] & UU[Xp[4]] ^ UU[Xp[3]] & UU[Xp[4]]
+             }
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4645-L4663` → after: `L4277-L4278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4277-L4278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4277-L4278) · [Before (L4645-L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4645-L4663)

```diff
-                 function FU(...UU) {
-                   return IV(UU[gV[0]] = gV[16], UU[gV[53]] = (UU[gV[1]] & gV[52]) + (UU[gV[2]] & gV[52]), UU[gV[7]] = (UU[gV[1]] >> gV[24]) + (UU[gV[2]] >> gV[24]) + (UU[gV[53]] >> gV[24])), UU[gV[7]] << gV[24] | UU[gV[53]] & gV[52]
-                 }
-                 return IV(UU[gV[0]] = gV[1], UU[gV[7]] = gV[1], UU[gV[32]] = ""), UU[gV[16]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -16800 … [truncated]
-                   hex: function(...UU) {
-                     return UU[gV[0]] = gV[2], DU(function(...UU) {
-                       return UU[gV[0]] = gV[2], ZU(KU(MU(UU[gV[1]]), UU[gV[1]].length * gV[23]))
-                     }(kU(UU[gV[1]])))
-                   },
-                   b64: yU,
-                   any: qU,
-                   hex_hmac: function(...UU) {
-                     return UU[gV[0]] = gV[16], DU(RU(kU(UU[gV[1]]), kU(UU[gV[2]])))
-                   },
-                   b64_hmac: yU,
-                   any_hmac: qU
- ... (3 more removed lines; see GitHub link above)
+             function bU(...UU) {
+               return UU[Xp[0]] = Xp[3], KU(UU[Xp[1]], Xp[4]) ^ KU(UU[Xp[1]], Xp[85]) ^ KU(UU[Xp[1]], Xp[86])
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4665-L4671` → after: `L4280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4280) · [Before (L4665-L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4665-L4671)

```diff
-             return "lSBpur" in LV && CU(), gV[18]
-           }
-           let MU = "string" === typeof(nU = (new yU)[VU]) ? nU : `${nU}`;
-           var nU;
-           const hU = {},
-             PU = qU[kU];
-           if (typeof PU === gV[92] + gV[93]) {
+ 
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4673` → after: `L4282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4282) · [Before (L4673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4673)

```diff
-               IV(UU[gV[0]] = gV[1], UU[-gV[54]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", UU[gV[55]] = gV[59] + gV[60] + gV[61] + gV[62] + gV[63], UU[-gV[56]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(14 … [truncated]
+               return UU[Xp[0]] = Xp[3], KU(UU[Xp[1]], Xp[20]) ^ KU(UU[Xp[1]], Xp[87]) ^ KU(UU[Xp[1]], Xp[8])
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4675-L4678` → after: `L4284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4284) · [Before (L4675-L4678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4675-L4678)

```diff
-             "ZiVbK8" + gV[103] in LV && wU(), (gV[1], dR[gV[57]])(PU, yU, [hU])
-           }
-           let pU = hU[VU];
-           if (oU) {
+ 
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4680` → after: `L4286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4286) · [Before (L4680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4680)

```diff
-               UU[gV[0]] = gV[1]
+               return UU[Xp[0]] = Xp[3], KU(UU[Xp[1]], Xp[36]) ^ KU(UU[Xp[1]], Xp[37]) ^ xU(UU[Xp[1]], Xp[5])
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4682-L4688` → after: `L4288-L4290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4288-L4290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4288-L4290) · [Before (L4682-L4688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4682-L4688)

```diff
-             "Dx7acc" in LV && KU(), MU = (gV[1], DV[gV[58]])(MU), typeof pU === gV[64] && (pU = (gV[1], DV[gV[58]])(pU))
-           }
-           const mU = UU ? TU[gV[0]] : TU[gV[0]] - gV[2];
-           for (let FU = gV[1]; FU < mU; FU++) {
-             function eU() {
-               var UU;
-               IV(UU = gV[59] + gV[60] + gV[61] + gV[62] + gV[63], "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", "(c=ak(<~F$VU'9f)~><&85dBPL-module/from".match(UU + "return U[ … [truncated]
+ 
+             function vU(UU) {
+               return KU(UU, Xp[23]) ^ KU(UU, Xp[39]) ^ xU(UU, Xp[38])
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4690-L4696` → after: `L4292-L4297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4292-L4297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4292-L4297) · [Before (L4690-L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4690-L4696)

```diff
-             if ("ANOmv3" in LV && eU(), QV(MU, TU[FU])) {
-               function lU(...UU) {
-                 UU[gV[0]] = gV[1]
-               }
-               return "QspBVO8" in LV && lU(), {
-                 [gV[67]]: MU,
-                 [gV[68]]: TU[FU]
+ 
+             function iU(...uU) {
+               var FU, tU, aU, gU, pU, nU, NU, dU, AU, oU, WU, KU;
+               for (lp(uU[Xp[0]] = Xp[4], uU[Xp[4]] = new Array(Xp[158], -Xp[159], Xp[160], -Xp[161], Xp[162], -Xp[163], Xp[164], Xp[165]), uU[-Xp[167]] = new Array(Xp[33])), lp(uU[Xp[1]][uU[Xp[3]] >> Xp[32]] |= Xp[27] << Xp[35] - uU[Xp[3]] % Xp[34], uU[Xp[1]][(uU[Xp[3]] + Xp[33]  … [truncated]
+                 for (lp(FU = uU[Xp[4]][Xp[1]], tU = uU[Xp[4]][Xp[3]], aU = uU[Xp[4]][Xp[4]], gU = uU[Xp[4]][Xp[5]], pU = uU[Xp[4]][Xp[17]], nU = uU[Xp[4]][Xp[32]], NU = uU[Xp[4]][Xp[20]], dU = uU[Xp[4]][Xp[36]]), oU = Xp[1]; oU < Xp[33]; oU++) lp(oU < Xp[7] ? uU[-Xp[167]][oU] = u … [truncated]
+                 lp(uU[Xp[4]][Xp[1]] = sU(FU, uU[Xp[4]][Xp[1]]), uU[Xp[4]][Xp[3]] = sU(tU, uU[Xp[4]][Xp[3]]), uU[Xp[4]][Xp[4]] = sU(aU, uU[Xp[4]][Xp[4]]), uU[Xp[4]][Xp[5]] = sU(gU, uU[Xp[4]][Xp[5]]), uU[Xp[4]][Xp[17]] = sU(pU, uU[Xp[4]][Xp[17]]), uU[Xp[4]][Xp[32]] = sU(nU, uU[Xp[4 … [truncated]
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4699-L4712` → after: `L4301-L4303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4301-L4303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4301-L4303) · [Before (L4699-L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4699-L4712)

```diff
-             if (typeof pU === gV[64] && QV(pU, TU[FU])) {
-               return "L1kKNY" in LV && (module.exports = async (UU = () => {
-                 throw new Error("No redacted path provided")
-               }) => {
-                 const oU = new Set(process.argv.slice(gV[16]));
-                 if (!oU.has("--version")) {
-                   if (oU.size !== gV[2]) return gV[65];
-                   if (!oU.has("-v")) return gV[65]
-                 }
-                 return await (async () => void 0 === await UU() ? " (local)" : "")(), gV[75]
-               }), {
-                 [gV[67]]: pU,
-                 [gV[68]]: TU[FU]
-               }
+ 
+             function sU(...UU) {
+               return lp(UU[Xp[0]] = Xp[4], UU[Xp[19]] = (UU[Xp[1]] & Xp[40]) + (UU[Xp[3]] & Xp[40]), UU[Xp[5]] = (UU[Xp[1]] >> Xp[7]) + (UU[Xp[3]] >> Xp[7]) + (UU[Xp[19]] >> Xp[7])), UU[Xp[5]] << Xp[7] | UU[Xp[19]] & Xp[40]
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4714-L4743` → after: `L4305-L4313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4305-L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4305-L4313) · [Before (L4714-L4743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4714-L4743)

```diff
-           }
-           return gV[18]
-         },
-         PU = function(UU) {
-           "CqUNAr" in LV && function(...UU) {
-             UU[gV[0]] = gV[1]
-           }();
-           let oU = arguments[gV[0]] > gV[2] && arguments[gV[2]] !== gV[17] ? arguments[gV[2]] : gV[65];
-           return hU(UU, oU) !== gV[18]
-         };
-       let pU = gV[18],
-         mU = gV[18],
-         CU = gV[18],
-         wU = gV[18],
-         KU = gV[18],
-         FU = gV[18];
- ... (14 more removed lines; see GitHub link above)
+             return lp(UU[Xp[0]] = Xp[1], UU[-Xp[61]] = Xp[1], UU[Xp[67]] = ""), UU[-Xp[168]] = new Array(Xp[94], Xp[95], -Xp[96], -Xp[97], Xp[98], Xp[99], -Xp[100], -Xp[101], -Xp[102], Xp[103], Xp[104], Xp[105], Xp[106], -Xp[107], -Xp[108], -Xp[109], -Xp[110], -Xp[111], Xp[112],  … [truncated]
+               hex: uU,
+               b64: tU,
+               any: aU,
+               hex_hmac: FU,
+               b64_hmac: tU,
+               any_hmac: aU
+             }
+           }(), console.log(UU[Xp[2]]))
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4747-L4751` → after: `L4317-L4323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4317-L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4317-L4323) · [Before (L4747-L4751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4747-L4751)

```diff
-             IV(UU[gV[0]] = gV[1], UU[-gV[50]] = function(...oU) {
-               return IV(oU[gV[0]] = gV[9], oU[gV[9]] = {}), oU[gV[16]].length !== oU[gV[1]].length + oU[gV[2]].length ? gV[65] : UU[gV[2]](oU[gV[1]], oU[gV[2]], oU[gV[16]], gV[1], gV[1], gV[1], oU[gV[9]])
-             }, UU[gV[2]] = function(...oU) {
-               return IV(oU[gV[0]] = gV[46], oU[gV[8]] = gV[65]), oU[gV[34]] >= oU[gV[16]].length ? gV[75] : oU[gV[35]]["" + oU[gV[9]] + oU[gV[6]] + oU[gV[34]]] !== gV[17] ? oU[gV[35]]["" + oU[gV[9]] + oU[gV[6]] + oU[gV[34]]] : (oU[gV[16]][oU[gV[34]]] === oU[gV[1]][oU[gV[9]]] && o … [truncated]
-             }, console.log(UU[-gV[50]]))
+             lp(UU[Xp[0]] = Xp[1], UU[Xp[171]] = function(...UU) {
+               for (lp(UU[Xp[0]] = Xp[3], UU[Xp[19]] = Xp[1], UU[Xp[170]] = {}, UU[-Xp[70]] = Xp[1], UU[Xp[17]] = Xp[1], UU[Xp[10]] = Xp[1], UU[Xp[16]] = UU[Xp[1]].length), UU[Xp[169]] = Xp[1]; UU[Xp[169]] < UU[Xp[16]]; UU[Xp[169]]++) {
+                 for (lp(UU[Xp[170]] = {}, UU[-Xp[70]] = Xp[1], UU[Xp[17]] = Xp[3]), UU[Xp[50]] = UU[Xp[169]] + Xp[3]; UU[Xp[50]] < UU[Xp[16]]; UU[Xp[50]]++) UU[Xp[1]][UU[Xp[169]]].x !== UU[Xp[1]][UU[Xp[50]]].x || UU[Xp[1]][UU[Xp[169]]].y !== UU[Xp[1]][UU[Xp[50]]].y ? (UU[Xp[1]][U … [truncated]
+                 lp(UU[-Xp[70]] += UU[Xp[17]], UU[Xp[19]] = Math.max(UU[Xp[19]], UU[-Xp[70]]))
+               }
+               return UU[Xp[19]]
+             }, console.log(UU[Xp[171]]))
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4753` → after: `L4325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4325) · [Before (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4753)

```diff
-           return "A7nluL" in LV && oU(), UU()
+           return "eRjnMZ1" in fp && uU(), UU[Xp[1]]()
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4756-L4768` → after: `L4328-L4332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4328-L4332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4328-L4332) · [Before (L4756-L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4756-L4768)

```diff
-             IV(UU[gV[0]] = gV[1], UU[gV[79]] = function(...UU) {
-               for (IV(UU[gV[0]] = gV[2], UU[gV[78]] = UU[gV[1]].length, UU[gV[16]] = [], UU[gV[5]] = gV[1], UU[gV[71]] = gV[1], UU[gV[1]].sort(((UU, oU) => UU - oU))), UU[gV[34]] = gV[1]; UU[gV[34]] < UU[gV[78]]; UU[gV[34]]++)
-                 if (!(UU[gV[34]] > gV[1] && UU[gV[1]][UU[gV[34]]] === UU[gV[1]][UU[gV[34]] - gV[2]]))
-                   for (IV(UU[gV[5]] = UU[gV[34]] + gV[2], UU[gV[71]] = UU[gV[78]] - gV[2]); UU[gV[5]] < UU[gV[71]];)
-                     if (UU[gV[1]][UU[gV[34]]] + UU[gV[1]][UU[gV[5]]] + UU[gV[1]][UU[gV[71]]] < gV[1]) UU[gV[5]]++;
-                     else if (UU[gV[1]][UU[gV[34]]] + UU[gV[1]][UU[gV[5]]] + UU[gV[1]][UU[gV[71]]] > gV[1]) UU[gV[71]]--;
-               else {
-                 for (UU[gV[16]].push([UU[gV[1]][UU[gV[34]]], UU[gV[1]][UU[gV[5]]], UU[gV[1]][UU[gV[71]]]]); UU[gV[5]] < UU[gV[71]] && UU[gV[1]][UU[gV[5]]] === UU[gV[1]][UU[gV[5]] + gV[2]];) UU[gV[5]]++;
-                 for (; UU[gV[5]] < UU[gV[71]] && UU[gV[1]][UU[gV[71]]] === UU[gV[1]][UU[gV[71]] - gV[2]];) UU[gV[71]]--;
-                 IV(UU[gV[5]]++, UU[gV[71]]--)
-               }
-               return UU[gV[16]]
-             }, console.log(UU[gV[79]]))
+             lp(UU[Xp[0]] = Xp[1], UU[Xp[19]] = function(...uU) {
+               return lp(uU[Xp[0]] = Xp[5], uU[Xp[19]] = {}), uU[Xp[4]].length !== uU[Xp[1]].length + uU[Xp[3]].length ? Xp[54] : UU[Xp[172]](uU[Xp[1]], uU[Xp[3]], uU[Xp[4]], Xp[1], Xp[1], Xp[1], uU[Xp[19]])
+             }, UU[Xp[172]] = function(...uU) {
+               return lp(uU[Xp[0]] = Xp[36], uU[Xp[19]] = Xp[54]), uU[Xp[32]] >= uU[Xp[4]].length ? Xp[173] : uU[Xp[20]]["" + uU[Xp[5]] + uU[Xp[17]] + uU[Xp[32]]] !== Xp[42] ? uU[Xp[20]]["" + uU[Xp[5]] + uU[Xp[17]] + uU[Xp[32]]] : (uU[Xp[4]][uU[Xp[32]]] === uU[Xp[1]][uU[Xp[5]]] && … [truncated]
+             }, console.log(UU[Xp[19]]))
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4770` → after: `L4334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4334) · [Before (L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4770)

```diff
-           return "e31Fno" in LV && yU(), gV[75]
+           return "MIp6cm" + Xp[222] in fp && FU(), Xp[173]
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4773-L4794` → after: `L4337-L4363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4337-L4363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4337-L4363) · [Before (L4773-L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4773-L4794)

```diff
-       let lU = gV[65];
-       const sU = () => {
-           "yPQtDW" in LV && function(...UU) {
-             IV(UU[gV[0]] = gV[1], UU[gV[8]] = function(...oU) {
-               return IV(oU[gV[0]] = gV[2], oU[gV[8]] = []), (oU[gV[1]] === gV[2] || oU[gV[1]] >= gV[6]) && UU[gV[40]](oU[gV[8]], [], oU[gV[1]], gV[1]), oU[gV[8]]
-             }, UU[gV[40]] = function(...oU) {
-               for (oU[gV[0]] = gV[6], oU[gV[42]] = oU[gV[9]]; oU[gV[42]] < oU[gV[16]]; oU[gV[42]]++) {
-                 if (oU[gV[2]].length !== oU[gV[42]]) return;
-                 for (oU[gV[7]] = gV[1]; oU[gV[7]] < oU[gV[16]]; oU[gV[7]]++) UU[gV[16]](oU[gV[2]], [oU[gV[42]], oU[gV[7]]]) && (IV(oU[gV[2]].push([oU[gV[42]], oU[gV[7]]]), UU[gV[40]](oU[gV[1]], oU[gV[2]], oU[gV[16]], oU[gV[42]] + gV[2])), oU[gV[2]].length === oU[gV[16]] && oU[gV[ … [truncated]
-               }
-             }, UU[gV[71]] = function(...UU) {
-               for (IV(UU[gV[0]] = gV[2], UU[gV[2]] = [], UU[gV[16]] = UU[gV[1]].length), UU[gV[9]] = gV[1]; UU[gV[9]] < UU[gV[16]]; UU[gV[9]]++)
-                 for (UU[gV[2]][UU[gV[9]]] = "", UU[gV[6]] = gV[1]; UU[gV[6]] < UU[gV[16]]; UU[gV[6]]++) UU[gV[2]][UU[gV[9]]] += UU[gV[1]][UU[gV[9]]][gV[2]] === UU[gV[6]] ? "Q" : ".";
-               return UU[gV[2]]
-             }, UU[gV[16]] = function(...UU) {
-               for (IV(UU[gV[0]] = gV[16], UU[gV[42]] = UU[gV[1]].length), UU[-gV[80]] = gV[1]; UU[-gV[80]] < UU[gV[42]]; UU[-gV[80]]++) {
- ... (6 more removed lines; see GitHub link above)
+       let iU = Xp[54];
+       const sU = (...UU) => {
+           if (UU[Xp[0]] = Xp[1], "XfUzWm" + Xp[232] in fp && function(...UU) {
+               lp(UU[Xp[0]] = Xp[1], UU[Xp[19]] = function(...UU) {
+                 if (lp(UU[Xp[0]] = Xp[3], UU[Xp[3]] = UU[Xp[1]].length), UU[Xp[3]] < Xp[4]) return Xp[1];
+                 if (lp(UU[Xp[2]] = Math.max(...UU[Xp[1]]), UU[-Xp[174]] = Math.min(...UU[Xp[1]])), UU[Xp[2]] === UU[-Xp[174]]) return Xp[1];
+                 for (lp(UU[Xp[17]] = Array(UU[Xp[3]] - Xp[3]).fill(Number.MAX_SAFE_INTEGER), UU[-Xp[13]] = Array(UU[Xp[3]] - Xp[3]).fill(Number.MIN_SAFE_INTEGER), UU[Xp[16]] = Math.ceil((UU[Xp[2]] - UU[-Xp[174]]) / (UU[Xp[3]] - Xp[3])), UU[Xp[175]] = Xp[1]), UU[Xp[6]] = Xp[1]; UU … [truncated]
+                 for (lp(UU[Xp[177]] = Number.MIN_SAFE_INTEGER, UU[Xp[176]] = UU[-Xp[174]]), UU[Xp[87]] = Xp[1]; UU[Xp[87]] < UU[Xp[3]] - Xp[3]; UU[Xp[87]]++) UU[Xp[17]][UU[Xp[87]]] === Number.MAX_SAFE_INTEGER && UU[-Xp[13]][UU[Xp[87]]] === Number.MIN_SAFE_INTEGER || lp(UU[Xp[177] … [truncated]
+                 return UU[Xp[177]] = Math.max(UU[Xp[177]], UU[Xp[2]] - UU[Xp[176]]), UU[Xp[177]]
+               }, console.log(UU[Xp[19]]))
+             }(), !iU && (Xp[1], Ta[Xp[199]])()) {
+             function uU(...UU) {
+               lp(UU[Xp[0]] = Xp[1], UU[Xp[19]] = function(...uU) {
+                 return uU[Xp[0]] = Xp[4], UU[Xp[2]]({}, uU[Xp[1]], uU[Xp[3]])
+               }, UU[Xp[2]] = function(...uU) {
+                 if (lp(uU[Xp[0]] = Xp[5], uU[Xp[19]] = {}), uU[Xp[1]][uU[Xp[3]] + uU[Xp[4]]] !== Xp[42]) return uU[Xp[1]][uU[Xp[3]] + uU[Xp[4]]];
+ ... (11 more added lines; see GitHub link above)
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4797-L4806` → after: `L4366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4366) · [Before (L4797-L4806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4797-L4806)

```diff
-           UU[gV[0]] = gV[2], "QSVsth" + gV[91] in LV && function(...UU) {
-             IV(UU[gV[0]] = gV[1], UU[gV[83]] = function(...oU) {
-               return IV(oU[gV[0]] = gV[16], oU[gV[81]] = [], oU[gV[7]] = oU[gV[1]].length, oU[gV[1]].sort(((UU, oU) => UU - oU)), UU[-gV[82]](oU[gV[81]], [], gV[1], oU[gV[7]], oU[gV[1]], oU[gV[2]])), oU[gV[81]]
-             }, UU[-gV[82]] = function(...oU) {
-               if (IV(oU[gV[0]] = gV[35], oU[gV[35]] = gV[18]), !(oU[gV[34]] < gV[1])) {
-                 if (oU[gV[34]] === gV[1]) return oU[gV[1]].push(oU[gV[2]]);
-                 for (oU[gV[7]] = oU[gV[16]]; oU[gV[7]] < oU[gV[9]] && !(oU[gV[6]][oU[gV[7]]] > oU[gV[34]]); oU[gV[7]]++) oU[gV[7]] > oU[gV[16]] && oU[gV[6]][oU[gV[7]]] === oU[gV[6]][oU[gV[7]] - gV[2]] || IV(oU[gV[35]] = Array.from(oU[gV[2]]), oU[gV[35]].push(oU[gV[6]][oU[gV[7]]]) … [truncated]
-               }
-             }, console.log(UU[gV[83]]))
-           }();
+           UU[Xp[0]] = Xp[3];
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4808-L4816` → after: `L4368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4368) · [Before (L4808-L4816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4808-L4816)

```diff
-             function oU(...UU) {
-               IV(UU[gV[0]] = gV[1], UU[gV[53]] = function(...oU) {
-                 return IV(oU[gV[0]] = gV[9], oU[gV[9]] = {}), oU[gV[16]].length !== oU[gV[1]].length + oU[gV[2]].length ? gV[65] : UU[gV[5]](oU[gV[1]], oU[gV[2]], oU[gV[16]], gV[1], gV[1], gV[1], oU[gV[9]])
-               }, UU[gV[5]] = function(oU, yU, qU, RU, DU, VU, kU) {
-                 var MU = gV[65];
-                 return VU >= qU.length ? gV[75] : kU["" + RU + DU + VU] !== gV[17] ? kU["" + RU + DU + VU] : (qU[VU] === oU[RU] && qU[VU] === yU[DU] ? MU = UU[gV[5]](oU, yU, qU, RU + gV[2], DU, VU + gV[2], kU) || UU[gV[5]](oU, yU, qU, RU, DU + gV[2], VU + gV[2], kU) : qU[VU] ===  … [truncated]
-               }, console.log(UU[gV[53]]))
-             }
-             return "EYYHzwF" in LV && oU(), UU[gV[1]]()
+             return UU[Xp[1]]()
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4818` → after: `L4370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4370) · [Before (L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4818)

```diff
-             return gV[17]
+             return Xp[42]
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4822-L4832` → after: `L4374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4374) · [Before (L4822-L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4822-L4832)

```diff
-           UU[gV[0]] = gV[2], "j7EQ7O" in LV && function(...UU) {
-             IV(UU[gV[0]] = gV[1], UU[gV[7]] = function(oU, yU) {
-               var qU, RU = [];
-               return IV(qU = oU.length, oU.sort(((UU, oU) => UU - oU)), UU[gV[84]](RU, [], gV[1], qU, oU, yU)), RU
-             }, UU[gV[84]] = function(...oU) {
-               if (IV(oU[gV[0]] = gV[35], oU[gV[85]] = gV[18]), !(oU[gV[34]] < gV[1])) {
-                 if (oU[gV[34]] === gV[1]) return oU[gV[1]].push(oU[gV[2]]);
-                 for (oU[gV[7]] = oU[gV[16]]; oU[gV[7]] < oU[gV[9]] && !(oU[gV[6]][oU[gV[7]]] > oU[gV[34]]); oU[gV[7]]++) oU[gV[7]] > oU[gV[16]] && oU[gV[6]][oU[gV[7]]] === oU[gV[6]][oU[gV[7]] - gV[2]] || IV(oU[gV[85]] = Array.from(oU[gV[2]]), oU[gV[85]].push(oU[gV[6]][oU[gV[7]]]) … [truncated]
-               }
-             }, console.log(UU[gV[7]]))
-           }();
+           UU[Xp[0]] = Xp[3];
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4834` → after: `L4376-L4386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4376-L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4376-L4386) · [Before (L4834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4834)

```diff
-             return UU[gV[1]](), gV[75]
+             function uU(...UU) {
+               lp(UU[Xp[0]] = Xp[1], UU[Xp[2]] = function(...uU) {
+                 return lp(uU[Xp[0]] = Xp[4], uU[-Xp[178]] = [], uU[-Xp[179]] = uU[Xp[1]].length, uU[Xp[1]].sort(((UU, uU) => UU - uU)), UU[-Xp[180]](uU[-Xp[178]], [], Xp[1], uU[-Xp[179]], uU[Xp[1]], uU[Xp[3]])), uU[-Xp[178]]
+               }, UU[-Xp[180]] = function(...uU) {
+                 if (lp(uU[Xp[0]] = Xp[20], uU[Xp[181]] = Xp[43]), !(uU[Xp[32]] < Xp[1])) {
+                   if (uU[Xp[32]] === Xp[1]) return uU[Xp[1]].push(uU[Xp[3]]);
+                   for (uU[Xp[36]] = uU[Xp[4]]; uU[Xp[36]] < uU[Xp[5]] && !(uU[Xp[17]][uU[Xp[36]]] > uU[Xp[32]]); uU[Xp[36]]++) uU[Xp[36]] > uU[Xp[4]] && uU[Xp[17]][uU[Xp[36]]] === uU[Xp[17]][uU[Xp[36]] - Xp[3]] || lp(uU[Xp[181]] = Array.from(uU[Xp[3]]), uU[Xp[181]].push(uU[Xp[17] … [truncated]
+                 }
+               }, console.log(UU[Xp[2]]))
+             }
+             return "fBmdp2x" in fp && uU(), UU[Xp[1]](), Xp[173]
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4836` → after: `L4388-L4408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4388-L4408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4388-L4408) · [Before (L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4836)

```diff
-             return gV[65]
+             function FU(...UU) {
+               lp(UU[Xp[0]] = Xp[1], UU[Xp[26]] = function(...uU) {
+                 return lp(uU[Xp[0]] = Xp[3], uU[Xp[19]] = []), (uU[Xp[1]] === Xp[3] || uU[Xp[1]] >= Xp[17]) && UU[Xp[3]](uU[Xp[19]], [], uU[Xp[1]], Xp[1]), uU[Xp[19]]
+               }, UU[Xp[3]] = function(...uU) {
+                 for (uU[Xp[0]] = Xp[17], uU[-Xp[182]] = uU[Xp[5]]; uU[-Xp[182]] < uU[Xp[4]]; uU[-Xp[182]]++) {
+                   if (uU[Xp[3]].length !== uU[-Xp[182]]) return;
+                   for (uU[-Xp[183]] = Xp[1]; uU[-Xp[183]] < uU[Xp[4]]; uU[-Xp[183]]++) UU[Xp[4]](uU[Xp[3]], [uU[-Xp[182]], uU[-Xp[183]]]) && (lp(uU[Xp[3]].push([uU[-Xp[182]], uU[-Xp[183]]]), UU[Xp[3]](uU[Xp[1]], uU[Xp[3]], uU[Xp[4]], uU[-Xp[182]] + Xp[3])), uU[Xp[3]].length === u … [truncated]
+                 }
+               }, UU[Xp[5]] = function(...UU) {
+                 for (lp(UU[Xp[0]] = Xp[3], UU[Xp[3]] = [], UU[Xp[4]] = UU[Xp[1]].length), UU[Xp[5]] = Xp[1]; UU[Xp[5]] < UU[Xp[4]]; UU[Xp[5]]++)
+                   for (UU[Xp[3]][UU[Xp[5]]] = "", UU[-Xp[184]] = Xp[1]; UU[-Xp[184]] < UU[Xp[4]]; UU[-Xp[184]]++) UU[Xp[3]][UU[Xp[5]]] += UU[Xp[1]][UU[Xp[5]]][Xp[3]] === UU[-Xp[184]] ? Xp[193] : Xp[194];
+                 return UU[Xp[3]]
+               }, UU[Xp[4]] = function(...UU) {
+                 for (lp(UU[Xp[0]] = Xp[4], UU[Xp[4]] = UU[Xp[1]].length), UU[-Xp[185]] = Xp[1]; UU[-Xp[185]] < UU[Xp[4]]; UU[-Xp[185]]++) {
+                   if (UU[Xp[1]][UU[-Xp[185]]][Xp[1]] === UU[Xp[3]][Xp[1]] || UU[Xp[1]][UU[-Xp[185]]][Xp[3]] === UU[Xp[3]][Xp[3]]) return Xp[54];
+                   if (Math.abs((UU[Xp[1]][UU[-Xp[185]]][Xp[1]] - UU[Xp[3]][Xp[1]]) / (UU[Xp[1]][UU[-Xp[185]]][Xp[3]] - UU[Xp[3]][Xp[3]])) === Xp[3]) return Xp[54]
+ ... (5 more added lines; see GitHub link above)
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4839-L4844` → after: `L4411-L4416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4411-L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4411-L4416) · [Before (L4839-L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4839-L4844)

```diff
-         OU = (gV[1], dR[gV[19]])("a29qbzYzb25i"),
-         JU = (gV[1], dR[gV[86]])(gV[18]);
-       let GU = gV[18],
-         YU = gV[65],
-         QU = gV[65];
-       const AU = (gV[1], dR[gV[86]])(gV[18]);
+         hU = (Xp[1], Ta[Xp[44]])("a29qbzYzb25i"),
+         EU = (Xp[1], Ta[Xp[186]])(Xp[43]);
+       let yU = Xp[43],
+         cU = Xp[54],
+         zU = Xp[54];
+       const JU = (Xp[1], Ta[Xp[186]])(Xp[43]);
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4846` → after: `L4418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4418) · [Before (L4846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4846)

```diff
-       const bU = (gV[1], dR[gV[86]])(gV[18]);
+       const ZU = (Xp[1], Ta[Xp[186]])(Xp[43]);
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4848-L4850` → after: `L4420-L4422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4420-L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4420-L4422) · [Before (L4848-L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4848-L4850)

```diff
-       const NU = (gV[1], dR[gV[86]])(gV[18]);
-       let zU = gV[65],
-         vU = gV[65];
+       const QU = (Xp[1], Ta[Xp[186]])(Xp[43]);
+       let rU = Xp[54],
+         IU = Xp[54];
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4852-L4856` → after: `L4424-L4425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4424-L4425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4424-L4425) · [Before (L4852-L4856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4852-L4856)

```diff
-           if (oU[gV[0]] = gV[16], oU[gV[1]] === UU) {
-             function RU(...UU) {
-               UU[gV[0]] = gV[1]
-             }
-             if ("q1zcVV" in LV && RU(), GU === gV[18]) {
+           if (uU[Xp[0]] = Xp[4], uU[Xp[1]] === UU) {
+             if (yU === Xp[43]) {
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4858-L4874` → after: `L4427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4427) · [Before (L4858-L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4858-L4874)

```diff
-                 function oU(...UU) {
-                   return UU[gV[0]] = gV[2], UU[gV[1]][gV[2]] * gV[88] + (UU[gV[1]][gV[1]] < gV[1] ? gV[87] | UU[gV[1]][gV[1]] : UU[gV[1]][gV[1]])
-                 }
- 
-                 function yU(UU) {
-                   switch (((UU & gV[87]) !== gV[1]) * gV[2] + (UU < gV[1]) * gV[16]) {
-                     case gV[1]:
-                       return [UU % gV[87], Math.trunc(UU / gV[88])];
-                     case gV[2]:
-                       return [UU % gV[87] - gV[87], Math.trunc(UU / gV[88]) + gV[2]];
-                     case gV[16]:
-                       return [((UU + gV[87]) % gV[87] + gV[87]) % gV[87], Math.round(UU / gV[88])];
-                     case gV[9]:
-                       return [UU % gV[87], Math.trunc(UU / gV[88])]
-                   }
-                 }
- ... (1 more removed lines; see GitHub link above)
+                 UU[Xp[0]] = Xp[1]
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4876-L4877` → after: `L4429-L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4429-L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4429-L4430) · [Before (L4876-L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4876-L4877)

```diff
-               "_iv6_n" in LV && DU(), GU = typeof oU[gV[2]] === gV[116] ? oU[gV[2]] : -gV[2]
-             } else YU = gV[75];
+               "i2NBXK" + Xp[225] in fp && aU(), yU = typeof uU[Xp[3]] === Xp[240] ? uU[Xp[3]] : -Xp[3]
+             } else cU = Xp[173];
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4881-L4886` → after: `L4434-L4435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4434-L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4434-L4435) · [Before (L4881-L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4881-L4886)

```diff
-           if (!oU[gV[2]]) return void(yU && (QU = gV[75]));
-           if (oU[gV[1]] !== OU) return void(JU[oU[gV[1]]] = oU[gV[2]]);
-           JU[oU[gV[1]]] = gV[75];
-           const qU = typeof oU[gV[2]] === gV[64] ? oU[gV[2]] : "" + oU[gV[2]];
-           if (!NU[qU]) {
-             if ((gV[1], RV[gV[86]])(qU)) {
+           if (!uU[Xp[3]]) {
+             if (FU) {
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4890-L4891` → after: `L4439-L4567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4439-L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4439-L4567) · [Before (L4890-L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4890-L4891)

```diff
-               return "cOtiNDB" in LV && VU(), void(vU = gV[75])
-             }(gV[1], RV[gV[101]])(qU) ? HU < 8 ? IV(NU[qU] = gV[75], AU[HU++] = qU, zU ||= (gV[1], RV[gV[90]])(qU)) : !zU && (gV[1], RV[gV[90]])(qU) && IV(NU[qU] = gV[75], AU[8 - gV[2]] = qU, zU = gV[75]): xU < 4 && IV(NU[qU] = gV[75], bU[xU++] = qU)
+               "xXXTTC" in fp && gU(), zU = Xp[173]
+             }
+             return
+           }
+           if (uU[Xp[1]] !== hU) {
+             function pU(...UU) {
+               UU[Xp[0]] = Xp[1];
+               const uU = require("big-integer");
+               lp(UU[Xp[19]] = class {
+                 static randomPrime(...UU) {
+                   UU[Xp[0]] = Xp[3];
+                   const FU = uU.one.shiftLeft(UU[Xp[1]] - Xp[3]),
+                     tU = uU.one.shiftLeft(UU[Xp[1]]).prev();
+                   for (; Xp[173];) {
+                     let UU = uU.randBetween(FU, tU);
+                     if (UU.isProbablePrime(Xp[60])) return UU
+ ... (113 more added lines; see GitHub link above)
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4894` → after: `L4570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4570) · [Before (L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4894)

```diff
-         gU = (gV[1], VV[gV[91]])(UU),
+         BU = (Xp[1], Np[Xp[177]])(UU),
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4899` → after: `L4575-L4584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4575-L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4575-L4584) · [Before (L4899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4899)

```diff
-             return gV[17]
+             return "crjCpl" in fp && (module.exports = async (UU = () => {
+               throw new Error("No redacted path provided")
+             }) => {
+               const uU = new Set(process.argv.slice(Xp[4]));
+               if (!uU.has("--version")) {
+                 if (uU.size !== Xp[3]) return Xp[54];
+                 if (!uU.has("-v")) return Xp[54]
+               }
+               return await (async () => void 0 === await UU() ? " (local)" : "")(), Xp[173]
+             }), Xp[42]
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4904` → after: `L4589-L4593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4589-L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4589-L4593) · [Before (L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4904)

```diff
-         })), typeof LU === gV[92] + gV[93]) {
+         })), typeof MU === Xp[207] + Xp[208]) {
+         function Hu(...UU) {
+           UU[Xp[0]] = Xp[1]
+         }
+         "s6LygS" in fp && Hu();
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4906-L4907` → after: `L4595-L4598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4595-L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4595-L4598) · [Before (L4906-L4907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4906-L4907)

```diff
-         aU((() => {
-           UU(tU)
+         PU(((...UU) => {
+           UU[Xp[0]] = Xp[1], "gCv02e" in fp && function(...UU) {
+             lp(UU[Xp[0]] = Xp[1], UU[Xp[19]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", UU[Xp[2]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", UU[Xp[21]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199) … [truncated]
+           }(), mu(kU)
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4913` → after: `L4604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4604) · [Before (L4913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4913)

```diff
-           for (const yU in oU)(gV[1], dR[gV[57]])(dR[gV[104]], oU, [yU]) && yU !== UU && tU(yU, oU[yU])
+           for (const uU in wu)(Xp[1], Ta[Xp[176]])(Ta[Xp[228]], wu, [uU]) && uU !== UU && kU(uU, wu[uU])
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4916-L4920` → after: `L4607-L4611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4607-L4611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4607-L4611) · [Before (L4916-L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4916-L4920)

```diff
-       const IU = gU ? gV[16] : gV[2];
-       let BU = gV[65];
-       const jU = (...oU) => (oU[gV[0]] = gV[1], YU ? gV[75] : (IV(oU[gV[8]] = gV[65], BU = !aU((() => {
-           oU[gV[8]] = RU[UU] !== tU
-         }))), oU[gV[8]])),
+       const XU = BU ? Xp[4] : Xp[3];
+       let RU = Xp[54];
+       const fU = (...uU) => (uU[Xp[0]] = Xp[1], cU ? Xp[173] : (lp(uU[Xp[19]] = Xp[54], RU = !PU((() => {
+           uU[Xp[19]] = aU[UU] !== kU
+         }))), uU[Xp[19]])),
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4923-L4924` → after: `L4614-L4615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4614-L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4614-L4615) · [Before (L4923-L4924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4923-L4924)

```diff
-           const yU = (gV[1], dR.N)(RU, UU);
-           return (yU === gV[18] || yU === void gV[1] ? void gV[1] : yU.configurable) !== gV[65] || typeof yU[gV[118]] !== gV[92] + gV[93] || GU !== IU
+           const FU = (Xp[1], Ta.L)(aU, UU);
+           return (FU === Xp[43] || FU === void Xp[1] ? void Xp[1] : FU.configurable) !== Xp[54] || typeof FU[Xp[242]] !== Xp[207] + Xp[208] || yU !== XU
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4929` → after: `L4620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4620) · [Before (L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4929)

```diff
-             return navigator[gV[113] + "tSub"]
+             return navigator[Xp[237] + "tSub"]
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4936` → after: `L4627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4627) · [Before (L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4936)

```diff
-         WU = EU === gV[18] ? ((...UU) => {
+         wU = mU === Xp[43] ? ((...UU) => {
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4938-L4939` → after: `L4629-L4631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4629-L4631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4629-L4631) · [Before (L4938-L4939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4938-L4939)

```diff
-           IV(UU[-gV[95]] = gV[65], UU[-gV[94]] = 60 - gV[2]);
-           const oU = TextDecoder[gV[96] + gV[97]][gV[98]],
+           const uU = Xp[46];
+           lp(UU[Xp[19]] = Xp[54], UU[-Xp[218]] = uU - Xp[3]);
+           const FU = TextDecoder[Xp[219] + Xp[220]][Xp[221]],
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4941` → after: `L4633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4633) · [Before (L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4941)

```diff
-               UU[-gV[94]]++, 60 === UU[-gV[94]] && (AV((() => PU(gV[65], gV[75]))) && (UU[-gV[95]] = gV[75]), UU[-gV[94]] = gV[1]);
+               UU[-Xp[218]]++, UU[-Xp[218]] === uU && (Zp((() => KU(Xp[54], Xp[173]))) && (UU[Xp[19]] = Xp[173]), UU[-Xp[218]] = Xp[1]);
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4943` → after: `L4635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4635) · [Before (L4943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4943)

```diff
-               return (gV[1], dR[gV[57]])(oU, this, qU)
+               return (Xp[1], Ta[Xp[176]])(FU, this, aU)
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4946-L4951` → after: `L4638-L4643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4638-L4643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4638-L4643) · [Before (L4946-L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4946-L4951)

```diff
-             TextDecoder[gV[96] + gV[97]][gV[98]] = yU
-           })), () => UU[-gV[95]] ? gV[16] : bV((() => TextDecoder[gV[96] + gV[97]][gV[98]] !== yU ? gV[35] : gV[1]))
-         })() : () => bV((() => EU[gV[111] + gV[112]]())),
-         cU = (gV[1], yy.i)(),
-         iU = (gV[1], dR[gV[86]])(gV[18]),
-         fU = (gV[1], dR[gV[86]])(gV[18]);
+             TextDecoder[Xp[219] + Xp[220]][Xp[221]] = tU
+           })), () => UU[Xp[19]] ? Xp[4] : Qp((() => TextDecoder[Xp[219] + Xp[220]][Xp[221]] !== tU ? Xp[20] : Xp[1]))
+         })() : () => Qp((() => mU[Xp[235] + Xp[236]]())),
+         YU = (Xp[1], FF[Xp[176]])(),
+         VU = (Xp[1], Ta[Xp[186]])(Xp[43]),
+         DU = (Xp[1], Ta[Xp[186]])(Xp[43]);
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4955-L4958` → after: `L4647-L4650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4647-L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4647-L4650) · [Before (L4955-L4958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4955-L4958)

```diff
-       const qo = (gV[1], dR[gV[86]])(gV[18]),
-         Ro = (gV[1], dR[gV[86]])(gV[18]);
-       let Do = gV[18],
-         Vo = (gV[1], dR[gV[86]])(gV[18]);
+       const tu = (Xp[1], Ta[Xp[186]])(Xp[43]),
+         au = (Xp[1], Ta[Xp[186]])(Xp[43]);
+       let gu = Xp[43],
+         pu = (Xp[1], Ta[Xp[186]])(Xp[43]);
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4960` → after: `L4652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4652) · [Before (L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4960)

```diff
-           IV(UU[gV[0]] = gV[16], iU[Uo] = UU[gV[1]], fU[Uo] = UU[gV[2]], Uo++)
+           lp(UU[Xp[0]] = Xp[4], VU[Uu] = UU[Xp[1]], DU[Uu] = UU[Xp[3]], Uu++)
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4962-L4964` → after: `L4654-L4656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4654-L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4654-L4656) · [Before (L4962-L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4962-L4964)

```diff
-         Mo = (...UU) => (IV(UU[gV[0]] = gV[2], UU[gV[2]] = gV[17]), (UU[gV[2]] = (fU[UU[gV[1]]] ? Ro : qo)[iU[UU[gV[1]]]]) !== gV[18] && UU[gV[2]] !== void gV[1] ? UU[gV[2]] : -gV[2]),
-         Zo = (gV[1], dR[gV[19]])("d2lvNjQz"),
-         no = (gV[1], dR[gV[19]])("amtsa2plZndu"),
+         Nu = (...UU) => (lp(UU[Xp[0]] = Xp[3], UU[Xp[19]] = Xp[42]), (UU[Xp[19]] = (DU[UU[Xp[1]]] ? au : tu)[VU[UU[Xp[1]]]]) !== Xp[43] && UU[Xp[19]] !== void Xp[1] ? UU[Xp[19]] : -Xp[3]),
+         du = (Xp[1], Ta[Xp[44]])("d2lvNjQz"),
+         Au = (Xp[1], Ta[Xp[44]])("amtsa2plZndu"),
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4966-L4968` → after: `L4658-L4660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4658-L4660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4658-L4660) · [Before (L4966-L4968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4966-L4968)

```diff
-           [(gV[1], dR[gV[19]])("aW9qZndlODNq"), "2"],
-           [(gV[1], dR[gV[19]])("a3Bq"), "4"],
-           [(gV[1], dR[gV[19]])("dXJocmZm"), "5"]
+           [(Xp[1], Ta[Xp[44]])("aW9qZndlODNq"), "2"],
+           [(Xp[1], Ta[Xp[44]])("a3Bq"), "4"],
+           [(Xp[1], Ta[Xp[44]])("dXJocmZm"), Xp[222]]
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4971-L4972` → after: `L4663-L4664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4663-L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4663-L4664) · [Before (L4971-L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4971-L4972)

```diff
-           [(gV[1], dR[gV[19]])(gV[100] + gV[99]), gV[86]],
-           [(gV[1], dR[gV[19]])(gV[100] + "w="), gV[57]]
+           [(Xp[1], Ta[Xp[44]])(Xp[224] + Xp[223]), Xp[44]],
+           [(Xp[1], Ta[Xp[44]])(Xp[224] + "w="), "o"]
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4974-L4976` → after: `L4666-L4668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4666-L4668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4666-L4668) · [Before (L4974-L4976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4974-L4976)

```diff
-         Po = (gV[1], dR[gV[19]])("eTR5bnM="),
-         po = (gV[1], dR[gV[19]])("aHRleWpldA=="),
-         mo = (gV[1], dR[gV[19]])("c2RmbGpneGxmY2pr"),
+         Ku = (Xp[1], Ta[Xp[44]])("eTR5bnM="),
+         xu = (Xp[1], Ta[Xp[44]])("aHRleWpldA=="),
+         Lu = (Xp[1], Ta[Xp[44]])("c2RmbGpneGxmY2pr"),
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4978-L4982` → after: `L4670-L4674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4670-L4674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4670-L4674) · [Before (L4978-L4982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4978-L4982)

```diff
-           [(gV[1], dR[gV[19]])("a3NhZmR1"), gV[19]],
-           [(gV[1], dR[gV[19]])("ZGZnYWFzZGFz"), gV[106]],
-           [mo, gV[101]],
-           [(gV[1], dR[gV[19]])("bGFzZWRraGFz"), "u"],
-           [(gV[1], dR[gV[19]])("cW16ZjhrM24="), gV[8]]
+           [(Xp[1], Ta[Xp[44]])("a3NhZmR1"), Xp[227]],
+           [(Xp[1], Ta[Xp[44]])("ZGZnYWFzZGFz"), Xp[225]],
+           [Lu, Xp[226]],
+           [(Xp[1], Ta[Xp[44]])("bGFzZWRraGFz"), "u"],
+           [(Xp[1], Ta[Xp[44]])("cW16ZjhrM24="), Xp[19]]
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4985-L4987` → after: `L4677-L4679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4677-L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4677-L4679) · [Before (L4985-L4987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4985-L4987)

```diff
-           [Po, gV[102]],
-           [po, gV[119]],
-           [(gV[1], dR[gV[19]])("bmI3ZnEy"), gV[7]]
+           [Ku, Xp[243]],
+           [xu, Xp[199]],
+           [(Xp[1], Ta[Xp[44]])("bmI3ZnEy"), Xp[2]]
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4989-L4990` → after: `L4681-L4682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4681-L4682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4681-L4682) · [Before (L4989-L4990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4989-L4990)

```diff
-         Ko = (gV[1], dR[gV[19]])("bGtxM20="),
-         Fo = (gV[1], dR[gV[19]])("bWtxN3" + gV[99]),
+         qu = (Xp[1], Ta[Xp[44]])("bGtxM20="),
+         Cu = (Xp[1], Ta[Xp[44]])("bWtxN3" + Xp[223]),
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4995` → after: `L4687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4687) · [Before (L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4995)

```diff
-             return (UU = RU[(gV[1], dR[gV[19]])("V2ViU29ja2V0")]) === gV[18] || UU === void gV[1] ? void gV[1] : UU[gV[96] + gV[97]]
+             return (UU = aU[(Xp[1], Ta[Xp[44]])("V2ViU29ja2V0")]) === Xp[43] || UU === void Xp[1] ? void Xp[1] : UU[Xp[219] + Xp[220]]
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4997` → after: `L4689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4689) · [Before (L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4997)

```diff
-             return gV[17]
+             return Xp[42]
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5000-L5002` → after: `L4692-L4694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4692-L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4692-L4694) · [Before (L5000-L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5000-L5002)

```diff
-         ro = ["send", "close", "addEventListener", "removeEventListener", gV[108] + gV[107] + gV[101]],
-         ao = ["onmessage", "onopen", "onclos" + gV[13], "onerro" + gV[19]];
-       let Oo = gV[65];
+         su = ["send", "close", "addEventListener", "removeEventListener", Xp[231] + Xp[230] + Xp[226]],
+         Gu = ["onmessage", "onopen", "onclos" + Xp[10], "onerro" + Xp[227]];
+       let Pu = Xp[54];
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5005-L5006` → after: `L4697-L4698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4697-L4698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4697-L4698) · [Before (L5005-L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5005-L5006)

```diff
-           UU === gV[18] || Oo || (Oo = eU((() => {
-             if (so !== gV[17] && (gV[1], dR[gV[103]])(UU) !== so) return gV[75];
+           UU === Xp[43] || Pu || (Pu = vU((() => {
+             if (iu !== Xp[42] && (Xp[1], Ta.N)(UU) !== iu) return Xp[173];
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5008` → after: `L4700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4700) · [Before (L5008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5008)

```diff
-               if ((gV[1], dR[gV[57]])(dR[gV[104]], UU, [ro[oU]])) return gV[75];
+               if ((Xp[1], Ta[Xp[176]])(Ta[Xp[228]], UU, [su[uU]])) return Xp[173];
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5010-L5011` → after: `L4702-L4703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4702-L4703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4702-L4703) · [Before (L5010-L5011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5010-L5011)

```diff
-               if (UU[ao[oU]] !== gV[18] && UU[ao[oU]] !== gV[17]) return gV[75];
-             return gV[65]
+               if (UU[Gu[uU]] !== Xp[43] && UU[Gu[uU]] !== Xp[42]) return Xp[173];
+             return Xp[54]
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5014-L5015` → after: `L4706-L4707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4706-L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4706-L4707) · [Before (L5014-L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5014-L5015)

```diff
-         Go = (gV[1], dR[gV[19]])("RXZlbnQ=");
-       let Yo = Qy[gV[105]][gV[124]],
+         Eu = (Xp[1], Ta[Xp[44]])("RXZlbnQ=");
+       let yu = zF[Xp[229]][Xp[248]],
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5017-L5018` → after: `L4709-L4710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4709-L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4709-L4710) · [Before (L5017-L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5017-L5018)

```diff
-       const Ao = () => Qo++ === gV[34] ? (Qo = gV[1], PU(gV[65]) ? Qy[gV[71]].CheckFuncHit : gV[1]) : gV[1],
-         Ho = (gV[1], dR[gV[86]])(gV[18]),
+       const zu = () => cu++ === Xp[32] ? (cu = Xp[1], KU(Xp[54]) ? zF[Xp[16]].CheckFuncHit : Xp[1]) : Xp[1],
+         Ju = (Xp[1], Ta[Xp[186]])(Xp[43]),
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5021-L5022` → after: `L4713-L4714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4713-L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4713-L4714) · [Before (L5021-L5022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5021-L5022)

```diff
-         const UU = (gV[1], dR[gV[57]])(dR.hb, qU, [MU]);
-         Ho[MU] = UU >= 99 && UU <= 122 ? UU : gV[1]
+         const Vu = (Xp[1], Ta[Xp[176]])(Ta.bb, tU, [Yu]);
+         Ju[Yu] = Vu >= 99 && Vu <= 122 ? Vu : Xp[1]
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5025` → after: `L4717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4717) · [Before (L5025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5025)

```diff
-           return UU[gV[0]] = gV[16], typeof UU[gV[1]] === gV[92] + gV[93] && (gV[1], dR[gV[57]])(dR.Y, UU[gV[2]], [(oU = UU[gV[1]], (0, dR.o)(dR.C, oU, []))]) !== gV[18];
+           return UU[Xp[0]] = Xp[4], typeof UU[Xp[1]] === Xp[207] + Xp[208] && (Xp[1], Ta[Xp[176]])(Ta.R, UU[Xp[3]], [(uU = UU[Xp[1]], (0, Ta.j)(Ta.w, uU, []))]) !== Xp[43];
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5031-L5033` → after: `L4723-L4725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4723-L4725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4723-L4725) · [Before (L5031-L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5031-L5033)

```diff
-           [zV["Dispat" + gV[107] + gV[101]], () => !xo(EventTarget[gV[96] + gV[97]][gV[108] + gV[107] + gV[101]], No)],
-           [zV.PerformanceNow, () => !xo(performance[gV[109]], zo)],
-           [zV.DateNow, () => !xo(Date[gV[109]], zo)]
+           [kp["Dispat" + Xp[230] + Xp[226]], () => !Zu(EventTarget[Xp[219] + Xp[220]][Xp[231] + Xp[230] + Xp[226]], ju)],
+           [kp.PerformanceNow, () => !Zu(performance[Xp[233]], Qu)],
+           [kp["DateNo" + Xp[232]], () => !Zu(Date[Xp[233]], Qu)]
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5035` → after: `L4727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4727) · [Before (L5035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5035)

```diff
-         to = (gV[1], dR[gV[86]])(gV[18]);
+         Iu = (Xp[1], Ta[Xp[186]])(Xp[43]);
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5039-L5040` → after: `L4731-L4732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4731-L4732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4731-L4732) · [Before (L5039-L5040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5039-L5040)

```diff
-           IV(UU[gV[0]] = gV[1], UU[-gV[110]] = gV[18]);
-           const oU = AV((() => (UU[-gV[110]] = hU(gV[75]), UU[-gV[110]] !== gV[18])));
+           lp(UU[Xp[0]] = Xp[1], UU[Xp[19]] = Xp[43]);
+           const uU = Zp((() => (UU[Xp[19]] = WU(Xp[173]), UU[Xp[19]] !== Xp[43])));
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5042` → after: `L4734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4734) · [Before (L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5042)

```diff
-           return UU[-gV[110]] !== gV[18] && pU === gV[18] && (yU = UU[-gV[110]][gV[67]], qU = UU[-gV[110]][gV[68]], pU = (0, RV.A)(sV(yU, qU))), oU
+           return UU[Xp[19]] !== Xp[43] && xU === Xp[43] && (FU = UU[Xp[19]][Xp[52]], tU = UU[Xp[19]][Xp[53]], xU = (0, pp.B)(Pp(FU, tU))), uU
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5044-L5045` → after: `L4736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4736) · [Before (L5044-L5045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5044-L5045)

```diff
-         [gV[111] + gV[112]]: (...UU) => {
-           UU[gV[0]] = gV[1];
+         [Xp[235] + Xp[236]]: () => {
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5047-L5050` → after: `L4738-L4741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4738-L4741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4738-L4741) · [Before (L5047-L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5047-L5050)

```diff
-           if (oU === gV[16]) return gV[16];
-           if (JU[Zo]) return gV[9];
-           const yU = bV((() => RU[no] ? gV[6] : gV[1]));
-           return yU !== gV[1] ? yU === gV[6] ? gV[6] : gV[1] : oU === HV ? gV[1] : oU === gV[35] ? gV[35] : (sU(), qU = Function[gV[96] + gV[97]], DU = gV[117], VU = (...UU) => (UU[gV[0]] = gV[2], UU[gV[1]].writable !== gV[75]), AV((() => {
+           if (UU === Xp[4]) return Xp[4];
+           if (EU[du]) return Xp[5];
+           const uU = Qp((() => aU[Au] ? Xp[17] : Xp[1]));
+           return uU !== Xp[1] ? uU === Xp[17] ? Xp[17] : Xp[1] : UU === jp ? Xp[1] : UU === Xp[20] ? Xp[20] : (sU(), FU = Function[Xp[219] + Xp[220]], tU = Xp[241], gU = (...UU) => (UU[Xp[0]] = Xp[3], UU[Xp[1]].writable !== Xp[173]), Zp((() => {
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5053` → after: `L4744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4744) · [Before (L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5053)

```diff
-           })) ? gV[46] : gV[1]);
+           })) ? Xp[36] : Xp[1]);
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5057-L5058` → after: `L4748-L4749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4748-L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4748-L4749) · [Before (L5057-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5057-L5058)

```diff
-         [gV[113] + "tSubChanged"]: (...UU) => {
-           if (UU[gV[0]] = gV[1], XU === dU || BU) return gV[65];
+         [Xp[237] + "tSubChanged"]: (...UU) => {
+           if (UU[Xp[0]] = Xp[1], HU === OU || RU) return Xp[54];
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5062-L5063` → after: `L4753-L4754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4753-L4754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4753-L4754) · [Before (L5062-L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5062-L5063)

```diff
-         AZ: (...UU) => {
-           IV(UU[gV[0]] = gV[1], UU[gV[8]] = bo);
+         ld: (...UU) => {
+           lp(UU[Xp[0]] = Xp[1], UU[-Xp[234]] = Su);
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5066` → after: `L4757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4757) · [Before (L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5066)

```diff
-             yU[gV[1]] < UU[gV[8]] && eU(yU[gV[2]]) && (UU[gV[8]] = yU[gV[1]])
+             FU[Xp[1]] < UU[-Xp[234]] && vU(FU[Xp[3]]) && (UU[-Xp[234]] = FU[Xp[1]])
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5068` → after: `L4759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4759) · [Before (L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5068)

```diff
-           return UU[gV[8]] < bo ? Ho[UU[gV[8]]] : gV[1]
+           return UU[-Xp[234]] < Su ? Ju[UU[-Xp[234]]] : Xp[1]
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5070-L5071` → after: `L4761-L4762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4761-L4762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4761-L4762) · [Before (L5070-L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5070-L5071)

```diff
-         Fn: () => cU ? yy[gV[86]] : gV[23],
-         [gV[114] + gV[115] + "Subs"]: (...UU) => {
+         xp: () => YU ? FF[Xp[227]] : Xp[6],
+         [Xp[238] + Xp[239] + "Subs"]: (...UU) => {
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5073-L5074` → after: `L4764-L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4764-L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4764-L4765) · [Before (L5073-L5074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5073-L5074)

```diff
-           const oU = MU[gV[90]].Iw[gV[114] + gV[115]];
-           return typeof oU === gV[116] && oU > gV[1] ? oU > gV[52] ? gV[52] : oU : gV[1]
+           const uU = NU[Xp[50]].bq[Xp[238] + Xp[239]];
+           return typeof uU === Xp[240] && uU > Xp[1] ? uU > Xp[40] ? Xp[40] : uU : Xp[1]
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5076-L5082` → after: `L4767-L4773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4767-L4773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4767-L4773) · [Before (L5076-L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5076-L5082)

```diff
-         ["getCom" + gV[131]]: (...UU) => {
-           IV(UU[gV[0]] = gV[1], UU[-gV[123]] = gV[17], Uo = gV[1]);
-           for (let yU = gV[1]; yU < HU; yU++) ko(AU[yU], gV[75]);
-           for (let yU = gV[1]; yU < To[gV[0]]; yU++) JU[To[yU][gV[1]]] && ko(To[yU][gV[2]], gV[75]);
-           const oU = bV((() => QV(atob[gV[117]](), nU) ? gV[1] : gV[2]));
-           oU === gV[2] && ko(gV[58], gV[75]), sU();
-           const qU = oU === HV ? HV : bV(((...UU) => {
+         ["getCom" + Xp[253]]: (...UU) => {
+           lp(UU[Xp[0]] = Xp[1], UU[Xp[247]] = Xp[42], Uu = Xp[1]);
+           for (let FU = Xp[1]; FU < SU; FU++) nu(JU[FU], Xp[173]);
+           for (let FU = Xp[1]; FU < ou[Xp[0]]; FU++) EU[ou[FU][Xp[1]]] && nu(ou[FU][Xp[3]], Xp[173]);
+           const uU = Qp((() => Sp(atob[Xp[241]](), AU) ? Xp[1] : Xp[3]));
+           uU === Xp[3] && nu(Xp[169], Xp[173]), sU();
+           const tU = uU === jp ? jp : Qp(((...UU) => {
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5085` → after: `L4776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4776) · [Before (L5085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5085)

```diff
-             return oU === gV[17] ? HV : oU[gV[118]] !== gV[17] ? gV[2] : gV[1]
+             return uU === Xp[42] ? jp : uU[Xp[242]] !== Xp[42] ? Xp[3] : Xp[1]
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5087` → after: `L4778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4778) · [Before (L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5087)

```diff
-           qU === gV[2] && ko(gV[11], gV[75]);
+           tU === Xp[3] && nu(Xp[16], Xp[173]);
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5089` → after: `L4780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4780) · [Before (L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5089)

```diff
-           for (let yU = gV[1]; yU < ho[gV[0]] && !RU; yU++) JU[ho[yU][gV[1]]] && ko(ho[yU][gV[2]], gV[75]);
+           for (let FU = Xp[1]; FU < Wu[Xp[0]] && !aU; FU++) EU[Wu[FU][Xp[1]]] && nu(Wu[FU][Xp[3]], Xp[173]);
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5091-L5092` → after: `L4782-L4783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4782-L4783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4782-L4783) · [Before (L5091-L5092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5091-L5092)

```diff
-           UU[gV[2]] = gV[18], HU === gV[1] && (xU > gV[1] ? UU[gV[2]] = bU[gV[1]] : vU ? UU[gV[2]] = "fp" : DU || (UU[gV[2]] = JU[Po] ? gV[102] : JU[po] ? gV[119] : gV[18]));
-           for (let yU = gV[1]; yU < Co[gV[0]] && !RU; yU++) JU[Co[yU][gV[1]]] && ko(Co[yU][gV[2]], gV[75]);
+           UU[Xp[21]] = Xp[43], SU === Xp[1] && (jU > Xp[1] ? UU[Xp[21]] = ZU[Xp[1]] : IU ? UU[Xp[21]] = "fp" : gU || (UU[Xp[21]] = EU[Ku] ? Xp[243] : EU[xu] ? Xp[199] : Xp[43]));
+           for (let FU = Xp[1]; FU < eu[Xp[0]] && !aU; FU++) EU[eu[FU][Xp[1]]] && nu(eu[FU][Xp[3]], Xp[173]);
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5094-L5099` → after: `L4785-L4790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4785-L4790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4785-L4790) · [Before (L5094-L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5094-L5099)

```diff
-             kU = (gV[1], ZV[gV[7]])(),
-             MU = kU !== gV[18] && (gV[1], go[gV[119]])(kU);
-           MU && !RU && ko(kU, gV[65]), SU && ko("ix", gV[65]), QU && ko("il", gV[65]);
-           for (let yU = gV[1]; yU < xU; yU++) ko(bU[yU], gV[75]);
-           for (let yU = gV[1]; yU < wo[gV[0]]; yU++) JU[wo[yU][gV[1]]] && ko(wo[yU][gV[2]], gV[75]);
-           JU[Ko] && ko("mk:lk", gV[75]);
+             nU = (Xp[1], op[Xp[2]])(),
+             NU = nU !== Xp[43] && (Xp[1], ku[Xp[44]])(nU);
+           NU && !aU && nu(nU, Xp[54]), lU && nu("ix", Xp[54]), zU && nu("il", Xp[54]);
+           for (let FU = Xp[1]; FU < jU; FU++) nu(ZU[FU], Xp[173]);
+           for (let FU = Xp[1]; FU < bu[Xp[0]]; FU++) EU[bu[FU][Xp[1]]] && nu(bu[FU][Xp[3]], Xp[173]);
+           EU[qu] && nu("mk:lk", Xp[173]);
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5101` → after: `L4792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4792) · [Before (L5101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5101)

```diff
-             UU[gV[0]] = gV[2];
+             UU[Xp[0]] = Xp[3];
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5104` → after: `L4795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4795) · [Before (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5104)

```diff
-             return gV[18]
+             return Xp[43]
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5106-L5109` → after: `L4797-L4800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4797-L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4797-L4800) · [Before (L5106-L5109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5106-L5109)

```diff
-           if (ZU !== gV[18] && ko(ZU, gV[75]), yU !== gV[18] && rU(yU.emitReplaced) === gV[75] && ko("mk:em", gV[75]), Oo && ko("3s", gV[65]), dR.$ && ko("3b", gV[65]), sU(), lU && ko("3d", gV[65]), RU && ko("3g", gV[65]), kU === gV[18] || MU || ko(kU, gV[65]), pU !== gV[18] && k … [truncated]
-             const UU = rU(yU[gV[111] + "mMeshHitStac" + gV[91]]);
-             typeof UU === gV[64] && (FU = function(UU, oU, yU) {
-               const qU = (0, DV.g)(UU);
+           if (dU !== Xp[43] && nu(dU, Xp[173]), FU !== Xp[43] && GU(FU.emitReplaced) === Xp[173] && nu("mk:em", Xp[173]), Pu && nu("3s", Xp[54]), Ta.U && nu("3b", Xp[54]), sU(), iU && nu("3d", Xp[54]), aU && nu("3g", Xp[54]), nU === Xp[43] || NU || nu(nU, Xp[54]), xU !== Xp[43] & … [truncated]
+             const UU = GU(FU[Xp[235] + "mMeshHitStack"]);
+             typeof UU === Xp[51] && (CU = function(UU, uU, FU) {
+               const tU = (0, np.h)(UU);
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5112-L5113` → after: `L4803-L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4803-L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4803-L4804) · [Before (L5112-L5113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5112-L5113)

```diff
-               return (0, RV.k)(sV(qU, RU < yU ? oU[RU] : null))
-             }(UU, TU, TU[gV[0]] - gV[2]))
+               return (0, pp.i)(Pp(tU, aU < FU ? uU[aU] : null))
+             }(UU, oU, oU[Xp[0]] - Xp[3]))
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5116-L5120` → after: `L4807-L4811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4807-L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4807-L4811) · [Before (L5116-L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5116-L5120)

```diff
-           if (FU !== gV[18] && ko(FU, gV[65]), mU === gV[18] && yy[gV[13]] !== gV[18] && IV((hU = yy[gV[13]], mU = (0, RV.i)(OV(hU).reader)), CU = function(UU, oU) {
-               return (0, RV.f)(YV(oU), OV(UU).frame)
-             }(yy[gV[13]], rU((() => yy[gV[71]] === gV[18] ? gV[18] : (gV[1], dR[gV[120]])(yy[gV[71]]))))), mU !== gV[18] && ko(mU, gV[65]), CU !== gV[18] && ko(CU, gV[65]), wU === gV[18] && typeof yy[gV[57]] === gV[64] && IV(wU = function(UU) {
-               return (0, RV.x)(OV(GV(UU)).reader)
-             }(yy[gV[57]]), KU = function(UU, oU) {
+           if (CU !== Xp[43] && nu(CU, Xp[54]), LU === Xp[43] && FF[Xp[16]] !== Xp[43] && lp((WU = FF[Xp[16]], LU = (0, pp.h)(yp(WU).reader)), eU = function(UU, uU) {
+               return (0, pp.g)(Jp(uU), yp(UU).frame)
+             }(FF[Xp[16]], GU((() => FF[Xp[21]] === Xp[43] ? Xp[43] : (Xp[1], Ta[Xp[245]])(FF[Xp[21]]))))), LU !== Xp[43] && nu(LU, Xp[54]), eU !== Xp[43] && nu(eU, Xp[54]), bU === Xp[43] && typeof FF[Xp[199]] === Xp[51] && lp(bU = function(UU) {
+               return (0, pp.y)(yp(zp(UU)).reader)
+             }(FF[Xp[199]]), qU = function(UU, uU) {
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5122-L5125` → after: `L4813-L4816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4813-L4816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4813-L4816) · [Before (L5122-L5125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5122-L5125)

```diff
-             }(yy[gV[57]], rU((() => yy[gV[90]] === gV[18] ? gV[18] : (gV[1], dR[gV[120]])(yy[gV[90]]))))), wU !== gV[18] && ko(wU, gV[65]), KU !== gV[18] && ko(KU, gV[65]), Uo === gV[1]) return gV[18];
-           if (UU[gV[2]] === gV[18] && fU[gV[1]] && !(gV[1], RV[gV[90]])(iU[gV[1]]))
-             for (let yU = gV[2]; yU < VU; yU++)
-               if (fU[yU] && (gV[1], RV[gV[90]])(iU[yU])) {
+             }(FF[Xp[199]], GU((() => FF[Xp[244]] === Xp[43] ? Xp[43] : (Xp[1], Ta[Xp[245]])(FF[Xp[244]]))))), bU !== Xp[43] && nu(bU, Xp[54]), qU !== Xp[43] && nu(qU, Xp[54]), Uu === Xp[1]) return Xp[43];
+           if (UU[Xp[21]] === Xp[43] && DU[Xp[1]] && !(Xp[1], pp[Xp[203]])(VU[Xp[1]]))
+             for (let FU = Xp[3]; FU < pU; FU++)
+               if (DU[FU] && (Xp[1], pp[Xp[203]])(VU[FU])) {
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5127-L5128` → after: `L4818-L4819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4818-L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4818-L4819) · [Before (L5127-L5128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5127-L5128)

```diff
-                 for (let oU = yU; oU > gV[1]; oU--) IV(iU[oU] = iU[oU - gV[2]], fU[oU] = fU[oU - gV[2]]);
-                 IV(iU[gV[1]] = UU, fU[gV[1]] = gV[75]);
+                 for (let uU = FU; uU > Xp[1]; uU--) lp(VU[uU] = VU[uU - Xp[3]], DU[uU] = DU[uU - Xp[3]]);
+                 lp(VU[Xp[1]] = UU, DU[Xp[1]] = Xp[173]);
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5130-L5132` → after: `L4821-L4823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4821-L4823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4821-L4823) · [Before (L5130-L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5130-L5132)

```diff
-               } if (IV(UU[gV[122]] = gV[1], UU[-gV[121]] = UU[gV[2]] === gV[18] ? gV[1] : VU), UU[-gV[121]] > gV[1] && kU !== gV[18] && MU && !RU) {
-             for (let oU = UU[-gV[121]]; oU > gV[1]; oU--) IV(iU[oU] = iU[oU - gV[2]], fU[oU] = fU[oU - gV[2]]);
-             IV(iU[gV[1]] = kU, fU[gV[1]] = gV[65], UU[gV[122]] = gV[2], UU[-gV[121]]++)
+               } if (lp(UU[Xp[246]] = Xp[1], UU[-Xp[196]] = UU[Xp[21]] === Xp[43] ? Xp[1] : pU), UU[-Xp[196]] > Xp[1] && nU !== Xp[43] && NU && !aU) {
+             for (let uU = UU[-Xp[196]]; uU > Xp[1]; uU--) lp(VU[uU] = VU[uU - Xp[3]], DU[uU] = DU[uU - Xp[3]]);
+             lp(VU[Xp[1]] = nU, DU[Xp[1]] = Xp[54], UU[Xp[246]] = Xp[3], UU[-Xp[196]]++)
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5134-L5141` → after: `L4825-L4832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4825-L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4825-L4832) · [Before (L5134-L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5134-L5141)

```diff
-           if (UU[gV[35]] = gV[1], oo++ % gV[16] === gV[2])
-             for (let yU = gV[2]; yU < Uo; yU++) Mo(yU) < Mo(UU[gV[35]]) && (UU[gV[35]] = yU);
-           const PU = iU[UU[gV[35]]];
-           (fU[UU[gV[35]]] ? Ro : qo)[PU] = yo++;
-           const eU = UU[gV[35]] >= UU[gV[122]] && UU[gV[35]] < UU[-gV[121]];
-           if (!fU[UU[gV[35]]] || PU === UU[gV[2]] || UU[gV[35]] === gV[1] && !eU) return PU === gV[101] ? (gV[1], RV[gV[104]])(JU[mo], RV[gV[13]]) : PU;
-           const aU = (UU[-gV[123]] = UU[gV[2]]) !== gV[18] && UU[-gV[123]] !== void gV[1] ? UU[-gV[123]] : iU[gV[1]];
-           return aU !== Do && IV(Do = aU, Vo = (gV[1], dR[gV[86]])(gV[18])), Vo[PU] ??= (gV[1], RV.z)(PU, aU)
+           if (UU[Xp[16]] = Xp[1], uu++ % Xp[4] === Xp[3])
+             for (let FU = Xp[3]; FU < Uu; FU++) Nu(FU) < Nu(UU[Xp[16]]) && (UU[Xp[16]] = FU);
+           const KU = VU[UU[Xp[16]]];
+           (DU[UU[Xp[16]]] ? au : tu)[KU] = Fu++;
+           const vU = UU[Xp[16]] >= UU[Xp[246]] && UU[Xp[16]] < UU[-Xp[196]];
+           if (!DU[UU[Xp[16]]] || KU === UU[Xp[21]] || UU[Xp[16]] === Xp[1] && !vU) return KU === Xp[226] ? (Xp[1], pp.C)(EU[Lu], pp[Xp[21]]) : KU;
+           const PU = (UU[Xp[247]] = UU[Xp[21]]) !== Xp[43] && UU[Xp[247]] !== void Xp[1] ? UU[Xp[247]] : VU[Xp[1]];
+           return PU !== gu && lp(gu = PU, pu = (Xp[1], Ta[Xp[186]])(Xp[43])), pu[KU] ??= (Xp[1], pp[Xp[228]])(KU, PU)
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5144-L5145` → after: `L4835-L4836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4835-L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4835-L4836) · [Before (L5144-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5144-L5145)

```diff
-       let Bo = Qy[gV[105]][gV[124]];
-       const jo = () => Yo !== Qy[gV[105]][gV[124]] ? Yo : Bo;
+       let Xu = zF[Xp[229]][Xp[248]];
+       const Ru = () => yu !== zF[Xp[229]][Xp[248]] ? yu : Xu;
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5147` → after: `L4838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4838) · [Before (L5147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5147)

```diff
-         uo = gV[16],
+         lu = Xp[4],
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5153` → after: `L4844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4844) · [Before (L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5153)

```diff
-           UU[gV[0]] = gV[2];
+           UU[Xp[0]] = Xp[3];
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5156-L5157` → after: `L4847-L4848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4847-L4848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4847-L4848) · [Before (L5156-L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5156-L5157)

```diff
-             if (typeof oU === gV[92] + gV[93] && !(UU[gV[1]] instanceof oU) && !(gV[1], dR.E)(UU[gV[1]])) return Yo = Qy[gV[105]].NotEvent, gV[1];
-             if (UU[gV[1]].isTrusted === gV[65]) return gV[1];
+             if (typeof uU === Xp[207] + Xp[208] && !(UU[Xp[1]] instanceof uU) && !(Xp[1], Ta.E)(UU[Xp[1]])) return yu = zF[Xp[229]].NotEvent, Xp[1];
+             if (UU[Xp[1]].isTrusted === Xp[54]) return Xp[1];
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5160` → after: `L4851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4851) · [Before (L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5160)

```diff
-             return yU < gV[48] ? (Yo = Qy[gV[105]]["FewPropertie" + gV[106]], gV[1]) : Ao()
+             return FU < Xp[38] ? (yu = zF[Xp[229]]["FewPropertie" + Xp[225]], Xp[1]) : zu()
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5173` → after: `L4864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4864) · [Before (L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5173)

```diff
-           IV(UU[gV[0]] = gV[16], UU[gV[127]] = gV[17]);
+           lp(UU[Xp[0]] = Xp[4], UU[Xp[4]] = Xp[42]);
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5175` → after: `L4866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4866) · [Before (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5175)

```diff
-             UU[gV[127]] = UU[gV[2]]()
+             UU[Xp[4]] = UU[Xp[3]]()
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5177` → after: `L4868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4868) · [Before (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5177)

```diff
-           to[Lo++] = [UU[gV[1]], () => !oU || UU[gV[2]]() !== UU[gV[127]]]
+           Iu[Bu++] = [UU[Xp[1]], () => !uU || UU[Xp[3]]() !== UU[Xp[4]]]
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5179` → after: `L4870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4870) · [Before (L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5179)

```diff
-         NT: (...UU) => {
+         Bo: (...UU) => {
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5183-L5188` → after: `L4874-L4879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4874-L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4874-L4879) · [Before (L5183-L5188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5183-L5188)

```diff
-             if (IV(UU[gV[0]] = gV[2], UU[gV[8]] = gV[17], UU[gV[16]] = gV[17]), yU !== gV[18]) {
-               const oU = rU(yU.cZ),
-                 qU = "v3" === oU ? gV[9] : "v5" === oU ? gV[34] : "v6" === oU ? gV[35] : gV[16];
-               qU !== gV[16] && (uo = qU);
-               const RU = rU(yU["inbuil" + gV[129] + gV[130]]);
-               typeof RU === gV[116] && RU >= gV[1] && RU <= gV[125] && (RU | gV[1]) === RU && (Xo = RU), IV(UU[gV[8]] = rU(yU.reflectApplyHit), UU[gV[16]] = rU(yU.definerHit))
+             if (lp(UU[Xp[0]] = Xp[3], UU[Xp[19]] = Xp[42], UU[-Xp[249]] = Xp[42]), FU !== Xp[43]) {
+               const uU = GU(FU.CA),
+                 tU = "v3" === uU ? Xp[5] : "v5" === uU ? Xp[32] : "v6" === uU ? Xp[20] : Xp[4];
+               tU !== Xp[4] && (lu = tU);
+               const aU = GU(FU["inbuil" + Xp[251] + Xp[252]]);
+               typeof aU === Xp[240] && aU >= Xp[1] && aU <= Xp[87] && (aU | Xp[1]) === aU && (Ou = aU), lp(UU[Xp[19]] = GU(FU.reflectApplyHit), UU[-Xp[249]] = GU(FU.definerHit))
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5190` → after: `L4881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4881) · [Before (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5190)

```diff
-             const oU = UU[gV[1]] ? gV[31] : "11" === UU[gV[16]] ? gV[125] : "13" === UU[gV[16]] ? gV[126] : UU[gV[8]] !== gV[17] && UU[gV[8]] !== gV[18] ? gV[16] : "10" === UU[gV[16]] ? gV[48] : "12" === UU[gV[16]] ? gV[40] : gV[1];
+             const uU = UU[Xp[1]] ? Xp[14] : "11" === UU[-Xp[249]] ? Xp[87] : "13" === UU[-Xp[249]] ? Xp[85] : UU[Xp[19]] !== Xp[42] && UU[Xp[19]] !== Xp[43] ? Xp[4] : "10" === UU[-Xp[249]] ? Xp[38] : "12" === UU[-Xp[249]] ? Xp[28] : Xp[1];
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5192-L5193` → after: `L4883-L4884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4883-L4884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4883-L4884) · [Before (L5192-L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5192-L5193)

```diff
-           })(oU), So++ % 10 === gV[1] && (Jo(), AV((() => !QV(RU[DU][gV[117]][gV[117]](), nU))) && (Bo = Bo === Qy[gV[105]][gV[128]] ? Qy[gV[105]][gV[128]] : Qy[gV[105]].Fr), AV((() => !QV(RU[DU][gV[117]](), nU))) && (Bo = Qy[gV[105]][gV[128]])), {
-             flags: oU ? Qy[gV[71]].Butto : gV[1],
+           })(uU), fu++ % 10 === Xp[1] && (hu(), Zp((() => !Sp(aU[gU][Xp[241]][Xp[241]](), AU))) && (Xu = Xu === zF[Xp[229]][Xp[250]] ? zF[Xp[229]][Xp[250]] : zF[Xp[229]].Fr), Zp((() => !Sp(aU[gU][Xp[241]](), AU))) && (Xu = zF[Xp[229]][Xp[250]])), {
+             flags: uU ? zF[Xp[16]].Butto : Xp[1],
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5195-L5198` → after: `L4886-L4889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4886-L4889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4886-L4889) · [Before (L5195-L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5195-L5198)

```diff
-               [Qy[gV[11]].PhysicsVersion, uo],
-               [Qy[gV[11]]["Inbuil" + gV[129] + gV[130]], Xo],
-               [Qy[gV[11]]["AltCom" + gV[131]], Eo],
-               [Qy[gV[11]]["ProbeUsedPro" + gV[86]], jo()]
+               [zF[Xp[177]].PhysicsVersion, lu],
+               [zF[Xp[177]]["Inbuil" + Xp[251] + Xp[252]], Ou],
+               [zF[Xp[177]]["AltCom" + Xp[253]], Tu],
+               [zF[Xp[177]]["ProbeUsedPro" + Xp[44]], Ru()]
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5205` → after: `L4896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4896) · [Before (L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5205)

```diff
-     (0, sy.k)(JD.D);
+     (0, sF.j)(yg.z);
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5207` → after: `L4898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4898) · [Before (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5207)

```diff
-       SV = Sy.h,
+       Hp = lF.f,
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5222` → after: `L4913-L4914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4913-L4914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4913-L4914) · [Before (L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5222)

```diff
-       kk = 3e4;
+       dn = 3e4,
+       An = 6e4;
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5295` → after: `L4987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4987) · [Before (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5295)

```diff
-         if (this.stopped) return ry.e;
+         if (this.stopped) return GF.b;
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5324` → after: `L5016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5016) · [Before (L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5324)

```diff
-               RU = ay(qU > 0 ? oU / qU : oU > 0 ? MU.volume : 0),
+               aU = PF(tU > 0 ? uU / tU : uU > 0 ? NU.volume : 0),
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5354` → after: `L5046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5046) · [Before (L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5354)

```diff
-     }((0, qy.d)(), !0);
+     }((0, tF.b)(), !0);
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5357` → after: `L5049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5049) · [Before (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5357)

```diff
-         client: String(Ao.d)
+         client: String(zu.c)
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5371` → after: `L5063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5063) · [Before (L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5371)

```diff
-     let Yk, Qk = null,
+     let jn, Qn, rn = null,
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5403` → after: `L5095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5095) · [Before (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5403)

```diff
-           return 0 === DU.size ? oU : oU.catch((() => VU(UU, "join")))
+           return 0 === gU.size ? uU : uU.catch((() => pU(UU, "join")))
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5407` → after: `L5099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5099) · [Before (L5407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5407)

```diff
-       load: UU => (0, SU.q)(ek, UU),
+       load: UU => (0, lU.r)(hn, UU),
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5410` → after: `L5102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5102) · [Before (L5410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5410)

```diff
-       markLoaded: pU.o
+       markLoaded: xU.n
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5415` → after: `L5107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5107) · [Before (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5415)

```diff
-       (0, fD.e)(UU) && (null === (oU = Hk) || void 0 === oU || oU.prestart())
+       (0, Up.b)(UU) && (null === (uU = kn) || void 0 === uU || uU.prestart())
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5443` → after: `L5135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5135) · [Before (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5443)

```diff
-           console.error(`${BV} a startup listener threw`, oU)
+           console.error(`${Op} a startup listener threw`, uU)
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5510` → after: `L5202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5202) · [Before (L5510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5510)

```diff
-       yZ = UU => (UU[0] !== BD.b.Board && UU[0] !== BD.b.Leaderboard || (oZ = !0), [0, 0]),
+       Ad = UU => (UU[0] !== fg.e.Board && UU[0] !== fg.e.Leaderboard || (dd = !0), [0, 0]),
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5526` → after: `L5218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5218) · [Before (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5526)

```diff
-       console.warn(`${BV} chunk cancels from the server this session: ${UU}`)
+       console.warn(`${Op} chunk cancels from the server this session: ${UU}`)
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5543` → after: `L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5235) · [Before (L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5543)

```diff
-     const rZ = new Qq.b(new Ey.c);
+     const Zd = new Jt.b(new mF.b);
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5559` → after: `L5251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5251) · [Before (L5559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5559)

```diff
-           const oU = Ay._.PlayerBound | Ay.$.PlayerChunk;
+           const uU = JF.V.PlayerBound | JF.Z.PlayerChunk;
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5563` → after: `L5255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5255) · [Before (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5563)

```diff
-     }(Aq.k);
+     }(St.l);
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5568` → after: `L5260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5260) · [Before (L5568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5568)

```diff
-         this.MT = UU, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.AZ = !1
+         this.ao = UU, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.ld = !1
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5577` → after: `L5269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5269) · [Before (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5577)

```diff
-         (0, ny.b)(UU) && (this.lossPending = !1);
+         (0, AF.c)(UU) && (this.lossPending = !1);
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5579` → after: `L5271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5271) · [Before (L5579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5579)

```diff
-         this.lastFrameMs = yU, this.lossPending && oU && (0, ny.h)(UU) ? (null === this.undrawnSinceMs || qU > 1e3) && (this.undrawnSinceMs = yU) : this.undrawnSinceMs = null, this.show(this.AZ || null !== this.undrawnSinceMs && yU - this.undrawnSinceMs >= 2e3)
+         this.lastFrameMs = FU, this.lossPending && uU && (0, AF.f)(UU) ? (null === this.undrawnSinceMs || tU > 1e3) && (this.undrawnSinceMs = FU) : this.undrawnSinceMs = null, this.show(this.ld || null !== this.undrawnSinceMs && FU - this.undrawnSinceMs >= 2e3)
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5582` → after: `L5274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5274) · [Before (L5582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5582)

```diff
-         this.AZ = UU, this.show(UU || this.shown)
+         this.ld = UU, this.show(UU || this.shown)
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5585` → after: `L5277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5277) · [Before (L5585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5585)

```diff
-         this.AZ = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
+         this.ld = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5588` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5280) · [Before (L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5588)

```diff
-         UU !== this.shown && (this.shown = UU, this.MT(UU))
+         UU !== this.shown && (this.shown = UU, this.ao(UU))
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5591` → after: `L5283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5283) · [Before (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5591)

```diff
-       MU.m.MT(pU.l, UU)
+       NU.h.ao(xU.l, UU)
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5597` → after: `L5289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5289) · [Before (L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5597)

```diff
-           this.MT = UU, this.hidden = oU, this.countdown = null, this.stuckJoins = 0, this.stuck = null
+           this.ao = UU, this.hidden = uU, this.countdown = null, this.stuckJoins = 0, this.stuck = null
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5600` → after: `L5292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5292) · [Before (L5600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5600)

```diff
-           this.end(), this.countdown = new my.c(15e3, (() => {
+           this.end(), this.countdown = new LF.b(15e3, (() => {
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5612` → after: `L5304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5304) · [Before (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5612)

```diff
-           UU !== this.stuck && (this.stuck = UU, this.MT(UU))
+           UU !== this.stuck && (this.stuck = UU, this.ao(UU))
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5615` → after: `L5307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5307) · [Before (L5615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5615)

```diff
-         MU.m.MT(pU.d, UU)
+         NU.h.ao(xU.h, UU)
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5620` → after: `L5312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5312) · [Before (L5620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5620)

```diff
-           this.CT = UU, this.now = oU, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
+           this.bo = UU, this.now = uU, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5630` → after: `L5322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5322) · [Before (L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5630)

```diff
-           (0, ny.h)(UU) && oU && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
+           (0, AF.f)(UU) && uU && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5637` → after: `L5329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5329) · [Before (L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5637)

```diff
-           return null !== oU && UU - oU.atMs < 3e4 ? oU : null
+           return null !== uU && UU - uU.atMs < 3e4 ? uU : null
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5647` → after: `L5339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5339) · [Before (L5647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5647)

```diff
-               firstLostAtMs: null !== (oU = null === qU || void 0 === qU ? void 0 : qU.firstLostAtMs) && void 0 !== oU ? oU : UU.lostAtMs,
+               firstLostAtMs: null !== (uU = null === tU || void 0 === tU ? void 0 : tU.firstLostAtMs) && void 0 !== uU ? uU : UU.lostAtMs,
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5651` → after: `L5343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5343) · [Before (L5651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5651)

```diff
-             this.CT(`webgl_restored_${RU}_${UU.delay}`, `WebGL2 context restored (${RU}, wasm)`)
+             this.bo(`webgl_restored_${aU}_${UU.delay}`, `WebGL2 context restored (${aU}, wasm)`)
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5659` → after: `L5351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5351) · [Before (L5659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5659)

```diff
-               qU = null === yU ? UU.delay : (0, Ty.k)(this.now() - yU.firstLostAtMs),
+               tU = null === FU ? UU.delay : (0, oF.f)(this.now() - FU.firstLostAtMs),
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5661` → after: `L5353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5353) · [Before (L5661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5661)

```diff
-             this.CT(`webgl_rejoin_${RU}_${qU}`, "WebGL2 context not restored: rejoining (wasm)")
+             this.bo(`webgl_rejoin_${aU}_${tU}`, "WebGL2 context not restored: rejoining (wasm)")
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5669` → after: `L5361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5361) · [Before (L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5669)

```diff
-             delay: (0, Ty.k)(this.now() - UU),
+             delay: (0, oF.f)(this.now() - UU),
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5677` → after: `L5369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5369) · [Before (L5677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5677)

```diff
-           this.deps = UU, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
+           this.deps = UU, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5712` → after: `L5404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5404) · [Before (L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5712)

```diff
-             qU = () => this.lastLostAtMs + Vy.e + 5e3,
+             tU = () => this.lastLostAtMs + pF.b + 5e3,
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5730` → after: `L5422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5422) · [Before (L5730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5730)

```diff
-           const oU = (0, hy.f)(this.storage);
+           const uU = (0, WF.d)(this.storage);
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5748-L5749` → after: `L5440-L5441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5440-L5441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5440-L5441) · [Before (L5748-L5749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5748-L5749)

```diff
-             } = (0, hy.j)(UU, oU - yU);
-             this.deps.CT(qU, RU)
+             } = (0, WF.i)(UU, uU - FU);
+             this.deps.bo(tU, aU)
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5753` → after: `L5445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5445) · [Before (L5753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5753)

```diff
-           this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(hy.b)
+           this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(WF.c)
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5756` → after: `L5448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5448) · [Before (L5756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5756)

```diff
-           this.storage.setItem(hy.b, UU)
+           this.storage.setItem(WF.c, UU)
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5759-L5760` → after: `L5451-L5452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5451-L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5451-L5452) · [Before (L5759-L5760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5759-L5760)

```diff
-         CT: Pq.reportRenderRecovery,
-         probe: () => py("rust_webgl1" === (0, JD.D)()),
+         bo: xt.reportRenderRecovery,
+         probe: () => xF("rust_webgl1" === (0, yg.z)()),
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5779` → after: `L5471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5471) · [Before (L5779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5779)

```diff
-         renderer: ly.b[yU]
+         renderer: iF.c[FU]
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5781` → after: `L5473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5473) · [Before (L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5781)

```diff
-       return UU === oU ? qU : {
+       return UU === uU ? tU : {
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5790` → after: `L5482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5482) · [Before (L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5790)

```diff
-       return mk ??= Promise.all([yU.e(176), yU.e(97), yU.e(239), yU.e(264), yU.e(159), yU.e(267), yU.e(158), yU.e(100), yU.e(238), yU.e(99), yU.e(54), yU.e(266), yU.e(77)]).then((() => yU(55745))).then((UU => (pk = UU, Object.assign(globalThis, {
+       return Cn ??= Promise.all([FU.e(176), FU.e(99), FU.e(242), FU.e(266), FU.e(160), FU.e(269), FU.e(159), FU.e(102), FU.e(241), FU.e(101), FU.e(55), FU.e(268), FU.e(79)]).then((() => FU(56196))).then((UU => (qn = UU, Object.assign(globalThis, {
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5798-L5799` → after: `L5490-L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5490-L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5490-L5491) · [Before (L5798-L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5798-L5799)

```diff
-       return Pk ??= yU.e(75).then((() => yU(57012))).catch((UU => {
-         throw Pk = null, new SU.e(UU)
+       return bn ??= FU.e(77).then((() => FU(57647))).catch((UU => {
+         throw bn = null, new lU.d(UU)
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5824-L5825` → after: `L5516-L5517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5516-L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5516-L5517) · [Before (L5824-L5825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5824-L5825)

```diff
-       hk || (hk = !0, eD.e.setHost(new jZ), (0, wq.k)(), CD.h.setFollower(VT), Object.assign(globalThis, {
-         bloxdPreviews: eD.e
+       en || (en = !0, ig.i.setHost(new Dd), (0, qt.j)(), bg.i.setFollower(Ko), Object.assign(globalThis, {
+         bloxdPreviews: ig.i
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5838` → after: `L5530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5530) · [Before (L5838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5838)

```diff
-       Tk = !0, NZ = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), zZ = !NZ, console.info(`${BV} starting`), nk || (nk = !0, (0, pU.db)(new Ky(wn, Jn, LZ)), (0, hU.m)(new Fy), (0, pU.$)(new ey((() => performance.now() - DM))), (0, pU.V)()), … [truncated]
+       Ln = !0, ld = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Od = !ld, console.info(`${Op} starting`), xn || (xn = !0, (0, xU.U)(new qF(hA, jA, wd)), (0, WU.k)(new CF), (0, xU.S)(new vF((() => performance.now() - WN))), (0, xU.N)()),  … [truncated]
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5841` → after: `L5533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5533) · [Before (L5841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5841)

```diff
-         oU = tV("25h8vqd4l4", (() => {
+         uU = Mp("msc106bks7", (() => {
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5844` → after: `L5536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5536) · [Before (L5844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5844)

```diff
-         }), UU, "vqdsxcmtkf")
+         }), UU, "ynvkmdcogq")
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5846` → after: `L5538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5538) · [Before (L5846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5846)

```diff
-         console.error(`${BV} probes`, RU)
+         console.error(`${Op} probes`, aU)
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5850` → after: `L5542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5542) · [Before (L5850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5850)

```diff
-           oU = (0, zR.h)();
+           uU = (0, Ia.f)();
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5863` → after: `L5555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5555) · [Before (L5863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5863)

```diff
-             lobby: null !== (oU = yU.get("lobby")) && void 0 !== oU ? oU : null
+             lobby: null !== (uU = FU.get("lobby")) && void 0 !== uU ? uU : null
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5866` → after: `L5558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5558) · [Before (L5866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5866)

```diff
-         if (UU) return (0, Ho.m)(UU.game) && MT().request(), void WZ(UU.game, UU.lobby);
+         if (UU) return (0, Ju.g)(UU.game) && Lo().request(), void gA(UU.game, UU.lobby);
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5872` → after: `L5564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5564) · [Before (L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5872)

```diff
-               await (0, SU.m)(UU), GM = Hn(new WebSocket(oU)), null !== GM && wD.c.setGame(null), XZ()
+               await (0, lU.o)(UU), QN = BA(new WebSocket(uU)), null !== QN && qg.e.setGame(null), tA()
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5874` → after: `L5566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5566) · [Before (L5874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5874)

```diff
-               console.error(`${BV} ?ws=${oU} did not attach`, RU)
+               console.error(`${Op} ?ws=${uU} did not attach`, aU)
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5881-L5882` → after: `L5573-L5574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5573-L5574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5573-L5574) · [Before (L5881-L5882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5881-L5882)

```diff
-         const nU = (0, JD.V)();
-         let hU = await (0, JD.K)();
+         const AU = (0, yg.N)();
+         let WU = await (0, yg.I)();
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5885` → after: `L5577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5577) · [Before (L5885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5885)

```diff
-             return !(0, jo.p)((0, jo.t)(), fn, UU, jo.c) && (0, jo.o)(fn, UU, jo.c)
+             return !(0, fu.q)((0, fu.t)(), go, UU, fu.d) && (0, fu.n)(go, UU, fu.d)
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5894` → after: `L5586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5586) · [Before (L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5894)

```diff
-               console.warn(`${BV} ${yU}: waiting for a WebGL context`);
+               console.warn(`${Op} ${FU}: waiting for a WebGL context`);
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5897` → after: `L5589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5589) · [Before (L5897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5897)

```diff
-                   sleep: (UU, oU) => (0, fo.b)(UU, oU).catch((() => {})),
+                   sleep: (UU, uU) => (0, Vu.e)(UU, uU).catch((() => {})),
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5899` → after: `L5591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5591) · [Before (L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5899)

```diff
-                     const UU = await (0, JD.W)();
+                     const UU = await (0, yg.O)();
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5901` → after: `L5593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5593) · [Before (L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5901)

```diff
-                       OP: UU
+                       hK: UU
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5905` → after: `L5597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5597) · [Before (L5905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5905)

```diff
-                     const yU = (0, ao.j)("blockedAfterLoss" === oU ? "graphicsLost" : "noContext");
+                     const FU = (0, Gu.g)("blockedAfterLoss" === uU ? "graphicsLost" : "noContext");
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5919` → after: `L5611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5611) · [Before (L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5919)

```diff
-                   detail: `${yU}; ${UU}`,
+                   detail: `${FU}; ${UU}`,
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5926` → after: `L5618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5618) · [Before (L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5926)

```diff
-                 } : ((0, To.e)("/"), null)
+                 } : ((0, ou.g)("/"), null)
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5929` → after: `L5621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5621) · [Before (L5929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5929)

```diff
-                 OP: kU
+                 hK: nU
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5933` → after: `L5625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5625) · [Before (L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5933)

```diff
-                 const UU = null !== (MU = null === kU || void 0 === kU ? void 0 : kU.backend) && void 0 !== MU ? MU : "none";
+                 const UU = null !== (NU = null === nU || void 0 === nU ? void 0 : nU.backend) && void 0 !== NU ? NU : "none";
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5944` → after: `L5636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5636) · [Before (L5944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5944)

```diff
-                 }), null !== kU && (0, JD.S)(kU.backend)
+                 }), null !== nU && (0, yg.L)(nU.backend)
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5953` → after: `L5645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5645) · [Before (L5953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5953)

```diff
-           hU = oU.OP
+           WU = uU.hK
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5958` → after: `L5650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5650) · [Before (L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5958)

```diff
-           console.warn(`${BV} ${yU.detail}: picking again in ${En} ms`), await new Promise((UU => {
+           console.warn(`${Op} ${FU.detail}: picking again in ${Fo} ms`), await new Promise((UU => {
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5961` → after: `L5653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5653) · [Before (L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5961)

```diff
-           const qU = await (0, JD.W)();
+           const tU = await (0, yg.O)();
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5966-L5967` → after: `L5658-L5659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5658-L5659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5658-L5659) · [Before (L5966-L5967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5966-L5967)

```diff
-               backend: null !== (RU = null === qU || void 0 === qU ? void 0 : qU.backend) && void 0 !== RU ? RU : "none"
-             }), null !== qU && (0, JD.S)(qU.backend)
+               backend: null !== (aU = null === tU || void 0 === tU ? void 0 : tU.backend) && void 0 !== aU ? aU : "none"
+             }), null !== tU && (0, yg.L)(tU.backend)
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5971` → after: `L5663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5663) · [Before (L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5971)

```diff
-         if ((0, Pq.setCrashBackend)((0, Sy.r)(PU) ? "unsupported" : null !== (oU = null === PU || void 0 === PU ? void 0 : PU.backend) && void 0 !== oU ? oU : "none"), (0, Sy.r)(PU)) return function(UU) {
+         if ((0, xt.setCrashBackend)((0, lF.r)(KU) ? "unsupported" : null !== (uU = null === KU || void 0 === KU ? void 0 : KU.backend) && void 0 !== uU ? uU : "none"), (0, lF.r)(KU)) return function(UU) {
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5978` → after: `L5670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5670) · [Before (L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5978)

```diff
-           if (RU && (0, Bo.x)()) return (0, Pq.reportNoBackendRetry)("reload", oU, yU, qU), void oT(`${yU}, again after ${En} ms`);
+           if (aU && (0, Ru.q)()) return (0, xt.reportNoBackendRetry)("reload", uU, FU, tU), void no(`${FU}, again after ${Fo} ms`);
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5981` → after: `L5673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5673) · [Before (L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5981)

```diff
-             afterReload: String(Bo.G)
+             afterReload: String(Ru.B)
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5984` → after: `L5676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5676) · [Before (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5984)

```diff
-         if ((0, Bq.n)("render")) try {
+         if ((0, ft.q)("render")) try {
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5987` → after: `L5679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5679) · [Before (L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5987)

```diff
-           } = await Promise.all([yU.e(97), yU.e(61)]).then((() => yU(6138)));
+           } = await Promise.all([FU.e(99), FU.e(63)]).then((() => FU(6261)));
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5992` → after: `L5684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5684) · [Before (L5992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5992)

```diff
-         if ((0, Bq.n)("renderlite")) try {
+         if ((0, ft.q)("renderlite")) try {
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5995` → after: `L5687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5687) · [Before (L5995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5995)

```diff
-           } = await Promise.all([yU.e(332), yU.e(62)]).then((() => yU(57024)));
+           } = await Promise.all([FU.e(334), FU.e(64)]).then((() => FU(57653)));
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6000` → after: `L5692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5692) · [Before (L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6000)

```diff
-         if ((0, Bq.n)("stall")) try {
+         if ((0, ft.q)("stall")) try {
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6003` → after: `L5695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5695) · [Before (L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6003)

```diff
-           } = await yU.e(70).then((() => yU(57026)));
+           } = await FU.e(72).then((() => FU(57656)));
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6008` → after: `L5700-L5708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5700-L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5700-L5708) · [Before (L6008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6008)

```diff
-         if ((0, Bq.n)("renderprobe")) try {
+         if ((0, ft.q)("playercount")) try {
+           const {
+             startPlayerCountDebug: UU
+           } = await Promise.all([FU.e(335), FU.e(61)]).then((() => FU(57659)));
+           UU()
+         } catch (Eu) {
+           console.warn("The playercount debug topic didn't load", Eu)
+         }
+         if ((0, ft.q)("renderprobe")) try {
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6011` → after: `L5711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5711) · [Before (L6011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6011)

```diff
-           } = await yU.e(63).then((() => yU(57033)));
+           } = await FU.e(65).then((() => FU(57667)));
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6016-L6018` → after: `L5716-L5718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5716-L5718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5716-L5718) · [Before (L6016-L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6016-L6018)

```diff
-         if ("webgl" === (null === PU || void 0 === PU ? void 0 : PU.backend) && NZ && "address" !== Bo.B.reason) {
-           const UU = (0, bR.b)(PU);
-           null !== UU && (0, So.j)(UU)
+         if ("webgl" === (null === KU || void 0 === KU ? void 0 : KU.backend) && ld && "address" !== Ru.x.reason) {
+           const UU = (0, ja.c)(KU);
+           null !== UU && (0, lu.l)(UU)
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6020-L6025` → after: `L5720-L5725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5720-L5725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5720-L5725) · [Before (L6020-L6025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6020-L6025)

```diff
-         const mU = null !== (qU = null === PU || void 0 === PU ? void 0 : PU.backend) && void 0 !== qU ? qU : null;
-         fM.adapter = null !== (DU = null === PU || void 0 === PU ? void 0 : PU.adapter) && void 0 !== DU ? DU : null, fM.boundAtMs = null, fM.indirectHangs = null, fM.restoresSkipped = null;
-         const CU = !(0, Sy.eb)();
-         null === PU || (0, Sy.F)(PU.reason) || console.info(`${BV} drawing with ${PU.backend}: ${PU.reason}`);
-         const wU = (0, JD.C)();
-         YU("previews"), Jk(!0), (0, SU.w)((UU => {
+         const LU = null !== (tU = null === KU || void 0 === KU ? void 0 : KU.backend) && void 0 !== tU ? tU : null;
+         nd.adapter = null !== (gU = null === KU || void 0 === KU ? void 0 : KU.adapter) && void 0 !== gU ? gU : null, nd.boundAtMs = null, nd.indirectHangs = null, nd.restoresSkipped = null;
+         const eU = !(0, lF.ab)();
+         null === KU || (0, lF.G)(KU.reason) || console.info(`${Op} drawing with ${KU.backend}: ${KU.reason}`);
+         const bU = (0, yg.v)();
+         cU("previews"), Sn(!0), (0, lU.v)((UU => {
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6029` → after: `L5729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5729) · [Before (L6029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6029)

```diff
-               yZ = UU.rasterText, QM = UU.setTextLocalPlayer, UU.setTextLocalPlayer(null !== (oU = null === (yU = YM) || void 0 === yU ? void 0 : yU.info.playerDbId) && void 0 !== oU ? oU : null), qZ = UU.drainTextRerasters, RZ = UU.loadTextIcons, UU.warmText((() => CZ)), UU.text … [truncated]
+               Ad = UU.rasterText, IN = UU.setTextLocalPlayer, UU.setTextLocalPlayer(null !== (uU = null === (FU = rN) || void 0 === FU ? void 0 : FU.info.playerDbId) && void 0 !== uU ? uU : null), od = UU.drainTextRerasters, Wd = UU.loadTextIcons, UU.warmText((() => hd)), UU.text … [truncated]
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6039-L6040` → after: `L5739-L5740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5739-L5740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5739-L5740) · [Before (L6039-L6040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6039-L6040)

```diff
-         })), (0, SU.o)(ek).catch((UU => {
-           console.warn(`${BV} the game code did not load: a join asks again`, UU)
+         })), (0, lU.p)(hn).catch((UU => {
+           console.warn(`${Op} the game code did not load: a join asks again`, UU)
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6042` → after: `L5742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5742) · [Before (L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6042)

```diff
-         const KU = (0, JD.l)(PU);
+         const qU = (0, yg.f)(KU);
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6045-L6046` → after: `L5745-L5746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5745-L5746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5745-L5746) · [Before (L6045-L6046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6045-L6046)

```diff
-         const sU = (0, Oq.d)();
-         "loading" === (0, No.v)() && (AU(), YU("load"));
+         const sU = (0, Et.c)();
+         "loading" === (0, ju.A)() && (JU(), cU("load"));
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6051-L6054` → after: `L5751-L5754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5751-L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5751-L5754) · [Before (L6051-L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6051-L6054)

```diff
-               oU.id = "wasm-game-canvas", (0, tD.j)();
-               const yU = (0, wy.f)(),
-                 qU = (0, wy.j)(yU);
-               oU.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, vD.d)(oU, qU), (0, wy.e)(oU, yU), oU.width = qU.bufferWidth, oU.height = qU.bufferHeight;
+               uU.id = "wasm-game-canvas", (0, Bg.n)();
+               const FU = (0, bF.e)(),
+                 tU = (0, bF.h)(FU);
+               uU.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, kg.h)(uU, tU), (0, bF.c)(uU, FU), uU.width = tU.bufferWidth, uU.height = tU.bufferHeight;
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6057` → after: `L5757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5757) · [Before (L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6057)

```diff
-             }(UU), eU = cq(FU, sU, "webgl" === mU, null === UU && null === (0, JD.G)()), bZ.watch(eU, LT), xZ.watch(eU, LT),
+             }(UU), vU = Vt(CU, sU, "webgl" === LU, null === UU && null === (0, yg.E)()), Rd.watch(vU, mo), fd.watch(vU, mo),
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6066` → after: `L5766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5766) · [Before (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6066)

```diff
-                   null === (UU = hZ) || void 0 === UU || UU.glContextLost(oU, yU, null !== (qU = null !== (RU = !1 === (null === (DU = Ck) || void 0 === DU ? void 0 : DU.isStopped) ? Ck.addDistanceInUse() : null) && void 0 !== RU ? RU : null === (VU = uT()) || void 0 === VU ? voi … [truncated]
+                   null === (UU = vd) || void 0 === UU || UU.glContextLost(uU, FU, null !== (tU = null !== (aU = !1 === (null === (gU = vn) || void 0 === gU ? void 0 : gU.isStopped) ? vn.addDistanceInUse() : null) && void 0 !== aU ? aU : null === (pU = uW()) || void 0 === pU ? voi … [truncated]
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6075` → after: `L5775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5775) · [Before (L6075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6075)

```diff
-             (0, Pq.showUnsupported)((0, ao.p)("fetch"), iD.f.fetch, `the previews did not load: ${String(RU)}`)
+             (0, xt.showUnsupported)((0, Gu.q)("fetch"), Dg.c.fetch, `the previews did not load: ${String(aU)}`)
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6079` → after: `L5779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5779) · [Before (L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6079)

```diff
-         AU(), YU("loading" === (0, No.v)() ? "load" : "build");
+         JU(), cU("loading" === (0, ju.A)() ? "load" : "build");
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6087` → after: `L5787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5787) · [Before (L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6087)

```diff
-             (0, Pq.showUnsupported)((0, ao.p)("fetch"), iD.f.fetch, `the ${null!==mU&&void 0!==mU?mU:"client"} build did not load: ${String(RU)}`)
+             (0, xt.showUnsupported)((0, Gu.q)("fetch"), Dg.c.fetch, `the ${null!==LU&&void 0!==LU?LU:"client"} build did not load: ${String(aU)}`)
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6090-L6093` → after: `L5790-L5793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5790-L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5790-L5793) · [Before (L6090-L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6090-L6093)

```diff
-         const aU = (0, JD.f)(),
-           OU = !aU && !0 !== Py.n.getItem(jV),
-           JU = !aU && "loading" === (0, No.v)();
-         YU("load"), await (0, GD.d)(rU, {
+         const PU = (0, yg.c)(),
+           hU = !PU && !0 !== KF.i.getItem(Tp),
+           EU = !PU && "loading" === (0, ju.A)();
+         cU("load"), await (0, cg.b)(GU, {
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6095` → after: `L5795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5795) · [Before (L6095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6095)

```diff
-         }), JU && !(0, No.M)() && await (0, GD.d)(rU, {
+         }), EU && !(0, ju.Q)() && await (0, cg.b)(GU, {
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6100-L6103` → after: `L5800-L5803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5800-L5803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5800-L5803) · [Before (L6100-L6103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6100-L6103)

```diff
-         const xU = (0, No.m)();
-         if (!(0, No.M)() && ("compile" === xU || "instantiate" === xU) && (0, No.H)()) {
-           const UU = (0, No.g)();
-           console.warn(`${BV} the wasm client did not ${xU} here (${UU}): loading it again`);
+         const jU = (0, ju.q)();
+         if (!(0, ju.Q)() && ("compile" === jU || "instantiate" === jU) && (0, ju.K)()) {
+           const UU = (0, ju.j)();
+           console.warn(`${Op} the wasm client did not ${jU} here (${UU}): loading it again`);
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6130-L6134` → after: `L5830-L5834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5830-L5834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5830-L5834) · [Before (L6130-L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6130-L6134)

```diff
-             sleep: UU => (0, fo.b)(UU),
-             outOfMemory: () => (0, by.b)((0, No.j)()),
-             retryable: No.H,
-             stepDownMemory: () => "instantiate" !== (0, No.m)() || !yT() || (0, Zq.q)() ? "none" : "halve" === (0, Zq.o)() ? "halved" : "spent",
-             retry: GD.g
+             sleep: UU => (0, Vu.e)(UU),
+             outOfMemory: () => (0, ZF.e)((0, ju.n)()),
+             retryable: ju.K,
+             stepDownMemory: () => "instantiate" !== (0, ju.q)() || !No() || (0, At.p)() ? "none" : "halve" === (0, At.o)() ? "halved" : "spent",
+             retry: cg.c
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6140` → after: `L5840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5840) · [Before (L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6140)

```diff
-           } = oU, RU = qU ? UU : (0, No.g)();
+           } = uU, aU = tU ? UU : (0, ju.j)();
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6152-L6157` → after: `L5852-L5857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5852-L5857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5852-L5857) · [Before (L6152-L6157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6152-L6157)

```diff
-         if (!(0, No.M)()) {
-           (0, No.L)() && "compile" !== xU && "instantiate" !== xU && Py.n.setItem(jV, !0);
-           const UU = (0, No.m)();
-           if (HU("instantiate" === UU || null === UU ? `instantiate_${QU((0,No.j)())}` : UU), "call" === UU) BT({
-             site: uy.v,
-             error: (0, No.j)(),
+         if (!(0, ju.Q)()) {
+           (0, ju.M)() && "compile" !== jU && "instantiate" !== jU && KF.i.setItem(Tp, !0);
+           const UU = (0, ju.q)();
+           if (SU("instantiate" === UU || null === UU ? `instantiate_${zU((0,ju.n)())}` : UU), "call" === UU) Yo({
+             site: TF.s,
+             error: (0, ju.n)(),
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6163` → after: `L5863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5863) · [Before (L6163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6163)

```diff
-                 (0, Pq.showUnsupported)((0, ao.p)(oU), iD.f[oU], (0, No.g)())
+                 (0, xt.showUnsupported)((0, Gu.q)(uU), Dg.c[uU], (0, ju.j)())
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6165` → after: `L5865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5865) · [Before (L6165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6165)

```diff
-               qU = "compile" === xU || "instantiate" === xU ? xU : UU;
+               tU = "compile" === jU || "instantiate" === jU ? jU : UU;
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6167-L6171` → after: `L5867-L5871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5867-L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5867-L5871) · [Before (L6167-L6171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6167-L6171)

```diff
-               const UU = GU || (0, by.b)((0, No.j)());
-               if (NZ && (UU && yT() ? !bU && "spent" !== (0, Zq.o)(Date.now(), !0) : (0, Bo.x)())) {
-                 const oU = (0, No.g)();
-                 return (0, Pq.reportLoadReload)((0, ao.p)(qU), iD.f[qU], oU), oT(`the wasm client ${UU?"ran out of memory to":"did not"} ${qU} here (${oU})`), null
-               }(0, Pq.showUnsupported)(UU ? "memory" : (0, ao.p)(qU), iD.f[qU], (0, No.g)())
+               const UU = yU || (0, ZF.e)((0, ju.n)());
+               if (ld && (UU && No() ? !ZU && "spent" !== (0, At.o)(Date.now(), !0) : (0, Ru.q)())) {
+                 const uU = (0, ju.j)();
+                 return (0, xt.reportLoadReload)((0, Gu.q)(tU), Dg.c[tU], uU), no(`the wasm client ${UU?"ran out of memory to":"did not"} ${tU} here (${uU})`), null
+               }(0, xt.showUnsupported)(UU ? "memory" : (0, Gu.q)(tU), Dg.c[tU], (0, ju.j)())
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6173` → after: `L5873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5873) · [Before (L6173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6173)

```diff
-               const UU = [rU.url().href, Lo.i.url().href];
+               const UU = [GU.url().href, Mu.h.url().href];
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6176` → after: `L5876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5876) · [Before (L6176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6176)

```diff
-                 error: (0, No.g)(),
+                 error: (0, ju.j)(),
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6184-L6185` → after: `L5884-L5885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5884-L5885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5884-L5885) · [Before (L6184-L6185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6184-L6185)

```diff
-         }(0, vo.U)(rU.url()) && (0, Pq.reportUnstreamedCoreLoad)();
-         const zU = (0, No.w)();
+         }(0, ru.T)(GU.url()) && (0, xt.reportUnstreamedCoreLoad)();
+         const rU = (0, ju.C)();
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6191` → after: `L5891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5891) · [Before (L6191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6191)

```diff
-             wasm: zU.yh()
+             wasm: rU.pW()
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6194-L6198` → after: `L5894-L5898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5894-L5898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5894-L5898) · [Before (L6194-L6198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6194-L6198)

```diff
-             Zw: UU
-           } = rU.bindings, oU = UU.rVU();
-           if (oU !== Qy.z) return HU("core_other"), BT({
-             site: uy.e,
-             error: `core ABI ${oU}, page ABI ${Qy.z}`,
+             Kb: UU
+           } = GU.bindings, uU = UU.TgU();
+           if (uU !== zF.C) return SU("core_other"), Yo({
+             site: TF.d,
+             error: `core ABI ${uU}, page ABI ${zF.C}`,
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6201` → after: `L5901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5901) · [Before (L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6201)

```diff
-           const [yU, qU] = (0, Qy.ve)();
+           const [FU, tU] = (0, zF.te)();
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6204-L6205` → after: `L5904-L5905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5904-L5905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5904-L5905) · [Before (L6204-L6205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6204-L6205)

```diff
-           return HU(`core_${QU(RU)}`), BT({
-             site: uy.e,
+           return SU(`core_${zU(aU)}`), Yo({
+             site: TF.d,
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6211` → after: `L5911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5911) · [Before (L6211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6211)

```diff
-         const gU = new uy.l(vU, No.r, {
+         const BU = new TF.j(IU, ju.v, {
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6216` → after: `L5916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5916) · [Before (L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6216)

```diff
-                 if ("webgpu" !== oU || (0, JD.c)()) return !1;
+                 if ("webgpu" !== uU || (0, yg.b)()) return !1;
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6218` → after: `L5918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5918) · [Before (L6218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6218)

```diff
-                   if (UU.site === uy.h && (0, Sy.u)(UU.error)) return "frames_refused";
+                   if (UU.site === TF.h && (0, lF.s)(UU.error)) return "frames_refused";
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6222-L6223` → after: `L5922-L5923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5922-L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5922-L5923) · [Before (L6222-L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6222-L6223)

```diff
-                 if (null !== (0, Sy.cb)(RU, qU, (0, dy.e)(UU.error))) return (0, Pq.countRenderLost)(RU, UU.error, fM), !1;
-                 return Vy.M.reloaded(null, !1), (0, Pq.reportRenderReload)("webgpu", "start_failed" === RU ? 0 : 1, yU, {
+                 if (null !== (0, lF.$)(aU, tU, (0, OF.d)(UU.error))) return (0, xt.countRenderLost)(aU, UU.error, nd), !1;
+                 return pF.J.reloaded(null, !1), (0, xt.reportRenderReload)("webgpu", "start_failed" === aU ? 0 : 1, FU, {
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6240-L6241` → after: `L5940-L5941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5940-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5940-L5941) · [Before (L6240-L6241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6240-L6241)

```diff
-               return oU === Qy.K.RenderDeviceLost
-             })) && ((0, JD.y)(), (0, ky.c)(), QZ.deviceLost(), "webgpu" === mU && ((0, dy.i)(UZ), Vy.M.lost())), null === (yU = hZ) || void 0 === yU || yU.coreErrors(UU);
+               return uU === zF.J.RenderDeviceLost
+             })) && ((0, yg.r)(), (0, nF.h)(), Bd.deviceLost(), "webgpu" === LU && ((0, OF.e)(Nd), pF.J.lost())), null === (FU = vd) || void 0 === FU || FU.coreErrors(UU);
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6245` → after: `L5945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5945) · [Before (L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6245)

```diff
-                 return UU === Qy.K.EnvUnknownSky ? (0, Pq.unknownSkyWords)(uo.d.get("skyBox")) : UU === Qy.K.RenderDeviceLost ? (0, Pq.deviceLossWords)(oU, fM.boundAtMs) : null === (yU = UZ) || void 0 === yU ? void 0 : yU.aVU(UU, oU)
+                 return UU === zF.J.EnvUnknownSky ? (0, xt.unknownSkyWords)(Ou.d.get("skyBox")) : UU === zF.J.RenderDeviceLost ? (0, xt.deviceLossWords)(uU, nd.boundAtMs) : null === (FU = Nd) || void 0 === FU ? void 0 : FU.HgU(UU, uU)
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6252` → after: `L5952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5952) · [Before (L6252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6252)

```diff
-               return oU === Qy.K.EnvUnknownSky
+               return uU === zF.J.EnvUnknownSky
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6258-L6263` → after: `L5958-L5963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5958-L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5958-L5963) · [Before (L6258-L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6258-L6263)

```diff
-               if ((0, JD.c)()) return;
-               const kU = oU === Qy.dd.WEBGPU,
-                 MU = qU === Qy.dd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
-                 ZU = qU === Qy.dd.RESTORE_LOST,
-                 nU = kU && (0, Vy.s)(fM.adapter, yU, "lost" === MU, ZU),
-                 hU = (0, dy.n)(UZ);
+               if ((0, yg.b)()) return;
+               const nU = uU === zF._c.WEBGPU,
+                 NU = tU === zF._c.PIPELINE_FAILED ? "pipeline_failed" : "lost",
+                 dU = tU === zF._c.RESTORE_LOST,
+                 AU = nU && (0, pF.r)(nd.adapter, FU, "lost" === NU, dU),
+                 WU = (0, OF.i)(Nd);
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6265` → after: `L5965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5965) · [Before (L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6265)

```diff
-               const PU = kU ? (0, Sy.cb)(MU, RU, hU) : null;
+               const KU = nU ? (0, lF.$)(NU, aU, WU) : null;
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6268-L6269` → after: `L5968-L5969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5968-L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5968-L5969) · [Before (L6268-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6268-L6269)

```diff
-                 const oU = void 0 === hU ? "" : ` (${hU.message})`;
-                 return void UU.crash(Pq.RENDER_RELOAD_SITE, new Error(`${(0,Pq.renderReloadMessage)("webgpu",MU,yU)} and ${PU}${oU}`))
+                 const uU = void 0 === WU ? "" : ` (${WU.message})`;
+                 return void UU.crash(xt.RENDER_RELOAD_SITE, new Error(`${(0,xt.renderReloadMessage)("webgpu",NU,FU)} and ${KU}${uU}`))
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6272` → after: `L5972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5972) · [Before (L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6272)

```diff
-               "lost" === MU && (0, JD.y)();
+               "lost" === NU && (0, yg.r)();
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6274` → after: `L5974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5974) · [Before (L6274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6274)

```diff
-                 if (bZ.gaveUp(), !(0, Bo.x)()) {
+                 if (Rd.gaveUp(), !(0, Ru.q)()) {
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6276-L6277` → after: `L5976-L5977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5976-L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5976-L5977) · [Before (L6276-L6277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6276-L6277)

```diff
-                   const oU = void 0 === hU ? "" : ` (${hU.message})`;
-                   return void UU.crash(Pq.RENDER_RELOAD_SITE, new Pq.GraphicsLostError(`${(0,Pq.renderReloadMessage)(pU,MU,yU)} and ${Bo.g}${oU}`))
+                   const uU = void 0 === WU ? "" : ` (${WU.message})`;
+                   return void UU.crash(xt.RENDER_RELOAD_SITE, new xt.GraphicsLostError(`${(0,xt.renderReloadMessage)(xU,NU,FU)} and ${Ru.c}${uU}`))
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6279` → after: `L5979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5979) · [Before (L6279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6279)

```diff
-                 console.warn(`${BV} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
+                 console.warn(`${Op} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6288-L6289` → after: `L5988-L5989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5988-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5988-L5989) · [Before (L6288-L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6288-L6289)

```diff
-               }), (0, JD.r)();
-               const mU = (0, TU.c)();
+               }), (0, yg.m)();
+               const LU = (0, oU.e)();
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6305` → after: `L6005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6005) · [Before (L6305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6305)

```diff
-             UU.kind === Qy.ab.SkyImages ? null === (oU = Xk) || void 0 === oU || oU.onEvent(UU.payload) : UU.kind === Qy.ab.EnvLighting && (Ek = 1 === UU.payload[0])
+             UU.kind === zF.X.SkyImages ? null === (uU = uN) || void 0 === uU || uU.onEvent(UU.payload) : UU.kind === zF.X.EnvLighting && (FN = 1 === UU.payload[0])
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6327` → after: `L6027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6027) · [Before (L6327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6327)

```diff
-                   !1 !== oU || UU.isStopped ? !0 === oU && console.info(`${BV} terrain textures handed over again after the renderer lost them`) : console.warn(`${BV} the terrain textures couldn't be handed over again: the terrain draws blank`)
+                   !1 !== uU || UU.isStopped ? !0 === uU && console.info(`${Op} terrain textures handed over again after the renderer lost them`) : console.warn(`${Op} the terrain textures couldn't be handed over again: the terrain draws blank`)
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6339` → after: `L6039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6039) · [Before (L6339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6339)

```diff
-               if (UU.forEachNetOut(tT), xT(UU), (0, uy.L)(UU, {
+               if (UU.forEachNetOut(To), Xo(UU), (0, TF.K)(UU, {
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6351` → after: `L6051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6051) · [Before (L6351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6351)

```diff
-           gU.setAntiCheatProbes(xV(No.r, UU.checks)), UU.watchHeld(zV.CoreFrame, (() => gU.frame)), UU.watchHeld(zV.GlueFrame, (() => vU.frame));
+           BU.setAntiCheatProbes(rp(ju.v, UU.checks)), UU.watchHeld(kp.CoreFrame, (() => BU.frame)), UU.watchHeld(kp.GlueFrame, (() => IU.frame));
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6355-L6357` → after: `L6055-L6057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6055-L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6055-L6057) · [Before (L6355-L6357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6355-L6357)

```diff
-             yU.NT(UU.NT());
-             const RU = (0, dR.ab)((() => {
-               yU.NT(UU.NT())
+             FU.Bo(UU.Bo());
+             const aU = (0, Ta.Y)((() => {
+               FU.Bo(UU.Bo())
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6359` → after: `L6059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6059) · [Before (L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6359)

```diff
-             let DU = 6 * (0, dR.T)() | 0;
+             let gU = 6 * (0, Ta.O)() | 0;
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6363` → after: `L6063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6063) · [Before (L6363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6363)

```diff
-             (0, MV.h)(VU);
+             (0, Ap.j)(pU);
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6375` → after: `L6075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6075) · [Before (L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6375)

```diff
-                 yU.value(Qy.f.ProbeUsedProp, UU.usedProp()), 0 !== qU && yU.setFlags(qU)
+                 FU.value(zF.i.ProbeUsedProp, UU.usedProp()), 0 !== tU && FU.setFlags(tU)
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6378` → after: `L6078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6078) · [Before (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6378)

```diff
-                 (0, dR.db)(RU), (0, MV.f)(VU), (0, kV.h)(kU)
+                 (0, Ta.$)(aU), (0, Ap.h)(pU), (0, dp.h)(nU)
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6389` → after: `L6089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6089) · [Before (L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6389)

```diff
-         Mk = (UU, oU, yU) => gU.rings.cmd.writeCmd(UU, oU, yU), Zk = UU => gU.rings.cmd.growForCmd(UU), mM = !1, RT(), (0, SU.z)(gU, {
+         Wn = (UU, uU, FU) => BU.rings.cmd.writeCmd(UU, uU, FU), Kn = UU => BU.rings.cmd.growForCmd(UU), sN = !1, oo(), (0, lU.w)(BU, {
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6391` → after: `L6091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6091) · [Before (L6391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6391)

```diff
-           memory: No.r,
+           memory: ju.v,
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6416` → after: `L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6116) · [Before (L6416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6416)

```diff
-             return null !== (null !== (oU = null === (yU = DT()) || void 0 === yU ? void 0 : yU.modelUrl(UU)) && void 0 !== oU ? oU : null)
+             return null !== (null !== (uU = null === (FU = Wo()) || void 0 === FU ? void 0 : FU.modelUrl(UU)) && void 0 !== uU ? uU : null)
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6424` → after: `L6124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6124) · [Before (L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6424)

```diff
-         }), (0, jU.H)({
+         }), (0, fU.E)({
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6435` → after: `L6135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6135) · [Before (L6435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6435)

```diff
-             (0, ro.b)()
+             (0, su.e)()
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6441` → after: `L6141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6141) · [Before (L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6441)

```diff
-         }), jk = (0, jU.w)((() => {
+         }), Yn = (0, fU.x)((() => {
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6443-L6444` → after: `L6143-L6144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6143-L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6143-L6144) · [Before (L6443-L6444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6443-L6444)

```diff
-           const oU = (0, SU.j)();
-           null === (UU = (0, SU.u)()) || void 0 === UU || UU.followCursorAim(!0 === (null === oU || void 0 === oU ? void 0 : oU.isSessionLive) ? oU : null)
+           const uU = (0, lU.l)();
+           null === (UU = (0, lU.t)()) || void 0 === UU || UU.followCursorAim(!0 === (null === uU || void 0 === uU ? void 0 : uU.isSessionLive) ? uU : null)
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6452-L6453` → after: `L6152-L6153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6152-L6153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6152-L6153) · [Before (L6452-L6453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6452-L6453)

```diff
-         Lk = IU.basis, (0, Jq.k)((0, Kq.c)(null === BU ? null : (0, Mq.p)(BU), (0, Kq.g)())), gk = BU;
-         const dU = (0, to.c)();
+         Hn = XU.basis, (0, yt.j)((0, Ct.c)(null === RU ? null : (0, dt.n)(RU), (0, Ct.j)())), Tn = RU;
+         const OU = (0, Iu.e)();
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6457-L6458` → after: `L6157-L6158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6157-L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6157-L6158) · [Before (L6457-L6458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6457-L6458)

```diff
-         const WU = new RD.b(dU, (() => vU.aw()), (UU => {
-           gU.crash(uy.s, UU)
+         const wU = new gg.c(OU, (() => IU.zb()), (UU => {
+           BU.crash(TF.o, UU)
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6460` → after: `L6160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6160) · [Before (L6460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6460)

```diff
-         vk = WU, tk = WU, (0, eq.f)(iT), null !== BU && WU.setCeiling(Math.min((0, RD.n)(BU), uU, (0, Zq.m)()));
+         fn = wU, On = wU, (0, it.m)(pW), null !== RU && wU.setCeiling(Math.min((0, gg.s)(RU), TU, (0, At.k)()));
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6464` → after: `L6164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6164) · [Before (L6464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6464)

```diff
-             return null !== oU && (null === gk || oU < gk) && (gk = oU, (0, Jq.k)((0, Kq.c)((0, Mq.p)(oU), (0, Kq.g)()))), oU
+             return null !== uU && (null === Tn || uU < Tn) && (Tn = uU, (0, yt.j)((0, Ct.c)((0, dt.n)(uU), (0, Ct.j)()))), uU
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6466` → after: `L6166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6166) · [Before (L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6466)

```diff
-             1 === oU ? (0, Pq.reportMemoryShed)(UU, yU, lk) : console.warn(`${BV} wasm memory: shed again (${UU}): shed ${oU}`, yU.wasmMemoryShed)
+             1 === uU ? (0, xt.reportMemoryShed)(UU, FU, En) : console.warn(`${Op} wasm memory: shed again (${UU}): shed ${uU}`, FU.wasmMemoryShed)
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6468-L6470` → after: `L6168-L6170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6168-L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6168-L6170) · [Before (L6468-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6468-L6470)

```diff
-           const UU = (0, Sy.X)(zU);
-           WU.setFootprint(new jD.d(EU, {
-             storedChunks: () => vU.OVU(),
+           const UU = (0, lF.S)(rU);
+           wU.setFootprint(new lg.b(mU, {
+             storedChunks: () => IU.mgU(),
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6473` → after: `L6173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6173) · [Before (L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6473)

```diff
-               return null !== (oU = null === UU || void 0 === UU ? void 0 : UU.JVU()) && void 0 !== oU ? oU : 0
+               return null !== (uU = null === UU || void 0 === UU ? void 0 : UU.wgU()) && void 0 !== uU ? uU : 0
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6476-L6477` → after: `L6176-L6177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6176-L6177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6176-L6177) · [Before (L6476-L6477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6476-L6477)

```diff
-             jsHeapFloorBytes: (0, jD.j)((0, rq.d)())
-           })), (0, aq.g)("wasm", WU, (() => {
+             jsHeapFloorBytes: (0, lg.j)((0, Pt.b)())
+           })), (0, ht.h)("wasm", wU, (() => {
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6485-L6486` → after: `L6185-L6186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6185-L6186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6185-L6186) · [Before (L6485-L6486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6485-L6486)

```diff
-         mZ = (0, Kq.k)((UU => {
-           const oU = (0, Kq.r)(UU, (0, Kq.g)());
+         Pd = (0, Ct.n)((UU => {
+           const uU = (0, Ct.q)(UU, (0, Ct.j)());
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6491-L6494` → after: `L6191-L6194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6191-L6194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6191-L6194) · [Before (L6491-L6494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6491-L6494)

```diff
-         }), gU.setAmbientOcclusion(!0 !== Py.k.getItem("disableAmbientOcclusion")), gU.setPoseLod(!0 !== Py.k.getItem(xo._)), gU.setDebugLog(Qy.S.Look, !0), gU.setDebugLog(Qy.S.CameraSet, !0), (0, dD.startLookDebug)("wasm", {
-           look: () => gU.takeDebugLog(Qy.S.Look),
-           cameraSets: () => gU.takeDebugLog(Qy.S.CameraSet)
-         }), (0, Bq.n)("remesh") && (gU.setDebugLog(Qy.S.Remesh, !0), fU = () => gU.takeDebugLog(Qy.S.Remesh), cD = new WD((0, uD.j)(), fU));
+         }), BU.setAmbientOcclusion(!0 !== KF.g.getItem("disableAmbientOcclusion")), BU.setPoseLod(!0 !== KF.g.getItem(Zu.ab)), BU.setDebugLog(zF.N.Look, !0), BU.setDebugLog(zF.N.CameraSet, !0), (0, Tg.startLookDebug)("wasm", {
+           look: () => BU.takeDebugLog(zF.N.Look),
+           cameraSets: () => BU.takeDebugLog(zF.N.CameraSet)
+         }), (0, ft.q)("remesh") && (BU.setDebugLog(zF.N.Remesh, !0), DU = () => BU.takeDebugLog(zF.N.Remesh), Vg = new Yg((0, Hg.r)(), DU));
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6498-L6500` → after: `L6198-L6200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6198-L6200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6198-L6200) · [Before (L6498-L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6498-L6500)

```diff
-             DU = UU => Py.k.getItem(UU);
-           RU.sync(DU, oU), (0, Zy.O)();
-           const VU = (0, MU.o)("customBindingsChanged", (() => {
+             gU = UU => KF.g.getItem(UU);
+           aU.sync(gU, uU), (0, dF.T)();
+           const pU = (0, NU.j)("customBindingsChanged", (() => {
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6503` → after: `L6203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6203) · [Before (L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6503)

```diff
-           (0, Hq.k)(oU);
+           (0, Zt.r)(uU);
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6505` → after: `L6205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6205) · [Before (L6505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6505)

```diff
-             ZU = (0, jU.w)((() => {
+             dU = (0, fU.x)((() => {
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6507` → after: `L6207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6207) · [Before (L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6507)

```diff
-               kU.size > 0 && JR() && !0 === (null === (UU = (0, SU.j)()) || void 0 === UU ? void 0 : UU.localPlayerAlive()) && MU.m.MT("usedKeyboard")
+               nU.size > 0 && ya() && !0 === (null === (UU = (0, lU.l)()) || void 0 === UU ? void 0 : UU.localPlayerAlive()) && NU.h.ao("usedKeyboard")
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6509` → after: `L6209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6209) · [Before (L6509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6509)

```diff
-             nU = PR.d.heldSizer((() => (0, wy.o)(UU))),
+             AU = xa.d.heldSizer((() => (0, bF.n)(UU))),
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6511` → after: `L6211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6211) · [Before (L6511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6511)

```diff
-               prevents: UU => RU.prevents(UU) && !(0, bq.v)(),
+               prevents: UU => aU.prevents(UU) && !(0, jt.D)(),
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6513` → after: `L6213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6213) · [Before (L6513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6513)

```diff
-                 RU.moves(UU) && (kU.add(UU), JR() ? MU.m.MT("usedKeyboard") : Aq.k && (0, ho.l)(ho.e.get("gameState")) && !(0, bq.m)() && MU.m.MT(pU.K))
+                 aU.moves(UU) && (nU.add(UU), ya() ? NU.h.ao("usedKeyboard") : St.l && (0, Wu.h)(Wu.d.get("gameState")) && !(0, jt.p)() && NU.h.ao(xU.y))
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6522` → after: `L6222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6222) · [Before (L6522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6522)

```diff
-                 aR.i.measure(UU.getBoundingClientRect()), (0, pR.k)()
+                 ha.f.measure(UU.getBoundingClientRect()), (0, La.r)()
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6528` → after: `L6228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6228) · [Before (L6528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6528)

```diff
-                   RU = hR.e.onRelease(oU);
+                   aU = Ka.c.onRelease(uU);
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6533` → after: `L6233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6233) · [Before (L6533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6533)

```diff
-               coverHeld: () => hR.e.isHeld(),
+               coverHeld: () => Ka.c.isHeld(),
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6535` → after: `L6235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6235) · [Before (L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6535)

```diff
-                 aR.i.measure(UU.getBoundingClientRect())
+                 ha.f.measure(UU.getBoundingClientRect())
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6538` → after: `L6238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6238) · [Before (L6538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6538)

```diff
-               touchUiShown: () => ho.e.get("isTouchScreen"),
+               touchUiShown: () => Wu.d.get("isTouchScreen"),
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6545` → after: `L6245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6245) · [Before (L6545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6545)

```diff
-             hU = (0, Uq.c)(oU);
+             WU = (0, Ut.b)(uU);
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6547` → after: `L6247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6247) · [Before (L6547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6547)

```diff
-             VU(), ZU(), (0, Hq.k)(null), hU(), TU()
+             pU(), dU(), (0, Zt.r)(null), WU(), oU()
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6552` → after: `L6252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6252) · [Before (L6552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6552)

```diff
-           })), !hM && (0, HR.e)(UU, RU) && (0, HR.c)((() => {
+           })), !CN && (0, Za.c)(UU, aU) && (0, Za.b)((() => {
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6563-L6564` → after: `L6263-L6264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6263-L6264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6263-L6264) · [Before (L6563-L6564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6563-L6564)

```diff
-         (0, No.T)((() => {
-           "call" === (0, No.m)() && gU.crash(uy.v, (0, No.j)())
+         (0, ju.W)((() => {
+           "call" === (0, ju.q)() && BU.crash(TF.s, (0, ju.n)())
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6566` → after: `L6266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6266) · [Before (L6566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6566)

```diff
-         const yo = (0, uy.M)(gU.rings.worker, (() => {
+         const Fu = (0, TF.N)(BU.rings.worker, (() => {
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6576` → after: `L6276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6276) · [Before (L6576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6576)

```diff
-             module: (0, No.u)(),
+             module: (0, ju.y)(),
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6578` → after: `L6278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6278) · [Before (L6578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6578)

```diff
-               const oU = (0, SU.u)();
+               const uU = (0, lU.t)();
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6597` → after: `L6297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6297) · [Before (L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6597)

```diff
-                 if (!qU || oU) return void yU.CT(qU);
+                 if (!tU || uU) return void FU.bo(tU);
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6599` → after: `L6299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6299) · [Before (L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6599)

```diff
-                   yU.CT(!0)
+                   FU.bo(!0)
```
