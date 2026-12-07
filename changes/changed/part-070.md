# Changed — Bundle Modifications Report (Part 070 / 084)

- **Updated at**: `2026-12-08T00:10 JST`
- **Part**: `70 / 84` (**368** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 069](part-069.md) · [Part 071 →](part-071.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (tjvbl.ddc90569 → c6caxy.bad429cd · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (1058 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074)

#### 372. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3520` → after: `L4100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4100) · [Before (L3520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3520)

```diff
-         return null !== (cF = this.pooled(FF)) && void 0 !== cF ? cF : new ArrayBuffer(Math.max(16384, FF))
+         return null !== (Lb = this.pooled(bb)) && void 0 !== Lb ? Lb : new ArrayBuffer(Math.max(16384, bb))
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3542-L3548` → after: `L4122-L4132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4122-L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4122-L4132) · [Before (L3542-L3548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3542-L3548)

```diff
-     var AA = IF(39012),
-       uA = IF(39037),
-       iA = IF(44206),
-       bA = IF(44208),
-       oA = (IF(39059), IF(38795)),
-       rA = IF(44213),
-       GA = IF(39157);
+ 
+     function wH(bb) {
+       null !== bb.restartTimer && (clearTimeout(bb.restartTimer), bb.restartTimer = null)
+     }
+     var XH = Qb(39393),
+       GH = Qb(39417),
+       TH = Qb(44931),
+       kH = Qb(44935),
+       iH = (Qb(39452), Qb(39147)),
+       aH = Qb(44938),
+       lH = Qb(39557);
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3556` → after: `L4140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4140) · [Before (L3556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3556)

```diff
-       const cF = await (0, rA.k)(FF);
+       const Lb = await (0, aH.h)(bb);
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3562` → after: `L4146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4146) · [Before (L3562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3562)

```diff
-         } = (0, GA.u)(cF);
+         } = (0, lH.q)(Lb);
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3575` → after: `L4159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4159) · [Before (L3575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3575)

```diff
-         this.session = FF, this.sources = cF, this.warn = IF, this.load = KF, this.nextPoll = 0, this.lY = !1, this.warned = new Set
+         this.session = bb, this.sources = Lb, this.warn = Qb, this.load = Yb, this.nextPoll = 0, this.lG = !1, this.warned = new Set
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3586` → after: `L4170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4170) · [Before (L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3586)

```diff
-         this.lY = !0
+         this.lG = !0
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3592` → after: `L4176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4176) · [Before (L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3592)

```diff
-           if (bF = await this.sources.blockImageUrl(FF), null === bF) throw new Error(`block image ${FF} has no URL`);
+           if (fb = await this.sources.blockImageUrl(bb), null === fb) throw new Error(`block image ${bb} has no URL`);
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3596-L3597` → after: `L4180-L4181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4180-L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4180-L4181) · [Before (L3596-L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3596-L3597)

```diff
-           const cF = null !== (oF = bF) && void 0 !== oF ? oF : `block image ${FF}`;
-           this.warned.has(cF) || (this.warned.add(cF), this.warn(`sun shadow plane texture ${cF} didn't load: its blocks cast no shadow`, rF))
+           const Lb = null !== (mb = fb) && void 0 !== mb ? mb : `block image ${bb}`;
+           this.warned.has(Lb) || (this.warned.add(Lb), this.warn(`sun shadow plane texture ${Lb} didn't load: its blocks cast no shadow`, Ab))
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3599-L3610` → after: `L4183-L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4183-L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4183-L4194) · [Before (L3599-L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3599-L3610)

```diff
-         this.lY || this.session.setSunShadowTexture(FF, cF, null !== (IF = null === (KF = iF) || void 0 === KF ? void 0 : KF.width) && void 0 !== IF ? IF : 0, null !== (sF = null === (AF = iF) || void 0 === AF ? void 0 : AF.height) && void 0 !== sF ? sF : 0, null === (uF = iF) || … [truncated]
-       }
-     }
-     var zA = IF(38913),
-       BA = IF(39135),
-       JA = IF(44217),
-       SA = IF(44219),
-       VA = IF(39142),
-       tA = IF(39149),
-       RA = IF(36538),
-       pA = IF(36296),
-       fA = IF(44229);
+         this.lG || this.session.setSunShadowTexture(bb, Lb, null !== (Qb = null === (Yb = rb) || void 0 === Yb ? void 0 : Yb.width) && void 0 !== Qb ? Qb : 0, null !== (Vb = null === (Hb = rb) || void 0 === Hb ? void 0 : Hb.height) && void 0 !== Vb ? Vb : 0, null === (Sb = rb) || … [truncated]
+       }
+     }
+     var zH = Qb(39298),
+       PH = Qb(39540),
+       gH = Qb(44943),
+       JH = Qb(44952),
+       eH = Qb(39543),
+       KH = Qb(39551),
+       pH = Qb(36889),
+       MH = Qb(36650),
+       oH = Qb(44961);
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3613-L3615` → after: `L4197-L4199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4197-L4199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4197-L4199) · [Before (L3613-L3615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3613-L3615)

```diff
-     const DA = new Set([...pA.d, "sceneDownload"]);
-     var LA = IF(38953),
-       CA = IF(44129);
+     const EH = new Set([...MH.c, "sceneDownload"]);
+     var OH = Qb(39335),
+       BH = Qb(44862);
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3667` → after: `L4251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4251) · [Before (L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3667)

```diff
-     var PA = IF(44237);
+     var qH = Qb(44963);
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3673` → after: `L4257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4257) · [Before (L3673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3673)

```diff
-         aux: XI._b.AdStart | (FF ? XI._b.PreventMovement : 0),
+         aux: hQ.dc.AdStart | (bb ? hQ.dc.PreventMovement : 0),
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3677-L3679` → after: `L4261-L4275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4261-L4275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4261-L4275) · [Before (L3677-L3679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3677-L3679)

```diff
-     var yA = IF(36267),
-       lA = IF(4569),
-       HA = IF(954);
+     var WH = Qb(36612),
+       DH = Qb(4991),
+       UH = Qb(983),
+       ZH = Qb(5107);
+     class nH {
+       constructor(bb) {
+         this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / bb
+       }
+       skips(bb, Lb) {
+         const Qb = bb - this.lastSeenMs;
+         if (this.lastSeenMs = bb, !Lb) return this.dueMs = -1 / 0, !1;
+         const Yb = Qb > 0 && Qb <= 50 ? Qb / 2 : 0;
+         return bb < this.dueMs - Yb || (this.dueMs = bb - this.dueMs > this.intervalMs ? bb + this.intervalMs : this.dueMs + this.intervalMs, !1)
+       }
+     }
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3683` → after: `L4279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4279) · [Before (L3683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3683)

```diff
-     var mA = IF(44241);
+     var bS = Qb(44965);
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3702` → after: `L4298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4298) · [Before (L3702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3702)

```diff
-           own: FF.includes(pK.e),
+           own: bb.includes(PY.c),
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3713` → after: `L4309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4309) · [Before (L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3713)

```diff
-         })), this.channel = (null !== (cF = FF.openChannel) && void 0 !== cF ? cF : pK.t)(), null !== this.channel && (this.channel.onmessage = () => {
+         })), this.channel = (null !== (Lb = bb.openChannel) && void 0 !== Lb ? Lb : PY.x)(), null !== this.channel && (this.channel.onmessage = () => {
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3725-L3726` → after: `L4321-L4322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4321-L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4321-L4322) · [Before (L3725-L3726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3725-L3726)

```diff
-           })).catch((FF => (null !== cF && (0, pK.l)(cF), IF(FF), null)))
-         }((() => this.host.load(cF).then((FF => (FF.setGamePackConfirm(this.confirm), this.landed = FF, FF)))), cF ? this.host.store : null, this.host.MG), this.landRequest(this.requested), this.requested
+           })).catch((bb => (null !== Lb && (0, PY.s)(Lb), Qb(bb), null)))
+         }((() => this.host.load(Lb).then((bb => (bb.setGamePackConfirm(this.confirm), this.landed = bb, bb)))), Lb ? this.host.store : null, this.host.FF), this.landRequest(this.requested), this.requested
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3734` → after: `L4330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4330) · [Before (L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3734)

```diff
-           return null !== (FF = this.requested) && void 0 !== FF ? FF : null
+           return null !== (bb = this.requested) && void 0 !== bb ? bb : null
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3742-L3747` → after: `L4338-L4343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4338-L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4338-L4343) · [Before (L3742-L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3742-L3747)

```diff
-     var ZA = IF(38803),
-       jA = IF(39009),
-       NA = IF(5841),
-       wA = IF(39302),
-       EA = IF(40925);
-     const gA = yI.qb + 1,
+     var QS = Qb(39189),
+       YS = Qb(39391),
+       VS = Qb(6088),
+       HS = Qb(39721),
+       SS = Qb(41538);
+     const rS = tQ.hb + 1,
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3751` → after: `L4347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4347) · [Before (L3751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3751)

```diff
-         this.log = FF, this.take = cF, this.nu = [], this.unshown = new Map, this.latest = new Map
+         this.log = bb, this.take = Lb, this.zA = [], this.unshown = new Map, this.latest = new Map
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3755-L3758` → after: `L4351-L4354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4351-L4354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4351-L4354) · [Before (L3755-L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3755-L3758)

```diff
-         IF.length >= yI.nb && IF[0] > 0 && (0, NK.i)("remesh", `${IF[0]} core records lost to a full log`);
-         const KF = this.nu;
-         for (let sF = yI.nb; sF + yI.qb <= IF.length; sF += yI.qb) {
-           for (let FF = sF; FF < sF + yI.qb; FF++) KF.push(IF[FF]);
+         Qb.length >= tQ.gb && Qb[0] > 0 && (0, vY.j)("remesh", `${Qb[0]} core records lost to a full log`);
+         const Yb = this.zA;
+         for (let Vb = tQ.gb; Vb + tQ.hb <= Qb.length; Vb += tQ.hb) {
+           for (let bb = Vb; bb < Vb + tQ.hb; bb++) Yb.push(Qb[bb]);
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3768-L3769` → after: `L4364-L4365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4364-L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4364-L4365) · [Before (L3768-L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3768-L3769)

```diff
-         const KF = this.nu,
-           sF = (0, EA.g)(KF[FF + 1], KF[FF + 2], KF[FF + 3]),
+         const Yb = this.zA,
+           Vb = (0, SS.e)(Yb[bb + 1], Yb[bb + 2], Yb[bb + 3]),
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3771` → after: `L4367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4367) · [Before (L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3771)

```diff
-           uF = KF[FF + yI.qb];
+           Sb = Yb[bb + tQ.hb];
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3773` → after: `L4369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4369) · [Before (L3773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3773)

```diff
-           case yI.Sb.Edit:
+           case tQ.Eb.Edit:
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3776-L3777` → after: `L4372-L4373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4372-L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4372-L4373) · [Before (L3776-L3777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3776-L3777)

```diff
-           case yI.Sb.Sent:
-             this.latest.set(sF, AF), this.log.sent(sF, AF, KF[FF + 5], KF[FF + 6], KF[FF + 7], null !== (IF = this.unshown.get(sF)) && void 0 !== IF ? IF : EA.e, uF);
+           case tQ.Eb.Sent:
+             this.latest.set(Vb, Hb), this.log.sent(Vb, Hb, Yb[bb + 5], Yb[bb + 6], Yb[bb + 7], null !== (Qb = this.unshown.get(Vb)) && void 0 !== Qb ? Qb : SS.d, Sb);
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3779` → after: `L4375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4375) · [Before (L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3779)

```diff
-           case yI.Sb.Done: {
+           case tQ.Eb.Done: {
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3785` → after: `L4381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4381) · [Before (L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3785)

```diff
-           case yI.Sb.Failed: {
+           case tQ.Eb.Failed: {
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3790` → after: `L4386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4386) · [Before (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3790)

```diff
-           case yI.Sb.Shown:
+           case tQ.Eb.Shown:
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3793` → after: `L4389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4389) · [Before (L3793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3793)

```diff
-           case yI.Sb.Replaced:
+           case tQ.Eb.Replaced:
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3796` → after: `L4392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4392) · [Before (L3796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3796)

```diff
-           case yI.Sb.Emptied:
+           case tQ.Eb.Emptied:
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3800` → after: `L4396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4396) · [Before (L3800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3800)

```diff
-             console.warn(`[debug:remesh] unknown core record kind ${KF[FF]}`)
+             console.warn(`[debug:remesh] unknown core record kind ${Yb[bb]}`)
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3812-L3813` → after: `L4408-L4409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4408-L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4408-L4409) · [Before (L3812-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3812-L3813)

```diff
-     var cu = IF(5039),
-       Iu = IF(42870);
+     var FS = Qb(5305),
+       wS = Qb(43542);
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3819` → after: `L4415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4415) · [Before (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3819)

```diff
-         this.options = FF, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.nu = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = … [truncated]
+         this.options = bb, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.zA = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = … [truncated]
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3822-L3823` → after: `L4418-L4419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4418-L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4418-L4419) · [Before (L3822-L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3822-L3823)

```diff
-         if (!(this.gone || null === this.worker && null === this.nu))
-           if (FF === XI.Rd.WorldgenSeed) {
+         if (!(this.gone || null === this.worker && null === this.zA))
+           if (bb === hQ.ce.WorldgenSeed) {
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3834` → after: `L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4430) · [Before (L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3834)

```diff
-           } else if (FF === XI.Rd.Generate) {
+           } else if (bb === hQ.ce.Generate) {
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3836-L3837` → after: `L4432-L4433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4432-L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4432-L4433) · [Before (L3836-L3837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3836-L3837)

```diff
-           const FF = new DataView(cF.buffer, cF.byteOffset, XI.Hd),
-             KF = null !== (IF = this.pool.pop()) && void 0 !== IF ? IF : new ArrayBuffer(8192);
+           const bb = new DataView(Lb.buffer, Lb.byteOffset, hQ.Vd),
+             Yb = null !== (Qb = this.pool.pop()) && void 0 !== Qb ? Qb : new ArrayBuffer(8192);
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3852` → after: `L4448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4448) · [Before (L3852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3852)

```diff
-         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, XI.Nd.WorldgenStarted, 0, 0, Au)))
+         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, hQ.$d.WorldgenStarted, 0, 0, TS)))
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3860` → after: `L4456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4456) · [Before (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3860)

```diff
-         null !== this.nu ? this.nu.push({
+         null !== this.zA ? this.zA.push({
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3869` → after: `L4465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4465) · [Before (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3869)

```diff
-         this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.nu ??= [])
+         this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.zA ??= [])
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3893` → after: `L4489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4489) · [Before (L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3893)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", sF), this.lastLoss = `it did not start (${String(sF)})`, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Vb), this.lastLoss = `it did not start (${String(Vb)})`, void this.start()
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3907` → after: `L4503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4503) · [Before (L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3907)

```diff
-             qG: KF.g.qG
+             aF: Yb.f.aF
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3910` → after: `L4506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4506) · [Before (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3910)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", sF), this.lastLoss = `it could not be sent the module (${String(sF)})`, IF.terminate(), this.worker = null, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Vb), this.lastLoss = `it could not be sent the module (${String(Vb)})`, Qb.terminate(), this.worker = null, void this.start()
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3912-L3913` → after: `L4508-L4509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4508-L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4508-L4509) · [Before (L3912-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3912-L3913)

```diff
-         this.watch = new cA.i(cA.g, (FF => {
-           this.lose((0, cA.l)(FF), (() => {
+         this.watch = new SH.k(SH.g, (bb => {
+           this.lose((0, SH.o)(bb), (() => {
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3922` → after: `L4518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4518) · [Before (L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3922)

```diff
-             const cF = this.nu;
+             const Lb = this.zA;
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3924` → after: `L4520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4520) · [Before (L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3924)

```diff
-               this.coreWaits = !1, this.options.write(0, XI.Nd.WorldgenStarted, 0, 0, Au);
+               this.coreWaits = !1, this.options.write(0, hQ.$d.WorldgenStarted, 0, 0, TS);
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3927` → after: `L4523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4523) · [Before (L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3927)

```diff
-             this.nu = null;
+             this.zA = null;
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3943` → after: `L4539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4539) · [Before (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3943)

```diff
-             this.generated = !0, cF.status !== XI.wb.Trapped && (this.startsWithoutResult = 0), this.options.write(cF.ticket, XI.Nd.WorldgenResult, cF.status, cF.workerUs, new Uint8Array(cF.bytes, 0, cF.len)), this.recycle(cF.bytes), cF.spare && this.recycle(cF.spare)
+             this.generated = !0, Lb.status !== hQ.rb.Trapped && (this.startsWithoutResult = 0), this.options.write(Lb.ticket, hQ.$d.WorldgenResult, Lb.status, Lb.workerUs, new Uint8Array(Lb.bytes, 0, Lb.len)), this.recycle(Lb.bytes), Lb.spare && this.recycle(Lb.spare)
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3947` → after: `L4543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4543) · [Before (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3947)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${FF}`), this.lastLoss = FF, this.endWorker(), this.gone || (cF ? cF() : this.options.onWorkerLost(FF, this.generated), this.dropHeld(), this.nu = null, this.options.write(0, XI.Nd.WorldgenLost, XI.Vd.Lost,  … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${bb}`), this.lastLoss = bb, this.endWorker(), this.gone || (Lb ? Lb() : this.options.onWorkerLost(bb, this.generated), this.dropHeld(), this.zA = null, this.options.write(0, hQ.$d.WorldgenLost, hQ.de.Lost,  … [truncated]
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3950` → after: `L4546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4546) · [Before (L3950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3950)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, XI.Nd.WorldgenLost, XI.Vd.Gone, 0, Au)
+         this.gone = !0, this.dropHeld(), this.options.write(0, hQ.$d.WorldgenLost, hQ.de.Gone, 0, TS)
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3957` → after: `L4553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4553) · [Before (L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3957)

```diff
-         if (null !== this.nu) {
+         if (null !== this.zA) {
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3961-L3962` → after: `L4557-L4558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4557-L4558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4557-L4558) · [Before (L3961-L3962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3961-L3962)

```diff
-             of this.nu) "generate" === FF.type && this.recycle(FF.bytes);
-           this.nu.length = 0
+             of this.zA) "generate" === bb.type && this.recycle(bb.bytes);
+           this.zA.length = 0
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3969-L3975` → after: `L4565-L4571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4565-L4571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4565-L4571) · [Before (L3969-L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3969-L3975)

```diff
-     var iu = IF(40728),
-       bu = IF(67),
-       ou = IF(2766),
-       ru = IF(44096),
-       Gu = IF(44243),
-       ku = IF(39067),
-       Qu = IF(40720);
+     var iS = Qb(41314),
+       aS = Qb(63),
+       lS = Qb(3019),
+       NS = Qb(44832),
+       sS = Qb(44972),
+       xS = Qb(39465),
+       zS = Qb(41307);
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3999` → after: `L4595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4595) · [Before (L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3999)

```diff
-                 case XI.dc.StackCheck:
+                 case hQ.tc.StackCheck:
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4001` → after: `L4597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4597) · [Before (L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4001)

```diff
-                 case XI.dc.ConfirmMesh:
+                 case hQ.tc.ConfirmMesh:
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4003` → after: `L4599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4599) · [Before (L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4003)

```diff
-                 case XI.dc.IndexPassReplaced:
+                 case hQ.tc.IndexPassReplaced:
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4005` → after: `L4601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4601) · [Before (L4005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4005)

```diff
-                 case XI.dc.ProductSubChanged:
+                 case hQ.tc.ProductSubChanged:
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4007-L4011` → after: `L4603-L4607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4603-L4607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4603-L4607) · [Before (L4007-L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4007-L4011)

```diff
-                 case XI.dc.RenderStatus:
-                   return cF.Ju();
-                 case XI.dc.Held:
-                   return cF.nu();
-                 case XI.dc.PlayerKilledSubs:
+                 case hQ.tc.RenderStatus:
+                   return Lb.jA();
+                 case hQ.tc.Held:
+                   return Lb.zA();
+                 case hQ.tc.PlayerKilledSubs:
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4013` → after: `L4609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4609) · [Before (L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4013)

```diff
-                 case XI.kb: {
+                 case hQ.Z: {
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4015` → after: `L4611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4611) · [Before (L4015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4015)

```diff
-                   return null === IF ? 0 : (0, Zs.l)(Zs.x, Zs.mb, [IF, new Zs.d((0, Zs.K)(FF()), KF, sF)]).written
+                   return null === Qb ? 0 : (0, vV.k)(vV.v, vV.kb, [Qb, new vV.d((0, vV.G)(bb()), Yb, Vb)]).written
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4022` → after: `L4618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4618) · [Before (L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4022)

```diff
-             return XI.ac
+             return hQ.ic
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4037` → after: `L4633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4633) · [Before (L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4037)

```diff
-         this.setFlags(cF | XI.g.Ready)
+         this.setFlags(Lb | hQ.h.Ready)
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4044` → after: `L4640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4640) · [Before (L4044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4044)

```diff
-         0 !== cF && this.write(XI.i.Flags, cF, cF) && (this.flagsWritten |= cF)
+         0 !== Lb && this.write(hQ.j.Flags, Lb, Lb) && (this.flagsWritten |= Lb)
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4047` → after: `L4643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4643) · [Before (L4047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4047)

```diff
-         return this.write(XI.i.Flags, XI.g.OriginStackHit, XI.g.OriginStackHit)
+         return this.write(hQ.j.Flags, hQ.h.OriginStackHit, hQ.h.OriginStackHit)
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4064` → after: `L4660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4660) · [Before (L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4064)

```diff
-     const fu = ["length", 0, 1, 33554432, 2, 67108864, 3, 151, "c", "e", "f", 96, "a", 60, "b", void 0, null, "s", "s=", "c3RhY2", "cw==", 4, 1e5, "g", 24, 1e3, "expire", "=", ";", ";path=", "/", "string", "stack", "name", "Q", 57, 238, 5, 7, 148, !1, 6, 201, 226, !0, "d", 159, 8 … [truncated]
+     const IS = ["length", 0, 1, 2, "a", 3, 96, void 0, null, "s", "c3RhY2", "cw==", 1e5, 38, 6, 5, 144, "d", 149, "f", 128, 244, 33554432, 67108864, 181, "e", 164, "string", 4, "g", "b", "c", 40, 97, 18, "stack", "name", !1, 45, !0, "../red", "acted.", "js", 155, 1023, 139, 65536 … [truncated]
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4072-L4076` → after: `L4668-L4670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4668-L4670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4668-L4670) · [Before (L4072-L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4072-L4076)

```diff
-       let cF = arguments[fu[0]] > fu[2] && arguments[fu[2]] !== fu[15] ? arguments[fu[2]] : (...FF) => (FF[fu[0]] = fu[1], "OeNPRzZ" in Mu && function(...FF) {
-           FF[fu[0]] = fu[1]
-         }(), fu[16]),
-         IF = arguments[fu[0]] > fu[4] && arguments[fu[4]] !== fu[15] ? arguments[fu[4]] : fu[16],
-         KF = arguments[fu[0]] > fu[6] && arguments[fu[6]] !== fu[15] ? arguments[fu[6]] : "";
+       let Lb = arguments[IS[0]] > IS[2] && arguments[IS[2]] !== IS[7] ? arguments[IS[2]] : () => IS[8],
+         Qb = arguments[IS[0]] > IS[3] && arguments[IS[3]] !== IS[7] ? arguments[IS[3]] : IS[8],
+         Yb = arguments[IS[0]] > IS[5] && arguments[IS[5]] !== IS[7] ? arguments[IS[5]] : "";
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4078-L4083` → after: `L4672-L4677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4672-L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4672-L4677) · [Before (L4078-L4083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4078-L4083)

```diff
-         AF = (0, Zs[fu[17]])("RXJyb3" + fu[128]),
-         uF = (0, Zs[fu[17]])(fu[19] + fu[18]),
-         iF = (0, Zs[fu[17]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
-         oF = (0, Zs[fu[17]])(fu[19] + "tUcmFjZUxpbWl0"),
-         rF = (0, Zs[fu[17]])("bmF0aXZl"),
-         GF = [(0, Zs[fu[17]])("bWFpbi5qcw=="), (0, Zs[fu[17]])("aW5kZXguanM="), (0, Zs[fu[17]])("dXNlcnNjcmlwdA=="), (0, Zs[fu[17]])("Y29udGVudC5q" + fu[20]), (0, Zs[fu[17]])("b3B0aW9ucy5q" + fu[20]), (0, Zs[fu[17]])("cG9wdXAuanM="), (0, Zs[fu[17]])("LnVzZXIuanM="), (0, Zs[fu[17] … [truncated]
+         Hb = (0, vV[IS[9]])("RXJyb3" + IS[142]),
+         Sb = (0, vV[IS[9]])(IS[10] + IS[66]),
+         rb = (0, vV[IS[9]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
+         mb = (0, vV[IS[9]])(IS[10] + "tUcmFjZUxpbWl0"),
+         Ab = (0, vV[IS[9]])("bmF0aXZl"),
+         Fb = [(0, vV[IS[9]])("bWFpbi5qcw=="), (0, vV[IS[9]])("aW5kZXguanM="), (0, vV[IS[9]])("dXNlcnNjcmlwdA=="), (0, vV[IS[9]])("Y29udGVudC5q" + IS[11]), (0, vV[IS[9]])("b3B0aW9ucy5q" + IS[11]), (0, vV[IS[9]])("cG9wdXAuanM="), (0, vV[IS[9]])("LnVzZXIuanM="), (0, vV[IS[9]])("Y2hy … [truncated]
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4085` → after: `L4679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4679) · [Before (L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4085)

```diff
-           let cF = arguments[fu[0]] > fu[2] && arguments[fu[2]] !== fu[15] ? arguments[fu[2]] : fu[40];
+           let Lb = arguments[IS[0]] > IS[2] && arguments[IS[2]] !== IS[7] ? arguments[IS[2]] : IS[37];
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4089-L4091` → after: `L4683-L4703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4683-L4703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4683-L4703) · [Before (L4089-L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4089-L4091)

```diff
-             function BF() {
-               function FF(...FF) {
-                 return FF[fu[0]] = fu[2], FF[fu[1]][fu[2]] * fu[5] + (FF[fu[1]][fu[1]] < fu[1] ? fu[3] | FF[fu[1]][fu[1]] : FF[fu[1]][fu[1]])
+             Yb[mb] < IS[12] && (Yb[mb] = IS[12])
+           } catch {
+             function kb(...bb) {
+               OS(bb[IS[0]] = IS[1], bb[-IS[21]] = function(...bb) {
+                 for (OS(bb[IS[0]] = IS[2], bb[-IS[20]] = IS[1], bb[IS[15]] = {}, bb[-IS[16]] = IS[1], bb[IS[17]] = IS[1], bb[IS[19]] = IS[1], bb[IS[14]] = bb[IS[1]].length), bb[-IS[13]] = IS[1]; bb[-IS[13]] < bb[IS[14]]; bb[-IS[13]]++) {
+                   for (OS(bb[IS[15]] = {}, bb[-IS[16]] = IS[1], bb[IS[17]] = IS[2]), bb[IS[18]] = bb[-IS[13]] + IS[2]; bb[IS[18]] < bb[IS[14]]; bb[IS[18]]++) bb[IS[1]][bb[-IS[13]]].x !== bb[IS[1]][bb[IS[18]]].x || bb[IS[1]][bb[-IS[13]]].y !== bb[IS[1]][bb[IS[18]]].y ? (bb[IS[1]][ … [truncated]
+                   OS(bb[-IS[16]] += bb[IS[17]], bb[-IS[20]] = Math.max(bb[-IS[20]], bb[-IS[16]]))
+                 }
+                 return bb[-IS[20]]
+               }, console.log(bb[-IS[21]]))
+             }
+             return "E8WKUz" in ES && kb(), IS[8]
+           }
+           let fb = "string" === typeof(Ab = (new Qb)[Sb]) ? Ab : `${Ab}`;
+           var Ab;
+           const wb = {},
+ ... (5 more added lines; see GitHub link above)
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4095` → after: `L4707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4707) · [Before (L4095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4095)

```diff
-                 switch (FF[fu[0]] = fu[2], ((FF[fu[1]] & fu[3]) !== fu[1]) * fu[2] + (FF[fu[1]] < fu[1]) * fu[4]) {
+                 switch (bb[IS[0]] = IS[2], ((bb[IS[1]] & IS[22]) !== IS[1]) * IS[2] + (bb[IS[1]] < IS[1]) * IS[3]) {
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4097` → after: `L4709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4709) · [Before (L4097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4097)

```diff
-                     return [FF[fu[1]] % fu[3], Math.trunc(FF[fu[1]] / fu[5])];
+                     return [bb[IS[1]] % IS[22], Math.trunc(bb[IS[1]] / IS[23])];
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4099-L4103` → after: `L4711-L4715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4711-L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4711-L4715) · [Before (L4099-L4103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4099-L4103)

```diff
-                     return [FF[fu[1]] % fu[3] - fu[3], Math.trunc(FF[fu[1]] / fu[5]) + fu[2]];
-                   case fu[4]:
-                     return [((FF[fu[1]] + fu[3]) % fu[3] + fu[3]) % fu[3], Math.round(FF[fu[1]] / fu[5])];
-                   case fu[6]:
-                     return [FF[fu[1]] % fu[3], Math.trunc(FF[fu[1]] / fu[5])]
+                     return [bb[IS[1]] % IS[22] - IS[22], Math.trunc(bb[IS[1]] / IS[23]) + IS[2]];
+                   case IS[3]:
+                     return [((bb[IS[1]] + IS[22]) % IS[22] + IS[22]) % IS[22], Math.round(bb[IS[1]] / IS[23])];
+                   case IS[5]:
+                     return [bb[IS[1]] % IS[22], Math.trunc(bb[IS[1]] / IS[23])]
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4106-L4112` → after: `L4718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4718) · [Before (L4106-L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4106-L4112)

```diff
-               let IF = FF([fu[4], fu[21]]),
-                 KF = FF([fu[2], fu[4]]),
-                 sF = IF + KF,
-                 AF = sF - KF,
-                 uF = AF * fu[4],
-                 iF = uF / fu[4];
-               eu(console.log(cF(sF)), console.log(cF(AF)), console.log(cF(uF)), console.log(cF(iF)))
+               bb[IS[0]] = IS[1], OS(bb[IS[4]] = Lb([IS[3], IS[28]]), bb[-IS[24]] = Lb([IS[2], IS[3]]), bb[IS[3]] = bb[IS[4]] + bb[-IS[24]], bb[IS[17]] = bb[IS[3]] - bb[-IS[24]], bb[IS[25]] = bb[IS[17]] * IS[3], bb[-IS[26]] = bb[IS[25]] / IS[3], console.log(Qb(bb[IS[3]])), console … [truncated]
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4114-L4116` → after: `L4720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4720) · [Before (L4114-L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4114-L4116)

```diff
-             "ibQfcj" in Mu && BF(), KF[oF] < fu[22] && (KF[oF] = fu[22])
-           } catch {
-             return fu[16]
+             "mkqOidw" in ES && ib(), (0, vV[IS[135]])(Xb, Qb, [wb])
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4124-L4126` → after: `L4723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4723) · [Before (L4124-L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4124-L4126)

```diff
-           cF && (bF = (0, bu[fu[23]])(bF), typeof YF === fu[31] && (YF = (0, bu[fu[23]])(YF)));
-           const zF = FF ? GF[fu[0]] : GF[fu[0]] - fu[2];
-           for (let JF = fu[1]; JF < zF; JF++) {
+           if (Lb && (fb = (0, aS[IS[19]])(fb), typeof Gb === IS[27])) {
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4128` → after: `L4725-L4739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4725-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4725-L4739) · [Before (L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4128)

```diff
-               eu(FF[fu[0]] = fu[1], FF[fu[12]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", FF[fu[14]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", FF[fu[8]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-19 … [truncated]
+               bb[IS[0]] = IS[1];
+               const Lb = require("path"),
+                 {
+                   version: Qb
+                 } = require("../../package"),
+                 {
+                   version: Yb
+                 } = require("@redacted/enterprise-plugin/package"),
+                 {
+                   version: Vb
+                 } = require("@redacted/components/package"),
+                 {
+                   sdkVersion: Hb
+                 } = require("@redacted/enterprise-plugin");
+               require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Lb.resolve(__dirname, IS[40] + IS[41] + IS[42])
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4130` → after: `L4741-L4749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4741-L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4741-L4749) · [Before (L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4130)

```diff
-             if ("ZTZb2T" + fu[23] in Mu && SF(), Yu(bF, GF[JF])) {
+             "D_CUdV" in ES && ab(), Gb = (0, aS[IS[19]])(Gb)
+           }
+           const Tb = bb ? Fb[IS[0]] : Fb[IS[0]] - IS[2];
+           for (let lb = IS[1]; lb < Tb; lb++) {
+             if (PS(fb, Fb[lb])) return {
+               [IS[35]]: fb,
+               [IS[36]]: Fb[lb]
+             };
+             if (typeof Gb === IS[27] && PS(Gb, Fb[lb])) {
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4132` → after: `L4751-L4757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4751-L4757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4751-L4757) · [Before (L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4132)

```diff
-                 FF[fu[0]] = fu[1]
+                 OS(bb[IS[0]] = IS[1], bb[IS[4]] = function(...bb) {
+                   for (OS(bb[IS[0]] = IS[2], bb[-IS[34]] = IS[1], bb[IS[30]] = {}, bb[IS[31]] = IS[1], bb[IS[28]] = IS[1], bb[IS[33]] = IS[1], bb[IS[14]] = bb[IS[1]].length), bb[IS[29]] = IS[1]; bb[IS[29]] < bb[IS[14]]; bb[IS[29]]++) {
+                     for (OS(bb[IS[30]] = {}, bb[IS[31]] = IS[1], bb[IS[28]] = IS[2]), bb[IS[32]] = bb[IS[29]] + IS[2]; bb[IS[32]] < bb[IS[14]]; bb[IS[32]]++) bb[IS[1]][bb[IS[29]]].x !== bb[IS[1]][bb[IS[32]]].x || bb[IS[1]][bb[IS[29]]].y !== bb[IS[1]][bb[IS[32]]].y ? (bb[IS[1]][bb … [truncated]
+                     OS(bb[IS[31]] += bb[IS[28]], bb[-IS[34]] = Math.max(bb[-IS[34]], bb[IS[31]]))
+                   }
+                   return bb[-IS[34]]
+                 }, console.log(bb[IS[4]]))
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4134-L4136` → after: `L4759-L4761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4759-L4761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4759-L4761) · [Before (L4134-L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4134-L4136)

```diff
-               return "nEerZW" + fu[34] in Mu && VF(), {
-                 [fu[32]]: bF,
-                 [fu[33]]: GF[JF]
+               return "tMF36B" + IS[157] in ES && Nb(), {
+                 [IS[35]]: Gb,
+                 [IS[36]]: Fb[lb]
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4144` → after: `L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4765) · [Before (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4144)

```diff
-           return fu[16]
+           return IS[8]
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4147-L4156` → after: `L4768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4768) · [Before (L4147-L4156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4147-L4156)

```diff
-           return "Ufa3AO" + fu[34] in Mu && function(...FF) {
-             eu(FF[fu[0]] = fu[1], FF[fu[10]] = function(...cF) {
-               return eu(cF[fu[0]] = fu[4], cF[fu[4]] = [], cF[fu[35]] = cF[fu[1]].length, cF[fu[1]].sort(((FF, cF) => FF - cF)), FF[fu[36]](cF[fu[4]], [], fu[1], cF[fu[35]], cF[fu[1]], cF[fu[2]])), cF[fu[4]]
-             }, FF[fu[36]] = function(...cF) {
-               if (eu(cF[fu[0]] = fu[41], cF[fu[39]] = fu[16]), !(cF[fu[37]] < fu[1])) {
-                 if (cF[fu[37]] === fu[1]) return cF[fu[1]].push(cF[fu[2]]);
-                 for (cF[fu[38]] = cF[fu[4]]; cF[fu[38]] < cF[fu[6]] && !(cF[fu[21]][cF[fu[38]]] > cF[fu[37]]); cF[fu[38]]++) cF[fu[38]] > cF[fu[4]] && cF[fu[21]][cF[fu[38]]] === cF[fu[21]][cF[fu[38]] - fu[2]] || eu(cF[fu[39]] = Array.from(cF[fu[2]]), cF[fu[39]].push(cF[fu[21]][cF … [truncated]
-               }
-             }, console.log(FF[fu[10]]))
-           }(), kF(FF, arguments[fu[0]] > fu[2] && arguments[fu[2]] !== fu[15] ? arguments[fu[2]] : fu[40]) !== fu[16]
+           return wb(bb, arguments[IS[0]] > IS[2] && arguments[IS[2]] !== IS[7] ? arguments[IS[2]] : IS[37]) !== IS[8]
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4158-L4163` → after: `L4770-L4775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4770-L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4770-L4775) · [Before (L4158-L4163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4158-L4163)

```diff
-       let YF = fu[16],
-         zF = fu[16],
-         BF = fu[16],
-         JF = fu[16],
-         SF = fu[16],
-         VF = fu[16];
+       let Gb = IS[8],
+         Tb = IS[8],
+         kb = IS[8],
+         ib = IS[8],
+         ab = IS[8],
+         lb = IS[8];
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4165-L4170` → after: `L4777-L4778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4777-L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4777-L4778) · [Before (L4165-L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4165-L4170)

```diff
-         FF[fu[0]] = fu[2], "b3Pmb2" in Mu && function(...FF) {
-           eu(FF[fu[0]] = fu[1], FF[fu[43]] = function(...cF) {
-             return eu(cF[fu[0]] = fu[6], cF[fu[6]] = {}), cF[fu[4]].length !== cF[fu[1]].length + cF[fu[2]].length ? fu[40] : FF[fu[2]](cF[fu[1]], cF[fu[2]], cF[fu[4]], fu[1], fu[1], fu[1], cF[fu[6]])
-           }, FF[fu[2]] = function(...cF) {
-             return eu(cF[fu[0]] = fu[38], cF[fu[42]] = fu[40]), cF[fu[37]] >= cF[fu[4]].length ? fu[44] : cF[fu[41]]["" + cF[fu[6]] + cF[fu[21]] + cF[fu[37]]] !== fu[15] ? cF[fu[41]]["" + cF[fu[6]] + cF[fu[21]] + cF[fu[37]]] : (cF[fu[4]][cF[fu[37]]] === cF[fu[1]][cF[fu[6]]] && cF … [truncated]
-           }, console.log(FF[fu[43]]))
+         bb[IS[0]] = IS[2], "lRXEPl" in ES && function(...bb) {
+           bb[IS[0]] = IS[1]
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4173-L4190` → after: `L4781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4781) · [Before (L4173-L4190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4173-L4190)

```diff
-           function cF(...FF) {
-             FF[fu[0]] = fu[1];
-             const cF = require("path"),
-               {
-                 version: IF
-               } = require("../../package"),
-               {
-                 version: KF
-               } = require("@redacted/enterprise-plugin/package"),
-               {
-                 version: sF
-               } = require("@redacted/components/package"),
-               {
-                 sdkVersion: AF
-               } = require("@redacted/enterprise-plugin");
-             require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), cF.resolve(__dirname, fu[96] + fu[97] + fu[98])
- ... (2 more removed lines; see GitHub link above)
+           return bb[IS[1]]()
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4192-L4199` → after: `L4783-L4784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4783-L4784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4783-L4784) · [Before (L4192-L4199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4192-L4199)

```diff
-           function IF() {
-             var FF;
-             eu(FF = function(cF, IF, KF, sF, AF, uF, iF) {
-               var bF = fu[40];
-               return uF >= KF.length ? fu[44] : iF["" + sF + AF + uF] !== fu[15] ? iF["" + sF + AF + uF] : (KF[uF] === cF[sF] && KF[uF] === IF[AF] ? bF = FF(cF, IF, KF, sF + fu[2], AF, uF + fu[2], iF) || FF(cF, IF, KF, sF, AF + fu[2], uF + fu[2], iF) : KF[uF] === cF[sF] ? bF = FF … [truncated]
-             }, console.log((function(...cF) {
-               return eu(cF[fu[0]] = fu[6], cF[fu[6]] = {}), cF[fu[4]].length !== cF[fu[1]].length + cF[fu[2]].length ? fu[40] : FF(cF[fu[1]], cF[fu[2]], cF[fu[4]], fu[1], fu[1], fu[1], cF[fu[6]])
-             })))
+           function Lb(...bb) {
+             OS(bb[IS[0]] = IS[1], bb[IS[4]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", bb[IS[30]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", bb[-IS[38]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199 … [truncated]
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4201` → after: `L4786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4786) · [Before (L4201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4201)

```diff
-           return "YMl6wG" + fu[95] in Mu && IF(), fu[44]
+           return "L1IU14" in ES && Lb(), IS[39]
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4204` → after: `L4789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4789) · [Before (L4204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4204)

```diff
-       let RF = fu[40];
+       let sb = IS[37];
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4206` → after: `L4791-L4918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4791-L4918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4791-L4918) · [Before (L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4206)

```diff
-           if (!RF && (0, Zs[fu[130]])()) {
+           !sb && (0, vV[IS[103]])() && (sb = IS[39])
+         },
+         zb = bb => {
+           try {
+             return bb()
+           } catch {
+             function Lb(...bb) {
+               bb[IS[0]] = IS[1];
+               const Lb = require("path"),
+                 {
+                   version: Qb
+                 } = require("../../package"),
+                 {
+                   version: Yb
+                 } = require("@redacted/enterprise-plugin/package"),
+                 {
+ ... (112 more added lines; see GitHub link above)
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4208-L4217` → after: `L4920-L4923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4920-L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4920-L4923) · [Before (L4208-L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4208-L4217)

```diff
-               eu(FF[fu[0]] = fu[1], FF[fu[46]] = function(...FF) {
-                 for (eu(FF[fu[0]] = fu[2], FF[fu[6]] = FF[fu[1]].length, FF[fu[4]] = [], FF[fu[45]] = fu[1], FF[fu[9]] = fu[1], FF[fu[1]].sort(((FF, cF) => FF - cF))), FF[fu[37]] = fu[1]; FF[fu[37]] < FF[fu[6]]; FF[fu[37]]++)
-                   if (!(FF[fu[37]] > fu[1] && FF[fu[1]][FF[fu[37]]] === FF[fu[1]][FF[fu[37]] - fu[2]]))
-                     for (eu(FF[fu[45]] = FF[fu[37]] + fu[2], FF[fu[9]] = FF[fu[6]] - fu[2]); FF[fu[45]] < FF[fu[9]];)
-                       if (FF[fu[1]][FF[fu[37]]] + FF[fu[1]][FF[fu[45]]] + FF[fu[1]][FF[fu[9]]] < fu[1]) FF[fu[45]]++;
-                       else if (FF[fu[1]][FF[fu[37]]] + FF[fu[1]][FF[fu[45]]] + FF[fu[1]][FF[fu[9]]] > fu[1]) FF[fu[9]]--;
-                 else {
-                   for (FF[fu[4]].push([FF[fu[1]][FF[fu[37]]], FF[fu[1]][FF[fu[45]]], FF[fu[1]][FF[fu[9]]]]); FF[fu[45]] < FF[fu[9]] && FF[fu[1]][FF[fu[45]]] === FF[fu[1]][FF[fu[45]] + fu[2]];) FF[fu[45]]++;
-                   for (; FF[fu[45]] < FF[fu[9]] && FF[fu[1]][FF[fu[9]]] === FF[fu[1]][FF[fu[9]] - fu[2]];) FF[fu[9]]--;
-                   eu(FF[fu[45]]++, FF[fu[9]]--)
+               OS(bb[IS[0]] = IS[1], bb[IS[74]] = function(...bb) {
+                 for (OS(bb[IS[0]] = IS[2], bb[IS[73]] = IS[1], bb[IS[70]] = {}, bb[IS[5]] = IS[1], bb[IS[62]] = IS[1], bb[IS[72]] = IS[1], bb[IS[19]] = bb[IS[1]].length), bb[-IS[69]] = IS[1]; bb[-IS[69]] < bb[IS[19]]; bb[-IS[69]]++) {
+                   for (OS(bb[IS[70]] = {}, bb[IS[5]] = IS[1], bb[IS[62]] = IS[2]), bb[IS[71]] = bb[-IS[69]] + IS[2]; bb[IS[71]] < bb[IS[19]]; bb[IS[71]]++) bb[IS[1]][bb[-IS[69]]].x !== bb[IS[1]][bb[IS[71]]].x || bb[IS[1]][bb[-IS[69]]].y !== bb[IS[1]][bb[IS[71]]].y ? (bb[IS[1]][bb … [truncated]
+                   OS(bb[IS[5]] += bb[IS[62]], bb[IS[73]] = Math.max(bb[IS[73]], bb[IS[5]]))
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4219-L4220` → after: `L4925-L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4925-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4925-L4926) · [Before (L4219-L4220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4219-L4220)

```diff
-                 return FF[fu[4]]
-               }, console.log(FF[fu[46]]))
+                 return bb[IS[73]]
+               }, console.log(bb[IS[74]]))
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4222` → after: `L4928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4928) · [Before (L4222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4222)

```diff
-             "aXvSzb" in Mu && FF(), RF = fu[44]
+             return "qw9p31" in ES && Sb(), void(eb === IS[8] ? eb = typeof Qb === IS[160] ? Qb : -IS[2] : Kb = IS[39])
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4224-L4231` → after: `L4930-L4937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4930-L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4930-L4937) · [Before (L4224-L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4224-L4231)

```diff
-         },
-         fF = (...FF) => {
-           FF[fu[0]] = fu[2];
-           try {
-             return FF[fu[1]]()
-           } catch {
-             function cF(...FF) {
-               eu(FF[fu[0]] = fu[1], FF[fu[68]] = function(...FF) {
+           const Vb = Jb[Lb];
+           if (!Qb) return void(Vb && (pb = IS[39]));
+           if (Lb !== gb) return void(Jb[Lb] = Qb);
+           Jb[Lb] = IS[39];
+           const Hb = typeof Qb === IS[27] ? Qb : "" + Qb;
+           if (Eb[Hb]) {
+             function rb() {
+               var bb = function(...bb) {
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4233` → after: `L4939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4939) · [Before (L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4233)

```diff
-                   return FF[fu[0]] = fu[4], uF(sF(iF(FF[fu[1]]), iF(FF[fu[2]])))
+                   return bb[IS[0]] = IS[3], Sb(Vb(rb(bb[IS[1]]), rb(bb[IS[2]])))
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4236-L4247` → after: `L4942-L4954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4942-L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4942-L4954) · [Before (L4236-L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4236-L4247)

```diff
-                 function KF(FF, cF, IF) {
-                   return function(...FF) {
-                     var cF, IF, KF, sF;
-                     for (eu(FF[fu[0]] = fu[4], FF[fu[4]] = FF[fu[2]].length, FF[fu[55]] = Array()), FF[fu[8]] = Array(Math.ceil(FF[fu[1]].length / fu[4])), cF = fu[1]; cF < FF[fu[8]].length; cF++) FF[fu[8]][cF] = FF[fu[1]].charCodeAt(cF * fu[4]) << fu[47] | FF[fu[1]].charCodeAt(c … [truncated]
-                     for (; FF[fu[8]].length > fu[1];) {
-                       for (eu(sF = Array(), KF = fu[1]), cF = fu[1]; cF < FF[fu[8]].length; cF++) eu(KF = (KF << fu[48]) + FF[fu[8]][cF], IF = Math.floor(KF / FF[fu[4]]), KF -= IF * FF[fu[4]]), (sF.length > fu[1] || IF > fu[1]) && (sF[sF.length] = IF);
-                       eu(FF[fu[55]][FF[fu[55]].length] = KF, FF[fu[8]] = sF)
-                     }
-                     for (FF[fu[45]] = "", cF = FF[fu[55]].length - fu[2]; cF >= fu[1]; cF--) FF[fu[45]] += FF[fu[2]].charAt(FF[fu[55]][cF]);
-                     for (FF[fu[9]] = Math.ceil(FF[fu[1]].length * fu[47] / (Math.log(FF[fu[2]].length) / Math.log(fu[4]))), cF = FF[fu[45]].length; cF < FF[fu[9]]; cF++) FF[fu[45]] = FF[fu[2]][fu[1]] + FF[fu[45]];
-                     return FF[fu[45]]
-                   }(sF(iF(FF), iF(cF)), IF)
+                 function Qb(...bb) {
+                   return bb[IS[0]] = IS[5],
+                     function(...bb) {
+                       var Lb, Qb, Yb, Vb;
+                       for (OS(bb[IS[0]] = IS[3], bb[IS[4]] = bb[IS[2]].length, bb[IS[5]] = Array()), bb[IS[85]] = Array(Math.ceil(bb[IS[1]].length / IS[3])), Lb = IS[1]; Lb < bb[IS[85]].length; Lb++) bb[IS[85]][Lb] = bb[IS[1]].charCodeAt(Lb * IS[3]) << IS[76] | bb[IS[1]].charCode … [truncated]
+                       for (; bb[IS[85]].length > IS[1];) {
+                         for (OS(Vb = Array(), Yb = IS[1]), Lb = IS[1]; Lb < bb[IS[85]].length; Lb++) OS(Yb = (Yb << IS[75]) + bb[IS[85]][Lb], Qb = Math.floor(Yb / bb[IS[4]]), Yb -= Qb * bb[IS[4]]), (Vb.length > IS[1] || Qb > IS[1]) && (Vb[Vb.length] = Qb);
+                         OS(bb[IS[5]][bb[IS[5]].length] = Yb, bb[IS[85]] = Vb)
+                       }
+                       for (bb[IS[15]] = "", Lb = bb[IS[5]].length - IS[2]; Lb >= IS[1]; Lb--) bb[IS[15]] += bb[IS[2]].charAt(bb[IS[5]][Lb]);
+                       for (bb[IS[25]] = Math.ceil(bb[IS[1]].length * IS[76] / (Math.log(bb[IS[2]].length) / Math.log(IS[3]))), Lb = bb[IS[15]].length; Lb < bb[IS[25]]; Lb++) bb[IS[15]] = bb[IS[2]][IS[1]] + bb[IS[15]];
+                       return bb[IS[15]]
+                     }(Vb(rb(bb[IS[1]]), rb(bb[IS[2]])), bb[IS[3]])
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4250-L4258` → after: `L4957-L4964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4957-L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4957-L4964) · [Before (L4250-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4250-L4258)

```diff
-                 function sF(FF, cF) {
-                   var IF, KF, sF = bF(FF);
-                   sF.length > fu[48] && (sF = SF(sF, FF.length * fu[47]));
-                   var AF = Array(fu[48]),
-                     uF = Array(fu[48]);
-                   for (IF = fu[1]; IF < fu[48]; IF++) eu(AF[IF] = 909522486 ^ sF[IF], uF[IF] = 1549556828 ^ sF[IF]);
-                   return KF = SF(AF.concat(bF(cF)), fu[50] + cF.length * fu[47]), oF(SF(uF.concat(KF), function(...FF) {
-                     if (FF[fu[0]] = fu[6], FF[fu[1]] === fu[49]) return FF[fu[2]] + FF[fu[4]]
-                   }(fu[49], fu[50], fu[99])))
+                 function Vb(...bb) {
+                   OS(bb[IS[0]] = IS[3], bb[IS[3]] = fb(bb[IS[1]])), bb[IS[3]].length > IS[75] && (bb[IS[3]] = ab(bb[IS[3]], bb[IS[1]].length * IS[76]));
+                   var Lb = Array(IS[75]),
+                     Qb = Array(IS[75]);
+                   for (bb[IS[77]] = IS[1]; bb[IS[77]] < IS[75]; bb[IS[77]]++) OS(Lb[bb[IS[77]]] = 909522486 ^ bb[IS[3]][bb[IS[77]]], Qb[bb[IS[77]]] = 1549556828 ^ bb[IS[3]][bb[IS[77]]]);
+                   return bb[-IS[78]] = ab(Lb.concat(fb(bb[IS[2]])), IS[81] + bb[IS[2]].length * IS[76]), mb(ab(Qb.concat(bb[-IS[78]]), function(...bb) {
+                     if (bb[IS[0]] = IS[5], bb[IS[1]] === IS[79] + IS[80]) return bb[IS[2]] + bb[IS[3]]
+                   }(IS[79] + IS[80], IS[81], IS[82])))
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4261-L4262` → after: `L4967-L4968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4967-L4968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4967-L4968) · [Before (L4261-L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4261-L4262)

```diff
-                 function AF(cF) {
-                   var IF, KF, AF, uF;
+                 function Hb(...Lb) {
+                   Lb[IS[0]] = IS[2];
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4264` → after: `L4970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4970) · [Before (L4264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4264)

```diff
-                     FF[fu[12]]
+                     bb[IS[47]]
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4266` → after: `L4972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4972) · [Before (L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4266)

```diff
-                     FF[fu[12]] = fu[1]
+                     bb[IS[47]] = IS[1]
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4268-L4269` → after: `L4974-L4975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4974-L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4974-L4975) · [Before (L4268-L4269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4268-L4269)

```diff
-                   for (eu(IF = FF[fu[12]] ? fu[51] + "6789ABCDEF" : fu[51] + "6789abcdef", KF = "", AF = void 0), uF = fu[1]; uF < cF.length; uF++) eu(AF = cF.charCodeAt(uF), KF += IF.charAt(AF >>> fu[21] & fu[52]) + IF.charAt(AF & fu[52]));
-                   return KF
+                   for (OS(Lb[IS[2]] = bb[IS[47]] ? IS[83] + "6789ABCDEF" : IS[83] + "6789abcdef", Lb[IS[3]] = "", Lb[IS[5]] = IS[7]), Lb[IS[17]] = IS[1]; Lb[IS[17]] < Lb[IS[1]].length; Lb[IS[17]]++) OS(Lb[IS[5]] = Lb[IS[1]].charCodeAt(Lb[IS[17]]), Lb[IS[3]] += Lb[IS[2]].charAt(Lb … [truncated]
+                   return Lb[IS[3]]
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4275` → after: `L4981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4981) · [Before (L4275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4275)

```diff
-                     FF[fu[14]]
+                     bb[IS[2]]
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4277` → after: `L4983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4983) · [Before (L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4277)

```diff
-                     FF[fu[14]] = ""
+                     bb[IS[2]] = ""
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4279-L4281` → after: `L4985-L4987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4985-L4987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4985-L4987) · [Before (L4279-L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4279-L4281)

```diff
-                   for (eu(cF[fu[54]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + fu[30], cF[fu[14]] = "", cF[fu[8]] = cF[fu[1]].length), cF[fu[45]] = fu[1]; cF[fu[45]] < cF[fu[8]]; cF[fu[45]] += fu[6])
-                     for (cF[fu[9]] = cF[fu[1]].charCodeAt(cF[fu[45]]) << fu[48] | (cF[fu[45]] + fu[2] < cF[fu[8]] ? cF[fu[1]].charCodeAt(cF[fu[45]] + fu[2]) << fu[47] : fu[1]) | (cF[fu[45]] + fu[4] < cF[fu[8]] ? cF[fu[1]].charCodeAt(cF[fu[45]] + fu[4]) : fu[1]), cF[-fu[53]] = fu[ … [truncated]
-                   return cF[fu[14]]
+                   for (OS(Lb[IS[84]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Lb[IS[30]] = "", Lb[IS[31]] = Lb[IS[1]].length), Lb[IS[28]] = IS[1]; Lb[IS[28]] < Lb[IS[31]]; Lb[IS[28]] += IS[5])
+                     for (Lb[IS[25]] = Lb[IS[1]].charCodeAt(Lb[IS[28]]) << IS[75] | (Lb[IS[28]] + IS[2] < Lb[IS[31]] ? Lb[IS[1]].charCodeAt(Lb[IS[28]] + IS[2]) << IS[76] : IS[1]) | (Lb[IS[28]] + IS[3] < Lb[IS[31]] ? Lb[IS[1]].charCodeAt(Lb[IS[28]] + IS[3]) : IS[1]), Lb[IS[19]] = I … [truncated]
+                   return Lb[IS[30]]
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4286-L4287` → after: `L4992-L4993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4992-L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4992-L4993) · [Before (L4286-L4287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4286-L4287)

```diff
-                   for (eu(FF[fu[0]] = fu[2], FF[fu[12]] = "", FF[fu[14]] = -fu[2]); ++FF[fu[14]] < FF[fu[1]].length;) eu(cF = FF[fu[1]].charCodeAt(FF[fu[14]]), IF = FF[fu[14]] + fu[2] < FF[fu[1]].length ? FF[fu[1]].charCodeAt(FF[fu[14]] + fu[2]) : fu[1]), fu[70] <= cF && cF <= fu … [truncated]
-                   return FF[fu[12]]
+                   for (OS(bb[IS[0]] = IS[2], bb[-IS[88]] = "", bb[IS[30]] = -IS[2]); ++bb[IS[30]] < bb[IS[1]].length;) OS(Lb = bb[IS[1]].charCodeAt(bb[IS[30]]), Qb = bb[IS[30]] + IS[2] < bb[IS[1]].length ? bb[IS[1]].charCodeAt(bb[IS[30]] + IS[2]) : IS[1]), IS[48] <= Lb && Lb <= I … [truncated]
+                   return bb[-IS[88]]
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4291-L4293` → after: `L4997-L4999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4997-L4999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4997-L4999) · [Before (L4291-L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4291-L4293)

```diff
-                   for (eu(FF[fu[0]] = fu[2], FF[-fu[61]] = Array(FF[fu[1]].length >> fu[4])), FF[fu[4]] = fu[1]; FF[fu[4]] < FF[-fu[61]].length; FF[fu[4]]++) FF[-fu[61]][FF[fu[4]]] = fu[1];
-                   for (FF[fu[4]] = fu[1]; FF[fu[4]] < FF[fu[1]].length * fu[47]; FF[fu[4]] += fu[47]) FF[-fu[61]][FF[fu[4]] >> fu[37]] |= (FF[fu[1]].charCodeAt(FF[fu[4]] / fu[47]) & fu[60]) << fu[24] - FF[fu[4]] % fu[62];
-                   return FF[-fu[61]]
+                   for (OS(bb[IS[0]] = IS[2], bb[IS[4]] = Array(bb[IS[1]].length >> IS[3])), bb[IS[30]] = IS[1]; bb[IS[30]] < bb[IS[4]].length; bb[IS[30]]++) bb[IS[4]][bb[IS[30]]] = IS[1];
+                   for (bb[IS[30]] = IS[1]; bb[IS[30]] < bb[IS[1]].length * IS[76]; bb[IS[30]] += IS[76]) bb[IS[4]][bb[IS[30]] >> IS[15]] |= (bb[IS[1]].charCodeAt(bb[IS[30]] / IS[76]) & IS[57]) << IS[91] - bb[IS[30]] % IS[93];
+                   return bb[IS[4]]
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4297-L4298` → after: `L5003-L5004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5003-L5004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5003-L5004) · [Before (L4297-L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4297-L4298)

```diff
-                   for (eu(FF[fu[0]] = fu[2], FF[fu[2]] = ""), FF[fu[4]] = fu[1]; FF[fu[4]] < FF[fu[1]].length * fu[62]; FF[fu[4]] += fu[47]) FF[fu[2]] += String.fromCharCode(FF[fu[1]][FF[fu[4]] >> fu[37]] >>> fu[24] - FF[fu[4]] % fu[62] & fu[60]);
-                   return FF[fu[2]]
+                   for (OS(bb[IS[0]] = IS[2], bb[IS[4]] = ""), bb[-IS[92]] = IS[1]; bb[-IS[92]] < bb[IS[1]].length * IS[93]; bb[-IS[92]] += IS[76]) bb[IS[4]] += String.fromCharCode(bb[IS[1]][bb[-IS[92]] >> IS[15]] >>> IS[91] - bb[-IS[92]] % IS[93] & IS[57]);
+                   return bb[IS[4]]
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4302` → after: `L5008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5008) · [Before (L4302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4302)

```diff
-                   return FF[fu[0]] = fu[4], FF[fu[1]] >>> FF[fu[2]] | FF[fu[1]] << fu[62] - FF[fu[2]]
+                   return bb[IS[0]] = IS[3], bb[IS[1]] >>> bb[IS[2]] | bb[IS[1]] << IS[93] - bb[IS[2]]
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4306` → after: `L5012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5012) · [Before (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4306)

```diff
-                   return FF[fu[0]] = fu[4], FF[fu[1]] >>> FF[fu[2]]
+                   return bb[IS[0]] = IS[3], bb[IS[1]] >>> bb[IS[2]]
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4310` → after: `L5016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5016) · [Before (L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4310)

```diff
-                   return FF[fu[0]] = fu[6], FF[fu[1]] & FF[fu[2]] ^ ~FF[fu[1]] & FF[fu[4]]
+                   return bb[IS[0]] = IS[5], bb[IS[1]] & bb[IS[2]] ^ ~bb[IS[1]] & bb[IS[3]]
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4314` → after: `L5020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5020) · [Before (L4314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4314)

```diff
-                   return FF[fu[0]] = fu[6], FF[fu[1]] & FF[fu[2]] ^ FF[fu[1]] & FF[fu[4]] ^ FF[fu[2]] & FF[fu[4]]
+                   return bb[IS[0]] = IS[5], bb[IS[1]] & bb[IS[2]] ^ bb[IS[1]] & bb[IS[3]] ^ bb[IS[2]] & bb[IS[3]]
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4318` → after: `L5024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5024) · [Before (L4318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4318)

```diff
-                   return FF[fu[0]] = fu[2], rF(FF[fu[1]], fu[4]) ^ rF(FF[fu[1]], fu[159]) ^ rF(FF[fu[1]], 22)
+                   return bb[IS[0]] = IS[2], Ab(bb[IS[1]], IS[3]) ^ Ab(bb[IS[1]], IS[169]) ^ Ab(bb[IS[1]], 22)
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4322` → after: `L5028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5028) · [Before (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4322)

```diff
-                   return FF[fu[0]] = fu[2], rF(FF[fu[1]], fu[41]) ^ rF(FF[fu[1]], fu[93]) ^ rF(FF[fu[1]], 25)
+                   return bb[IS[0]] = IS[2], Ab(bb[IS[1]], IS[14]) ^ Ab(bb[IS[1]], IS[167]) ^ Ab(bb[IS[1]], 25)
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4326` → after: `L5032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5032) · [Before (L4326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4326)

```diff
-                   return FF[fu[0]] = fu[2], rF(FF[fu[1]], fu[38]) ^ rF(FF[fu[1]], fu[63]) ^ GF(FF[fu[1]], fu[6])
+                   return bb[IS[0]] = IS[2], Ab(bb[IS[1]], IS[63]) ^ Ab(bb[IS[1]], IS[34]) ^ Fb(bb[IS[1]], IS[5])
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4330` → after: `L5036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5036) · [Before (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4330)

```diff
-                   return FF[fu[0]] = fu[2], rF(FF[fu[1]], 17) ^ rF(FF[fu[1]], fu[65]) ^ GF(FF[fu[1]], fu[64])
+                   return bb[IS[0]] = IS[2], Ab(bb[IS[1]], IS[134]) ^ Ab(bb[IS[1]], IS[94]) ^ Fb(bb[IS[1]], IS[47])
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4335-L4337` → after: `L5041-L5043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5041-L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5041-L5043) · [Before (L4335-L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4335-L4337)

```diff
-                   for (eu(cF[fu[0]] = fu[4], cF[-fu[11]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), cF[fu[14]] = new Array(fu[66])), eu(cF[fu[1]][cF[fu[2]] >> fu[37]] |= fu[58] << fu[24] - cF[fu[2]] % fu[62], cF[ … [truncated]
-                     for (eu(IF = cF[-fu[11]][fu[1]], KF = cF[-fu[11]][fu[2]], sF = cF[-fu[11]][fu[4]], AF = cF[-fu[11]][fu[6]], uF = cF[-fu[11]][fu[21]], iF = cF[-fu[11]][fu[37]], bF = cF[-fu[11]][fu[41]], oF = cF[-fu[11]][fu[38]]), GF = fu[1]; GF < fu[66]; GF++) eu(cF[fu[14]][GF … [truncated]
-                     eu(cF[-fu[11]][fu[1]] = VF(IF, cF[-fu[11]][fu[1]]), cF[-fu[11]][fu[2]] = VF(KF, cF[-fu[11]][fu[2]]), cF[-fu[11]][fu[4]] = VF(sF, cF[-fu[11]][fu[4]]), cF[-fu[11]][fu[6]] = VF(AF, cF[-fu[11]][fu[6]]), cF[-fu[11]][fu[21]] = VF(uF, cF[-fu[11]][fu[21]]), cF[-fu[11] … [truncated]
+                   for (OS(Lb[IS[0]] = IS[3], Lb[IS[3]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Lb[IS[5]] = new Array(IS[95])), OS(Lb[IS[1]][Lb[IS[2]] >> IS[15]] |= IS[20] << IS[91] - Lb[IS[2]] % IS[93], Lb[IS[ … [truncated]
+                     for (OS(Qb = Lb[IS[3]][IS[1]], Yb = Lb[IS[3]][IS[2]], Vb = Lb[IS[3]][IS[3]], Hb = Lb[IS[3]][IS[5]], Sb = Lb[IS[3]][IS[28]], rb = Lb[IS[3]][IS[15]], fb = Lb[IS[3]][IS[14]], mb = Lb[IS[3]][IS[63]]), Fb = IS[1]; Fb < IS[95]; Fb++) OS(Lb[IS[5]][Fb] = Fb < IS[75] ? … [truncated]
+                     OS(Lb[IS[3]][IS[1]] = lb(Qb, Lb[IS[3]][IS[1]]), Lb[IS[3]][IS[2]] = lb(Yb, Lb[IS[3]][IS[2]]), Lb[IS[3]][IS[3]] = lb(Vb, Lb[IS[3]][IS[3]]), Lb[IS[3]][IS[5]] = lb(Hb, Lb[IS[3]][IS[5]]), Lb[IS[3]][IS[28]] = lb(Sb, Lb[IS[3]][IS[28]]), Lb[IS[3]][IS[15]] = lb(rb, Lb[ … [truncated]
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4339` → after: `L5045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5045) · [Before (L4339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4339)

```diff
-                   return cF[-fu[11]]
+                   return Lb[IS[3]]
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4342-L4344` → after: `L5048-L5049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5048-L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5048-L5049) · [Before (L4342-L4344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4342-L4344)

```diff
-                 function VF(FF, cF) {
-                   var IF = (FF & fu[67]) + (cF & fu[67]);
-                   return (FF >> fu[48]) + (cF >> fu[48]) + (IF >> fu[48]) << fu[48] | IF & fu[67]
+                 function lb(...bb) {
+                   return OS(bb[IS[0]] = IS[3], bb[IS[3]] = (bb[IS[1]] & IS[89]) + (bb[IS[2]] & IS[89]), bb[IS[5]] = (bb[IS[1]] >> IS[75]) + (bb[IS[2]] >> IS[75]) + (bb[IS[3]] >> IS[75])), bb[IS[5]] << IS[75] | bb[IS[3]] & IS[89]
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4346-L4350` → after: `L5051-L5055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5051-L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5051-L5055) · [Before (L4346-L4350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4346-L4350)

```diff
-                 return eu(FF[fu[0]] = fu[1], FF[fu[12]] = fu[1], FF[fu[14]] = ""), FF[fu[4]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -16800 … [truncated]
-                   hex: function(FF) {
-                     return AF(function(FF) {
-                       return oF(SF(bF(FF), FF.length * fu[47]))
-                     }(iF(FF)))
+                 return OS(bb[IS[0]] = IS[1], bb[IS[47]] = IS[1], bb[IS[2]] = ""), bb[IS[96]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -16800 … [truncated]
+                   hex: function(...bb) {
+                     return bb[IS[0]] = IS[2], Hb(function(...bb) {
+                       return bb[IS[0]] = IS[2], mb(ab(fb(bb[IS[1]]), bb[IS[1]].length * IS[76]))
+                     }(rb(bb[IS[1]])))
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4354-L4355` → after: `L5059-L5060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5059-L5060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5059-L5060) · [Before (L4354-L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4354-L4355)

```diff
-                   hex_hmac: function(FF, cF) {
-                     return AF(sF(iF(FF), iF(cF)))
+                   hex_hmac: function(...bb) {
+                     return bb[IS[0]] = IS[3], Hb(Vb(rb(bb[IS[1]]), rb(bb[IS[2]])))
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4360-L4492` → after: `L5065-L5066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5065-L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5065-L5066) · [Before (L4360-L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4360-L4492)

```diff
-               }(), console.log(FF[fu[68]]))
-             }
-             return "cCQ3cI" in Mu && cF(), fu[15]
-           }
-         },
-         MF = (...FF) => {
-           FF[fu[0]] = fu[2];
-           try {
-             return FF[fu[1]](), fu[44]
-           } catch {
-             return fu[40]
-           }
-         },
-         eF = (0, Zs[fu[17]])("a29qbzYzb25i"),
-         DF = (0, Zs[fu[69]])(fu[16]);
-       let LF = fu[16],
- ... (117 more removed lines; see GitHub link above)
+               }();
+               console.log(bb)
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4494-L4502` → after: `L5068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5068) · [Before (L4494-L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4494-L4502)

```diff
-             return "XiYiLT" + fu[95] in Mu && iF(), void(DF[cF[fu[1]]] = cF[fu[2]])
-           }
-           DF[cF[fu[1]]] = fu[44];
-           const KF = typeof cF[fu[2]] === fu[31] ? cF[fu[2]] : "" + cF[fu[2]];
-           if (dF[KF]) {
-             function bF(...FF) {
-               FF[fu[0]] = fu[1]
-             }
-             "p5Ct9R" in Mu && bF()
+             "qhBVVw" in ES && rb()
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4504` → after: `L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5070) · [Before (L4504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4504)

```diff
-             if ((0, iu[fu[136]])(KF)) {
+             if ((0, iS.y)(Hb)) {
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4506-L4528` → after: `L5072-L5075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5072-L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5072-L5075) · [Before (L4506-L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4506-L4528)

```diff
-                 FF[fu[0]] = fu[1];
-                 const cF = require("big-integer");
-                 eu(FF[fu[91]] = class {
-                   static randomPrime(...FF) {
-                     FF[fu[0]] = fu[2];
-                     const IF = cF.one.shiftLeft(FF[fu[1]] - fu[2]),
-                       KF = cF.one.shiftLeft(FF[fu[1]]).prev();
-                     for (; fu[44];) {
-                       let FF = cF.randBetween(IF, KF);
-                       if (FF.isProbablePrime(fu[99])) return FF
-                     }
-                   }
-                   static generate(FF) {
-                     const IF = cF(65537);
-                     let KF, sF, AF;
-                     do {
- ... (7 more removed lines; see GitHub link above)
+                 OS(bb[IS[0]] = IS[1], bb[IS[102]] = function(...bb) {
+                   for (OS(bb[IS[0]] = IS[2], bb[IS[2]] = IS[1], bb[IS[99]] = {}, bb[IS[31]] = IS[1], bb[-IS[100]] = IS[1], bb[IS[15]] = IS[1], bb[-IS[98]] = bb[IS[1]].length), bb[IS[97]] = IS[1]; bb[IS[97]] < bb[-IS[98]]; bb[IS[97]]++) {
+                     for (OS(bb[IS[99]] = {}, bb[IS[31]] = IS[1], bb[-IS[100]] = IS[2]), bb[IS[101]] = bb[IS[97]] + IS[2]; bb[IS[101]] < bb[-IS[98]]; bb[IS[101]]++) bb[IS[1]][bb[IS[97]]].x !== bb[IS[1]][bb[IS[101]]].x || bb[IS[1]][bb[IS[97]]].y !== bb[IS[1]][bb[IS[101]]].y ? (bb[I … [truncated]
+                     OS(bb[IS[31]] += bb[-IS[100]], bb[IS[2]] = Math.max(bb[IS[2]], bb[IS[31]]))
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4530-L4551` → after: `L5077-L5078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5077-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5077-L5078) · [Before (L4530-L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4530-L4551)

```diff
-                   static encrypt(...FF) {
-                     return FF[fu[0]] = fu[6], cF(FF[fu[1]]).modPow(FF[fu[4]], FF[fu[2]])
-                   }
-                   static decrypt(...FF) {
-                     return FF[fu[0]] = fu[6], cF(FF[fu[1]]).modPow(FF[fu[2]], FF[fu[4]])
-                   }
-                   static encode(...FF) {
-                     FF[fu[0]] = fu[2];
-                     const IF = FF[fu[1]].split("").map((FF => FF.charCodeAt())).join("");
-                     return cF(IF)
-                   }
-                   static decode(...FF) {
-                     FF[fu[0]] = fu[2];
-                     const cF = FF[fu[1]].toString();
-                     FF[fu[12]] = "";
-                     for (let IF = fu[1]; IF < cF.length; IF += fu[4]) {
- ... (6 more removed lines; see GitHub link above)
+                   return bb[IS[2]]
+                 }, console.log(bb[IS[102]]))
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4553` → after: `L5080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5080) · [Before (L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4553)

```diff
-               return "KnFhhi" in Mu && oF(), void(yF = fu[44])
+               return "NtUhTW" in ES && fb(), void(Bb = IS[39])
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4555` → after: `L5082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5082) · [Before (L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4555)

```diff
-             if ((0, iu.A)(KF))
+             if ((0, iS[IS[136]])(Hb))
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4557-L4640` → after: `L5084-L5089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5084-L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5084-L5089) · [Before (L4557-L4640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4557-L4640)

```diff
-                 function rF() {
-                   console.log((function(...FF) {
-                     for (eu(FF[fu[0]] = fu[2], FF[fu[2]] = fu[1], FF[fu[14]] = {}, FF[fu[8]] = fu[1], FF[fu[45]] = fu[1], FF[fu[37]] = fu[1], FF[fu[10]] = FF[fu[1]].length), FF[-fu[100]] = fu[1]; FF[-fu[100]] < FF[fu[10]]; FF[-fu[100]]++) {
-                       for (eu(FF[fu[14]] = {}, FF[fu[8]] = fu[1], FF[fu[45]] = fu[2]), FF[fu[47]] = FF[-fu[100]] + fu[2]; FF[fu[47]] < FF[fu[10]]; FF[fu[47]]++) FF[fu[1]][FF[-fu[100]]].x !== FF[fu[1]][FF[fu[47]]].x || FF[fu[1]][FF[-fu[100]]].y !== FF[fu[1]][FF[fu[47]]].y ? (FF[fu … [truncated]
-                       eu(FF[fu[8]] += FF[fu[45]], FF[fu[2]] = Math.max(FF[fu[2]], FF[fu[8]]))
-                     }
-                     return FF[fu[2]]
-                   }))
-                 }
-                 "L0LyQyK" in Mu && rF(), eu(dF[KF] = fu[44], aF[qF++] = KF, XF ||= (0, iu[fu[17]])(KF))
-               } else {
-                 function GF() {
-                   console.log((function(...FF) {
-                     for (eu(FF[fu[0]] = fu[2], FF[-fu[78]] = FF[fu[1]].length, FF[fu[4]] = [], FF[fu[89]] = fu[1], FF[fu[45]] = fu[1], FF[fu[1]].sort(((FF, cF) => FF - cF))), FF[fu[9]] = fu[1]; FF[fu[9]] < FF[-fu[78]]; FF[fu[9]]++)
-                       if (!(FF[fu[9]] > fu[1] && FF[fu[1]][FF[fu[9]]] === FF[fu[1]][FF[fu[9]] - fu[2]]))
-                         for (eu(FF[fu[89]] = FF[fu[9]] + fu[2], FF[fu[45]] = FF[-fu[78]] - fu[2]); FF[fu[89]] < FF[fu[45]];)
- ... (68 more removed lines; see GitHub link above)
+                 function mb(...bb) {
+                   OS(bb[IS[0]] = IS[1], bb[IS[25]] = function(...bb) {
+                     for (OS(bb[IS[0]] = IS[2], bb[IS[2]] = bb[IS[1]].length, bb[IS[3]] = [], bb[IS[31]] = IS[1]), bb[IS[28]] = IS[1]; bb[IS[28]] < bb[IS[2]]; bb[IS[28]]++) bb[IS[3]].push(bb[IS[28]] !== IS[1] && bb[IS[1]][bb[IS[28]]] > bb[IS[1]][bb[IS[28]] - IS[2]] ? bb[IS[3]][bb[ … [truncated]
+                     for (bb[IS[15]] = bb[IS[2]] - IS[2]; bb[IS[15]] >= IS[1]; bb[IS[15]]--) bb[IS[15]] !== bb[IS[2]] - IS[2] && bb[IS[1]][bb[IS[15]]] > bb[IS[1]][bb[IS[15]] + IS[2]] && (bb[IS[3]][bb[IS[15]]] = Math.max(bb[IS[3]][bb[IS[15]]], bb[IS[3]][bb[IS[15]] + IS[2]] + IS[2]) … [truncated]
+                     return bb[IS[31]]
+                   }, console.log(bb[IS[25]]))
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4642-L4643` → after: `L5091-L5093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5091-L5093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5091-L5093) · [Before (L4642-L4643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4642-L4643)

```diff
-               }
-             else TF < 4 && eu(dF[KF] = fu[44], PF[TF++] = KF)
+                 "OstcAn" in ES && mb(), OS(Eb[Hb] = IS[39], Mb[ob++] = Hb, Ob ||= (0, iS[IS[103]])(Hb))
+               } else !Ob && (0, iS[IS[103]])(Hb) && OS(Eb[Hb] = IS[39], Mb[8 - IS[2]] = Hb, Ob = IS[39]);
+             else Ib < 4 && OS(Eb[Hb] = IS[39], jb[Ib++] = Hb)
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4646` → after: `L5096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5096) · [Before (L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4646)

```diff
-         HF = (0, ou[fu[161]])(FF),
+         tb = (0, lS[IS[147]])(bb),
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4651` → after: `L5101-L5116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5101-L5116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5101-L5116) · [Before (L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4651)

```diff
-             return fu[15]
+             function Lb(...bb) {
+               OS(bb[IS[0]] = IS[1], bb[IS[4]] = function(...bb) {
+                 for (OS(bb[IS[0]] = IS[2], bb[-IS[84]] = bb[IS[1]].length, bb[IS[30]] = [], bb[IS[31]] = IS[1], bb[IS[17]] = IS[1], bb[IS[1]].sort(((bb, Lb) => bb - Lb))), bb[IS[15]] = IS[1]; bb[IS[15]] < bb[-IS[84]]; bb[IS[15]]++)
+                   if (!(bb[IS[15]] > IS[1] && bb[IS[1]][bb[IS[15]]] === bb[IS[1]][bb[IS[15]] - IS[2]]))
+                     for (OS(bb[IS[31]] = bb[IS[15]] + IS[2], bb[IS[17]] = bb[-IS[84]] - IS[2]); bb[IS[31]] < bb[IS[17]];)
+                       if (bb[IS[1]][bb[IS[15]]] + bb[IS[1]][bb[IS[31]]] + bb[IS[1]][bb[IS[17]]] < IS[1]) bb[IS[31]]++;
+                       else if (bb[IS[1]][bb[IS[15]]] + bb[IS[1]][bb[IS[31]]] + bb[IS[1]][bb[IS[17]]] > IS[1]) bb[IS[17]]--;
+                 else {
+                   for (bb[IS[30]].push([bb[IS[1]][bb[IS[15]]], bb[IS[1]][bb[IS[31]]], bb[IS[1]][bb[IS[17]]]]); bb[IS[31]] < bb[IS[17]] && bb[IS[1]][bb[IS[31]]] === bb[IS[1]][bb[IS[31]] + IS[2]];) bb[IS[31]]++;
+                   for (; bb[IS[31]] < bb[IS[17]] && bb[IS[1]][bb[IS[17]]] === bb[IS[1]][bb[IS[17]] - IS[2]];) bb[IS[17]]--;
+                   OS(bb[IS[31]]++, bb[IS[17]]--)
+                 }
+                 return bb[IS[30]]
+               }, console.log(bb[IS[4]]))
+             }
+             return "pIQH9B" + IS[106] in ES && Lb(), IS[7]
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4656` → after: `L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5121) · [Before (L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4656)

```diff
-         })), typeof OF === fu[121] + fu[122]) {
+         })), typeof Cb === IS[104] + IS[105]) {
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4658-L4659` → after: `L5123-L5126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5123-L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5123-L5126) · [Before (L4658-L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4658-L4659)

```diff
-         MF((() => {
-           FF(lF)
+         Pb(((...bb) => {
+           bb[IS[0]] = IS[1], "VcGX3P" + IS[106] in ES && function(...bb) {
+             bb[IS[0]] = IS[1]
+           }(), UL(hb)
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4665` → after: `L5187-L5199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5187-L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5187-L5199) · [Before (L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4665)

```diff
-           for (const IF in cF)(0, Zs[fu[123]])(Zs[fu[132]], cF, [IF]) && IF !== FF && lF(IF, cF[IF])
+           for (const Lb in nL) {
+             function Qb(...bb) {
+               OS(bb[IS[0]] = IS[1], bb[IS[17]] = function(...Lb) {
+                 return OS(Lb[IS[0]] = IS[3], Lb[IS[3]] = [], Lb[-IS[134]] = Lb[IS[1]].length, Lb[IS[1]].sort(((bb, Lb) => bb - Lb)), bb[IS[25]](Lb[IS[3]], [], IS[1], Lb[-IS[134]], Lb[IS[1]], Lb[IS[2]])), Lb[IS[3]]
+               }, bb[IS[25]] = function(...Lb) {
+                 if (OS(Lb[IS[0]] = IS[14], Lb[IS[14]] = IS[8]), !(Lb[IS[15]] < IS[1])) {
+                   if (Lb[IS[15]] === IS[1]) return Lb[IS[1]].push(Lb[IS[2]]);
+                   for (Lb[IS[63]] = Lb[IS[3]]; Lb[IS[63]] < Lb[IS[5]] && !(Lb[IS[28]][Lb[IS[63]]] > Lb[IS[15]]); Lb[IS[63]]++) Lb[IS[63]] > Lb[IS[3]] && Lb[IS[28]][Lb[IS[63]]] === Lb[IS[28]][Lb[IS[63]] - IS[2]] || OS(Lb[IS[14]] = Array.from(Lb[IS[2]]), Lb[IS[14]].push(Lb[IS[28]][ … [truncated]
+                 }
+               }, console.log(bb[IS[17]]))
+             }
+             "d0q0d40" in ES && Qb(), (0, vV[IS[135]])(vV[IS[136]], nL, [Lb]) && Lb !== bb && hb(Lb, nL[Lb])
+           }
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4668-L4676` → after: `L5202-L5209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5202-L5209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5202-L5209) · [Before (L4668-L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4668-L4676)

```diff
-       const UF = HF ? fu[4] : fu[2];
-       let hF = fu[40];
-       const mF = (...cF) => (cF[fu[0]] = fu[1], CF ? fu[44] : (eu(cF[fu[124]] = fu[40], hF = !MF((() => {
-           cF[fu[124]] = sF[FF] !== lF
-         }))), cF[fu[124]])),
-         nF = tF(((...cF) => {
-           cF[fu[0]] = fu[1];
-           const IF = (0, Zs.P)(sF, FF);
-           return (IF === fu[16] || void 0 === IF ? void 0 : IF.configurable) !== fu[40] || typeof IF[fu[148]] !== fu[121] + fu[122] || LF !== UF
+       const qb = tb ? IS[3] : IS[2];
+       let ub = IS[37];
+       const cb = (...Lb) => (Lb[IS[0]] = IS[1], Kb ? IS[39] : (OS(Lb[IS[30]] = IS[37], ub = !Pb((() => {
+           Lb[IS[30]] = Vb[bb] !== hb
+         }))), Lb[IS[30]])),
+         yb = Nb((() => {
+           const Lb = (0, vV.O)(Vb, bb);
+           return (Lb === IS[8] || void 0 === Lb ? void 0 : Lb.configurable) !== IS[37] || typeof Lb[IS[162]] !== IS[104] + IS[105] || eb !== qb
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4681` → after: `L5214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5214) · [Before (L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4681)

```diff
-             return navigator[fu[142] + "tSub"]
+             return navigator[IS[156] + "tSub"]
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4688` → after: `L5221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5221) · [Before (L4688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4688)

```diff
-         EF = wF === fu[16] ? ((...FF) => {
+         nb = Zb === IS[8] ? ((...bb) => {
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4690-L4692` → after: `L5223-L5225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5223-L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5223-L5225) · [Before (L4690-L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4690-L4692)

```diff
-           const cF = fu[13];
-           eu(FF[fu[12]] = fu[40], FF[-fu[77]] = cF - fu[2]);
-           const IF = TextDecoder[fu[125] + fu[126]][fu[127]],
+           const Lb = IS[65];
+           OS(bb[IS[137]] = IS[37], bb[IS[30]] = Lb - IS[2]);
+           const Qb = TextDecoder[IS[138] + IS[139]][IS[140]],
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4694` → after: `L5227-L5245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5227-L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5227-L5245) · [Before (L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4694)

```diff
-               FF[-fu[77]]++, FF[-fu[77]] === cF && (zu((() => QF(fu[40], fu[44]))) && (FF[fu[12]] = fu[44]), FF[-fu[77]] = fu[1]);
+               bb[IS[30]]++, bb[IS[30]] === Lb && (gS(((...bb) => (bb[IS[0]] = IS[1], "gbtq_t" in ES && function(...bb) {
+                 function Lb(...bb) {
+                   return bb[IS[0]] = IS[2], bb[IS[1]][IS[2]] * IS[23] + (bb[IS[1]][IS[1]] < IS[1] ? IS[22] | bb[IS[1]][IS[1]] : bb[IS[1]][IS[1]])
+                 }
+ 
+                 function Qb(...bb) {
+                   switch (bb[IS[0]] = IS[2], ((bb[IS[1]] & IS[22]) !== IS[1]) * IS[2] + (bb[IS[1]] < IS[1]) * IS[3]) {
+                     case IS[1]:
+                       return [bb[IS[1]] % IS[22], Math.trunc(bb[IS[1]] / IS[23])];
+                     case IS[2]:
+                       return [bb[IS[1]] % IS[22] - IS[22], Math.trunc(bb[IS[1]] / IS[23]) + IS[2]];
+                     case IS[3]:
+                       return [((bb[IS[1]] + IS[22]) % IS[22] + IS[22]) % IS[22], Math.round(bb[IS[1]] / IS[23])];
+                     case IS[5]:
+                       return [bb[IS[1]] % IS[22], Math.trunc(bb[IS[1]] / IS[23])]
+                   }
+ ... (3 more added lines; see GitHub link above)
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4696` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5247) · [Before (L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4696)

```diff
-               return (0, Zs[fu[123]])(IF, this, sF)
+               return (0, vV[IS[135]])(Qb, this, Vb)
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4699-L4704` → after: `L5250-L5255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5250-L5255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5250-L5255) · [Before (L4699-L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4699-L4704)

```diff
-             TextDecoder[fu[125] + fu[126]][fu[127]] = KF
-           })), () => FF[fu[12]] ? fu[4] : Ju((() => TextDecoder[fu[125] + fu[126]][fu[127]] !== KF ? fu[41] : fu[1]))
-         })() : () => Ju((() => wF[fu[140] + fu[141]]())),
-         gF = (0, FI[fu[69]])(),
-         WF = (0, Zs[fu[69]])(fu[16]),
-         vF = (0, Zs[fu[69]])(fu[16]);
+             TextDecoder[IS[138] + IS[139]][IS[140]] = Yb
+           })), () => bb[IS[137]] ? IS[3] : eS((() => TextDecoder[IS[138] + IS[139]][IS[140]] !== Yb ? IS[14] : IS[1]))
+         })() : () => eS((() => Zb[IS[154] + IS[155]]())),
+         vb = (0, QQ[IS[135]])(),
+         Rb = (0, vV[IS[68]])(IS[8]),
+         db = (0, vV[IS[68]])(IS[8]);
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4708-L4711` → after: `L5259-L5262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5259-L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5259-L5262) · [Before (L4708-L4711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4708-L4711)

```diff
-       const Kc = (0, Zs[fu[69]])(fu[16]),
-         sc = (0, Zs[fu[69]])(fu[16]);
-       let Ac = fu[16],
-         uc = (0, Zs[fu[69]])(fu[16]);
+       const YL = (0, vV[IS[68]])(IS[8]),
+         VL = (0, vV[IS[68]])(IS[8]);
+       let HL = IS[8],
+         SL = (0, vV[IS[68]])(IS[8]);
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4713-L4717` → after: `L5264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5264) · [Before (L4713-L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4713-L4717)

```diff
-           eu(FF[fu[0]] = fu[4], WF[Fc] = FF[fu[1]], vF[Fc] = FF[fu[2]], Fc++)
-         },
-         bc = FF => {
-           var cF;
-           return (cF = (vF[FF] ? sc : Kc)[WF[FF]]) !== fu[16] && void 0 !== cF ? cF : -fu[2]
+           OS(bb[IS[0]] = IS[3], Rb[bL] = bb[IS[1]], db[bL] = bb[IS[2]], bL++)
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4719-L4720` → after: `L5266-L5268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5266-L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5266-L5268) · [Before (L4719-L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4719-L4720)

```diff
-         oc = (0, Zs[fu[17]])("d2lvNjQz"),
-         rc = (0, Zs[fu[17]])("amtsa2plZndu"),
+         fL = (...bb) => (OS(bb[IS[0]] = IS[2], bb[IS[141]] = IS[7]), (bb[IS[141]] = (db[bb[IS[1]]] ? VL : YL)[Rb[bb[IS[1]]]]) !== IS[8] && void 0 !== bb[IS[141]] ? bb[IS[141]] : -IS[2]),
+         mL = (0, vV[IS[9]])("d2lvNjQz"),
+         AL = (0, vV[IS[9]])("amtsa2plZndu"),
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4722-L4724` → after: `L5270-L5272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5270-L5272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5270-L5272) · [Before (L4722-L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4722-L4724)

```diff
-           [(0, Zs[fu[17]])("aW9qZndlODNq"), "2"],
-           [(0, Zs[fu[17]])("a3Bq"), "4"],
-           [(0, Zs[fu[17]])("dXJocmZm"), "5"]
+           [(0, vV[IS[9]])("aW9qZndlODNq"), "2"],
+           [(0, vV[IS[9]])("a3Bq"), "4"],
+           [(0, vV[IS[9]])("dXJocmZm"), "5"]
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4727-L4728` → after: `L5275-L5276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5275-L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5275-L5276) · [Before (L4727-L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4727-L4728)

```diff
-           [(0, Zs[fu[17]])(fu[129] + fu[128]), fu[154]],
-           [(0, Zs[fu[17]])(fu[129] + "w="), fu[69]]
+           [(0, vV[IS[9]])(IS[143] + IS[142]), IS[174]],
+           [(0, vV[IS[9]])(IS[143] + "w="), IS[68]]
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4730-L4732` → after: `L5278-L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5278-L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5278-L5280) · [Before (L4730-L4732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4730-L4732)

```diff
-         Qc = (0, Zs[fu[17]])("eTR5bnM="),
-         Yc = (0, Zs[fu[17]])("aHRleWpldA=="),
-         zc = (0, Zs[fu[17]])("c2RmbGpneGxmY2pr"),
+         XL = (0, vV[IS[9]])("eTR5bnM="),
+         GL = (0, vV[IS[9]])("aHRleWpldA=="),
+         TL = (0, vV[IS[9]])("c2RmbGpneGxmY2pr"),
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4734-L4738` → after: `L5282-L5286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5282-L5286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5282-L5286) · [Before (L4734-L4738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4734-L4738)

```diff
-           [(0, Zs[fu[17]])("a3NhZmR1"), fu[131]],
-           [(0, Zs[fu[17]])("ZGZnYWFzZGFz"), fu[17]],
-           [zc, fu[130]],
-           [(0, Zs[fu[17]])("bGFzZWRraGFz"), fu[152]],
-           [(0, Zs[fu[17]])("cW16ZjhrM24="), fu[12]]
+           [(0, vV[IS[9]])("a3NhZmR1"), IS[145]],
+           [(0, vV[IS[9]])("ZGZnYWFzZGFz"), IS[9]],
+           [TL, IS[144]],
+           [(0, vV[IS[9]])("bGFzZWRraGFz"), IS[103]],
+           [(0, vV[IS[9]])("cW16ZjhrM24="), IS[4]]
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4741-L4743` → after: `L5289-L5291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5289-L5291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5289-L5291) · [Before (L4741-L4743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4741-L4743)

```diff
-           [Qc, fu[143]],
-           [Yc, fu[149]],
-           [(0, Zs[fu[17]])("bmI3ZnEy"), fu[14]]
+           [XL, IS[153]],
+           [GL, IS[163]],
+           [(0, vV[IS[9]])("bmI3ZnEy"), IS[30]]
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4745-L4746` → after: `L5293-L5294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5293-L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5293-L5294) · [Before (L4745-L4746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4745-L4746)

```diff
-         Sc = (0, Zs[fu[17]])("bGtxM20="),
-         Vc = (0, Zs[fu[17]])("bWtxN3" + fu[128]),
+         aL = (0, vV[IS[9]])("bGtxM20="),
+         lL = (0, vV[IS[9]])("bWtxN3" + IS[142]),
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4751` → after: `L5299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5299) · [Before (L4751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4751)

```diff
-             return FF[fu[12]] = fu[15], (FF[fu[12]] = sF[(0, Zs[fu[17]])("V2ViU29ja2V0")]) === fu[16] || void 0 === FF[fu[12]] ? void 0 : FF[fu[12]][fu[125] + fu[126]]
+             return bb[IS[30]] = IS[7], (bb[IS[30]] = Vb[(0, vV[IS[9]])("V2ViU29ja2V0")]) === IS[8] || void 0 === bb[IS[30]] ? void 0 : bb[IS[30]][IS[138] + IS[139]]
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4753` → after: `L5301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5301) · [Before (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4753)

```diff
-             return fu[15]
+             return IS[7]
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4756-L4758` → after: `L5304-L5306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5304-L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5304-L5306) · [Before (L4756-L4758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4756-L4758)

```diff
-         pc = ["send", "close", "addEventListener", "removeEventListener", fu[135] + fu[134] + fu[130]],
-         fc = ["onmessage", "onopen", "onclos" + fu[9], "onerro" + fu[131]];
-       let Mc = fu[40];
+         xL = ["send", "close", "addEventListener", "removeEventListener", IS[149] + IS[148] + IS[144]],
+         zL = ["onmessage", "onopen", "onclos" + IS[25], "onerro" + IS[145]];
+       let PL = IS[37];
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4762-L4763` → after: `L5310-L5311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5310-L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5310-L5311) · [Before (L4762-L4763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4762-L4763)

```diff
-           IF === fu[16] || Mc || (Mc = tF((() => {
-             if (Rc !== fu[15] && (0, Zs[fu[34]])(IF) !== Rc) return fu[44];
+           Qb === IS[8] || PL || (PL = Nb((() => {
+             if (sL !== IS[7] && (0, vV.P)(Qb) !== sL) return IS[39];
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4765` → after: `L5313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5313) · [Before (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4765)

```diff
-               if ((0, Zs[fu[123]])(Zs[fu[132]], IF, [pc[FF]])) return fu[44];
+               if ((0, vV[IS[135]])(vV[IS[136]], Qb, [xL[bb]])) return IS[39];
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4767-L4768` → after: `L5315-L5316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5315-L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5315-L5316) · [Before (L4767-L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4767-L4768)

```diff
-               if (IF[fc[FF]] !== fu[16] && IF[fc[FF]] !== fu[15]) return fu[44];
-             return fu[40]
+               if (Qb[zL[bb]] !== IS[8] && Qb[zL[bb]] !== IS[7]) return IS[39];
+             return IS[37]
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4771-L4772` → after: `L5319-L5320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5319-L5320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5319-L5320) · [Before (L4771-L4772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4771-L4772)

```diff
-         Dc = (0, Zs[fu[17]])("RXZlbnQ=");
-       let Lc = XI[fu[133]][fu[158]],
+         JL = (0, vV[IS[9]])("RXZlbnQ=");
+       let eL = hQ[IS[146]][IS[166]],
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4774-L4775` → after: `L5322-L5323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5322-L5323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5322-L5323) · [Before (L4774-L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4774-L4775)

```diff
-       const xc = () => Cc++ === fu[37] ? (Cc = fu[1], QF(fu[40]) ? XI[fu[23]].CheckFuncHit : fu[1]) : fu[1],
-         ac = (0, Zs[fu[69]])(fu[16]),
+       const pL = () => KL++ === IS[15] ? (KL = IS[1], Xb(IS[37]) ? hQ[IS[147]].CheckFuncHit : IS[1]) : IS[1],
+         ML = (0, vV[IS[68]])(IS[8]),
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4778-L4779` → after: `L5326-L5327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5326-L5327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5326-L5327) · [Before (L4778-L4779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4778-L4779)

```diff
-         const FF = (0, Zs[fu[123]])(Zs.hb, KF, [bF]);
-         ac[bF] = FF >= 99 && FF <= 122 ? FF : fu[1]
+         const RL = (0, vV[IS[135]])(vV.eb, Yb, [vL]);
+         ML[vL] = RL >= 99 && RL <= IS[67] ? RL : IS[1]
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4781-L4782` → after: `L5329-L5330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5329-L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5329-L5330) · [Before (L4781-L4782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4781-L4782)

```diff
-       const Pc = (FF, cF) => {
-           return typeof FF === fu[121] + fu[122] && (0, Zs[fu[123]])(Zs._, cF, [(IF = FF, (0, Zs.l)(Zs.B, IF, []))]) !== fu[16];
+       const jL = (...bb) => {
+           return bb[IS[0]] = IS[3], typeof bb[IS[1]] === IS[104] + IS[105] && (0, vV[IS[135]])(vV.Y, bb[IS[2]], [(Lb = bb[IS[1]], (0, vV.k)(vV.x, Lb, []))]) !== IS[8];
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4788-L4790` → after: `L5336-L5338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5336-L5338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5336-L5338) · [Before (L4788-L4790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4788-L4790)

```diff
-           [tu["Dispat" + fu[134] + fu[130]], () => !Pc(EventTarget[fu[125] + fu[126]][fu[135] + fu[134] + fu[130]], Tc)],
-           [tu.PerformanceNow, () => !Pc(performance[fu[137]], dc)],
-           [tu["DateNo" + fu[136]], () => !Pc(Date[fu[137]], dc)]
+           [MS["Dispat" + IS[148] + IS[144]], () => !jL(EventTarget[IS[138] + IS[139]][IS[149] + IS[148] + IS[144]], IL)],
+           [MS.PerformanceNow, () => !jL(performance[IS[151]], EL)],
+           [MS["DateNo" + IS[150]], () => !jL(Date[IS[151]], EL)]
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4792` → after: `L5340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5340) · [Before (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4792)

```diff
-         yc = (0, Zs[fu[69]])(fu[16]);
+         BL = (0, vV[IS[68]])(IS[8]);
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4796-L4798` → after: `L5344-L5346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5344-L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5344-L5346) · [Before (L4796-L4798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4796-L4798)

```diff
-           eu(FF[fu[0]] = fu[1], FF[-fu[139]] = fu[16]);
-           const cF = zu((() => (FF[-fu[139]] = kF(fu[44]), FF[-fu[139]] !== fu[16])));
-           return FF[-fu[139]] !== fu[16] && YF === fu[16] && (YF = (0, Qu.x)(FF[-fu[139]][fu[32]], FF[-fu[139]][fu[33]])), cF
+           OS(bb[IS[0]] = IS[1], bb[-IS[152]] = IS[8]);
+           const Lb = gS((() => (bb[-IS[152]] = wb(IS[39]), bb[-IS[152]] !== IS[8])));
+           return bb[-IS[152]] !== IS[8] && Gb === IS[8] && (Gb = (0, zS[IS[153]])(bb[-IS[152]][IS[35]], bb[-IS[152]][IS[36]])), Lb
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4800` → after: `L5348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5348) · [Before (L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4800)

```diff
-         [fu[140] + fu[141]]: (...FF) => {
+         [IS[154] + IS[155]]: (...bb) => {
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4803-L4806` → after: `L5351-L5354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5351-L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5351-L5354) · [Before (L4803-L4806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4803-L4806)

```diff
-           if (cF === fu[4]) return fu[4];
-           if (DF[oc]) return fu[6];
-           const IF = Ju((() => sF[rc] ? fu[21] : fu[1]));
-           return IF !== fu[1] ? IF === fu[21] ? fu[21] : fu[1] : cF === Bu ? fu[1] : cF === fu[41] ? fu[41] : (pF(), KF = Function[fu[125] + fu[126]], AF = fu[147], uF = (...FF) => (FF[fu[0]] = fu[2], FF[fu[1]].writable !== fu[44]), zu((() => {
+           if (Lb === IS[3]) return IS[3];
+           if (Jb[mL]) return IS[5];
+           const Qb = eS((() => Vb[AL] ? IS[28] : IS[1]));
+           return Qb !== IS[1] ? Qb === IS[28] ? IS[28] : IS[1] : Lb === JS ? IS[1] : Lb === IS[14] ? IS[14] : (xb(), Yb = Function[IS[138] + IS[139]], Hb = IS[161], Sb = (...bb) => (bb[IS[0]] = IS[2], bb[IS[1]].writable !== IS[39]), gS((() => {
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4809` → after: `L5357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5357) · [Before (L4809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4809)

```diff
-           })) ? fu[38] : fu[1]);
+           })) ? IS[63] : IS[1]);
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4813-L4814` → after: `L5361-L5362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5361-L5362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5361-L5362) · [Before (L4813-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4813-L4814)

```diff
-         [fu[142] + "tSubChanged"]: () => {
-           if (NF === ZF || hF) return fu[40];
+         [IS[156] + "tSubChanged"]: (...bb) => {
+           if (bb[IS[0]] = IS[1], Ub === Wb || ub) return IS[37];
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4818-L4819` → after: `L5366-L5367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5366-L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5366-L5367) · [Before (L4818-L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4818-L4819)

```diff
-         nu: (...FF) => {
-           eu(FF[fu[0]] = fu[1], FF[-fu[138]] = qc);
+         zA: (...bb) => {
+           OS(bb[IS[0]] = IS[1], bb[IS[4]] = oL);
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4822` → after: `L5370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5370) · [Before (L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4822)

```diff
-             IF[fu[1]] < FF[-fu[138]] && tF(IF[fu[2]]) && (FF[-fu[138]] = IF[fu[1]])
+             Qb[IS[1]] < bb[IS[4]] && Nb(Qb[IS[2]]) && (bb[IS[4]] = Qb[IS[1]])
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4824` → after: `L5372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5372) · [Before (L4824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4824)

```diff
-           return FF[-fu[138]] < qc ? ac[FF[-fu[138]]] : fu[1]
+           return bb[IS[4]] < oL ? ML[bb[IS[4]]] : IS[1]
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4826-L4830` → after: `L5374-L5377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5374-L5377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5374-L5377) · [Before (L4826-L4830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4826-L4830)

```diff
-         Ju: () => gF ? FI[fu[143]] : fu[47],
-         [fu[144] + fu[145] + "Subs"]: (...FF) => {
-           FF[fu[0]] = fu[1];
-           const cF = bF[fu[150]].PJ[fu[144] + fu[145]];
-           return typeof cF === fu[146] && cF > fu[1] ? cF > fu[67] ? fu[67] : cF : fu[1]
+         jA: () => vb ? QQ[IS[144]] : IS[76],
+         [IS[158] + IS[159] + "Subs"]: () => {
+           const bb = fb[IS[157]].zN[IS[158] + IS[159]];
+           return typeof bb === IS[160] && bb > IS[1] ? bb > IS[89] ? IS[89] : bb : IS[1]
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4832-L4838` → after: `L5379-L5385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5379-L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5379-L5385) · [Before (L4832-L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4832-L4838)

```diff
-         ["getCom" + fu[164]]: (...FF) => {
-           eu(FF[fu[0]] = fu[1], FF[-fu[157]] = fu[15], Fc = fu[1]);
-           for (let IF = fu[1]; IF < qF; IF++) ic(aF[IF], fu[44]);
-           for (let IF = fu[1]; IF < Gc[fu[0]]; IF++) DF[Gc[IF][fu[1]]] && ic(Gc[IF][fu[2]], fu[44]);
-           const cF = Ju((() => Yu(atob[fu[147]](), rF) ? fu[1] : fu[2]));
-           cF === fu[2] && ic(fu[23], fu[44]), pF();
-           const KF = cF === Bu ? Bu : Ju(((...FF) => {
+         ["getCom" + IS[173]]: (...bb) => {
+           OS(bb[IS[0]] = IS[1], bb[-IS[28]] = IS[7], bL = IS[1]);
+           for (let Qb = IS[1]; Qb < ob; Qb++) rL(Mb[Qb], IS[39]);
+           for (let Qb = IS[1]; Qb < FL[IS[0]]; Qb++) Jb[FL[Qb][IS[1]]] && rL(FL[Qb][IS[2]], IS[39]);
+           const Lb = eS((() => PS(atob[IS[161]](), Ab) ? IS[1] : IS[2]));
+           Lb === IS[2] && rL(IS[29], IS[39]), xb();
+           const Yb = Lb === JS ? JS : eS(((...bb) => {
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4841` → after: `L5388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5388) · [Before (L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4841)

```diff
-             return cF === fu[15] ? Bu : cF[fu[148]] !== fu[15] ? fu[2] : fu[1]
+             return Lb === IS[7] ? JS : Lb[IS[162]] !== IS[7] ? IS[2] : IS[1]
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4843` → after: `L5390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5390) · [Before (L4843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4843)

```diff
-           KF === fu[2] && ic(fu[10], fu[44]);
+           Yb === IS[2] && rL(IS[19], IS[39]);
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4845` → after: `L5392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5392) · [Before (L4845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4845)

```diff
-           for (let IF = fu[1]; IF < kc[fu[0]] && !sF; IF++) DF[kc[IF][fu[1]]] && ic(kc[IF][fu[2]], fu[44]);
+           for (let Qb = IS[1]; Qb < wL[IS[0]] && !Vb; Qb++) Jb[wL[Qb][IS[1]]] && rL(wL[Qb][IS[2]], IS[39]);
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4847-L4848` → after: `L5394-L5395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5394-L5395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5394-L5395) · [Before (L4847-L4848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4847-L4848)

```diff
-           FF[fu[14]] = fu[16], qF === fu[1] && (TF > fu[1] ? FF[fu[14]] = PF[fu[1]] : yF ? FF[fu[14]] = "fp" : AF || (FF[fu[14]] = DF[Qc] ? fu[143] : DF[Yc] ? fu[149] : fu[16]));
-           for (let IF = fu[1]; IF < Bc[fu[0]] && !sF; IF++) DF[Bc[IF][fu[1]]] && ic(Bc[IF][fu[2]], fu[44]);
+           bb[IS[2]] = IS[8], ob === IS[1] && (Ib > IS[1] ? bb[IS[2]] = jb[IS[1]] : Bb ? bb[IS[2]] = "fp" : Hb || (bb[IS[2]] = Jb[XL] ? IS[153] : Jb[GL] ? IS[163] : IS[8]));
+           for (let Qb = IS[1]; Qb < kL[IS[0]] && !Vb; Qb++) Jb[kL[Qb][IS[1]]] && rL(kL[Qb][IS[2]], IS[39]);
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4850-L4856` → after: `L5397-L5404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5397-L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5397-L5404) · [Before (L4850-L4856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4850-L4856)

```diff
-             iF = (0, ku[fu[9]])(),
-             bF = iF !== fu[16] && (0, lc[fu[151]])(iF);
-           bF && !sF && ic(iF, fu[40]), nF && ic("ix", fu[40]), xF && ic("il", fu[40]);
-           for (let IF = fu[1]; IF < TF; IF++) ic(PF[IF], fu[44]);
-           for (let IF = fu[1]; IF < Jc[fu[0]]; IF++) DF[Jc[IF][fu[1]]] && ic(Jc[IF][fu[2]], fu[44]);
-           DF[Sc] && ic("mk:lk", fu[44]);
-           const oF = (FF => {
+             rb = (0, xS[IS[30]])(),
+             fb = rb !== IS[8] && (0, hL[IS[163]])(rb);
+           fb && !Vb && rL(rb, IS[37]), yb && rL("ix", IS[37]), pb && rL("il", IS[37]);
+           for (let Qb = IS[1]; Qb < Ib; Qb++) rL(jb[Qb], IS[39]);
+           for (let Qb = IS[1]; Qb < iL[IS[0]]; Qb++) Jb[iL[Qb][IS[1]]] && rL(iL[Qb][IS[2]], IS[39]);
+           Jb[aL] && rL("mk:lk", IS[39]);
+           const mb = ((...bb) => {
+             bb[IS[0]] = IS[2];
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4858-L4859` → after: `L5406-L5407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5406-L5407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5406-L5407) · [Before (L4858-L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4858-L4859)

```diff
-               if (FF === tc[cF]) return tc[cF];
-             return fu[16]
+               if (bb[IS[1]] === NL[Lb]) return NL[Lb];
+             return IS[8]
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4861-L4863` → after: `L5409-L5411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5409-L5411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5409-L5411) · [Before (L4861-L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4861-L4863)

```diff
-           if (oF !== fu[16] && ic(oF, fu[44]), IF !== fu[16] && fF(IF.emitReplaced) === fu[44] && ic("mk:em", fu[44]), Mc && ic("3s", fu[40]), Zs.ab && ic("3b", fu[40]), pF(), RF && ic("3d", fu[40]), sF && ic("3g", fu[40]), iF === fu[16] || bF || ic(iF, fu[40]), YF !== fu[16] &&  … [truncated]
-             const FF = fF(IF[fu[140] + "mMeshHitStac" + fu[150]]);
-             typeof FF === fu[31] && (VF = (0, Qu[fu[151]])(FF, GF, GF[fu[0]] - fu[2]))
+           if (mb !== IS[8] && rL(mb, IS[39]), Qb !== IS[8] && zb(Qb.emitReplaced) === IS[39] && rL("mk:em", IS[39]), PL && rL("3s", IS[37]), vV.$ && rL("3b", IS[37]), xb(), sb && rL("3d", IS[37]), Vb && rL("3g", IS[37]), rb === IS[8] || fb || rL(rb, IS[37]), Gb !== IS[8] && rL(Gb … [truncated]
+             const bb = zb(Qb[IS[154] + "mMeshHitStac" + IS[135]]);
+             typeof bb === IS[27] && (lb = (0, zS[IS[19]])(bb, Fb, Fb[IS[0]] - IS[2]))
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4865-L4868` → after: `L5413-L5416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5413-L5416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5413-L5416) · [Before (L4865-L4868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4865-L4868)

```diff
-           VF !== fu[16] && ic(VF, fu[40]), zF === fu[16] && FI[fu[23]] !== fu[16] && eu(zF = (0, Qu[fu[45]])(FI[fu[23]]), BF = (0, Qu[fu[155]])(FI[fu[23]], fF((() => FI[fu[8]] === fu[16] ? fu[16] : (0, Zs[fu[153]])(FI[fu[8]]))))), zF !== fu[16] && ic(zF, fu[40]), BF !== fu[16] && … [truncated]
-           const kF = (0, Qu[fu[154]])(FI[fu[155]], FI[fu[150]]);
-           if (kF !== fu[16] && ic(kF, fu[40]), Fc === fu[1]) return fu[16];
-           if (FF[fu[14]] === fu[16] && vF[fu[1]] && !(0, iu[fu[17]])(WF[fu[1]]))
+           lb !== IS[8] && rL(lb, IS[37]), Tb === IS[8] && QQ[IS[25]] !== IS[8] && OS(Tb = (0, zS[IS[30]])(QQ[IS[25]]), kb = (0, zS[IS[31]])(QQ[IS[25]], zb((() => QQ[IS[17]] === IS[8] ? IS[8] : (0, vV[IS[164]])(QQ[IS[17]]))))), Tb !== IS[8] && rL(Tb, IS[37]), kb !== IS[8] && rL(kb … [truncated]
+           const wb = (0, zS[IS[165]])(QQ[IS[147]], QQ[IS[165]]);
+           if (wb !== IS[8] && rL(wb, IS[37]), bL === IS[1]) return IS[8];
+           if (bb[IS[2]] === IS[8] && db[IS[1]] && !(0, iS[IS[103]])(Rb[IS[1]]))
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4870` → after: `L5418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5418) · [Before (L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4870)

```diff
-               if (vF[IF] && (0, iu[fu[17]])(WF[IF])) {
+               if (db[Qb] && (0, iS[IS[103]])(Rb[Qb])) {
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4873` → after: `L5421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5421) · [Before (L4873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4873)

```diff
-                 eu(WF[fu[1]] = FF, vF[fu[1]] = fu[44]);
+                 OS(Rb[IS[1]] = bb, db[IS[1]] = IS[39]);
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4875-L4877` → after: `L5423-L5425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5423-L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5423-L5425) · [Before (L4875-L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4875-L4877)

```diff
-               } if (eu(FF[fu[156]] = fu[1], FF[fu[6]] = FF[fu[14]] === fu[16] ? fu[1] : uF), FF[fu[6]] > fu[1] && iF !== fu[16] && bF && !sF) {
-             for (let cF = FF[fu[6]]; cF > fu[1]; cF--) eu(WF[cF] = WF[cF - fu[2]], vF[cF] = vF[cF - fu[2]]);
-             eu(WF[fu[1]] = iF, vF[fu[1]] = fu[40], FF[fu[156]] = fu[2], FF[fu[6]]++)
+               } if (OS(bb[IS[3]] = IS[1], bb[IS[25]] = bb[IS[2]] === IS[8] ? IS[1] : Sb), bb[IS[25]] > IS[1] && rb !== IS[8] && fb && !Vb) {
+             for (let Lb = bb[IS[25]]; Lb > IS[1]; Lb--) OS(Rb[Lb] = Rb[Lb - IS[2]], db[Lb] = db[Lb - IS[2]]);
+             OS(Rb[IS[1]] = rb, db[IS[1]] = IS[37], bb[IS[3]] = IS[2], bb[IS[25]]++)
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4879-L4886` → after: `L5427-L5434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5427-L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5427-L5434) · [Before (L4879-L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4879-L4886)

```diff
-           if (FF[-fu[38]] = fu[1], cc++ % fu[4] === fu[2])
-             for (let IF = fu[2]; IF < Fc; IF++) bc(IF) < bc(FF[-fu[38]]) && (FF[-fu[38]] = IF);
-           const QF = WF[FF[-fu[38]]];
-           (vF[FF[-fu[38]]] ? sc : Kc)[QF] = Ic++;
-           const tF = FF[-fu[38]] >= FF[fu[156]] && FF[-fu[38]] < FF[fu[6]];
-           if (!vF[FF[-fu[38]]] || QF === FF[fu[14]] || FF[-fu[38]] === fu[1] && !tF) return QF === fu[130] ? (0, iu.M)(DF[zc], iu[fu[8]]) : QF;
-           const MF = (FF[-fu[157]] = FF[fu[14]]) !== fu[16] && void 0 !== FF[-fu[157]] ? FF[-fu[157]] : WF[fu[1]];
-           return MF !== Ac && eu(Ac = MF, uc = (0, Zs[fu[69]])(fu[16])), uc[QF] ??= (0, iu.G)(QF, MF)
+           if (bb[-IS[14]] = IS[1], LL++ % IS[3] === IS[2])
+             for (let Qb = IS[2]; Qb < bL; Qb++) fL(Qb) < fL(bb[-IS[14]]) && (bb[-IS[14]] = Qb);
+           const Xb = Rb[bb[-IS[14]]];
+           (db[bb[-IS[14]]] ? VL : YL)[Xb] = QL++;
+           const Nb = bb[-IS[14]] >= bb[IS[3]] && bb[-IS[14]] < bb[IS[25]];
+           if (!db[bb[-IS[14]]] || Xb === bb[IS[2]] || bb[-IS[14]] === IS[1] && !Nb) return Xb === IS[144] ? (0, iS.L)(Jb[TL], iS[IS[25]]) : Xb;
+           const Pb = (bb[-IS[28]] = bb[IS[2]]) !== IS[8] && void 0 !== bb[-IS[28]] ? bb[-IS[28]] : Rb[IS[1]];
+           return Pb !== HL && OS(HL = Pb, SL = (0, vV[IS[68]])(IS[8])), SL[Xb] ??= (0, iS.F)(Xb, Pb)
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4889-L4890` → after: `L5437-L5438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5437-L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5437-L5438) · [Before (L4889-L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4889-L4890)

```diff
-       let Uc = XI[fu[133]][fu[158]];
-       const hc = () => Lc !== XI[fu[133]][fu[158]] ? Lc : Uc;
+       let qL = hQ[IS[146]][IS[166]];
+       const uL = () => eL !== hQ[IS[146]][IS[166]] ? eL : qL;
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4892` → after: `L5440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5440) · [Before (L4892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4892)

```diff
-         nc = fu[4],
+         yL = IS[3],
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4897-L4898` → after: `L5445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5445) · [Before (L4897-L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4897-L4898)

```diff
-         checkEvent: (...FF) => {
-           FF[fu[0]] = fu[2];
+         checkEvent: bb => {
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4901-L4902` → after: `L5448-L5449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5448-L5449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5448-L5449) · [Before (L4901-L4902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4901-L4902)

```diff
-             if (typeof cF === fu[121] + fu[122] && !(FF[fu[1]] instanceof cF) && !(0, Zs.I)(FF[fu[1]])) return Lc = XI[fu[133]].NotEvent, fu[1];
-             if (FF[fu[1]].isTrusted === fu[40]) return fu[1];
+             if (typeof Lb === IS[104] + IS[105] && !(bb instanceof Lb) && !(0, vV.E)(bb)) return eL = hQ[IS[146]].NotEvent, IS[1];
+             if (bb.isTrusted === IS[37]) return IS[1];
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4904-L4905` → after: `L5451-L5452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5451-L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5451-L5452) · [Before (L4904-L4905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4904-L4905)

```diff
-             for (const KF in FF[fu[1]]) IF++;
-             return IF < fu[64] ? (Lc = XI[fu[133]]["FewPropertie" + fu[17]], fu[1]) : xc()
+             for (const Yb in bb) Qb++;
+             return Qb < IS[47] ? (eL = hQ[IS[146]]["FewPropertie" + IS[9]], IS[1]) : pL()
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4918` → after: `L5465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5465) · [Before (L4918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4918)

```diff
-           eu(FF[fu[0]] = fu[4], FF[-fu[156]] = fu[15]);
+           OS(bb[IS[0]] = IS[3], bb[IS[4]] = IS[7]);
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4920` → after: `L5467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5467) · [Before (L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4920)

```diff
-             FF[-fu[156]] = FF[fu[2]]()
+             bb[IS[4]] = bb[IS[2]]()
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4922` → after: `L5469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5469) · [Before (L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4922)

```diff
-           yc[Hc++] = [FF[fu[1]], () => !cF || FF[fu[2]]() !== FF[-fu[156]]]
+           BL[tL++] = [bb[IS[1]], () => !Lb || bb[IS[2]]() !== bb[IS[4]]]
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4924` → after: `L5471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5471) · [Before (L4924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4924)

```diff
-         mG: (...FF) => {
+         pF: (...bb) => {
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4927-L4935` → after: `L5474-L5480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5474-L5480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5474-L5480) · [Before (L4927-L4935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4927-L4935)

```diff
-           return (FF => {
-             let cF = fu[15],
-               KF = fu[15];
-             if (IF !== fu[16]) {
-               const FF = fF(IF.ni),
-                 sF = "v3" === FF ? fu[6] : "v5" === FF ? fu[37] : "v6" === FF ? fu[41] : fu[4];
-               sF !== fu[4] && (nc = sF);
-               const AF = fF(IF["inbuil" + fu[162] + fu[163]]);
-               typeof AF === fu[146] && AF >= fu[1] && AF <= fu[93] && (AF | fu[1]) === AF && (Zc = AF), eu(cF = fF(IF.reflectApplyHit), KF = fF(IF.definerHit))
+           return ((...bb) => {
+             if (OS(bb[IS[0]] = IS[2], bb[IS[2]] = IS[7], bb[-IS[168]] = IS[7]), Qb !== IS[8]) {
+               const Lb = zb(Qb.VA),
+                 Yb = "v3" === Lb ? IS[5] : "v5" === Lb ? IS[15] : "v6" === Lb ? IS[14] : IS[3];
+               Yb !== IS[3] && (yL = Yb);
+               const Vb = zb(Qb["inbuil" + IS[171] + IS[172]]);
+               typeof Vb === IS[160] && Vb >= IS[1] && Vb <= IS[167] && (Vb | IS[1]) === Vb && (WL = Vb), OS(bb[IS[2]] = zb(Qb.reflectApplyHit), bb[-IS[168]] = zb(Qb.definerHit))
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4937` → after: `L5482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5482) · [Before (L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4937)

```diff
-             const sF = FF ? fu[52] : "11" === KF ? fu[93] : "13" === KF ? fu[159] : cF !== fu[15] && cF !== fu[16] ? fu[4] : "10" === KF ? fu[64] : "12" === KF ? fu[59] : fu[1];
+             const Lb = bb[IS[1]] ? IS[62] : "11" === bb[-IS[168]] ? IS[167] : "13" === bb[-IS[168]] ? IS[169] : bb[IS[2]] !== IS[7] && bb[IS[2]] !== IS[8] ? IS[3] : "10" === bb[-IS[168]] ? IS[47] : "12" === bb[-IS[168]] ? IS[51] : IS[1];
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4939-L4940` → after: `L5484-L5485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5484-L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5484-L5485) · [Before (L4939-L4940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4939-L4940)

```diff
-           })(cF), mc++ % 10 === fu[1] && (ec(), zu((() => !Yu(sF[AF][fu[147]][fu[147]](), rF))) && (Uc = Uc === XI[fu[133]][fu[160]] ? XI[fu[133]][fu[160]] : XI[fu[133]].Fr), zu((() => !Yu(sF[AF][fu[147]](), rF))) && (Uc = XI[fu[133]][fu[160]])), {
-             flags: cF ? XI[fu[23]].Butto : fu[1],
+           })(Lb), cL++ % 10 === IS[1] && (gL(), gS((() => !PS(Vb[Hb][IS[161]][IS[161]](), Ab))) && (qL = qL === hQ[IS[146]][IS[170]] ? hQ[IS[146]][IS[170]] : hQ[IS[146]].Fr), gS((() => !PS(Vb[Hb][IS[161]](), Ab))) && (qL = hQ[IS[146]][IS[170]])), {
+             flags: Lb ? hQ[IS[147]].Butto : IS[1],
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4942-L4945` → after: `L5487-L5490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5487-L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5487-L5490) · [Before (L4942-L4945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4942-L4945)

```diff
-               [XI[fu[161]].PhysicsVersion, nc],
-               [XI[fu[161]]["Inbuil" + fu[162] + fu[163]], Zc],
-               [XI[fu[161]]["AltCom" + fu[164]], jc],
-               [XI[fu[161]]["ProbeUsedPro" + fu[154]], hc()]
+               [hQ[IS[165]].PhysicsVersion, yL],
+               [hQ[IS[165]]["Inbuil" + IS[171] + IS[172]], WL],
+               [hQ[IS[165]]["AltCom" + IS[173]], DL],
+               [hQ[IS[165]]["ProbeUsedPro" + IS[174]], uL()]
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4952` → after: `L5497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5497) · [Before (L4952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4952)

```diff
-     (0, CI.j)(LA.E);
+     (0, MQ.n)(OH.E);
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4954` → after: `L5499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5499) · [Before (L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4954)

```diff
-       Cu = gI.g,
+       tS = dQ.c,
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4969` → after: `L5514-L5515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5514-L5515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5514-L5515) · [Before (L4969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4969)

```diff
-       nu = 3e4;
+       Lr = 3e4,
+       Qr = 1500;
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5072` → after: `L5618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5618) · [Before (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5072)

```diff
-               sF = aI(KF > 0 ? cF / KF : cF > 0 ? bF.volume : 0),
+               Vb = jQ(Yb > 0 ? Lb / Yb : Lb > 0 ? fb.volume : 0),
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5103` → after: `L5649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5649) · [Before (L5103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5103)

```diff
-     }((0, cI.d)(), !0);
+     }((0, YQ.e)(), !0);
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5152` → after: `L5698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5698) · [Before (L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5152)

```diff
-           return 0 === AF.size ? cF : cF.catch((() => uF(FF, "join")))
+           return 0 === Hb.size ? Lb : Lb.catch((() => Sb(bb, "join")))
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5156` → after: `L5702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5702) · [Before (L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5156)

```diff
-       load: FF => (0, nF.w)(si, FF),
+       load: bb => (0, yb.m)(Tr, bb),
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5159` → after: `L5705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5705) · [Before (L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5159)

```diff
-       markLoaded: YF.p
+       markLoaded: Gb.v
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5164` → after: `L5710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5710) · [Before (L5164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5164)

```diff
-       (0, Iu.e)(FF) && (null === (cF = zi) || void 0 === cF || cF.prestart())
+       (0, wS.b)(bb) && (null === (Lb = Jr) || void 0 === Lb || Lb.prestart())
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5192` → after: `L5738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5738) · [Before (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5192)

```diff
-           console.error(`${Du} a startup listener threw`, cF)
+           console.error(`${BS} a startup listener threw`, Lb)
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5235-L5243` → after: `L5781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5781) · [Before (L5235-L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5235-L5243)

```diff
-     let Rb = 0,
-       pb = 0,
-       fb = 0,
-       Mb = null,
-       eb = null,
-       Db = null,
-       Lb = null,
-       Cb = -1 / 0,
-       xb = null;
+     let of = 0, jf = 0, If = 0, Ef = null, Of = null, Bf = null, hf = null, tf = -1 / 0, Cf = -1 / 0, qf = null;
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5259` → after: `L5797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5797) · [Before (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5259)

```diff
-       Ub = FF => (FF[0] !== ZA.d.Board && FF[0] !== ZA.d.Leaderboard || (Ob = !0), [0, 0]),
+       bm = bb => (bb[0] !== QS.b.Board && bb[0] !== QS.b.Leaderboard || (df = !0), [0, 0]),
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5275` → after: `L5813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5813) · [Before (L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5275)

```diff
-       console.warn(`${Du} chunk cancels from the server this session: ${FF}`)
+       console.warn(`${BS} chunk cancels from the server this session: ${bb}`)
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5287-L5288` → after: `L5826-L5842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5826-L5842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5826-L5842) · [Before (L5287-L5288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5287-L5288)

```diff
-       so = 0,
-       Ao = null,
+       im = 0;
+     const am = new class {
+       constructor() {
+         this.join = null, this.marked = 0
+       }
+       take(bb, Lb) {
+         let {
+           activated: Qb,
+           joining: Yb,
+           joined: Vb
+         } = Lb;
+         if (null !== Qb && Qb !== this.join && (this.join = Qb, this.marked = 0), null === this.join || (null === Yb ? !Vb : Yb !== this.join)) return 0;
+         const Hb = bb & hY & ~this.marked;
+         return this.marked |= Hb, Hb
+       }
+     };
+ ... (1 more added lines; see GitHub link above)
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5292` → after: `L5846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5846) · [Before (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5292)

```diff
-     const oo = new dK.e(new FK.b);
+     const zm = new BY.b(new QY.c);
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5308` → after: `L5862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5862) · [Before (L5308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5308)

```diff
-           const cF = yI._.PlayerBound | yI.bb.PlayerChunk;
+           const Lb = tQ.U.PlayerBound | tQ.V.PlayerChunk;
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5312` → after: `L5866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5866) · [Before (L5312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5312)

```diff
-     }(XK.l);
+     }(tY.i);
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5317` → after: `L5871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5871) · [Before (L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5317)

```diff
-         this.YG = FF, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.nu = !1
+         this.YF = bb, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.zA = !1
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5326` → after: `L5880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5880) · [Before (L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5326)

```diff
-         (0, bI.b)(FF) && (this.lossPending = !1);
+         (0, AQ.e)(bb) && (this.lossPending = !1);
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5328` → after: `L5882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5882) · [Before (L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5328)

```diff
-         this.lastFrameMs = IF, this.lossPending && cF && (0, bI.g)(FF) ? (null === this.undrawnSinceMs || KF > 1e3) && (this.undrawnSinceMs = IF) : this.undrawnSinceMs = null, this.show(this.nu || null !== this.undrawnSinceMs && IF - this.undrawnSinceMs >= 2e3)
+         this.lastFrameMs = Qb, this.lossPending && Lb && (0, AQ.j)(bb) ? (null === this.undrawnSinceMs || Yb > 1e3) && (this.undrawnSinceMs = Qb) : this.undrawnSinceMs = null, this.show(this.zA || null !== this.undrawnSinceMs && Qb - this.undrawnSinceMs >= 2e3)
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5331` → after: `L5885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5885) · [Before (L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5331)

```diff
-         this.nu = FF, this.show(FF || this.shown)
+         this.zA = bb, this.show(bb || this.shown)
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5334` → after: `L5888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5888) · [Before (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5334)

```diff
-         this.nu = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
+         this.zA = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5337` → after: `L5891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5891) · [Before (L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5337)

```diff
-         FF !== this.shown && (this.shown = FF, this.YG(FF))
+         bb !== this.shown && (this.shown = bb, this.YF(bb))
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5340` → after: `L5894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5894) · [Before (L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5340)

```diff
-       bF.k.YG(YF.m, FF)
+       fb.i.YF(Gb.r, bb)
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5345-L5346` → after: `L5899-L5900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5899-L5900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5899-L5900) · [Before (L5345-L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5345-L5346)

```diff
-           let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RI.g;
-           this.YG = FF, this.hidden = cF, this.countdown = null, this.stuckJoins = 0, this.stuck = null
+           let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zQ.k;
+           this.YF = bb, this.hidden = Lb, this.countdown = null, this.stuckJoins = 0, this.stuck = null
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5349` → after: `L5903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5903) · [Before (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5349)

```diff
-           this.end(), this.countdown = new RI.c(15e3, (() => {
+           this.end(), this.countdown = new zQ.d(15e3, (() => {
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5361` → after: `L5915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5915) · [Before (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5361)

```diff
-           FF !== this.stuck && (this.stuck = FF, this.YG(FF))
+           bb !== this.stuck && (this.stuck = bb, this.YF(bb))
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5364` → after: `L5918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5918) · [Before (L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5364)

```diff
-         bF.k.YG(YF.f, FF)
+         fb.i.YF(Gb.h, bb)
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5369` → after: `L5923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5923) · [Before (L5369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5369)

```diff
-           this.MG = FF, this.now = cF, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
+           this.FF = bb, this.now = Lb, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5379` → after: `L5933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5933) · [Before (L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5379)

```diff
-           (0, bI.g)(FF) && cF && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
+           (0, AQ.j)(bb) && Lb && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5386` → after: `L5940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5940) · [Before (L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5386)

```diff
-           return null !== cF && FF - cF.atMs < 3e4 ? cF : null
+           return null !== Lb && bb - Lb.atMs < 3e4 ? Lb : null
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5396` → after: `L5950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5950) · [Before (L5396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5396)

```diff
-               firstLostAtMs: null !== (cF = null === KF || void 0 === KF ? void 0 : KF.firstLostAtMs) && void 0 !== cF ? cF : FF.lostAtMs,
+               firstLostAtMs: null !== (Lb = null === Yb || void 0 === Yb ? void 0 : Yb.firstLostAtMs) && void 0 !== Lb ? Lb : bb.lostAtMs,
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5400` → after: `L5954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5954) · [Before (L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5400)

```diff
-             this.MG(`webgl_restored_${sF}_${FF.delay}`, `WebGL2 context restored (${sF}, wasm)`)
+             this.FF(`webgl_restored_${Vb}_${bb.delay}`, `WebGL2 context restored (${Vb}, wasm)`)
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5408` → after: `L5962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5962) · [Before (L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5408)

```diff
-               KF = null === IF ? FF.delay : (0, oI.k)(this.now() - IF.firstLostAtMs),
+               Yb = null === Qb ? bb.delay : (0, FQ.m)(this.now() - Qb.firstLostAtMs),
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5410` → after: `L5964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5964) · [Before (L5410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5410)

```diff
-             this.MG(`webgl_rejoin_${sF}_${KF}`, "WebGL2 context not restored: rejoining (wasm)")
+             this.FF(`webgl_rejoin_${Vb}_${Yb}`, "WebGL2 context not restored: rejoining (wasm)")
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5418` → after: `L5972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5972) · [Before (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5418)

```diff
-             delay: (0, oI.k)(this.now() - FF),
+             delay: (0, FQ.m)(this.now() - bb),
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5426` → after: `L5980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5980) · [Before (L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5426)

```diff
-           this.deps = FF, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
+           this.deps = bb, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5479` → after: `L6033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6033) · [Before (L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5479)

```diff
-           const cF = (0, rI.g)(this.storage);
+           const Lb = (0, wQ.i)(this.storage);
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5497-L5498` → after: `L6051-L6052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6051-L6052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6051-L6052) · [Before (L5497-L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5497-L5498)

```diff
-             } = (0, rI.k)(FF, cF - IF);
-             this.deps.MG(KF, sF)
+             } = (0, wQ.m)(bb, Lb - Qb);
+             this.deps.FF(Yb, Vb)
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5508` → after: `L6062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6062) · [Before (L5508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5508)

```diff
-         MG: SK.reportRenderRecovery,
+         FF: NY.reportRenderRecovery,
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5530` → after: `L6084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6084) · [Before (L5530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5530)

```diff
-       return FF === cF ? KF : {
+       return bb === Lb ? Yb : {
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5539` → after: `L6093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6093) · [Before (L5539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5539)

```diff
-       return vu ??= Promise.all([IF.e(176), IF.e(99), IF.e(242), IF.e(266), IF.e(160), IF.e(269), IF.e(159), IF.e(102), IF.e(241), IF.e(101), IF.e(55), IF.e(268), IF.e(79)]).then((() => IF(55894))).then((FF => (Wu = FF, Object.assign(globalThis, {
+       return Ar ??= Promise.all([Qb.e(180), Qb.e(100), Qb.e(245), Qb.e(273), Qb.e(104), Qb.e(269), Qb.e(164), Qb.e(103), Qb.e(165), Qb.e(244), Qb.e(55), Qb.e(307), Qb.e(80)]).then((() => Qb(56735))).then((bb => (mr = bb, Object.assign(globalThis, {
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5547-L5548` → after: `L6101-L6102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6101-L6102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6101-L6102) · [Before (L5547-L5548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5547-L5548)

```diff
-       return gu ??= IF.e(77).then((() => IF(57417))).catch((FF => {
-         throw gu = null, new nF.e(FF)
+       return fr ??= Qb.e(78).then((() => Qb(58173))).catch((bb => {
+         throw fr = null, new yb.b(bb)
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5573-L5574` → after: `L6127-L6128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6127-L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6127-L6128) · [Before (L5573-L5574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5573-L5574)

```diff
-       Eu || (Eu = !0, RA.j.setHost(new Co), (0, pK.k)(), JA.e.setFollower(nr), Object.assign(globalThis, {
-         bloxdPreviews: RA.j
+       rr || (rr = !0, pH.f.setHost(new cm), (0, PY.o)(), gH.f.setFollower(YF), Object.assign(globalThis, {
+         bloxdPreviews: pH.f
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5587` → after: `L6141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6141) · [Before (L5587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5587)

```diff
-       wu = !0, to = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Ro = !to, console.info(`${Du} starting`), Nu || (Nu = !0, (0, YF.Z)(new MI(sr, kr, eo)), (0, kF.p)(new eI), (0, YF.W)(new DI((() => performance.now() - ni))), (0, YF.T)()),  … [truncated]
+       Sr = !0, Em = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Om = !Em, console.info(`${BS} starting`), Hr || (Hr = !0, (0, Gb.pb)(new JQ(iA, gA, Cm)), (0, wb.p)(new eQ), (0, Gb.mb)(new KQ((() => performance.now() - bf))), (0, Gb.gb)() … [truncated]
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5590` → after: `L6144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6144) · [Before (L5590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5590)

```diff
-         cF = pu("pmmzsuzsrl", (() => {
+         Lb = jS("8s2qj58942p", (() => {
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5592-L5593` → after: `L6146-L6147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6146-L6147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6146-L6147) · [Before (L5592-L5593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5592-L5593)

```diff
-           return null !== (FF = null === (cF = Qi) || void 0 === cF ? void 0 : cF.ws) && void 0 !== FF ? FF : null
-         }), FF, "kmgjexdfys")
+           return null !== (bb = null === (Lb = Pr) || void 0 === Lb ? void 0 : Lb.ws) && void 0 !== bb ? bb : null
+         }), bb, "nozyjtewvr")
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5595` → after: `L6149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6149) · [Before (L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5595)

```diff
-         console.error(`${Du} probes`, sF)
+         console.error(`${BS} probes`, Vb)
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5598-L5599` → after: `L6152-L6153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6152-L6153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6152-L6153) · [Before (L5598-L5599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5598-L5599)

```diff
-         const FF = (0, hs.m)(),
-           cF = (0, hs.f)();
+         const bb = (0, UV.n)(),
+           Lb = (0, UV.g)();
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5612` → after: `L6166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6166) · [Before (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5612)

```diff
-             lobby: null !== (cF = IF.get("lobby")) && void 0 !== cF ? cF : null
+             lobby: null !== (Lb = Qb.get("lobby")) && void 0 !== Lb ? Lb : null
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5621` → after: `L6175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6175) · [Before (L5621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5621)

```diff
-               await (0, nF.o)(FF), Qb = Jr(new WebSocket(cF)), null !== Qb && SA.d.setGame(null), Po()
+               await (0, yb.g)(bb), zf = MA(new WebSocket(Lb)), null !== zf && JH.c.setGame(null), Um()
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5623` → after: `L6177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6177) · [Before (L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5623)

```diff
-               console.error(`${Du} ?ws=${cF} did not attach`, sF)
+               console.error(`${BS} ?ws=${Lb} did not attach`, Vb)
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5630-L5631` → after: `L6184-L6185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6184-L6185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6184-L6185) · [Before (L5630-L5631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5630-L5631)

```diff
-         const rF = (0, LA.Z)();
-         let kF = await (0, LA.P)();
+         const Ab = (0, OH.U)();
+         let wb = await (0, OH.L)();
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5634` → after: `L6188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6188) · [Before (L5634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5634)

```diff
-             return !(0, hc.q)((0, hc.r)(), yr, FF, hc.b) && (0, hc.n)(yr, FF, hc.b)
+             return !(0, uL.t)((0, uL.v)(), nA, bb, uL.d) && (0, uL.q)(nA, bb, uL.d)
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5643` → after: `L6197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6197) · [Before (L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5643)

```diff
-               console.warn(`${Du} ${IF}: waiting for a WebGL context`);
+               console.warn(`${BS} ${Qb}: waiting for a WebGL context`);
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5648` → after: `L6202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6202) · [Before (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5648)

```diff
-                     const FF = await (0, LA.$)();
+                     const bb = await (0, OH.W)();
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5650` → after: `L6204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6204) · [Before (L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5650)

```diff
-                       qQ: FF
+                       wX: bb
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5654` → after: `L6208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6208) · [Before (L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5654)

```diff
-                     const IF = (0, fc.k)("blockedAfterLoss" === cF ? "graphicsLost" : "noContext");
+                     const Qb = (0, zL.f)("blockedAfterLoss" === Lb ? "graphicsLost" : "noContext");
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5668` → after: `L6222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6222) · [Before (L5668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5668)

```diff
-                   detail: `${IF}; ${FF}`,
+                   detail: `${Qb}; ${bb}`,
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5675` → after: `L6229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6229) · [Before (L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5675)

```diff
-                 } : ((0, Gc.i)("/"), null)
+                 } : ((0, FL.e)("/"), null)
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5678` → after: `L6232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6232) · [Before (L5678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5678)

```diff
-                 qQ: iF
+                 wX: rb
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5680` → after: `L6234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6234) · [Before (L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5680)

```diff
-               if (!(0, gI.q)(iF)) {
+               if (!(0, dQ.k)(rb)) {
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5682` → after: `L6236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6236) · [Before (L5682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5682)

```diff
-                 const FF = null !== (bF = null === iF || void 0 === iF ? void 0 : iF.backend) && void 0 !== bF ? bF : "none";
+                 const bb = null !== (fb = null === rb || void 0 === rb ? void 0 : rb.backend) && void 0 !== fb ? fb : "none";
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5693` → after: `L6247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6247) · [Before (L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5693)

```diff
-                 }), null !== iF && (0, LA.W)(iF.backend)
+                 }), null !== rb && (0, OH.Q)(rb.backend)
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5702` → after: `L6256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6256) · [Before (L5702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5702)

```diff
-           kF = cF.qQ
+           wb = Lb.wX
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5705` → after: `L6259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6259) · [Before (L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5705)

```diff
-           const IF = (0, gI.q)(FF) ? lr(FF, cF) : null;
+           const Qb = (0, dQ.k)(bb) ? vA(bb, Lb) : null;
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5707` → after: `L6261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6261) · [Before (L5707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5707)

```diff
-           console.warn(`${Du} ${IF.detail}: picking again in ${Tr} ms`), await new Promise((FF => {
+           console.warn(`${BS} ${Qb.detail}: picking again in ${UA} ms`), await new Promise((bb => {
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5710-L5711` → after: `L6264-L6265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6264-L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6264-L6265) · [Before (L5710-L5711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5710-L5711)

```diff
-           const KF = await (0, LA.$)();
-           if (!(0, gI.q)(KF)) {
+           const Yb = await (0, OH.W)();
+           if (!(0, dQ.k)(Yb)) {
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5715-L5716` → after: `L6269-L6270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6269-L6270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6269-L6270) · [Before (L5715-L5716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5715-L5716)

```diff
-               backend: null !== (sF = null === KF || void 0 === KF ? void 0 : KF.backend) && void 0 !== sF ? sF : "none"
-             }), null !== KF && (0, LA.W)(KF.backend)
+               backend: null !== (Vb = null === Yb || void 0 === Yb ? void 0 : Yb.backend) && void 0 !== Vb ? Vb : "none"
+             }), null !== Yb && (0, OH.Q)(Yb.backend)
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5720` → after: `L6274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6274) · [Before (L5720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5720)

```diff
-         if ((0, SK.setCrashBackend)((0, gI.q)(QF) ? "unsupported" : null !== (cF = null === QF || void 0 === QF ? void 0 : QF.backend) && void 0 !== cF ? cF : "none"), (0, gI.q)(QF)) return function(FF) {
+         if ((0, NY.setCrashBackend)((0, dQ.k)(Xb) ? "unsupported" : null !== (Lb = null === Xb || void 0 === Xb ? void 0 : Xb.backend) && void 0 !== Lb ? Lb : "none"), (0, dQ.k)(Xb)) return function(bb) {
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5727` → after: `L6281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6281) · [Before (L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5727)

```diff
-           if (sF && (0, Uc.p)()) return (0, SK.reportNoBackendRetry)("reload", cF, IF, KF), void Hr(`${IF}, again after ${Tr} ms`);
+           if (Vb && (0, qL.q)()) return (0, NY.reportNoBackendRetry)("reload", Lb, Qb, Yb), void RA(`${Qb}, again after ${UA} ms`);
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5730` → after: `L6284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6284) · [Before (L5730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5730)

```diff
-             afterReload: String(Uc.x)
+             afterReload: String(qL.C)
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5733` → after: `L6287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6287) · [Before (L5733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5733)

```diff
-         if ((0, NK.o)("render")) try {
+         if ((0, vY.p)("render")) try {
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5736` → after: `L6290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6290) · [Before (L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5736)

```diff
-           } = await Promise.all([IF.e(99), IF.e(63)]).then((() => IF(6340)));
+           } = await Promise.all([Qb.e(100), Qb.e(63)]).then((() => Qb(6638)));
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5741` → after: `L6295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6295) · [Before (L5741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5741)

```diff
-         if ((0, NK.o)("renderlite")) try {
+         if ((0, vY.p)("renderlite")) try {
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5744` → after: `L6298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6298) · [Before (L5744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5744)

```diff
-           } = await Promise.all([IF.e(333), IF.e(64)]).then((() => IF(57427)));
+           } = await Promise.all([Qb.e(340), Qb.e(64)]).then((() => Qb(58189)));
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5749` → after: `L6303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6303) · [Before (L5749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5749)

```diff
-         if ((0, NK.o)("stall")) try {
+         if ((0, vY.p)("stall")) try {
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5752` → after: `L6306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6306) · [Before (L5752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5752)

```diff
-           } = await IF.e(72).then((() => IF(57433)));
+           } = await Qb.e(73).then((() => Qb(58196)));
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5757` → after: `L6311-L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6311-L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6311-L6328) · [Before (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5757)

```diff
-         if ((0, NK.o)("playercount")) try {
+         if ((0, vY.p)("spawn")) try {
+           const {
+             SpawnDebug: bb
+           } = await Qb.e(72).then((() => Qb(57368)));
+           wm = new bb({
+             position: bb => {
+               const Lb = (0, yb.e)();
+               return !(null === Lb || void 0 === Lb || !Lb.isCoreRunning) && Lb.api.readPosition(Lb.api.localId, bb)
+             },
+             chunkLoaded: (bb, Lb, Qb) => {
+               var Yb, Vb;
+               return null !== (Yb = null === (Vb = (0, yb.e)()) || void 0 === Vb ? void 0 : Vb.chunks.isLoaded(bb, Lb, Qb)) && void 0 !== Yb && Yb
+             }
+           })
+         } catch (pL) {
+           console.warn("The spawn debug topic didn't load", pL)
+ ... (2 more added lines; see GitHub link above)
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5760` → after: `L6331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6331) · [Before (L5760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5760)

```diff
-           } = await Promise.all([IF.e(334), IF.e(61)]).then((() => IF(57436)));
+           } = await Promise.all([Qb.e(341), Qb.e(61)]).then((() => Qb(58201)));
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5765` → after: `L6336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6336) · [Before (L5765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5765)

```diff
-         if ((0, NK.o)("renderprobe")) try {
+         if ((0, vY.p)("renderprobe")) try {
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5768` → after: `L6339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6339) · [Before (L5768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5768)

```diff
-           } = await IF.e(65).then((() => IF(57440)));
+           } = await Qb.e(65).then((() => Qb(58208)));
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5773-L5775` → after: `L6344-L6346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6344-L6346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6344-L6346) · [Before (L5773-L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5773-L5775)

```diff
-         if ("webgl" === (null === QF || void 0 === QF ? void 0 : QF.backend) && to && "address" !== Uc.t.reason) {
-           const FF = (0, Hs.b)(QF);
-           null !== FF && (0, mc.i)(FF)
+         if ("webgl" === (null === Xb || void 0 === Xb ? void 0 : Xb.backend) && Em && "address" !== qL.x.reason) {
+           const bb = (0, yV.e)(Xb);
+           null !== bb && (0, cL.h)(bb)
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5777-L5782` → after: `L6348-L6353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6348-L6353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6348-L6353) · [Before (L5777-L5782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5777-L5782)

```diff
-         const zF = null !== (KF = null === QF || void 0 === QF ? void 0 : QF.backend) && void 0 !== KF ? KF : null;
-         lb.adapter = null !== (AF = null === QF || void 0 === QF ? void 0 : QF.adapter) && void 0 !== AF ? AF : null, lb.boundAtMs = null, lb.indirectHangs = null, lb.restoresSkipped = null;
-         const BF = !(0, gI.ab)();
-         null === QF || (0, gI.F)(QF.reason) || console.info(`${Du} drawing with ${QF.backend}: ${QF.reason}`);
-         const JF = (0, LA.A)();
-         CF("previews"), ri(!0), (0, nF.C)((FF => {
+         const Tb = null !== (Yb = null === Xb || void 0 === Xb ? void 0 : Xb.backend) && void 0 !== Yb ? Yb : null;
+         vf.adapter = null !== (Hb = null === Xb || void 0 === Xb ? void 0 : Xb.adapter) && void 0 !== Hb ? Hb : null, vf.boundAtMs = null, vf.indirectHangs = null, vf.restoresSkipped = null;
+         const kb = !(0, dQ.nb)();
+         null === Xb || (0, dQ.D)(Xb.reason) || console.info(`${BS} drawing with ${Xb.backend}: ${Xb.reason}`);
+         const ib = (0, OH.C)();
+         Kb("previews"), sr(!0), (0, yb.q)((bb => {
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5786` → after: `L6357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6357) · [Before (L5786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5786)

```diff
-               Ub = FF.rasterText, zb = FF.setTextLocalPlayer, FF.setTextLocalPlayer(null !== (cF = null === (IF = Yb) || void 0 === IF ? void 0 : IF.info.playerDbId) && void 0 !== cF ? cF : null), hb = FF.drainTextRerasters, mb = FF.loadTextIcons, FF.warmText((() => Io)), FF.text … [truncated]
+               bm = bb.rasterText, gf = bb.setTextLocalPlayer, bb.setTextLocalPlayer(null !== (Lb = null === (Qb = Pf) || void 0 === Qb ? void 0 : Qb.info.playerDbId) && void 0 !== Lb ? Lb : null), Lm = bb.drainTextRerasters, Qm = bb.loadTextIcons, bb.warmText((() => Tm)), bb.text … [truncated]
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5796-L5797` → after: `L6367-L6368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6367-L6368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6367-L6368) · [Before (L5796-L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5796-L5797)

```diff
-         })), (0, nF.s)(si).catch((FF => {
-           console.warn(`${Du} the game code did not load: a join asks again`, FF)
+         })), (0, yb.k)(Tr).catch((bb => {
+           console.warn(`${BS} the game code did not load: a join asks again`, bb)
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5802-L5803` → after: `L6373-L6374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6373-L6374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6373-L6374) · [Before (L5802-L5803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5802-L5803)

```diff
-         const pF = (0, aK.d)();
-         "loading" === (0, Tc.A)() && (aF(), CF("load"));
+         const xb = (0, jY.c)();
+         "loading" === (0, IL.C)() && (Mb(), Kb("load"));
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5807-L5810` → after: `L6378-L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6378-L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6378-L6381) · [Before (L5807-L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5807-L5810)

```diff
-               const cF = null !== FF && void 0 !== FF ? FF : document.createElement("canvas");
-               cF.id = "wasm-game-canvas", (0, HA.l)();
-               const IF = (0, fI.c)(),
-                 KF = (0, fI.g)(IF);
+               const Lb = null !== bb && void 0 !== bb ? bb : document.createElement("canvas");
+               Lb.id = "wasm-game-canvas", (0, UH.j)();
+               const Qb = (0, gQ.e)(),
+                 Yb = (0, gQ.f)(Qb);
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5814` → after: `L6385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6385) · [Before (L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5814)

```diff
-             }(FF), tF = Is(VF, pF, "webgl" === zF, null === FF && null === (0, LA.J)()), So.watch(tF, MG), Vo.watch(tF, MG),
+             }(bb), Nb = rV(lb, xb, "webgl" === Tb, null === bb && null === (0, OH.I)()), jm.watch(Nb, hF), Im.watch(Nb, hF),
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5823` → after: `L6394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6394) · [Before (L5823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5823)

```diff
-                   null === (FF = Wb) || void 0 === FF || FF.glContextLost(cF, IF, null !== (KF = null !== (sF = !1 === (null === (AF = Fi) || void 0 === AF ? void 0 : AF.isStopped) ? Fi.addDistanceInUse() : null) && void 0 !== sF ? sF : null === (uF = aG()) || void 0 === uF ? voi … [truncated]
+                   null === (bb = Am) || void 0 === bb || bb.glContextLost(Lb, Qb, null !== (Yb = null !== (Vb = !1 === (null === (Hb = Fr) || void 0 === Hb ? void 0 : Hb.isStopped) ? Fr.addDistanceInUse() : null) && void 0 !== Vb ? Vb : null === (Sb = yF()) || void 0 === Sb ? voi … [truncated]
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5832` → after: `L6403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6403) · [Before (L5832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5832)

```diff
-             (0, SK.showUnsupported)((0, fc.p)("fetch"), cu.g.fetch, `the previews did not load: ${String(sF)}`)
+             (0, NY.showUnsupported)((0, zL.n)("fetch"), FS.g.fetch, `the previews did not load: ${String(Vb)}`)
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5836` → after: `L6407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6407) · [Before (L5836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5836)

```diff
-         aF(), CF("loading" === (0, Tc.A)() ? "load" : "build");
+         Mb(), Kb("loading" === (0, IL.C)() ? "load" : "build");
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5844` → after: `L6415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6415) · [Before (L5844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5844)

```diff
-             (0, SK.showUnsupported)((0, fc.p)("fetch"), cu.g.fetch, `the ${null!==zF&&void 0!==zF?zF:"client"} build did not load: ${String(sF)}`)
+             (0, NY.showUnsupported)((0, zL.n)("fetch"), FS.g.fetch, `the ${null!==Tb&&void 0!==Tb?Tb:"client"} build did not load: ${String(Vb)}`)
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5847-L5849` → after: `L6418-L6420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6418-L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6418-L6420) · [Before (L5847-L5849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5847-L5849)

```diff
-         const MF = (0, LA.f)(),
-           eF = !MF && !0 !== GI.i.getItem(Lu),
-           DF = !MF && "loading" === (0, Tc.A)();
+         const Pb = (0, OH.g)(),
+           gb = !Pb && !0 !== XQ.m.getItem(hS),
+           Jb = !Pb && "loading" === (0, IL.C)();
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5858-L5860` → after: `L6429-L6431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6429-L6431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6429-L6431) · [Before (L5858-L5860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5858-L5860)

```diff
-         if (!(0, Tc.R)() && ("compile" === TF || "instantiate" === TF) && (0, Tc.N)()) {
-           const FF = (0, Tc.j)();
-           console.warn(`${Du} the wasm client did not ${TF} here (${FF}): loading it again`);
+         if (!(0, IL.R)() && ("compile" === Ib || "instantiate" === Ib) && (0, IL.O)()) {
+           const bb = (0, IL.h)();
+           console.warn(`${BS} the wasm client did not ${Ib} here (${bb}): loading it again`);
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5888-L5891` → after: `L6459-L6462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6459-L6462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6459-L6462) · [Before (L5888-L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5888-L5891)

```diff
-             outOfMemory: () => (0, HI.d)((0, Tc.n)()),
-             retryable: Tc.N,
-             stepDownMemory: () => "instantiate" !== (0, Tc.p)() || !Or() || (0, YK.n)() ? "none" : "halve" === (0, YK.m)() ? "halved" : "spent",
-             retry: CA.d
+             outOfMemory: () => (0, qQ.e)((0, IL.n)()),
+             retryable: IL.O,
+             stepDownMemory: () => "instantiate" !== (0, IL.p)() || !dA() || (0, kY.s)() ? "none" : "halve" === (0, kY.q)() ? "halved" : "spent",
+             retry: BH.g
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5897` → after: `L6468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6468) · [Before (L5897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5897)

```diff
-           } = cF, sF = KF ? FF : (0, Tc.j)();
+           } = Lb, Vb = Yb ? bb : (0, IL.h)();
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5910` → after: `L6481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6481) · [Before (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5910)

```diff
-           (0, Tc.P)() && "compile" !== TF && "instantiate" !== TF && GI.i.setItem(Lu, !0);
+           (0, IL.Q)() && "compile" !== Ib && "instantiate" !== Ib && XQ.m.setItem(hS, !0);
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5912-L5913` → after: `L6483-L6484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6483-L6484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6483-L6484) · [Before (L5912-L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5912-L5913)

```diff
-           if (qF("instantiate" === FF || null === FF ? `instantiate_${xF((0,Tc.n)())}` : FF), "call" === FF) DG({
-             site: vI.y,
+           if (ob("instantiate" === bb || null === bb ? `instantiate_${pb((0,IL.n)())}` : bb), "call" === bb) CF({
+             site: LY.x,
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5918` → after: `L6489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6489) · [Before (L5918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5918)

```diff
-             const cF = null !== FF && void 0 !== FF ? FF : "instantiate",
+             const Lb = null !== bb && void 0 !== bb ? bb : "instantiate",
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5920` → after: `L6491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6491) · [Before (L5920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5920)

```diff
-                 (0, SK.showUnsupported)((0, fc.p)(cF), cu.g[cF], (0, Tc.j)())
+                 (0, NY.showUnsupported)((0, zL.n)(Lb), FS.g[Lb], (0, IL.h)())
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5922` → after: `L6493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6493) · [Before (L5922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5922)

```diff
-               KF = "compile" === TF || "instantiate" === TF ? TF : FF;
+               Yb = "compile" === Ib || "instantiate" === Ib ? Ib : bb;
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5924-L5928` → after: `L6495-L6499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6495-L6499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6495-L6499) · [Before (L5924-L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5924-L5928)

```diff
-               const FF = LF || (0, HI.d)((0, Tc.n)());
-               if (to && (FF && Or() ? !PF && "spent" !== (0, YK.m)(Date.now(), !0) : (0, Uc.p)())) {
-                 const cF = (0, Tc.j)();
-                 return (0, SK.reportLoadReload)((0, fc.p)(KF), cu.g[KF], cF), Hr(`the wasm client ${FF?"ran out of memory to":"did not"} ${KF} here (${cF})`), null
-               }(0, SK.showUnsupported)(FF ? "memory" : (0, fc.p)(KF), cu.g[KF], (0, Tc.j)())
+               const bb = eb || (0, qQ.e)((0, IL.n)());
+               if (Em && (bb && dA() ? !jb && "spent" !== (0, kY.q)(Date.now(), !0) : (0, qL.q)())) {
+                 const Lb = (0, IL.h)();
+                 return (0, NY.reportLoadReload)((0, zL.n)(Yb), FS.g[Yb], Lb), RA(`the wasm client ${bb?"ran out of memory to":"did not"} ${Yb} here (${Lb})`), null
+               }(0, NY.showUnsupported)(bb ? "memory" : (0, zL.n)(Yb), FS.g[Yb], (0, IL.h)())
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5930` → after: `L6501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6501) · [Before (L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5930)

```diff
-               const FF = [fF.url().href, Hc.f.url().href];
+               const bb = [zb.url().href, tL.g.url().href];
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5933` → after: `L6504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6504) · [Before (L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5933)

```diff
-                 error: (0, Tc.j)(),
+                 error: (0, IL.h)(),
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5941-L5942` → after: `L6512-L6513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6512-L6513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6512-L6513) · [Before (L5941-L5942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5941-L5942)

```diff
-         }(0, Xc.M)(fF.url()) && (0, SK.reportUnstreamedCoreLoad)();
-         const XF = (0, Tc.B)();
+         }(0, OL.Q)(zb.url()) && (0, NY.reportUnstreamedCoreLoad)();
+         const Ob = (0, IL.D)();
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5948` → after: `L6519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6519) · [Before (L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5948)

```diff
-             wasm: XF.rk()
+             wasm: Ob.WF()
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5951-L5955` → after: `L6522-L6526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6522-L6526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6522-L6526) · [Before (L5951-L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5951-L5955)

```diff
-             rJ: FF
-           } = fF.bindings, cF = FF.AuF();
-           if (cF !== XI.A) return qF("core_other"), DG({
-             site: vI.d,
-             error: `core ABI ${cF}, page ABI ${XI.A}`,
+             Li: bb
+           } = zb.bindings, Lb = bb.Grb();
+           if (Lb !== hQ.u) return ob("core_other"), CF({
+             site: LY.e,
+             error: `core ABI ${Lb}, page ABI ${hQ.u}`,
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5958` → after: `L6529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6529) · [Before (L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5958)

```diff
-           const [IF, KF] = (0, XI.le)();
+           const [Qb, Yb] = (0, hQ.Ee)();
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5961-L5962` → after: `L6532-L6533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6532-L6533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6532-L6533) · [Before (L5961-L5962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5961-L5962)

```diff
-           return qF(`core_${xF(sF)}`), DG({
-             site: vI.d,
+           return ob(`core_${pb(Vb)}`), CF({
+             site: LY.e,
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5968` → after: `L6539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6539) · [Before (L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5968)

```diff
-         const HF = new vI.i(yF, Tc.s, {
+         const tb = new LY.j(Bb, IL.w, {
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5975-L5976` → after: `L6546-L6547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6546-L6547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6546-L6547) · [Before (L5975-L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5975-L5976)

```diff
-                   if (FF.site === vI.g && (0, gI.r)(FF.error)) return "frames_refused";
-                   return FF.site === Cu && (0, gI.s)(FF.error) ? "start_failed" : null
+                   if (bb.site === LY.i && (0, dQ.n)(bb.error)) return "frames_refused";
+                   return bb.site === tS && (0, dQ.o)(bb.error) ? "start_failed" : null
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5979-L5980` → after: `L6550-L6551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6550-L6551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6550-L6551) · [Before (L5979-L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5979-L5980)

```diff
-                 if (null !== (0, gI._)(sF, KF, (0, WI.e)(FF.error))) return (0, SK.countRenderLost)(sF, FF.error, lb), !1;
-                 return sI.P.reloaded(null, !1), (0, SK.reportRenderReload)("webgpu", "start_failed" === sF ? 0 : 1, IF, {
+                 if (null !== (0, dQ.jb)(Vb, Yb, (0, bY.d)(bb.error))) return (0, NY.countRenderLost)(Vb, bb.error, vf), !1;
+                 return SQ.N.reloaded(null, !1), (0, NY.reportRenderReload)("webgpu", "start_failed" === Vb ? 0 : 1, Qb, {
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5997-L5998` → after: `L6568-L6569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6568-L6569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6568-L6569) · [Before (L5997-L5998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5997-L5998)

```diff
-               return cF === XI.L.RenderDeviceLost
-             })) && ((0, LA.u)(), (0, AI.f)(), zo.deviceLost(), "webgpu" === zF && ((0, WI.f)(Hb), sI.P.lost())), null === (IF = Wb) || void 0 === IF || IF.coreErrors(FF);
+               return Lb === hQ.D.RenderDeviceLost
+             })) && ((0, OH.x)(), (0, rQ.d)(), pm.deviceLost(), "webgpu" === Tb && ((0, bY.e)(Rf), SQ.N.lost())), null === (Qb = Am) || void 0 === Qb || Qb.coreErrors(bb);
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6002` → after: `L6573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6573) · [Before (L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6002)

```diff
-                 return FF === XI.L.EnvUnknownSky ? (0, SK.unknownSkyWords)(nc.b.get("skyBox")) : FF === XI.L.RenderDeviceLost ? (0, SK.deviceLossWords)(cF, lb.boundAtMs) : null === (IF = Hb) || void 0 === IF ? void 0 : IF.uuF(FF, cF)
+                 return bb === hQ.D.EnvUnknownSky ? (0, NY.unknownSkyWords)(yL.b.get("skyBox")) : bb === hQ.D.RenderDeviceLost ? (0, NY.deviceLossWords)(Lb, vf.boundAtMs) : null === (Qb = Rf) || void 0 === Qb ? void 0 : Qb.Trb(bb, Lb)
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6009` → after: `L6580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6580) · [Before (L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6009)

```diff
-               return cF === XI.L.EnvUnknownSky
+               return Lb === hQ.D.EnvUnknownSky
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6016-L6020` → after: `L6587-L6591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6587-L6591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6587-L6591) · [Before (L6016-L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6016-L6020)

```diff
-               const iF = cF === XI.Ic.WEBGPU,
-                 bF = KF === XI.Ic.PIPELINE_FAILED ? "pipeline_failed" : "lost",
-                 oF = KF === XI.Ic.RESTORE_LOST,
-                 rF = iF && (0, sI.o)(lb.adapter, IF, "lost" === bF, oF),
-                 kF = (0, WI.m)(Hb);
+               const rb = Lb === hQ.ed.WEBGPU,
+                 fb = Yb === hQ.ed.PIPELINE_FAILED ? "pipeline_failed" : "lost",
+                 mb = Yb === hQ.ed.RESTORE_LOST,
+                 Ab = rb && (0, SQ.s)(vf.adapter, Qb, "lost" === fb, mb),
+                 wb = (0, bY.k)(Rf);
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6022` → after: `L6593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6593) · [Before (L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6022)

```diff
-               const QF = iF ? (0, gI._)(bF, sF, kF) : null;
+               const Xb = rb ? (0, dQ.jb)(fb, Vb, wb) : null;
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6025-L6026` → after: `L6596-L6597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6596-L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6596-L6597) · [Before (L6025-L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6025-L6026)

```diff
-                 const cF = void 0 === kF ? "" : ` (${kF.message})`;
-                 return void FF.crash(SK.RENDER_RELOAD_SITE, new Error(`${(0,SK.renderReloadMessage)("webgpu",bF,IF)} and ${QF}${cF}`))
+                 const Lb = void 0 === wb ? "" : ` (${wb.message})`;
+                 return void bb.crash(NY.RENDER_RELOAD_SITE, new Error(`${(0,NY.renderReloadMessage)("webgpu",fb,Qb)} and ${Xb}${Lb}`))
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6029` → after: `L6600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6600) · [Before (L6029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6029)

```diff
-               "lost" === bF && (0, LA.u)();
+               "lost" === fb && (0, OH.x)();
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6031` → after: `L6602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6602) · [Before (L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6031)

```diff
-                 if (So.gaveUp(), !(0, Uc.p)()) {
+                 if (jm.gaveUp(), !(0, qL.q)()) {
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6033-L6034` → after: `L6604-L6605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6604-L6605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6604-L6605) · [Before (L6033-L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6033-L6034)

```diff
-                   const cF = void 0 === kF ? "" : ` (${kF.message})`;
-                   return void FF.crash(SK.RENDER_RELOAD_SITE, new SK.GraphicsLostError(`${(0,SK.renderReloadMessage)(YF,bF,IF)} and ${Uc.g}${cF}`))
+                   const Lb = void 0 === wb ? "" : ` (${wb.message})`;
+                   return void bb.crash(NY.RENDER_RELOAD_SITE, new NY.GraphicsLostError(`${(0,NY.renderReloadMessage)(Gb,fb,Qb)} and ${qL.e}${Lb}`))
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6036` → after: `L6607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6607) · [Before (L6036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6036)

```diff
-                 console.warn(`${Du} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
+                 console.warn(`${BS} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6045-L6046` → after: `L6616-L6617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6616-L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6616-L6617) · [Before (L6045-L6046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6045-L6046)

```diff
-               }), (0, LA.n)();
-               const zF = (0, GF.c)();
+               }), (0, OH.p)();
+               const Tb = (0, Fb.g)();
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6052` → after: `L6623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6623) · [Before (L6052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6052)

```diff
-               const VF = (0, GF.p)((() => {
+               const lb = (0, Fb.s)((() => {
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6062` → after: `L6633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6633) · [Before (L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6062)

```diff
-             FF.kind === XI.ab.SkyImages ? null === (cF = qi) || void 0 === cF || cF.onEvent(FF.payload) : FF.kind === XI.ab.EnvLighting && (Pi = 1 === FF.payload[0])
+             bb.kind === hQ.Q.SkyImages ? null === (Lb = ur) || void 0 === Lb || Lb.onEvent(bb.payload) : bb.kind === hQ.Q.EnvLighting && (cr = 1 === bb.payload[0])
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6084` → after: `L6655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6655) · [Before (L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6084)

```diff
-                   !1 !== cF || FF.isStopped ? !0 === cF && console.info(`${Du} terrain textures handed over again after the renderer lost them`) : console.warn(`${Du} the terrain textures couldn't be handed over again: the terrain draws blank`)
+                   !1 !== Lb || bb.isStopped ? !0 === Lb && console.info(`${BS} terrain textures handed over again after the renderer lost them`) : console.warn(`${BS} the terrain textures couldn't be handed over again: the terrain draws blank`)
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6107-L6108` → after: `L6678-L6679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6678-L6679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6678-L6679) · [Before (L6107-L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6107-L6108)

```diff
-         if (Fi = HF, null === (uF = pI.b.wasmNetReady) || void 0 === uF || uF.call(pI.b, (() => HF.isStopped ? 0 : HF.netKeptFrames)), null !== FF) {
-           HF.setAntiCheatProbes(Su(Tc.s, FF.checks)), FF.watchHeld(tu.CoreFrame, (() => HF.frame)), FF.watchHeld(tu.GlueFrame, (() => yF.frame));
+         if (Fr = tb, null === (Sb = PQ.d.wasmNetReady) || void 0 === Sb || Sb.call(PQ.d, (() => tb.isStopped ? 0 : tb.netKeptFrames)), null !== bb) {
+           tb.setAntiCheatProbes(KS(IL.w, bb.checks)), bb.watchHeld(MS.CoreFrame, (() => tb.frame)), bb.watchHeld(MS.GlueFrame, (() => Bb.frame));
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6112-L6114` → after: `L6683-L6685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6683-L6685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6683-L6685) · [Before (L6112-L6114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6112-L6114)

```diff
-             IF.mG(FF.mG());
-             const sF = (0, Zs.db)((() => {
-               IF.mG(FF.mG())
+             Qb.pF(bb.pF());
+             const Vb = (0, vV.ab)((() => {
+               Qb.pF(bb.pF())
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6116` → after: `L6687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6687) · [Before (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6116)

```diff
-             let AF = 6 * (0, Zs.U)() | 0;
+             let Hb = 6 * (0, vV.R)() | 0;
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6120` → after: `L6691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6691) · [Before (L6120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6120)

```diff
-             (0, Gu.h)(uF);
+             (0, sS.i)(Sb);
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6132` → after: `L6703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6703) · [Before (L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6132)

```diff
-                 IF.value(XI.i.ProbeUsedProp, FF.usedProp()), 0 !== KF && IF.setFlags(KF)
+                 Qb.value(hQ.j.ProbeUsedProp, bb.usedProp()), 0 !== Yb && Qb.setFlags(Yb)
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6135` → after: `L6706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6706) · [Before (L6135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6135)

```diff
-                 (0, Zs.fb)(sF), (0, Gu.e)(uF), (0, ru.f)(iF)
+                 (0, vV.bb)(Vb), (0, sS.f)(Sb), (0, NS.i)(rb)
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6141` → after: `L6712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6712) · [Before (L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6141)

```diff
-               KF = HF.rings.input.writeRecord(XI.vb.AntiCheat, FF, cF, IF, 0)
+               Yb = tb.rings.input.writeRecord(hQ.nb.AntiCheat, bb, Lb, Qb, 0)
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6146` → after: `L6717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6717) · [Before (L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6146)

```diff
-         Zu = (FF, cF, IF) => HF.rings.cmd.writeCmd(FF, cF, IF), ju = FF => HF.rings.cmd.growForCmd(FF), cb = !1, hr(), (0, nF.D)(HF, {
+         Yr = (bb, Lb, Qb) => tb.rings.cmd.writeCmd(bb, Lb, Qb), Vr = bb => tb.rings.cmd.growForCmd(bb), Af = !1, LF(), (0, yb.u)(tb, {
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6148` → after: `L6719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6719) · [Before (L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6148)

```diff
-           memory: Tc.s,
+           memory: IL.w,
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6173` → after: `L6744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6744) · [Before (L6173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6173)

```diff
-             return null !== (null !== (cF = null === (IF = mr()) || void 0 === IF ? void 0 : IF.modelUrl(FF)) && void 0 !== cF ? cF : null)
+             return null !== (null !== (Lb = null === (Qb = QF()) || void 0 === Qb ? void 0 : Qb.modelUrl(bb)) && void 0 !== Lb ? Lb : null)
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6181` → after: `L6752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6752) · [Before (L6181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6181)

```diff
-         }), (0, mF.H)({
+         }), (0, cb.G)({
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6192` → after: `L6763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6763) · [Before (L6192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6192)

```diff
-             (0, pc.e)()
+             (0, xL.d)()
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6198` → after: `L6769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6769) · [Before (L6198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6198)

```diff
-         }), Li = (0, mF.x)((() => {
+         }), hr = (0, cb.w)((() => {
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6200-L6201` → after: `L6771-L6772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6771-L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6771-L6772) · [Before (L6200-L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6200-L6201)

```diff
-           const cF = (0, nF.k)();
-           null === (FF = (0, nF.z)()) || void 0 === FF || FF.followCursorAim(!0 === (null === cF || void 0 === cF ? void 0 : cF.isSessionLive) ? cF : null)
+           const Lb = (0, yb.e)();
+           null === (bb = (0, yb.n)()) || void 0 === bb || bb.followCursorAim(!0 === (null === Lb || void 0 === Lb ? void 0 : Lb.isSessionLive) ? Lb : null)
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6207` → after: `L6778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6778) · [Before (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6207)

```diff
-         const UF = (0, YK.i)(),
+         const qb = (0, kY.m)(),
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6209-L6210` → after: `L6780-L6781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6780-L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6780-L6781) · [Before (L6209-L6210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6209-L6210)

```diff
-         Mi = UF.basis, (0, qK.i)((0, fK.e)(null === hF ? null : (0, QK.q)(hF), (0, fK.k)())), fi = hF;
-         const ZF = (0, yc.d)();
+         Er = qb.basis, (0, IY.g)((0, gY.e)(null === ub ? null : (0, TY.k)(ub), (0, gY.j)())), Ir = ub;
+         const Wb = (0, BL.c)();
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6214-L6215` → after: `L6785-L6786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6785-L6786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6785-L6786) · [Before (L6214-L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6214-L6215)

```diff
-         const EF = new AA.e(ZF, (() => yF.CJ()), (FF => {
-           HF.crash(vI.p, FF)
+         const nb = new XH.c(Wb, (() => Bb.ki()), (bb => {
+           tb.crash(LY.s, bb)
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6217` → after: `L6788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6788) · [Before (L6217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6217)

```diff
-         ti = EF, Ri = EF, (0, eK.l)(XG), null !== hF && EF.setCeiling(Math.min((0, AA.n)(hF), jF, (0, YK.k)()));
+         or = nb, jr = nb, (0, eY.j)(nF), null !== ub && nb.setCeiling(Math.min((0, XH.q)(ub), Db, (0, kY.p)()));
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6221` → after: `L6792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6792) · [Before (L6221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6221)

```diff
-             return null !== cF && (null === fi || cF < fi) && (fi = cF, (0, qK.i)((0, fK.e)((0, QK.q)(cF), (0, fK.k)()))), cF
+             return null !== Lb && (null === Ir || Lb < Ir) && (Ir = Lb, (0, IY.g)((0, gY.e)((0, TY.k)(Lb), (0, gY.j)()))), Lb
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6223` → after: `L6794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6794) · [Before (L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6223)

```diff
-             1 === cF ? (0, SK.reportMemoryShed)(FF, IF, Ai) : console.warn(`${Du} wasm memory: shed again (${FF}): shed ${cF}`, IF.wasmMemoryShed)
+             1 === Lb ? (0, NY.reportMemoryShed)(bb, Qb, kr) : console.warn(`${BS} wasm memory: shed again (${bb}): shed ${Lb}`, Qb.wasmMemoryShed)
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6225-L6227` → after: `L6796-L6798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6796-L6798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6796-L6798) · [Before (L6225-L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6225-L6227)

```diff
-           const FF = (0, gI.P)(XF);
-           EF.setFootprint(new jA.d(wF, {
-             storedChunks: () => yF.iuF(),
+           const bb = (0, dQ.Y)(Ob);
+           nb.setFootprint(new YS.c(Zb, {
+             storedChunks: () => Bb.krb(),
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6230` → after: `L6801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6801) · [Before (L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6230)

```diff
-               return null !== (cF = null === FF || void 0 === FF ? void 0 : FF.buF()) && void 0 !== cF ? cF : 0
+               return null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.irb()) && void 0 !== Lb ? Lb : 0
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6233-L6234` → after: `L6804-L6805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6804-L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6804-L6805) · [Before (L6233-L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6233-L6234)

```diff
-             jsHeapFloorBytes: (0, jA.j)((0, CK.e)())
-           })), (0, xK.m)("wasm", EF, (() => {
+             jsHeapFloorBytes: (0, YS.k)((0, MY.c)())
+           })), (0, oY.f)("wasm", nb, (() => {
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6241-L6243` → after: `L6812-L6814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6812-L6814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6812-L6814) · [Before (L6241-L6243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6241-L6243)

```diff
-         const [gF, WF] = (0, RK.i)();
-         co = (0, fK.l)((FF => {
-           const cF = (0, fK.s)(FF, (0, fK.k)());
+         const [vb, Rb] = (0, zY.g)();
+         Gm = (0, gY.n)((bb => {
+           const Lb = (0, gY.q)(bb, (0, gY.j)());
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6248-L6251` → after: `L6819-L6822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6819-L6822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6819-L6822) · [Before (L6248-L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6248-L6251)

```diff
-         }), HF.setAmbientOcclusion(!0 !== GI.g.getItem("disableAmbientOcclusion")), HF.setPoseLod(!0 !== GI.g.getItem(Pc.Y)), HF.setDebugLog(XI.R.Look, !0), HF.setDebugLog(XI.R.CameraSet, !0), (0, wA.startLookDebug)("wasm", {
-           look: () => HF.takeDebugLog(XI.R.Look),
-           cameraSets: () => HF.takeDebugLog(XI.R.CameraSet)
-         }), (0, NK.o)("remesh") && (HF.setDebugLog(XI.R.Remesh, !0), vF = () => HF.takeDebugLog(XI.R.Remesh), Fu = new vA((0, EA.p)(), vF));
+         }), tb.setAmbientOcclusion(!0 !== XQ.j.getItem("disableAmbientOcclusion")), tb.setPoseLod(!0 !== XQ.j.getItem(jL.S)), tb.setDebugLog(hQ.H.Look, !0), tb.setDebugLog(hQ.H.CameraSet, !0), (0, HS.startLookDebug)("wasm", {
+           look: () => tb.takeDebugLog(hQ.H.Look),
+           cameraSets: () => tb.takeDebugLog(hQ.H.CameraSet)
+         }), (0, vY.p)("remesh") && (tb.setDebugLog(hQ.H.Remesh, !0), db = () => tb.takeDebugLog(hQ.H.Remesh), AS = new mS((0, SS.n)(), db));
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6255-L6257` → after: `L6826-L6828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6826-L6828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6826-L6828) · [Before (L6255-L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6255-L6257)

```diff
-             AF = FF => GI.g.getItem(FF);
-           sF.sync(AF, cF), (0, iI.W)();
-           const uF = (0, bF.o)("customBindingsChanged", (() => {
+             Hb = bb => XQ.j.getItem(bb);
+           Vb.sync(Hb, Lb), (0, mQ.Q)();
+           const Sb = (0, fb.j)("customBindingsChanged", (() => {
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6260` → after: `L6831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6831) · [Before (L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6260)

```diff
-           (0, yK.t)(cF);
+           (0, CY.l)(Lb);
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6262` → after: `L6833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6833) · [Before (L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6262)

```diff
-             oF = (0, mF.x)((() => {
+             mb = (0, cb.w)((() => {
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6264` → after: `L6835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6835) · [Before (L6264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6264)

```diff
-               iF.size > 0 && Ps() && !0 === (null === (FF = (0, nF.k)()) || void 0 === FF ? void 0 : FF.localPlayerAlive()) && bF.k.YG("usedKeyboard")
+               rb.size > 0 && hV() && !0 === (null === (bb = (0, yb.e)()) || void 0 === bb ? void 0 : bb.localPlayerAlive()) && fb.i.YF("usedKeyboard")
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6266` → after: `L6837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6837) · [Before (L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6266)

```diff
-             rF = Vs.d.heldSizer((() => (0, fI.o)(FF))),
+             Ab = PV.b.heldSizer((() => (0, gQ.m)(bb))),
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6268` → after: `L6839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6839) · [Before (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6268)

```diff
-               prevents: FF => sF.prevents(FF) && !(0, lK.v)(),
+               prevents: bb => Vb.prevents(bb) && !(0, qY.w)(),
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6270` → after: `L6841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6841) · [Before (L6270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6270)

```diff
-                 sF.moves(FF) && (iF.add(FF), Ps() ? bF.k.YG("usedKeyboard") : XK.l && (0, kc.h)(kc.c.get("gameState")) && !(0, lK.o)() && bF.k.YG(YF.E))
+                 Vb.moves(bb) && (rb.add(bb), hV() ? fb.i.YF("usedKeyboard") : tY.i && (0, wL.f)(wL.c.get("gameState")) && !(0, qY.p)() && fb.i.YF(Gb.W))
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6279` → after: `L6850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6850) · [Before (L6279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6279)

```diff
-                 as.g.measure(FF.getBoundingClientRect()), (0, ts.o)()
+                 OV.g.measure(bb.getBoundingClientRect()), (0, gV.m)()
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6283-L6284` → after: `L6854-L6855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6854-L6855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6854-L6855) · [Before (L6283-L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6283-L6284)

```diff
-                 const IF = (0, fI.s)(FF, cF),
-                   KF = Vs.d.onRelease(cF),
+                 const Qb = (0, gQ.p)(bb, Lb),
+                   Yb = PV.b.onRelease(Lb),
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6292` → after: `L6863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6863) · [Before (L6292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6292)

```diff
-                 as.g.measure(FF.getBoundingClientRect())
+                 OV.g.measure(bb.getBoundingClientRect())
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6302` → after: `L6873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6873) · [Before (L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6302)

```diff
-             kF = (0, AK.d)(cF);
+             wb = (0, rY.b)(Lb);
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6304` → after: `L6875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6875) · [Before (L6304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6304)

```diff
-             uF(), oF(), (0, yK.t)(null), kF(), GF()
+             Sb(), mb(), (0, CY.l)(null), wb(), Fb()
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6309` → after: `L6880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6880) · [Before (L6309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6309)

```diff
-           })), !Wi && (0, ls.f)(FF, sF) && (0, ls.d)((() => {
+           })), !rf && (0, cV.c)(bb, Vb) && (0, cV.b)((() => {
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6320-L6321` → after: `L6891-L6892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6891-L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6891-L6892) · [Before (L6320-L6321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6320-L6321)

```diff
-         (0, Tc.U)((() => {
-           "call" === (0, Tc.p)() && HF.crash(vI.y, (0, Tc.n)())
+         (0, IL.Y)((() => {
+           "call" === (0, IL.p)() && tb.crash(LY.x, (0, IL.n)())
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6323` → after: `L6894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6894) · [Before (L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6323)

```diff
-         const Ic = (0, vI.T)(HF.rings.worker, (() => {
+         const QL = (0, LY.V)(tb.rings.worker, (() => {
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6333` → after: `L6904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6904) · [Before (L6333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6333)

```diff
-             module: (0, Tc.w)(),
+             module: (0, IL.z)(),
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6335` → after: `L6906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6906) · [Before (L6335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6335)

```diff
-               const cF = (0, nF.z)();
+               const Lb = (0, yb.n)();
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6354` → after: `L6925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6925) · [Before (L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6354)

```diff
-                 if (!KF || cF) return void IF.MG(KF);
+                 if (!Yb || Lb) return void Qb.FF(Yb);
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6356` → after: `L6927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6927) · [Before (L6356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6356)

```diff
-                   IF.MG(!0)
+                   Qb.FF(!0)
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6365-L6366` → after: `L6936-L6937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6936-L6937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6936-L6937) · [Before (L6365-L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6365-L6366)

```diff
-                   site: vI.J,
-                   error: new Error(`a world-gen worker's load failed (${FF}): ${AF}`),
+                   site: LY.K,
+                   error: new Error(`a world-gen worker's load failed (${bb}): ${Hb}`),
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6379` → after: `L6950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6950) · [Before (L6379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6379)

```diff
-                 MG: cF => {
+                 FF: Lb => {
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6381-L6382` → after: `L6952-L6953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6952-L6953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6952-L6953) · [Before (L6381-L6382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6381-L6382)

```diff
-                     build: (0, hs.f)(),
-                     ageMs: (0, MK.x)()
+                     build: (0, UV.g)(),
+                     ageMs: (0, JY.w)()
```
