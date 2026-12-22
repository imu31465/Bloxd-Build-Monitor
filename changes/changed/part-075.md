# Changed — Bundle Modifications Report (Part 075 / 092)

- **Updated at**: `2026-12-23T00:28 JST`
- **Part**: `75 / 92` (**392** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 074](part-074.md) · [Part 076 →](part-076.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (158 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d)

#### 103. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2312` → after: `L2139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2139) · [Before (L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2312)

```diff
-         if (this.stopped || null === OE || OE.atMs <= (null !== (EE = null === (mE = this.manifest.contents.still) || void 0 === mE ? void 0 : mE.atMs) && void 0 !== EE ? EE : -1 / 0)) return;
+         if (this.stopped || null === hk || hk.atMs <= (null !== (kk = null === (mk = this.manifest.contents.still) || void 0 === mk ? void 0 : mk.atMs) && void 0 !== kk ? kk : -1 / 0)) return;
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2315` → after: `L2142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2142) · [Before (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2315)

```diff
-         const lE = null !== (uE = null === pE || void 0 === pE ? void 0 : pE.sequence) && void 0 !== uE ? uE : this.nextSequence,
+         const xk = null !== (Qk = null === ck || void 0 === ck ? void 0 : ck.sequence) && void 0 !== Qk ? Qk : this.nextSequence,
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2327` → after: `L2154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2154) · [Before (L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2327)

```diff
-         }, mE, tm, this.keepalive)) && void 0 !== XE ? XE : null;
+         }, mk, kG, this.keepalive)) && void 0 !== Gk ? Gk : null;
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2332` → after: `L2159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2159) · [Before (L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2332)

```diff
-         } = (0, dm.j)(EE, mE, tm);
+         } = (0, rm.h)(kk, mk, kG);
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2346-L2351` → after: `L2173-L2178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2173-L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2173-L2178) · [Before (L2346-L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2346-L2351)

```diff
-     var mX = XE(7300),
-       XX = XE(42403),
-       uX = XE(42411),
-       OX = XE(42430),
-       pX = XE(9628),
-       lX = XE(9635);
+     var GG = Gk(7254),
+       QG = Gk(42847),
+       hG = Gk(42850),
+       cG = Gk(42862),
+       xG = Gk(9653),
+       HG = Gk(9655);
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2358` → after: `L2185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2185) · [Before (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2358)

```diff
-         this.writer = new pX.e((0, SE.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
+         this.writer = new xG.d((0, vk.e)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2361-L2363` → after: `L2188-L2190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2188-L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2188-L2190) · [Before (L2361-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2361-L2363)

```diff
-         null !== EE && (this.setActionBits(EE.getActionBits(), (0, SE.b)()), this.setPointerLocked(EE.isPointerLocked(), (0, SE.b)()), this.unsubscribers.push(EE.onKey(((EE, mE, uE, OE, pE, lE) => {
-           const UE = (0, lX.c)(EE);
-           pE || !XE ? this.writer.writeKey(UX(lE), UE, mE, uE, OE) : 0 !== UE && null === (0, lX.f)(EE) && this.writer.writeKey(UX(lE), 0, mE, uE, OE)
+         null !== kk && (this.setActionBits(kk.getActionBits(), (0, vk.e)()), this.setPointerLocked(kk.isPointerLocked(), (0, vk.e)()), this.unsubscribers.push(kk.onKey(((kk, mk, Qk, hk, ck, xk) => {
+           const Hk = (0, HG.h)(kk);
+           ck || !Gk ? this.writer.writeKey(JG(xk), Hk, mk, Qk, hk) : 0 !== Hk && null === (0, HG.k)(kk) && this.writer.writeKey(JG(xk), 0, mk, Qk, hk)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2368-L2370` → after: `L2195-L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2195-L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2195-L2197) · [Before (L2368-L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2368-L2370)

```diff
-         })))), this.unsubscribers.push((0, Am.W)((() => {
-           const EE = (0, Am.i)();
-           this.writer.writeFrame((0, SE.b)() - EE, EE), this.framesSinceFpsSample++, mE()
+         })))), this.unsubscribers.push((0, gm.S)((() => {
+           const kk = (0, gm.h)();
+           this.writer.writeFrame((0, vk.e)() - kk, kk), this.framesSinceFpsSample++, mk()
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2374` → after: `L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2201) · [Before (L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2374)

```diff
-         this.writer.writeState((0, SE.b)(), {
+         this.writer.writeState((0, vk.e)(), {
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2387` → after: `L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2214) · [Before (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2387)

```diff
-         this.writer.writeEvent((0, SE.b)(), EE)
+         this.writer.writeEvent((0, vk.e)(), kk)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2403` → after: `L2230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2230) · [Before (L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2403)

```diff
-           mE = (0, SE.b)(),
+           mk = (0, vk.e)(),
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2422` → after: `L2249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2249) · [Before (L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2422)

```diff
-     var qX = XE(42438);
+     var ZG = Gk(42871);
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2427-L2429` → after: `L2254-L2256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2254-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2254-L2256) · [Before (L2427-L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2427-L2429)

```diff
-         const uE = mE.dryRun ? null : null !== (XE = EE.partJoiner) && void 0 !== XE ? XE : null,
-           OE = null === uE ? null : (0, aE.i)(Xm(uE)),
-           lE = mE.dryRun ? new dm.e : new dm.g((0, sE.c)().segmentUploadUrl, {
+         const Qk = mk.dryRun ? null : null !== (Gk = kk.partJoiner) && void 0 !== Gk ? Gk : null,
+           hk = null === Qk ? null : (0, sk.h)(Qm(Qk)),
+           xk = mk.dryRun ? new rm.c : new rm.g((0, uk.c)().segmentUploadUrl, {
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2438-L2441` → after: `L2265-L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2265-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2265-L2268) · [Before (L2438-L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2438-L2441)

```diff
-               maxFps: null !== (mE = YE("replayMaxFps")) && void 0 !== mE ? mE : lE.maxFps,
-               maxMacroblocks: null !== (XE = YE("replayMaxMacroblocks")) && void 0 !== XE ? XE : lE.maxMacroblocks,
-               captureBudgetMsPerSecond: null !== (uE = YE("replayCaptureBudgetMs")) && void 0 !== uE ? uE : lE.captureBudgetMsPerSecond,
-               captureFrameCostFloorMs: null !== (OE = YE("replayCaptureCostFloorMs")) && void 0 !== OE ? OE : lE.captureFrameCostFloorMs,
+               maxFps: null !== (mk = Ak("replayMaxFps")) && void 0 !== mk ? mk : xk.maxFps,
+               maxMacroblocks: null !== (Gk = Ak("replayMaxMacroblocks")) && void 0 !== Gk ? Gk : xk.maxMacroblocks,
+               captureBudgetMsPerSecond: null !== (Qk = Ak("replayCaptureBudgetMs")) && void 0 !== Qk ? Qk : xk.captureBudgetMsPerSecond,
+               captureFrameCostFloorMs: null !== (hk = Ak("replayCaptureCostFloorMs")) && void 0 !== hk ? hk : xk.captureFrameCostFloorMs,
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2455-L2456` → after: `L2282-L2283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2282-L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2282-L2283) · [Before (L2455-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2455-L2456)

```diff
-         const IE = (0, Nm.e)(UE);
-         this.videoConfig = UE && (0, Nm.k)(UE), (0, xm.f)((0, Nm.n)(IE) ? "video" : "dom_only", EE), this.manifest = new WE(EE.recordingId, EE.uploadToken, !mE.dryRun, {
+         const jk = (0, tm.d)(Hk);
+         this.videoConfig = Hk && (0, tm.k)(Hk), (0, bm.m)((0, tm.q)(jk) ? "video" : "dom_only", kk), this.manifest = new Ok(kk.recordingId, kk.uploadToken, !mk.dryRun, {
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2469` → after: `L2296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2296) · [Before (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2469)

```diff
-             if ("videoSegments" === mE) null === (uE = this.video.uploads) || void 0 === uE || uE.listed(XE.sequence, null !== (OE = XE.parts) && void 0 !== OE ? OE : null);
+             if ("videoSegments" === mk) null === (Qk = this.video.uploads) || void 0 === Qk || Qk.listed(Gk.sequence, null !== (hk = Gk.parts) && void 0 !== hk ? hk : null);
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2478` → after: `L2305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2305) · [Before (L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2478)

```diff
-         }), !mE.dryRun && OX.d.supported && (this.journal = new pm(new OX.d, EE, this.manifest.contents, (0, sE.c)())), this.debug = function() {
+         }), !mk.dryRun && cG.b.supported && (this.journal = new xm(new cG.b, kk, this.manifest.contents, (0, uk.c)())), this.debug = function() {
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2498` → after: `L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2325) · [Before (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2498)

```diff
-             this.debug.uploadedBytesByKind[EE.kind] = (null !== (XE = this.debug.uploadedBytesByKind[EE.kind]) && void 0 !== XE ? XE : 0) + EE.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(EE.meta, mE, EE.bytes), this.pageExi … [truncated]
+             this.debug.uploadedBytesByKind[kk.kind] = (null !== (Gk = this.debug.uploadedBytesByKind[kk.kind]) && void 0 !== Gk ? Gk : 0) + kk.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(kk.meta, mk, kk.bytes), this.pageExi … [truncated]
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2502` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2329) · [Before (L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2502)

```diff
-             if (console.warn(`Session replay dropped a ${EE.kind} segment: ${mE}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === EE.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (uE = this.video.uplo … [truncated]
+             if (console.warn(`Session replay dropped a ${kk.kind} segment: ${mk}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === kk.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (Qk = this.video.uplo … [truncated]
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2513` → after: `L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2340) · [Before (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2513)

```diff
-             this.stop(`uploads refused: ${EE}`)
+             this.stop(`uploads refused: ${kk}`)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2549` → after: `L2376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2376) · [Before (L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2549)

```diff
-             logStats: !0 === vE.f.getItem("replayLogStats")
+             logStats: !0 === Wk.j.getItem("replayLogStats")
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2557` → after: `L2384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2384) · [Before (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2557)

```diff
-           const mE = null !== (EE = (0, nE.i)() ? GE.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== EE ? EE : vE.f.getItem("replayPostHogHost");
+           const mk = null !== (kk = (0, Vk.h)() ? Nk.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== kk ? kk : Wk.j.getItem("replayPostHogHost");
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2563` → after: `L2390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2390) · [Before (L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2563)

```diff
-         if (this.ownFpsMonitor = null === cE ? new qX.e({
+         if (this.ownFpsMonitor = null === Mk ? new ZG.b({
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2570` → after: `L2397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2397) · [Before (L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2570)

```diff
-           }) : null, DE.n.subscribe("sessionReplayLowFps", (EE => {
+           }) : null, Jk.l.subscribe("sessionReplayLowFps", (kk => {
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2575` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2402) · [Before (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2575)

```diff
-           })), DE.n.subscribe("sessionReplayStayProgress", (EE => {
+           })), Jk.l.subscribe("sessionReplayStayProgress", (kk => {
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2577` → after: `L2404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2404) · [Before (L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2577)

```diff
-           })), DE.n.subscribe("sessionReplayGameQuit", (EE => {
+           })), Jk.l.subscribe("sessionReplayGameQuit", (kk => {
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2583` → after: `L2410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2410) · [Before (L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2583)

```diff
-           })), null !== mE.currentGame && (this.listStay(mE.currentGame), DE.n.DI("sessionReplayStayOpened", mE.currentGame.gameNameWithVariation)), this.start(EE.expiresAtMs), this.dom = null, null !== cE) {
+           })), null !== mk.currentGame && (this.listStay(mk.currentGame), Jk.l.Ij("sessionReplayStayOpened", mk.currentGame.gameNameWithVariation)), this.start(kk.expiresAtMs), this.dom = null, null !== Mk) {
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2588` → after: `L2415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2415) · [Before (L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2588)

```diff
-           this.dom = XE, (0, Fm.c)({
+           this.dom = Gk, (0, Bm.e)({
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2602` → after: `L2429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2429) · [Before (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2602)

```diff
-         return null !== (EE = null === (mE = this.videoConfig) || void 0 === mE ? void 0 : mE.manifestIntervalMs) && void 0 !== EE ? EE : 3e4
+         return null !== (kk = null === (mk = this.videoConfig) || void 0 === mk ? void 0 : mk.manifestIntervalMs) && void 0 !== kk ? kk : 3e4
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2612` → after: `L2439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2439) · [Before (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2612)

```diff
-         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === mE ? XE : {
+         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === mk ? Gk : {
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2620` → after: `L2447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2447) · [Before (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2620)

```diff
-         }), this.flushTelemetry(), this.listStay(EE), DE.n.DI("sessionReplayStayOpened", EE.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
+         }), this.flushTelemetry(), this.listStay(kk), Jk.l.Ij("sessionReplayStayOpened", kk.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2642` → after: `L2469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2469) · [Before (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2642)

```diff
-         }), Math.max(0, EE - Date.now() - 6e4))), this.pageExit.listen(mE), this.telemetry.attach((0, uX.c)(), (() => {
+         }), Math.max(0, kk - Date.now() - 6e4))), this.pageExit.listen(mk), this.telemetry.attach((0, hG.b)(), (() => {
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2645` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2472) · [Before (L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2645)

```diff
-         }), (0, lE.x)(this.recording));
+         }), (0, xk.t)(this.recording));
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2647` → after: `L2474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2474) · [Before (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2647)

```diff
-           (0, XX.b)(EE) && this.manifest.flagCurrentGame("hadError")
+           (0, QG.d)(kk) && this.manifest.flagCurrentGame("hadError")
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2651` → after: `L2478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2478) · [Before (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2651)

```diff
-         (0, Nm.i)((() => {
+         (0, tm.h)((() => {
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2658` → after: `L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2485) · [Before (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2658)

```diff
-           console.warn(`Session replay stopped recording: ${EE}`), this.debug.stoppedReason = EE, this.lifetime.abort();
+           console.warn(`Session replay stopped recording: ${kk}`), this.debug.stoppedReason = kk, this.lifetime.abort();
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2660` → after: `L2487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2487) · [Before (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2660)

```diff
-           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, Fm.s)(), this.telemetry.stop(), this.flushTelemetry(), null === (mE = this.dom) || void 0 === mE || mE.cut(), null === (XE = this.dom) || void 0 === XE || XE.close(), this.video.endVideo(), this … [truncated]
+           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, Bm.q)(), this.telemetry.stop(), this.flushTelemetry(), null === (mk = this.dom) || void 0 === mk || mk.cut(), null === (Gk = this.dom) || void 0 === Gk || Gk.close(), this.video.endVideo(), this … [truncated]
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2671` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2498) · [Before (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2671)

```diff
-           canvas: null !== (EE = XE.backing) && void 0 !== EE ? EE : XE.canvas,
+           canvas: null !== (kk = Gk.backing) && void 0 !== kk ? kk : Gk.canvas,
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2734` → after: `L2561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2561) · [Before (L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2734)

```diff
-   38584: (EE, mE, XE) => {
+   38928: (kk, mk, Gk) => {
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2739-L2740` → after: `L2564-L2567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2564-L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2564-L2567) · [Before (L2739-L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2739-L2740)

```diff
-       f: () => pE,
-       h: () => lE
+       g: () => hk,
+       h: () => Hk,
+       i: () => ck,
+       l: () => xk
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2748` → after: `L2575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2575) · [Before (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2748)

```diff
-   38576: (EE, mE, XE) => {
+   38919: (kk, mk, Gk) => {
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2750` → after: `L2577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2577) · [Before (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2750)

```diff
-       e: () => pE,
+       d: () => ck,
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2754-L2757` → after: `L2584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2584) · [Before (L2754-L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2754-L2757)

```diff
-       n: () => lE,
-       q: () => CE,
-       u: () => qE,
-       y: () => IE
+       m: () => jk
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2759` → after: `L2586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2586) · [Before (L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2759)

```diff
-     var uE = XE(38584);
+     var Qk = Gk(38928);
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2764` → after: `L2591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2591) · [Before (L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2764)

```diff
-       DE = uE.b,
+       Jk = Qk.e,
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2772` → after: `L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2599) · [Before (L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2772)

```diff
-   9628: (EE, mE, XE) => {
+   9653: (kk, mk, Gk) => {
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2774-L2775` → after: `L2601-L2602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2601-L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2601-L2602) · [Before (L2774-L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2774-L2775)

```diff
-       e: () => zE,
-       f: () => QE
+       d: () => Ik,
+       h: () => Tk
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2777` → after: `L2604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2604) · [Before (L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2777)

```diff
-     var uE = XE(9635);
+     var Qk = Gk(9655);
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2823` → after: `L2650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2650) · [Before (L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2823)

```diff
-         XE.setUint8(uE, qE), XE.setUint32(uE + 1, this.timeUnits(EE), !0), XE.setUint16(uE + 5, jE(mE.backingWidth), !0), XE.setUint16(uE + 7, jE(mE.backingHeight), !0), XE.setUint16(uE + 9, jE(mE.cssWidth), !0), XE.setUint16(uE + 11, jE(mE.cssHeight), !0), XE.setUint16(uE + 13,  … [truncated]
+         Gk.setUint8(Qk, dk), Gk.setUint32(Qk + 1, this.timeUnits(kk), !0), Gk.setUint16(Qk + 5, ik(mk.backingWidth), !0), Gk.setUint16(Qk + 7, ik(mk.backingHeight), !0), Gk.setUint16(Qk + 9, ik(mk.cssWidth), !0), Gk.setUint16(Qk + 11, ik(mk.cssHeight), !0), Gk.setUint16(Qk + 13,  … [truncated]
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2838` → after: `L2665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2665) · [Before (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2838)

```diff
-         this.view.setUint8(pE, cE), this.view.setUint32(pE + 1, this.timeUnits(EE), !0), this.view.setUint8(pE + 5, mE), this.view.setUint8(pE + 6, (XE ? oE : 0) | (uE ? JE : 0) | (OE ? TE : 0)), this.length += PE
+         this.view.setUint8(ck, Mk), this.view.setUint32(ck + 1, this.timeUnits(kk), !0), this.view.setUint8(ck + 5, mk), this.view.setUint8(ck + 6, (Gk ? lk : 0) | (Qk ? pk : 0) | (hk ? qk : 0)), this.length += gk
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2860` → after: `L2687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2687) · [Before (L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2860)

```diff
-       if (XE < lE || XE > pE || mE.getUint32(0, !0) !== OE) throw new Error(`Not a version ${lE}-${pE} replay telemetry chunk`);
+       if (Gk < xk || Gk > ck || mk.getUint32(0, !0) !== hk) throw new Error(`Not a version ${xk}-${ck} replay telemetry chunk`);
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2890` → after: `L2717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2717) · [Before (L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2890)

```diff
-             renderer: null !== (iE = HE[mE.getUint8(SE + 15)]) && void 0 !== iE ? iE : "unknown",
+             renderer: null !== (Sk = Pk[mk.getUint8(vk + 15)]) && void 0 !== Sk ? Sk : "unknown",
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2899` → after: `L2726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2726) · [Before (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2899)

```diff
-             event: null !== (sE = hE[mE.getUint8(SE + 5)]) && void 0 !== sE ? sE : "none"
+             event: null !== (uk = Lk[mk.getUint8(vk + 5)]) && void 0 !== uk ? uk : "none"
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2906` → after: `L2733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2733) · [Before (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2906)

```diff
-           if (EE !== cE || !zE.inputRecorded) throw new Error(`Unknown replay telemetry record type ${EE} at byte ${SE}`);
+           if (kk !== Mk || !Ik.inputRecorded) throw new Error(`Unknown replay telemetry record type ${kk} at byte ${vk}`);
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2912` → after: `L2739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2739) · [Before (L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2912)

```diff
-               code: null !== (RE = uE.b[mE.getUint8(SE + 5)]) && void 0 !== RE ? RE : uE.b[0],
+               code: null !== (Dk = Qk.e[mk.getUint8(vk + 5)]) && void 0 !== Dk ? Dk : Qk.e[0],
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2923` → after: `L2750-L2923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2750-L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2750-L2923) · [Before (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2923)

```diff
-   41081: EE => {
+   42779: (kk, mk, Gk) => {
+     function Qk() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
+ 
+     function hk(kk) {
+       return kk instanceof Uint8Array && (!Qk() || !Buffer.isBuffer(kk))
+     }
+ 
+     function ck(kk) {
+       return kk instanceof ArrayBuffer
+     }
+ 
+     function xk(kk) {
+       return !!Qk() && Buffer.isBuffer(kk)
+     }
+ ... (158 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4)

```diff
-   42460: (EE, mE, XE) => {
+   42894: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L8-L13` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13)

```diff
-     var uE = XE(42362),
-       OE = XE(51),
-       pE = XE(42346),
-       lE = XE(42331),
-       UE = XE(42357),
-       DE = XE(1562);
+     var Qk = Gk(42811),
+       hk = Gk(39),
+       ck = Gk(42794),
+       xk = Gk(42774),
+       Hk = Gk(42804),
+       Jk = Gk(1450);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L20-L21)

```diff
-         OE = (0, DE.y)(qE),
-         pE = void 0 === XE ? OE : (0, DE.q)([XE, OE]);
+         hk = (0, Jk.A)(dk),
+         ck = void 0 === Gk ? hk : (0, Jk.q)([Gk, hk]);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38)

```diff
-         if (!mE.ok) throw new Error(`HTTP ${mE.status}`);
+         if (!mk.ok) throw new Error(`HTTP ${mk.status}`);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43)

```diff
-         return console.warn(`Session replay couldn't ask the part joiner about video segment ${mE}; uploading it from the journal.`, UE), null
+         return console.warn(`Session replay couldn't ask the part joiner about video segment ${mk}; uploading it from the journal.`, Hk), null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L46-L50` → after: `L46-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L46-L50) · [Before (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L46-L50)

```diff
-     var IE = XE(42383),
-       cE = XE(42430),
-       LE = XE(7302),
-       ME = XE(42452);
-     var eE = XE(42391);
+     var jk = Gk(42825),
+       Mk = Gk(42862),
+       nk = Gk(7258),
+       ek = Gk(42887);
+     var Xk = Gk(42827);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L62)

```diff
-         return console.warn(`Session replay couldn't mux late ${uE} segment ${OE}; skipping it.`, UE), "refused"
+         return console.warn(`Session replay couldn't mux late ${Qk} segment ${hk}; skipping it.`, Hk), "refused"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L74)

```diff
-         return "rejected" in UE ? (console.warn(`Session replay late ${uE} segment ${OE} refused: ${UE.reason}`), UE.retryable ? "retryLater" : "refused") : (await XE.put(UE.uploadUrl, lE, pE, UE.ifNoneMatch), "uploaded")
+         return "rejected" in Hk ? (console.warn(`Session replay late ${Qk} segment ${hk} refused: ${Hk.reason}`), Hk.retryable ? "retryLater" : "refused") : (await Gk.put(Hk.uploadUrl, xk, ck, Hk.ifNoneMatch), "uploaded")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L76)

```diff
-         return console.warn(`Session replay late ${uE} segment ${OE} upload failed; trying again later.`, UE), "retryLater"
+         return console.warn(`Session replay late ${Qk} segment ${hk} upload failed; trying again later.`, Hk), "retryLater"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L82)

```diff
-         pE = (null !== (uE = XE.domSegments) && void 0 !== uE ? uE : []).filter((EE => EE.endMs <= OE));
+         ck = (null !== (Qk = Gk.domSegments) && void 0 !== Qk ? Qk : []).filter((kk => kk.endMs <= hk));
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L95-L99` → after: `L95-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L95-L99) · [Before (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L95-L99)

```diff
-     var oE = XE(42467),
-       JE = XE(42482),
-       TE = XE(42544),
-       yE = XE(42575),
-       bE = XE(42558);
+     var lk = Gk(42896),
+       pk = Gk(42912),
+       qk = Gk(42971),
+       Ck = Gk(43001),
+       Rk = Gk(42984);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L117-L118` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L117-L118) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L117-L118)

```diff
-           target: new TE.e
-         }), this.source = new yE.i(EE), this.output.addVideoTrack(this.source), this.pending = this.output.start()
+           target: new qk.f
+         }), this.source = new Ck.g(kk), this.output.addVideoTrack(this.source), this.pending = this.output.start()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L128)

```diff
-         const OE = new bE.e(EE, mE, (XE - this.firstTimestampUs) / 1e6, this.frameDurationS),
+         const hk = new Rk.d(kk, mk, (Gk - this.firstTimestampUs) / 1e6, this.frameDurationS),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L142)

```diff
-           endUs: null !== (EE = this.addingTimestampUs) && void 0 !== EE ? EE : this.lastTimestampUs + 1e6 * this.frameDurationS
+           endUs: null !== (kk = this.addingTimestampUs) && void 0 !== kk ? kk : this.lastTimestampUs + 1e6 * this.frameDurationS
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L153)

```diff
-     XE(42353);
+     Gk(42802);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L194)

```diff
-       return void 0 !== OE && (null === XE || OE.partsLanded > XE.partsLanded) ? OE : XE
+       return void 0 !== hk && (null === Gk || hk.partsLanded > Gk.partsLanded) ? hk : Gk
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L235)

```diff
-                 console.warn(`Session replay's part joiner didn't answer about video segment ${qE} in time; uploading it from the journal.`, UE), mE = null
+                 console.warn(`Session replay's part joiner didn't answer about video segment ${dk} in time; uploading it from the journal.`, Hk), mk = null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L244)

```diff
-         return console.warn(`Session replay couldn't read what an earlier page load left of ${mE.recordingId}; trying again later.`, yE), {
+         return console.warn(`Session replay couldn't read what an earlier page load left of ${mk.recordingId}; trying again later.`, Ck), {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L264)

```diff
-             return null === XE ? EE : Math.max(EE, XE + 1)
+             return null === Gk ? kk : Math.max(kk, Gk + 1)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L287) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L287)

```diff
-                 ME = null !== (pE = null !== (lE = null === cE || void 0 === cE ? void 0 : cE.completeUntilUs) && void 0 !== lE ? lE : null === IE || void 0 === IE ? void 0 : IE.completeUntilUs) && void 0 !== pE ? pE : null,
+                 ek = null !== (ck = null !== (xk = null === Mk || void 0 === Mk ? void 0 : Mk.completeUntilUs) && void 0 !== xk ? xk : null === jk || void 0 === jk ? void 0 : jk.completeUntilUs) && void 0 !== ck ? ck : null,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L296)

```diff
-                 }(null === ME ? CE : CE.filter((EE => EE.timestampUs >= ME))),
+                 }(null === ek ? Zk : Zk.filter((kk => kk.timestampUs >= ek))),
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L321)

```diff
-           }), null !== (XE = mE.nextDomSequence) && void 0 !== XE ? XE : 0);
+           }), null !== (Gk = mk.nextDomSequence) && void 0 !== Gk ? Gk : 0);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L358)

```diff
-           console.warn(`Session replay couldn't drop the timeline events it sent of ${mE.recordingId} from its journal.`, yE)
+           console.warn(`Session replay couldn't drop the timeline events it sent of ${mk.recordingId} from its journal.`, Ck)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L374) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L374)

```diff
-                 uE = null !== (IE = null === XE || void 0 === XE ? void 0 : XE.sequence) && void 0 !== IE ? IE : qE.nextSequence;
+                 Qk = null !== (jk = null === Gk || void 0 === Gk ? void 0 : Gk.sequence) && void 0 !== jk ? jk : dk.nextSequence;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L381) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L381)

```diff
-               console.warn(`Session replay couldn't drop what it sent of ${mE.recordingId} from its journal.`, yE)
+               console.warn(`Session replay couldn't drop what it sent of ${mk.recordingId} from its journal.`, Ck)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L501)

```diff
-           DE = (0, ME.g)(mE.uploadToken, UE, pE, EE.nowMs());
+           Jk = (0, ek.j)(mk.uploadToken, Hk, ck, kk.nowMs());
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L550-L551` → after: `L550-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L550-L551) · [Before (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L550-L551)

```diff
-     var fE = XE(42393),
-       KE = XE(42400);
+     var wk = Gk(42829),
+       Ek = Gk(42843);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L554-L556` → after: `L554-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L554-L556) · [Before (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L554-L556)

```diff
-       if (!cE.d.supported || void 0 === EE) return;
-       const mE = new cE.d,
-         XE = new fE.e,
+       if (!Mk.b.supported || void 0 === kk) return;
+       const mk = new Mk.b,
+         Gk = new wk.c,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L581` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L581) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L581)

```diff
-                     console.warn(`Session replay couldn't recover what an earlier page load left of ${uE.recordingId}; forgetting it.`, XE), OE = {
+                     console.warn(`Session replay couldn't recover what an earlier page load left of ${Qk.recordingId}; forgetting it.`, Gk), hk = {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L593)

```diff
-               console.warn(`Session replay couldn't forget ${uE.recordingId}'s journal.`, XE)
+               console.warn(`Session replay couldn't forget ${Qk.recordingId}'s journal.`, Gk)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L602) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L602)

```diff
-             return new KE.g((null !== (mE = EE.endpoints) && void 0 !== mE ? mE : (0, UE.c)()).segmentUploadUrl, {
+             return new Ek.g((null !== (mk = kk.endpoints) && void 0 !== mk ? mk : (0, Hk.c)()).segmentUploadUrl, {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L608) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L608)

```diff
-             return (0, IE.e)((null !== (XE = EE.endpoints) && void 0 !== XE ? XE : (0, UE.c)()).manifestUrl, mE)
+             return (0, jk.d)((null !== (Gk = kk.endpoints) && void 0 !== Gk ? Gk : (0, Hk.c)()).manifestUrl, mk)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L611)

```diff
-             await EE.request((0, LE.s)(mE), {
+             await kk.request((0, nk.r)(mk), {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L617) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L617)

```diff
-           postTimeline: ME.c,
+           postTimeline: ek.d,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L619` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L619) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L619)

```diff
-           packDom: EE => DE.pack(EE).catch((() => (0, lE.d)(EE))),
+           packDom: kk => Jk.pack(kk).catch((() => (0, xk.c)(kk))),
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L624)

```diff
-             return null !== (mE = EE.lateUploadUntilMs) && void 0 !== mE ? mE : EE.expiresAtMs + uE.f
+             return null !== (mk = kk.lateUploadUntilMs) && void 0 !== mk ? mk : kk.expiresAtMs + Qk.g
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L630-L631` → after: `L630-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L630-L631) · [Before (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L630-L631)

```diff
-       for (const uE of qE) "live" !== uE.outcome && console.info(`Session replay: ${uE.outcome} what an earlier page load left of ${uE.recordingId} (${uE.videoSegments} video, ${uE.telemetrySegments} telemetry, ${uE.domSegments} page recording, ${uE.timelineEvents} timeline event … [truncated]
-       0 === (await mE.listRecordings()).length && OE.f.removeItem(LE.l)
+       for (const Qk of dk) "live" !== Qk.outcome && console.info(`Session replay: ${Qk.outcome} what an earlier page load left of ${Qk.recordingId} (${Qk.videoSegments} video, ${Qk.telemetrySegments} telemetry, ${Qk.domSegments} page recording, ${Qk.timelineEvents} timeline event … [truncated]
+       0 === (await mk.listRecordings()).length && hk.j.removeItem(nk.k)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L634) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L634)

```diff
-   42452: (EE, mE, XE) => {
+   42887: (kk, mk, Gk) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L636-L638` → after: `L636-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L636-L638) · [Before (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L636-L638)

```diff
-       c: () => DE,
-       e: () => UE,
-       g: () => lE
+       d: () => Jk,
+       h: () => Hk,
+       j: () => xk
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L640-L641` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L640-L641) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L640-L641)

```diff
-     var uE = XE(42376),
-       OE = XE(1562);
+     var Qk = Gk(42820),
+       hk = Gk(1450);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L645) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L645)

```diff
-       const pE = (0, uE.i)(JSON.stringify({
+       const ck = (0, Qk.f)(JSON.stringify({
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L654) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L654)

```diff
-         const mE = (0, uE.i)(JSON.stringify(qE)) + 1;
+         const mk = (0, Qk.f)(JSON.stringify(dk)) + 1;
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L680) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L680)

```diff
-       const uE = (0, OE.y)(pE);
+       const Qk = (0, hk.A)(ck);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L688) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L688)

```diff
-             signal: void 0 === XE ? uE : (0, OE.q)([uE, XE])
+             signal: void 0 === Gk ? Qk : (0, hk.q)([Qk, Gk])
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L694)

```diff
-         return "refused" === lE || "dropped" === lE ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==DE&&void 0!==DE?DE:pE.status}`), lE) : "sent" === lE ? "uploaded" : "retryLater"
+         return "refused" === xk || "dropped" === xk ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Jk&&void 0!==Jk?Jk:ck.status}`), xk) : "sent" === xk ? "uploaded" : "retryLater"
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L700` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L700) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L700)

```diff
-   42553: () => {}
+   42978: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258)

#### 1. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L4)

```diff
-   54786: (EE, mE, XE) => {
+   55357: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L8)

```diff
-     var uE = XE(1726);
+     var Qk = Gk(1612);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L12)

```diff
-       return `${EE[0].toFixed(1)}, ${EE[1].toFixed(1)}, ${EE[2].toFixed(1)}`
+       return `${kk[0].toFixed(1)}, ${kk[1].toFixed(1)}, ${kk[2].toFixed(1)}`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L30)

```diff
-         null !== this.timer && this.spawnMs >= 0 && (0, uE.f)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
+         null !== this.timer && this.spawnMs >= 0 && (0, Qk.m)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L46-L47` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L46-L47) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L46-L47)

```diff
-             (0, uE.f)("spawn", `spawn at ${pE(mE)}, ${Math.round(EE-this.joinedMs)} ms after join: chunk ${lE(XE)}, chunk under ${lE(OE)}`), XE && OE && this.stop()
-           } else EE - this.joinedMs >= OE && ((0, uE.f)("spawn", "no spawn position 60 s after join"), this.stop());
+             (0, Qk.m)("spawn", `spawn at ${ck(mk)}, ${Math.round(kk-this.joinedMs)} ms after join: chunk ${xk(Gk)}, chunk under ${xk(hk)}`), Gk && hk && this.stop()
+           } else kk - this.joinedMs >= hk && ((0, Qk.m)("spawn", "no spawn position 60 s after join"), this.stop());
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L51)

```diff
-         if (UE && DE)(0, uE.f)("spawn", `chunk and chunk under stored ${Math.round(EE-this.spawnMs)} ms after spawn, at ${pE(mE)}`), this.stop();
+         if (Hk && Jk)(0, Qk.m)("spawn", `chunk and chunk under stored ${Math.round(kk-this.spawnMs)} ms after spawn, at ${ck(mk)}`), this.stop();
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L53-L54` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L53-L54) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L53-L54)

```diff
-           const EE = XE ? `at ${pE(mE)}: chunk ${lE(UE)}, chunk under ${lE(DE)}` : "position unknown";
-           (0, uE.f)("spawn", `chunks still not both stored 60 s after spawn, ${EE}`), this.stop()
+           const kk = Gk ? `at ${ck(mk)}: chunk ${xk(Hk)}, chunk under ${xk(Jk)}` : "position unknown";
+           (0, Qk.m)("spawn", `chunks still not both stored 60 s after spawn, ${kk}`), this.stop()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (64 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L4)

```diff
-   7617: (EE, mE, XE) => {
+   7568: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L7-L18` → after: `L7-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L7-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L7-L15) · [Before (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L7-L18)

```diff
-       F: () => lE,
-       J: () => ME,
-       L: () => TE,
-       P: () => yE,
-       S: () => hE,
-       U: () => oE,
-       Y: () => pE,
-       _: () => PE,
-       ab: () => JE,
-       b: () => DE,
-       d: () => qE,
-       g: () => CE,
+       E: () => lk,
+       G: () => ck,
+       K: () => gk,
+       O: () => pk,
+       c: () => Jk,
+       e: () => dk,
+       f: () => Zk,
+       h: () => Qk,
+       i: () => Xk,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L20-L22` → after: `L17-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L17-L21) · [Before (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L20-L22)

```diff
-       n: () => eE,
-       r: () => UE,
-       t: () => IE,
+       m: () => jk,
+       p: () => Mk,
+       q: () => hk,
+       s: () => nk,
+       u: () => Uk,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L110)

```diff
-       return EE.replace(`\nvec3 ${OE} = vec3(0);\n`, `\nout vec3 ${OE};\n`)
+       return kk.replace(`\nvec3 ${hk} = vec3(0);\n`, `\nout vec3 ${hk};\n`)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L125)

```diff
-       return null === EE.name ? `#${EE.id}` : `#${EE.id} ${EE.name}`
+       return null === kk.name ? `#${kk.id}` : `#${kk.id} ${kk.name}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L146)

```diff
-   7623: (EE, mE, XE) => {
+   7571: (kk, mk, Gk) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L148-L151` → after: `L148-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L148-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L148-L151) · [Before (L148-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L148-L151)

```diff
-       c: () => OE,
-       g: () => pE,
-       i: () => lE,
-       k: () => UE
+       b: () => hk,
+       d: () => ck,
+       f: () => xk,
+       h: () => Hk
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L153)

```diff
-     var uE = XE(7630);
+     var Qk = Gk(7574);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L163)

```diff
-         EE[mE] = pE, (0, uE.j)(pE, OE)
+         kk[mk] = ck, (0, Qk.m)(ck, hk)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L167)

```diff
-   54780: (EE, mE, XE) => {
+   55353: (kk, mk, Gk) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L171-L175` → after: `L171-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L171-L175) · [Before (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L171-L175)

```diff
-     var uE = XE(7849),
-       OE = XE(1726),
-       pE = XE(6978),
-       lE = XE(7617),
-       UE = XE(7623);
+     var Qk = Gk(7791),
+       hk = Gk(1612),
+       ck = Gk(6911),
+       xk = Gk(7568),
+       Hk = Gk(7571);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L232-L234` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L232-L234) · [Before (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L232-L234)

```diff
-         case LE:
-         case ME:
-         case eE:
+         case nk:
+         case ek:
+         case Xk:
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L236-L239` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L236-L239) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L236-L239)

```diff
-         case AE:
-         case PE:
-         case oE:
-         case JE:
+         case Uk:
+         case gk:
+         case lk:
+         case pk:
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L241)

```diff
-         case TE:
+         case qk:
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L246-L248` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L246-L248) · [Before (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L246-L248)

```diff
-           case yE:
-           case bE:
-           case HE:
+           case Ck:
+           case Rk:
+           case Pk:
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L250-L251` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L250-L251) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L250-L251)

```diff
-           case hE:
-           case jE:
+           case Lk:
+           case ik:
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L253-L254` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L253-L254) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L253-L254)

```diff
-           case zE:
-           case QE:
+           case Ik:
+           case Tk:
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L264)

```diff
-       return null !== (mE = SE.get(EE)) && void 0 !== mE ? mE : 4
+       return null !== (mk = vk.get(kk)) && void 0 !== mk ? mk : 4
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L281)

```diff
-         pE = XE > 0 ? XE : OE - mE;
+         ck = Gk > 0 ? Gk : hk - mk;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L286)

```diff
-       return "number" === typeof EE ? EE : 0
+       return "number" === typeof kk ? kk : 0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L294)

```diff
-           const qE = null !== (mE = null === (XE = EE.constructor) || void 0 === XE ? void 0 : XE.name) && void 0 !== mE ? mE : "image",
+           const dk = null !== (mk = null === (Gk = kk.constructor) || void 0 === Gk ? void 0 : Gk.name) && void 0 !== mk ? mk : "image",
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L296-L297` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L296-L297) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L296-L297)

```diff
-             IE = null !== (uE = null !== (OE = null !== (pE = CE.naturalWidth) && void 0 !== pE ? pE : CE.videoWidth) && void 0 !== OE ? OE : CE.displayWidth) && void 0 !== uE ? uE : CE.width,
-             cE = null !== (lE = null !== (UE = null !== (DE = CE.naturalHeight) && void 0 !== DE ? DE : CE.videoHeight) && void 0 !== UE ? UE : CE.displayHeight) && void 0 !== lE ? lE : CE.height;
+             jk = null !== (Qk = null !== (hk = null !== (ck = Zk.naturalWidth) && void 0 !== ck ? ck : Zk.videoWidth) && void 0 !== hk ? hk : Zk.displayWidth) && void 0 !== Qk ? Qk : Zk.width,
+             Mk = null !== (xk = null !== (Hk = null !== (Jk = Zk.naturalHeight) && void 0 !== Jk ? Jk : Zk.videoHeight) && void 0 !== Hk ? Hk : Zk.displayHeight) && void 0 !== xk ? xk : Zk.height;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L304-L305` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L304-L305) · [Before (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L304-L305)

```diff
-         qE = "number" === typeof uE ? uE : null !== (pE = null === DE || void 0 === DE ? void 0 : DE.width) && void 0 !== pE ? pE : 0,
-         CE = "number" === typeof OE ? OE : null !== (lE = null === DE || void 0 === DE ? void 0 : DE.height) && void 0 !== lE ? lE : 0;
+         dk = "number" === typeof Qk ? Qk : null !== (ck = null === Jk || void 0 === Jk ? void 0 : Jk.width) && void 0 !== ck ? ck : 0,
+         Zk = "number" === typeof hk ? hk : null !== (xk = null === Jk || void 0 === Jk ? void 0 : Jk.height) && void 0 !== xk ? xk : 0;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L311)

```diff
-         kind: null !== (UE = null === DE || void 0 === DE ? void 0 : DE.kind) && void 0 !== UE ? UE : "image"
+         kind: null !== (Hk = null === Jk || void 0 === Jk ? void 0 : Jk.kind) && void 0 !== Hk ? Hk : "image"
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L342) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L342)

```diff
-         bytes: "number" === typeof EE ? EE : BE(EE),
+         bytes: "number" === typeof kk ? kk : ak(kk),
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L383) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L383)

```diff
-       vE = ["at", "tag", "eI", "w", "h", "bytes", "callMs"],
+       Wk = ["at", "tag", "wj", "w", "h", "bytes", "callMs"],
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L447)

```diff
-           aE(EE, mE, ((EE, mE, uE) => (this.counted(EE) && XE(EE, mE), (0, UE.i)(uE, EE, mE))))
+           sk(kk, mk, ((kk, mk, Qk) => (this.counted(kk) && Gk(kk, mk), (0, Hk.f)(Qk, kk, mk))))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L449) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L449)

```diff
-         aE(EE, "fenceSync", ((EE, mE, XE) => (this.main = EE, (0, UE.i)(XE, EE, mE))));
+         sk(kk, "fenceSync", ((kk, mk, Gk) => (this.main = kk, (0, Hk.f)(Gk, kk, mk))));
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L452) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L452)

```diff
-           const OE = (0, UE.i)(XE, EE, mE),
+           const hk = (0, Hk.f)(Gk, kk, mk),
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L458)

```diff
-           this.unit = XE - lE.j.TEXTURE0
+           this.unit = Gk - xk.h.TEXTURE0
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L466) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L466)

```diff
-           mE[0] === lE.j.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = uE : this.elements.set(this.vao, uE) : this.buffers.set(mE[0], uE)
+           mk[0] === xk.h.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = Qk : this.elements.set(this.vao, Qk) : this.buffers.set(mk[0], Qk)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L470) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L470)

```diff
-           this.frame.binds++, this.vao = null !== XE && void 0 !== XE ? XE : null
+           this.frame.binds++, this.vao = null !== Gk && void 0 !== Gk ? Gk : null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L475) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L475)

```diff
-           this.frame.binds++, this.program = null !== XE && void 0 !== XE ? XE : null
+           this.frame.binds++, this.program = null !== Gk && void 0 !== Gk ? Gk : null
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L478-L479` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L478-L479) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L478-L479)

```diff
-           if (this.frame.binds++, XE !== lE.j.FRAMEBUFFER && XE !== lE.j.DRAW_FRAMEBUFFER) return;
-           const OE = null !== uE && void 0 !== uE ? uE : null;
+           if (this.frame.binds++, Gk !== xk.h.FRAMEBUFFER && Gk !== xk.h.DRAW_FRAMEBUFFER) return;
+           const hk = null !== Qk && void 0 !== Qk ? Qk : null;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L497) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L497)

```diff
-           const uE = (0, UE.i)(XE, EE, mE);
+           const Qk = (0, Hk.f)(Gk, kk, mk);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L509)

```diff
-         null !== OE && void 0 !== OE && OE.link && null === OE.link[ZE] && (OE.link[ZE] = uE), this.pipes.push([uE, null !== (EE = null === OE || void 0 === OE ? void 0 : OE.name) && void 0 !== EE ? EE : "?", null !== (mE = null === OE || void 0 === OE ? void 0 : OE.id) && void 0 … [truncated]
+         null !== hk && void 0 !== hk && hk.link && null === hk.link[fk] && (hk.link[fk] = Qk), this.pipes.push([Qk, null !== (kk = null === hk || void 0 === hk ? void 0 : hk.name) && void 0 !== kk ? kk : "?", null !== (mk = null === hk || void 0 === hk ? void 0 : hk.id) && void 0 … [truncated]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L521) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L521)

```diff
-               return (0, UE.i)(pE, mE, OE)
+               return (0, Hk.f)(ck, mk, hk)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L544) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L544)

```diff
-             if (!this.counted(EE)) return (0, UE.i)(OE, EE, uE);
+             if (!this.counted(kk)) return (0, Hk.f)(hk, kk, Qk);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L546` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L546) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L546)

```diff
-               lE = (0, UE.i)(OE, EE, uE);
+               xk = (0, Hk.f)(hk, kk, Qk);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L556) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L556)

```diff
-             this.ups.push([wE(uE), pE, XE.kind ? `${EE}:${XE.kind}` : EE, XE.w, XE.h, XE.bytes, wE(OE)])
+             this.ups.push([Bk(Qk), ck, Gk.kind ? `${kk}:${Gk.kind}` : kk, Gk.w, Gk.h, Gk.bytes, Bk(hk)])
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L564) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L564)

```diff
-         if (EE.startsWith("buffer")) XE = mE !== lE.j.ELEMENT_ARRAY_BUFFER ? this.buffers.get(mE) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
+         if (kk.startsWith("buffer")) Gk = mk !== xk.h.ELEMENT_ARRAY_BUFFER ? this.buffers.get(mk) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L566)

```diff
-           const EE = mE > lE.j.TEXTURE_CUBE_MAP && mE <= lE.j.TEXTURE_CUBE_MAP + 7 ? lE.j.TEXTURE_CUBE_MAP : mE;
+           const kk = mk > xk.h.TEXTURE_CUBE_MAP && mk <= xk.h.TEXTURE_CUBE_MAP + 7 ? xk.h.TEXTURE_CUBE_MAP : mk;
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L578)

```diff
-           const pE = null !== (XE = this.attached.get(uE)) && void 0 !== XE ? XE : [];
+           const ck = null !== (Gk = this.attached.get(Qk)) && void 0 !== Gk ? Gk : [];
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L583) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L583)

```diff
-           const OE = null !== (XE = this.programs.get(uE)) && void 0 !== XE ? XE : {
+           const hk = null !== (Gk = this.programs.get(Qk)) && void 0 !== Gk ? Gk : {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L591-L592` → after: `L591-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L591-L592) · [Before (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L591-L592)

```diff
-           const OE = mE[1] === lE.j.LINK_STATUS && this.counted(EE) ? this.programs.get(mE[0]) : void 0;
-           if (null !== (null === OE || void 0 === OE || null === (uE = OE.link) || void 0 === uE ? void 0 : uE[YE])) return (0, UE.i)(XE, EE, mE);
+           const hk = mk[1] === xk.h.LINK_STATUS && this.counted(kk) ? this.programs.get(mk[0]) : void 0;
+           if (null !== (null === hk || void 0 === hk || null === (Qk = hk.link) || void 0 === Qk ? void 0 : Qk[Ak])) return (0, Hk.f)(Gk, kk, mk);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L594)

```diff
-             DE = (0, UE.i)(XE, EE, mE),
+             Jk = (0, Hk.f)(Gk, kk, mk),
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L601)

```diff
-         for (const OE of null !== (mE = this.attached.get(EE)) && void 0 !== mE ? mE : []) {
+         for (const hk of null !== (mk = this.attached.get(kk)) && void 0 !== mk ? mk : []) {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L603)

```diff
-           const EE = null === (XE = lE.D.exec(null !== (uE = this.sources.get(OE)) && void 0 !== uE ? uE : "")) || void 0 === XE ? void 0 : XE[1];
+           const kk = null === (Gk = xk.u.exec(null !== (Qk = this.sources.get(hk)) && void 0 !== Qk ? Qk : "")) || void 0 === Gk ? void 0 : Gk[1];
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L611)

```diff
-       (0, UE.k)(EE, mE, (EE => function() {
+       (0, Hk.h)(kk, mk, (kk => function() {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L661) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L661)

```diff
-         this.clock = EE, this.Ry = mE, this.rows = new NE(Xm, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.KI = () => {
+         this.clock = kk, this.pC = mk, this.rows = new bk(Qm, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.kM = () => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L665) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L665)

```diff
-           this.lastRan = EE, this.Ry(EE, mE), EE >= this.stopAtMs ? this.timer = null : this.schedule()
+           this.lastRan = kk, this.pC(kk, mk), kk >= this.stopAtMs ? this.timer = null : this.schedule()
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L678)

```diff
-         this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.KI, 4)
+         this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.kM, 4)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L684) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L684)

```diff
-         this.run = this.rows.push(uE) && XE ? uE : null
+         this.run = this.rows.push(Qk) && Gk ? Qk : null
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L687)

```diff
-     var Om = XE(1747);
+     var cm = Gk(1636);
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L705) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L705)

```diff
-       const mE = String(null !== EE && void 0 !== EE ? EE : ""),
+       const mk = String(null !== kk && void 0 !== kk ? kk : ""),
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L707)

```diff
-       return (XE < 0 ? mE : mE.slice(0, XE)).slice(0, 300)
+       return (Gk < 0 ? mk : mk.slice(0, Gk)).slice(0, 300)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L711` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L711) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L711)

```diff
-       const mE = String(null !== EE && void 0 !== EE ? EE : "");
+       const mk = String(null !== kk && void 0 !== kk ? kk : "");
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L726) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L726)

```diff
-             return [String(null !== (mE = EE.name) && void 0 !== mE ? mE : "").slice(0, 80), Cm(EE.invoker), String(null !== (XE = EE.invokerType) && void 0 !== XE ? XE : ""), qm(EE.sourceURL), String(null !== (uE = EE.sourceFunctionName) && void 0 !== uE ? uE : "").slice(0, 120) … [truncated]
+             return [String(null !== (mk = kk.name) && void 0 !== mk ? mk : "").slice(0, 80), jm(kk.invoker), String(null !== (Gk = kk.invokerType) && void 0 !== Gk ? Gk : ""), Zm(kk.sourceURL), String(null !== (Qk = kk.sourceFunctionName) && void 0 !== Qk ? Qk : "").slice(0, 120) … [truncated]
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L740) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L740)

```diff
-         this.gl = EE, this.clock = XE, this.options = OE, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.KI =  … [truncated]
+         this.gl = kk, this.clock = Gk, this.options = hk, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.kM =  … [truncated]
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L751) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L751)

```diff
-         }, this.fences = new Em(mE), this.heartbeat = new um(XE, this.KI), EE.onTargetSwitch = this.targetSwitch, EE.onBigUpload = this.bigUpload;
+         }, this.fences = new mm(mk), this.heartbeat = new hm(Gk, this.kM), kk.onTargetSwitch = this.targetSwitch, kk.onBigUpload = this.bigUpload;
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L796` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L796) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L796)

```diff
-         const lE = EE.headerWord(uE.W.FrameIndex);
+         const xk = kk.headerWord(Qk.R.FrameIndex);
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L799) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L799)

```diff
-         const UE = EE.headerWord(uE.W.Pacing) & uE.mb.AheadMask,
+         const Hk = kk.headerWord(Qk.R.Pacing) & Qk.hb.AheadMask,
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L830) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L830)

```diff
-       (0, pE.d)().stallLabels = "1";
+       (0, ck.h)().stallLabels = "1";
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L836` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L836) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L836)

```diff
-           segFences: "0" !== (0, OE.g)("stallSegs")
+           segFences: "0" !== (0, hk.q)("stallSegs")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/textureNameTable.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/textureNameTable.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a329c7a0001748ed9b6875b73f8094b77d7e32e5f2cf2980129cdf5a416e905b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/textureNameTable.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a329c7a0001748ed9b6875b73f8094b77d7e32e5f2cf2980129cdf5a416e905bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a329c7a0001748ed9b6875b73f8094b77d7e32e5f2cf2980129cdf5a416e905b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/textureNameTable.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/textureNameTable.js#L4)

```diff
-   54863: (EE, mE, XE) => {
+   55420: (kk, mk, Gk) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L4)

```diff
-   54835: (EE, mE, XE) => {
+   55396: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L8-L10)

```diff
-     var uE = XE(1547),
-       OE = XE(51),
-       pE = XE(54824);
+     var Qk = Gk(1439),
+       hk = Gk(39),
+       ck = Gk(55384);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L13-L14` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L13-L14) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L13-L14)

```diff
-       const XE = new pE.e({
-         store: OE.e,
+       const Gk = new ck.c({
+         store: hk.f,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L18)

```diff
-           const mE = await fetch(`${uE.clientSideServerUrls.texturePackUrl}/${EE}.json`, {
+           const mk = await fetch(`${Qk.clientSideServerUrls.texturePackUrl}/${kk}.json`, {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L21)

```diff
-           if (!mE.ok) throw new Error(`fetching texture pack ${EE} answered HTTP ${mE.status}`);
+           if (!mk.ok) throw new Error(`fetching texture pack ${kk} answered HTTP ${mk.status}`);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L4)

```diff
-   39089: (EE, mE, XE) => {
+   39365: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L6-L7)

```diff
-       announceStoredTexturePack: () => OE.e,
-       takeOneShotTexturePack: () => uE.g
+       announceStoredTexturePack: () => hk.c,
+       takeOneShotTexturePack: () => Qk.i
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L9-L10)

```diff
-     var uE = XE(39092),
-       OE = XE(39099)
+     var Qk = Gk(39367),
+       hk = Gk(39375)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L12)

```diff
-   39099: (EE, mE, XE) => {
+   39375: (kk, mk, Gk) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L14-L15) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L14-L15)

```diff
-       e: () => OE,
-       h: () => pE
+       c: () => hk,
+       e: () => ck
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L17)

```diff
-     var uE = XE(6316);
+     var Qk = Gk(6264);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L23)

```diff
-         const mE = new BroadcastChannel(uE.h);
+         const mk = new BroadcastChannel(Qk.m);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L35)

```diff
-       return "string" === typeof mE ? mE : null
+       return "string" === typeof mk ? mk : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L38)

```diff
-   39092: (EE, mE, XE) => {
+   39367: (kk, mk, Gk) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L41-L42` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L41-L42) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L41-L42)

```diff
-       f: () => OE,
-       g: () => pE
+       h: () => hk,
+       i: () => ck
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L44)

```diff
-     var uE = XE(6316);
+     var Qk = Gk(6264);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L47)

```diff
-       const pE = lE(await EE.getItem(uE.e, mE));
+       const ck = xk(await kk.getItem(Qk.g, mk));
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L49)

```diff
-       const UE = await EE.getItem(uE.g, mE);
+       const Hk = await kk.getItem(Qk.k, mk);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L51)

```diff
-         await Promise.all([EE.removeItem(uE.e), EE.removeItem(uE.g)])
+         await Promise.all([kk.removeItem(Qk.g), kk.removeItem(Qk.k)])
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L54)

```diff
-         source: "string" === typeof UE ? UE : null
+         source: "string" === typeof Hk ? Hk : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L59)

```diff
-       return (0, uE.n)() ? Promise.resolve(null) : OE(EE, !1, (EE => {
+       return (0, Qk.s)() ? Promise.resolve(null) : hk(kk, !1, (kk => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L61)

```diff
-       }), uE.n)
+       }), Qk.s)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L4)

```diff
-   7673: (EE, mE, XE) => {
+   7608: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L8-L10)

```diff
-     var uE = XE(25),
-       OE = XE(1649),
-       pE = XE(7681);
+     var Qk = Gk(19),
+       hk = Gk(1542),
+       ck = Gk(7614);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L30)

```diff
-       return XE > 0 && uE > 0 ? XE * uE : 0
+       return Gk > 0 && Qk > 0 ? Gk * Qk : 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L41)

```diff
-     var CE = XE(2795);
+     var Zk = Gk(2770);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L46)

```diff
-       eE = `#${ME}, .HudPreviewInGameUi`;
+       Xk = `#${ek}, .HudPreviewInGameUi`;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L50-L52` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L50-L52) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L50-L52)

```diff
-       const uE = [...EE.classList].slice(0, 2).map((EE => `.${EE}`)).join(""),
-         OE = (null !== (mE = null !== (XE = EE.getAttribute("aria-label")) && void 0 !== XE ? XE : EE.textContent) && void 0 !== mE ? mE : "").trim().replace(/\s+/g, " ").slice(0, 24);
-       return `${EE.tagName.toLowerCase()}${uE}${OE?` "${OE}"`:""}`
+       const Qk = [...kk.classList].slice(0, 2).map((kk => `.${kk}`)).join(""),
+         hk = (null !== (mk = null !== (Gk = kk.getAttribute("aria-label")) && void 0 !== Gk ? Gk : kk.textContent) && void 0 !== mk ? mk : "").trim().replace(/\s+/g, " ").slice(0, 24);
+       return `${kk.tagName.toLowerCase()}${Qk}${hk?` "${hk}"`:""}`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L67)

```diff
-       if (!(0, CE.d)(EE)) return null;
+       if (!(0, Zk.c)(kk)) return null;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L114)

```diff
-     var bE = XE(1726);
+     var Rk = Gk(1612);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L128)

```diff
-       (0, bE.e)("touch", (() => XE.textContent));
+       (0, Rk.j)("touch", (() => Gk.textContent));
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L130)

```diff
-         const EE = !(0, OE.u)(),
+         const kk = !(0, hk.F)(),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L165)

```diff
-                   UE.push(`${AE(IE)} under ${AE(CE)}`);
+                   Hk.push(`${Uk(jk)} under ${Uk(Zk)}`);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L168)

```diff
-                 ME = AE(null !== uE && void 0 !== uE ? uE : CE)
+                 ek = Uk(null !== Qk && void 0 !== Qk ? Qk : Zk)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L220)

```diff
-           QE = "inGame" === uE.e.get("gameState") && !EE && hE > jE,
+           Tk = "inGame" === Qk.b.get("gameState") && !kk && Lk > ik,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L241)

```diff
-               if ((lE.x < -1 || lE.y < -1 || lE.x + lE.w > XE + 1 || lE.y + lE.h > uE + 1) && IE("off-screen", "error", lE, `${lE.w}\xd7${lE.h} at ${lE.x},${lE.y} runs off the ${XE}\xd7${uE} screen`), null !== lE.coveredBy && IE("covered", "error", lE, `a tap on its centre lands  … [truncated]
+               if ((xk.x < -1 || xk.y < -1 || xk.x + xk.w > Gk + 1 || xk.y + xk.h > Qk + 1) && jk("off-screen", "error", xk, `${xk.w}\xd7${xk.h} at ${xk.x},${xk.y} runs off the ${Gk}\xd7${Qk} screen`), null !== xk.coveredBy && jk("covered", "error", xk, `a tap on its centre lands  … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L245)

```diff
-                 OE > pE.d.reachPx && IE("out-of-reach", "warn", lE, `centre ${Math.round(OE)} px from the nearer thumb, beyond ${pE.d.reachPx} px`)
+                 hk > ck.c.reachPx && jk("out-of-reach", "warn", xk, `centre ${Math.round(hk)} px from the nearer thumb, beyond ${ck.c.reachPx} px`)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L256)

```diff
-                 DE(mE, XE) > 1 ? (IE("overlap", "error", mE, `overlaps ${XE.label}: a tap there is ambiguous`), IE("overlap", "error", XE, `overlaps ${mE.label}: a tap there is ambiguous`)) : !qE && uE < pE.d.minGap && (IE("crowded", "warn", mE, `${uE} px from ${XE.label}, under  … [truncated]
+                 Jk(mk, Gk) > 1 ? (jk("overlap", "error", mk, `overlaps ${Gk.label}: a tap there is ambiguous`), jk("overlap", "error", Gk, `overlaps ${mk.label}: a tap there is ambiguous`)) : !dk && Qk < ck.c.minGap && (jk("crowded", "warn", mk, `${Qk} px from ${Gk.label}, under  … [truncated]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L259)

```diff
-               lE.size < pE.d.minText && CE.push({
+               xk.size < ck.c.minText && Zk.push({
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L264)

```diff
-                 detail: `${lE.size} px text, under ${pE.d.minText} px`
+                 detail: `${xk.size} px text, under ${ck.c.minText} px`
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L268) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L268)

```diff
-                 !lE.within.includes(EE.id) && mE && IE("text-over-target", "warn", EE, `${lE.label} lies over it: a tap there may miss, and the text hides the control`)
+                 !xk.within.includes(kk.id) && mk && jk("text-over-target", "warn", kk, `${xk.label} lies over it: a tap there may miss, and the text hides the control`)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L273)

```diff
-         let iE = `<svg width="${hE}" height="${jE}" style="position:absolute;inset:0">`;
+         let Sk = `<svg width="${Lk}" height="${ik}" style="position:absolute;inset:0">`;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L275)

```diff
-           for (const mE of [0, hE]) iE += `<circle cx="${mE}" cy="${jE}" r="${pE.d.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
+           for (const mk of [0, Lk]) Sk += `<circle cx="${mk}" cy="${ik}" r="${ck.c.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L277)

```diff
-           iE += `<rect x="${EE.x}" y="${EE.y}" width="${EE.w}" height="${EE.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
+           Sk += `<rect x="${kk.x}" y="${kk.y}" width="${kk.w}" height="${kk.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L279)

```diff
-         mE.innerHTML = `${iE}</svg>`;
+         mk.innerHTML = `${Sk}</svg>`;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L283)

```diff
-           uE.style.cssText = `position:absolute;left:${XE.x}px;top:${XE.y}px;width:${XE.w}px;height:${XE.h}px;box-sizing:border-box;border:2px solid ${EE}`;
+           Qk.style.cssText = `position:absolute;left:${Gk.x}px;top:${Gk.y}px;width:${Gk.w}px;height:${Gk.h}px;box-sizing:border-box;border:2px solid ${kk}`;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L285)

```diff
-           OE.textContent = `${XE.w}\xd7${XE.h}`, OE.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${EE};color:#000`, uE.append(OE), mE.append(uE)
+           hk.textContent = `${Gk.w}\xd7${Gk.h}`, hk.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${kk};color:#000`, Qk.append(hk), mk.append(Qk)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L290-L291` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L290-L291) · [Before (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L290-L291)

```diff
-           fE = `touch audit ${hE}\xd7${jE}${QE?", game HUD":""}: ${zE.length} targets${BE.length>0?`, smallest ${Math.min(...BE)} px`:""}, ${sE.length} errors, ${RE.length} warnings`;
-         XE.textContent = [fE, ...[...sE, ...RE].map((EE => `${EE.severity} ${EE.rule}: ${EE.label}: ${EE.detail}`)), ...ME.underOverlay.map((EE => `left out: ${EE}`)), "targets:", ...zE.map((EE => `${EE.label} ${EE.w}\xd7${EE.h} at ${EE.x},${EE.y}${EE.frequent?" (frequent)":""}`) … [truncated]
+           wk = `touch audit ${Lk}\xd7${ik}${Tk?", game HUD":""}: ${Ik.length} targets${ak.length>0?`, smallest ${Math.min(...ak)} px`:""}, ${uk.length} errors, ${Dk.length} warnings`;
+         Gk.textContent = [wk, ...[...uk, ...Dk].map((kk => `${kk.severity} ${kk.rule}: ${kk.label}: ${kk.detail}`)), ...ek.underOverlay.map((kk => `left out: ${kk}`)), "targets:", ...Ik.map((kk => `${kk.label} ${kk.w}\xd7${kk.h} at ${kk.x},${kk.y}${kk.frequent?" (frequent)":""}`) … [truncated]
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L296)

```diff
-   7681: (EE, mE, XE) => {
+   7614: (kk, mk, Gk) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L298) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L298)

```diff
-       d: () => uE
+       c: () => Qk
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (1295 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226)

#### 1. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4)

```diff
-   53612: (EE, mE, XE) => {
+   54227: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6-L31` → after: `L6-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6-L31) · [Before (L6-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6-L31)

```diff
-       "./bedwars/bedwarsClient": [64453, 144, 213, 146, 282, 10],
-       "./bridgeBattle/bridgeBattleClient": [64577, 11],
-       "./buildAFactory2/buildAFactory2Client": [64585, 102, 101, 103, 99, 210, 12],
-       "./carDash/carDashClient": [64638, 103, 13],
-       "./classic/classicClient": [64643, 14],
-       "./classic/smp2/smp2Client": [64648, 15],
-       "./clutch/clutchClient": [64666, 16],
-       "./containmentBreach/containmentBreachClient": [64672, 17],
-       "./cooking/cookingClient": [64827, 18],
-       "./defusal/defusalClient": [64836, 19],
-       "./frontline/frontlineClient": [64838, 102, 101, 103, 99, 216, 20],
-       "./goalRush/goalRushClient": [64857, 21],
-       "./greenville/greenvilleClient": [64864, 215, 211, 22],
-       "./hideseek/hideseekClient": [64954, 23],
-       "./luckyBedwars/luckyBedwarsClient": [64956, 144, 213, 146, 282, 24],
-       "./murderMystery/murderMysteryClient": [64961, 25],
- ... (10 more removed lines; see GitHub link above)
+       "./bedwars/bedwarsClient": [65354, 188, 143, 287, 227, 10],
+       "./bridgeBattle/bridgeBattleClient": [65491, 11],
+       "./buildAFactory2/buildAFactory2Client": [65494, 102, 101, 103, 99, 224, 12],
+       "./carDash/carDashClient": [65557, 103, 13],
+       "./classic/classicClient": [65561, 14],
+       "./classic/smp2/smp2Client": [65569, 15],
+       "./clutch/clutchClient": [65592, 16],
+       "./containmentBreach/containmentBreachClient": [65600, 17],
+       "./cooking/cookingClient": [65734, 18],
+       "./defusal/defusalClient": [65737, 19],
+       "./frontline/frontlineClient": [65740, 102, 101, 103, 99, 20],
+       "./goalRush/goalRushClient": [65758, 21],
+       "./greenville/greenvilleClient": [65765, 223, 177, 22],
+       "./hideseek/hideseekClient": [65854, 23],
+       "./luckyBedwars/luckyBedwarsClient": [65860, 188, 143, 287, 227, 24],
+       "./murderMystery/murderMysteryClient": [65869, 25],
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L43)

```diff
-     OE.keys = () => Object.keys(uE), OE.id = 53612, EE.exports = OE
+     hk.keys = () => Object.keys(Qk), hk.id = 54227, kk.exports = hk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L45)

```diff
-   44827: (EE, mE, XE) => {
+   54224: (kk, mk, Gk) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L48` → after: `L49-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L49-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L49-L120) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L48)

```diff
-       e: () => lE
+       g: () => Xk,
+       i: () => gk,
+       m: () => ek
+     });
+     var Qk = Gk(898),
+       hk = Gk(3881),
+       ck = Gk(3305),
+       xk = Gk(722);
+     const Hk = Object.freeze({
+       wearers: null,
+       shownBand: Qk.l,
+       nearBand: Qk.l
+     });
+ 
+     function Jk() {
+       return {
+ ... (56 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L50-L51` → after: `L122-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L122-L123) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L50-L51)

```diff
-     var uE = XE(170),
-       OE = XE(38891);
+     var Qk = Gk(151),
+       hk = Gk(39186);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L54` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L126) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L54)

```diff
-       return "pet" === EE || "aura" === EE ? (0, OE.d)(mE, EE) : null
+       return "pet" === kk || "aura" === kk ? (0, hk.c)(mk, kk) : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L59` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L131) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L59)

```diff
-       return null !== (XE = null !== (pE = (0, uE.e)(EE, mE)) && void 0 !== pE ? pE : null === (lE = (0, OE.g)(mE)) || void 0 === lE ? void 0 : lE.ownInFirstPerson) && void 0 !== XE && XE
+       return null !== (Gk = null !== (ck = (0, Qk.e)(kk, mk)) && void 0 !== ck ? ck : null === (xk = (0, hk.d)(mk)) || void 0 === xk ? void 0 : xk.ownInFirstPerson) && void 0 !== Gk && Gk
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L62` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L134) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L62)

```diff
-   53603: (EE, mE, XE) => {
+   10185: (kk, mk, Gk) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L65` → after: `L137-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L137-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L137-L161) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L65)

```diff
-       f: () => OE
+       i: () => ck
+     });
+     var Qk = Gk(10170);
+     let hk = {
+       open: async () => {
+         throw new Error(Qk.c.viewerLoadFailed.text)
+       },
+       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
+       encode: async () => null,
+       fileHandle: () => null,
+       markSaved: () => {}
+     };
+ 
+     function ck(kk) {
+       hk = kk
+     }
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L77` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L173) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L77)

```diff
-   41596: (EE, mE, XE) => {
+   10170: (kk, mk, Gk) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L81` → after: `L176-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L176-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L176-L314) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L81)

```diff
-       d: () => qE,
+       g: () => dk,
+       k: () => Zk,
+       n: () => Jk
+     });
+     var Qk = Gk(27);
+     const hk = 1500,
+       ck = 1e3,
+       xk = {
+         recordingStarted: {
+           text: "Started recording",
+           type: "Success"
+         },
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
+         },
+ ... (123 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L83` → after: `L316-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L316-L318) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L83)

```diff
-       i: () => JE
+       i: () => dk,
+       k: () => Jk,
+       n: () => pk
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L85-L87` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L320-L322) · [Before (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L85-L87)

```diff
-     var uE = XE(765),
-       OE = XE(2401),
-       pE = XE(7849);
+     var Qk = Gk(749),
+       hk = Gk(2316),
+       ck = Gk(7791);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L117-L120` → after: `L352-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L352-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L352-L355) · [Before (L117-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L117-L120)

```diff
-         II: 1,
-         BmE: 2,
-         fmE: 3,
-         jL: 4
+         Sj: 1,
+         cmk: 2,
+         xmk: 3,
+         Je: 4
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L154` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L389) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L154)

```diff
-         this.steps = new lE(UE, IE), this.events = new lE(LE.length, IE), this.frames = new lE(ME.length, IE), this.cameraSets = new lE(pE.w, 256), this.changes = new lE(AE.length, 256)
+         this.steps = new xk(Hk, jk), this.events = new xk(nk.length, jk), this.frames = new xk(ek.length, jk), this.cameraSets = new xk(ck.s, 256), this.changes = new xk(Uk.length, 256)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L175` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L410) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L175)

```diff
-         EE[mE + 6] !== DE.jL && (null === (XE = this.rings) || void 0 === XE || XE.steps.push(EE, mE))
+         kk[mk + 6] !== Jk.Je && (null === (Gk = this.rings) || void 0 === Gk || Gk.steps.push(kk, mk))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L206` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L441) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L206)

```diff
-         return [`look records (${this.startedClient}): ${cE.join(",")}`, ...null !== (EE = null === XE || void 0 === XE ? void 0 : XE.steps.lines()) && void 0 !== EE ? EE : [], `mousemove events: ${LE.join(",")}`, ...null !== (mE = null === XE || void 0 === XE ? void 0 : XE.event … [truncated]
+         return [`look records (${this.startedClient}): ${Mk.join(",")}`, ...null !== (kk = null === Gk || void 0 === Gk ? void 0 : Gk.steps.lines()) && void 0 !== kk ? kk : [], `mousemove events: ${nk.join(",")}`, ...null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.event … [truncated]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L215` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L450) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L215)

```diff
-             const pE = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.rows(uE, OE)) && void 0 !== XE ? XE : [];
+             const ck = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.rows(Qk, hk)) && void 0 !== Gk ? Gk : [];
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L223-L224` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L458-L459) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L223-L224)

```diff
-           version: uE.d,
-           client: null !== (XE = this.startedClient) && void 0 !== XE ? XE : "not started",
+           version: Qk.c,
+           client: null !== (Gk = this.startedClient) && void 0 !== Gk ? Gk : "not started",
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L235` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L470) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L235)

```diff
-           yL: null !== document.pointerLockElement,
+           he: null !== document.pointerLockElement,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L250` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L485) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L250)

```diff
-         (0, OE.b)(new Blob([mE], {
+         (0, hk.c)(new Blob([mk], {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L256` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L491) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L256)

```diff
-   44823: (EE, mE, XE) => {
+   45244: (kk, mk, Gk) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L268-L269` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L503-L504) · [Before (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L268-L269)

```diff
-       e: () => pE,
-       h: () => lE,
+       b: () => ck,
+       f: () => xk,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L277` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L512) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L277)

```diff
-   38554: (EE, mE, XE) => {
+   54220: (kk, mk, Gk) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L279` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L514) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L279)

```diff
-       return mE < 0 || EE < mE ? EE : EE - mE
+       return mk < 0 || kk < mk ? kk : kk - mk
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L282` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L517) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L282)

```diff
-       c: () => uE
+       b: () => Qk
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L285` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L520) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L285)

```diff
-   12921: (EE, mE, XE) => {
+   13151: (kk, mk, Gk) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L287` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L522) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L287)

```diff
-       c: () => lE
+       b: () => xk
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L289-L291` → after: `L524-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L524-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L524-L526) · [Before (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L289-L291)

```diff
-     var uE = XE(25),
-       OE = XE(1182),
-       pE = XE(129);
+     var Qk = Gk(19),
+       hk = Gk(1109),
+       ck = Gk(110);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L294-L295` → after: `L529-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L529-L530) · [Before (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L294-L295)

```diff
-       const EE = uE.e.get("clientEscMenuOptions");
-       return uE.e.get("isTouchScreen") || (0, pE.isMobile)() ? (0, OE.q)(EE) : EE.mouseSensitivity
+       const kk = Qk.b.get("clientEscMenuOptions");
+       return Qk.b.get("isTouchScreen") || (0, ck.isMobile)() ? (0, hk.s)(kk) : kk.mouseSensitivity
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L298` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L533) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L298)

```diff
-   12766: (EE, mE, XE) => {
+   12995: (kk, mk, Gk) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L301-L303` → after: `L536-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L536-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L536-L538) · [Before (L301-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L301-L303)

```diff
-       f: () => lE,
-       i: () => UE,
-       l: () => DE
+       h: () => xk,
+       k: () => Hk,
+       m: () => Jk
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L305` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L540) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L305)

```diff
-     var uE = XE(33);
+     var Qk = Gk(27);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L314` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L549) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L314)

```diff
-       EE !== pE && (pE = EE, uE.n.DI(OE, EE))
+       kk !== ck && (ck = kk, Qk.l.Ij(hk, kk))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L321` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L556) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L321)

```diff
-   53596: (EE, mE, XE) => {
+   54213: (kk, mk, Gk) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L323-L324` → after: `L558-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L558-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L558-L559) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L323-L324)

```diff
-       b: () => uE,
-       e: () => OE
+       c: () => Qk,
+       f: () => hk
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L333` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L568) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L333)

```diff
-   43542: (EE, mE, XE) => {
+   43988: (kk, mk, Gk) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L336-L337` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L571-L572) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L336-L337)

```diff
-       g: () => DE,
-       h: () => UE
+       f: () => Jk,
+       g: () => Hk
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L339-L340` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L574-L575) · [Before (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L339-L340)

```diff
-     var uE = XE(1595),
-       OE = XE(43524);
+     var Qk = Gk(1494),
+       hk = Gk(43969);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L346` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L581) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L346)

```diff
-       if (XE === OE.Oc) return;
+       if (Gk === hk.Hc) return;
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L351` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L586) · [Before (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L351)

```diff
-       return (0, uE.e)(DE, !1, UE === OE._d ? null : UE)
+       return (0, Qk.c)(Jk, !1, Hk === hk.Ld ? null : Hk)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L356` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L591) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L356)

```diff
-       if (uE.length > OE.Cb) return !1;
+       if (Qk.length > hk.Gb) return !1;
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L363` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L598) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L363)

```diff
-       if (lE === OE.Oc) return;
+       if (xk === hk.Hc) return;
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L368` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L603) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L368)

```diff
-   38747: (EE, mE, XE) => {
+   39041: (kk, mk, Gk) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L370-L371` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L605-L606) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L370-L371)

```diff
-       b: () => UE,
-       f: () => DE
+       c: () => Hk,
+       d: () => Jk
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L373` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L608) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L373)

```diff
-     var uE = XE(25);
+     var Qk = Gk(19);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L380` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L615) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L380)

```diff
-       return null === (EE = uE.e.get("showDistantNametags")) || void 0 === EE || EE
+       return null === (kk = Qk.b.get("showDistantNametags")) || void 0 === kk || kk
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L389` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L624) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L389)

```diff
-       }()) && void 0 !== EE ? EE : UE() ? 0 : OE
+       }()) && void 0 !== kk ? kk : Hk() ? 0 : hk
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L392` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L627) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L392)

```diff
-   44816: (EE, mE, XE) => {
+   45242: (kk, mk, Gk) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L398` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L633) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L398)

```diff
-       drainTextRerasters: () => AI.d,
+       drainTextRerasters: () => oj.e,
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L405-L406` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L640-L641) · [Before (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L405-L406)

```diff
-       loadTextIcons: () => AI.g,
-       rasterText: () => eI.d,
+       loadTextIcons: () => oj.h,
+       rasterText: () => Cj.b,
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L408-L410` → after: `L643-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L643-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L643-L645) · [Before (L408-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L408-L410)

```diff
-       readDrawCensus: () => KL.h,
-       setTextHost: () => AI.p,
-       setTextLocalPlayer: () => AI.t,
+       readDrawCensus: () => Ue.d,
+       setTextHost: () => oj.m,
+       setTextLocalPlayer: () => oj.p,
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L415-L416` → after: `L650-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L650-L651) · [Before (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L415-L416)

```diff
-       textChanged: () => AI.B,
-       warmText: () => eI.j,
+       textChanged: () => oj.v,
+       warmText: () => Cj.h,
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L420-L423` → after: `L655-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L655-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L655-L658) · [Before (L420-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L420-L423)

```diff
-     var uE = XE(105),
-       OE = (XE(41732), XE(1394)),
-       pE = XE(42063),
-       lE = XE(460);
+     var Qk = Gk(87),
+       hk = (Gk(42118), Gk(1298)),
+       ck = Gk(42469),
+       xk = Gk(450);
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L425-L440` → after: `L660-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L660-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L660-L675) · [Before (L425-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L425-L440)

```diff
-     var DE = XE(33),
-       qE = XE(6445),
-       CE = XE(42057),
-       IE = XE(1649),
-       cE = XE(743),
-       LE = XE(469),
-       ME = XE(751);
-     const eE = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...ME.l.map((EE => `${EE} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "S … [truncated]
-     var AE = XE(7843),
-       PE = XE(41392),
-       oE = XE(43524);
-     const JE = oE.Gb / 4,
-       TE = oE.l.PlaySound,
-       yE = oE.l.SoundReset,
-       bE = AE.eb.ReplayFailed,
-       HE = AE.eb.RecorderEvent;
+     var Jk = Gk(27),
+       dk = Gk(6398),
+       Zk = Gk(42463),
+       jk = Gk(1542),
+       Mk = Gk(732),
+       nk = Gk(456),
+       ek = Gk(741);
+     const Xk = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...ek.k.map((kk => `${kk} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "S … [truncated]
+     var Uk = Gk(7786),
+       gk = Gk(41746),
+       lk = Gk(43969);
+     const pk = lk.Mb / 4,
+       qk = lk.m.PlaySound,
+       Ck = lk.m.SoundReset,
+       Rk = Uk.ob.ReplayFailed,
+       Pk = Uk.ob.RecorderEvent;
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L444` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L679) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L444)

```diff
-         this.core = EE, this.memory = mE, this.audio = XE, this.serverIds = new Int32Array(256).fill(oE.fd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
+         this.core = kk, this.memory = mk, this.audio = Gk, this.serverIds = new Int32Array(256).fill(lk._c), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L449` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L684) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L449)

```diff
-         return this.scratchPtr < 0 && (this.scratchPtr = this.core.sEE(), this.ensureViews()), this.scratchPtr
+         return this.scratchPtr < 0 && (this.scratchPtr = this.core.Y5(), this.ensureViews()), this.scratchPtr
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L462` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L697) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L462)

```diff
-         return oE.s.localId(this.apiView, 0)
+         return lk.r.localId(this.apiView, 0)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L465` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L700) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L465)

```diff
-         return oE.s.localDeaths(this.apiView, 0)
+         return lk.r.localDeaths(this.apiView, 0)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L469-L471` → after: `L704-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L704-L706) · [Before (L469-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L469-L471)

```diff
-           mE = oE.s.entRenderPtr(EE, 0),
-           XE = oE.s.entVisPtr(EE, 0),
-           uE = oE.s.entCapacity(EE, 0);
+           mk = lk.r.entRenderPtr(kk, 0),
+           Gk = lk.r.entVisPtr(kk, 0),
+           Qk = lk.r.entCapacity(kk, 0);
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L476` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L711) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L476)

```diff
-           this.renderCapacity = EE && OE ? uE : 0, this.render = EE && OE ? EE : new Float32Array(0), this.vis = EE && OE ? OE : new Uint8Array(0)
+           this.renderCapacity = kk && hk ? Qk : 0, this.render = kk && hk ? kk : new Float32Array(0), this.vis = kk && hk ? hk : new Uint8Array(0)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L481` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L716) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L481)

```diff
-           return (0, PE.m)(EE, this.memory().buffer, mE, XE, uE)
+           return (0, gk.r)(kk, this.memory().buffer, mk, Gk, Qk)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L488` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L723) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L488)

```diff
-           return (0, PE.d)(this.memory().buffer, EE, mE, XE, uE)
+           return (0, gk.g)(this.memory().buffer, kk, mk, Gk, Qk)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L496` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L731) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L496)

```diff
-         return (null === uE || void 0 === uE ? void 0 : uE.buffer) === this.memory().buffer && uE.byteOffset === XE && uE.byteLength >= EE ? uE : (this.scratchView = this.memoryData(XE, EE, 8, mE), this.scratchView)
+         return (null === Qk || void 0 === Qk ? void 0 : Qk.buffer) === this.memory().buffer && Qk.byteOffset === Gk && Qk.byteLength >= kk ? Qk : (this.scratchView = this.memoryData(Gk, kk, 8, mk), this.scratchView)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L499` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L734) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L499)

```diff
-         this.keepCorruption(new PE.c(EE))
+         this.keepCorruption(new gk.e(kk))
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L502` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L737) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L502)

```diff
-         if (!(EE instanceof PE.c)) throw EE;
+         if (!(kk instanceof gk.e)) throw kk;
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L520-L521` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L755-L756) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L520-L521)

```diff
-             OE = qE + AE.db;
-           if (XE === oE.l.EntitySpawned) {
+             hk = dk + Uk.kb;
+           if (Gk === lk.m.EntitySpawned) {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L523-L527` → after: `L758-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L758-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L758-L762) · [Before (L523-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L523-L527)

```diff
-             if (uE !== oE.Kb.BYTES) throw iE(XE, qE, uE);
-             const EE = oE.Kb.serverId(pE, OE);
-             this.spawned(EE, oE.Kb.index(pE, OE), oE.Kb.kind(pE, OE)), null === (lE = mE.entityAdded) || void 0 === lE || lE.call(mE, EE)
-           } else if ((XE === oE.l.ChunkSlot || XE === oE.l.EntityInfoChanged) && !(0, oE.ne)(XE, pE, OE, uE, mE)) throw iE(XE, qE, uE);
-           qE = OE + (0, AE.Ce)(uE)
+             if (Qk !== lk.Rb.BYTES) throw Sk(Gk, dk, Qk);
+             const kk = lk.Rb.serverId(ck, hk);
+             this.spawned(kk, lk.Rb.index(ck, hk), lk.Rb.kind(ck, hk)), null === (xk = mk.entityAdded) || void 0 === xk || xk.call(mk, kk)
+           } else if ((Gk === lk.m.ChunkSlot || Gk === lk.m.EntityInfoChanged) && !(0, lk.ae)(Gk, ck, hk, Qk, mk)) throw Sk(Gk, dk, Qk);
+           dk = hk + (0, Uk.Le)(Qk)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L533` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L768) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L533)

```diff
-           throw DE instanceof PE.c && (this.corruption ??= DE), DE
+           throw Jk instanceof gk.e && (this.corruption ??= Jk), Jk
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L542-L544` → after: `L777-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L777-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L777-L779) · [Before (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L542-L544)

```diff
-             pE = OE + AE.db;
-           if ((65535 & EE) === oE.l.EntityDespawned && EE >>> 16 === oE.Kb.BYTES) {
-             const EE = oE.Kb.serverId(XE, pE);
+             ck = hk + Uk.kb;
+           if ((65535 & kk) === lk.m.EntityDespawned && kk >>> 16 === lk.Rb.BYTES) {
+             const kk = lk.Rb.serverId(Gk, ck);
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L546` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L781) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L546)

```diff
-             if (this.despawned(EE, oE.Kb.index(XE, pE))) null === (uE = mE.entityRemoved) || void 0 === uE || uE.call(mE, EE)
+             if (this.despawned(kk, lk.Rb.index(Gk, ck))) null === (Qk = mk.entityRemoved) || void 0 === Qk || Qk.call(mk, kk)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L548` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L783) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L548)

```diff
-           OE = pE + (0, AE.Ce)(EE >>> 16)
+           hk = ck + (0, Uk.Le)(kk >>> 16)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L565` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L800) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L565)

```diff
-             QE = hE + AE.db,
+             Tk = Lk + Uk.kb,
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L569-L570` → after: `L804-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L804-L805) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L569-L570)

```diff
-             let qE = QE + (0, AE.Ce)(zE);
-             for (UE++; qE < uE && UE < OE.length && pE[UE] === qE && DE.joins(OE[UE]);) qE += AE.db + (0, AE.Ce)(lE.getUint32(qE, !0) >>> 16), UE++;
+             let dk = Tk + (0, Uk.Le)(Ik);
+             for (Hk++; dk < Qk && Hk < hk.length && ck[Hk] === dk && Jk.joins(hk[Hk]);) dk += Uk.kb + (0, Uk.Le)(xk.getUint32(dk, !0) >>> 16), Hk++;
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L580` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L815) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L580)

```diff
-           else if (jE === AE.eb.LocalPlayerBound) {
+           else if (ik === Uk.ob.LocalPlayerBound) {
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L582` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L817) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L582)

```diff
-             if (zE !== AE.Wb) throw iE(jE, hE, zE);
+             if (Ik !== Uk.Yb) throw Sk(ik, Lk, Ik);
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L584` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L819) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L584)

```diff
-           } else if (jE === AE.eb.LocalHurt) {
+           } else if (ik === Uk.ob.LocalHurt) {
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L586` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L821) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L586)

```diff
-             if (zE !== AE.Tb) throw iE(jE, hE, zE);
+             if (Ik !== Uk.Xb) throw Sk(ik, Lk, Ik);
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L588` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L823) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L588)

```diff
-           } else if (jE === AE.eb.AttackHit) {
+           } else if (ik === Uk.ob.AttackHit) {
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L590` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L825) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L590)

```diff
-             if (zE !== AE.l) throw iE(jE, hE, zE);
+             if (Ik !== Uk.o) throw Sk(ik, Lk, Ik);
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L595-L596` → after: `L830-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L830-L831) · [Before (L595-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L595-L596)

```diff
-             null === (IE = mE.attackHit) || void 0 === IE || IE.call(mE, EE, XE, uE, 0 !== (OE & AE.w.Crit), 0 !== (OE & AE.w.HitSelf))
-           } else if (jE === AE.eb.PhysicsType) {
+             null === (jk = mk.attackHit) || void 0 === jk || jk.call(mk, kk, Gk, Qk, 0 !== (hk & Uk.B.Crit), 0 !== (hk & Uk.B.HitSelf))
+           } else if (ik === Uk.ob.PhysicsType) {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L598` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L833) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L598)

```diff
-             if (zE !== AE.vc) throw iE(jE, hE, zE);
+             if (Ik !== Uk.yc) throw Sk(ik, Lk, Ik);
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L600` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L835) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L600)

```diff
-           } else if (jE === AE.eb.VehicleEffect) {
+           } else if (ik === Uk.ob.VehicleEffect) {
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L605` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L840) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L605)

```diff
-           } else if (jE === AE.eb.ZoomChanged) {
+           } else if (ik === Uk.ob.ZoomChanged) {
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L607` → after: `L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L842) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L607)

```diff
-             if (zE !== AE.me) throw iE(jE, hE, zE);
+             if (Ik !== Uk.ne) throw Sk(ik, Lk, Ik);
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L609` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L844) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L609)

```diff
-           } else if (jE === AE.eb.ZoomDisabled) {
+           } else if (ik === Uk.ob.ZoomDisabled) {
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L613` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L848) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L613)

```diff
-           } else if (jE === AE.eb.BhopDisabled) {
+           } else if (ik === Uk.ob.BhopDisabled) {
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L617` → after: `L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L852) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L617)

```diff
-           } else if (jE === AE.eb.GameCamera) {
+           } else if (ik === Uk.ob.GameCamera) {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L620` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L855) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L620)

```diff
-           } else if (jE === oE.l.ChunkSlot || jE === oE.l.EntityInfoChanged);
+           } else if (ik === lk.m.ChunkSlot || ik === lk.m.EntityInfoChanged);
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L628-L629` → after: `L863-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L863-L864) · [Before (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L628-L629)

```diff
-           } else if (jE >= oE.td && jE <= oE.xd && jE !== AE.eb.EnvLighting) {
-             if (!(0, oE.ne)(jE, lE, QE, zE, mE)) throw iE(jE, hE, zE);
+           } else if (ik >= lk.od && ik <= lk.qd && ik !== Uk.ob.EnvLighting) {
+             if (!(0, lk.ae)(ik, xk, Tk, Ik, mk)) throw Sk(ik, Lk, Ik);
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L636` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L871) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L636)

```diff
-           hE = QE + (0, AE.Ce)(zE)
+           Lk = Tk + (0, Uk.Le)(Ik)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L643` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L878) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L643)

```diff
-         const mE = oE.s.audioViewPtr(this.apiView, 0),
+         const mk = lk.r.audioViewPtr(this.apiView, 0),
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L646` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L881) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L646)

```diff
-         (null === (EE = uE) || void 0 === EE ? void 0 : EE.buffer) === XE && uE.byteOffset === mE || (uE = (0, PE.d)(XE, mE, oE.w.BYTES, 8, "the audio view"), this.audioView = uE), uE && this.audio.applyListener(uE)
+         (null === (kk = Qk) || void 0 === kk ? void 0 : kk.buffer) === Gk && Qk.byteOffset === mk || (Qk = (0, gk.g)(Gk, mk, lk.v.BYTES, 8, "the audio view"), this.audioView = Qk), Qk && this.audio.applyListener(Qk)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L649` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L884) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L649)

```diff
-         return this.indexById.get("number" === typeof EE ? EE : +EE)
+         return this.indexById.get("number" === typeof kk ? kk : +kk)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L652` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L887) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L652)

```diff
-         return EE !== oE.fd && EE === oE.s.localId(this.apiView, 0)
+         return kk !== lk._c && kk === lk.r.localId(this.apiView, 0)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L656` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L891) · [Before (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L656)

```diff
-         return this.readPosition("number" === typeof EE ? EE : +EE, mE) ? mE : null
+         return this.readPosition("number" === typeof kk ? kk : +kk, mk) ? mk : null
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L661` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L896) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L661)

```diff
-           for (let EE = 0; EE < 3; EE++) mE[EE] = oE.s.localPos(XE, 0, EE);
+           for (let kk = 0; kk < 3; kk++) mk[kk] = lk.r.localPos(Gk, 0, kk);
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L671` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L906) · [Before (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L671)

```diff
-         for (let pE = 0; pE < 3; pE++) mE[pE] = this.render[OE + pE] + oE.s.origin(XE, 0, pE);
+         for (let ck = 0; ck < 3; ck++) mk[ck] = this.render[hk + ck] + lk.r.origin(Gk, 0, ck);
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L682` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L917) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L682)

```diff
-         return 0 === XE ? null : 0 !== (XE & oE.me.Alive)
+         return 0 === Gk ? null : 0 !== (Gk & lk.Yd.Alive)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L686` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L921) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L686)

```diff
-         return void 0 === mE ? this.isLocal("number" === typeof EE ? EE : +EE) ? "Player" : null : zE(this.kinds[mE])
+         return void 0 === mk ? this.isLocal("number" === typeof kk ? kk : +kk) ? "Player" : null : Ik(this.kinds[mk])
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L689` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L924) · [Before (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L689)

```diff
-         if (mE >= 1048576) throw new PE.c(`entity ${EE} spawned at index ${mE}`);
+         if (mk >= 1048576) throw new gk.e(`entity ${kk} spawned at index ${mk}`);
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L694` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L929) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L694)

```diff
-         return this.indexById.get(EE) === mE && (this.indexById.delete(EE), XE = !0), mE < this.serverIds.length && this.serverIds[mE] === EE && (this.serverIds[mE] = oE.fd, this.kinds[mE] = 0, this.idStr[mE] = null), XE
+         return this.indexById.get(kk) === mk && (this.indexById.delete(kk), Gk = !0), mk < this.serverIds.length && this.serverIds[mk] === kk && (this.serverIds[mk] = lk._c, this.kinds[mk] = 0, this.idStr[mk] = null), Gk
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L701` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L936) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L701)

```diff
-         const uE = new Int32Array(XE).fill(oE.fd);
+         const Qk = new Int32Array(Gk).fill(lk._c);
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L713` → after: `L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L948) · [Before (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L713)

```diff
-         this.buffer = EE, this.viewPtr < 0 && (this.viewPtr = this.core.B_()), this.view = new DataView(EE, this.viewPtr, oE.s.BYTES), this.rereadDirectory()
+         this.buffer = kk, this.viewPtr < 0 && (this.viewPtr = this.core.Iy()), this.view = new DataView(kk, this.viewPtr, lk.r.BYTES), this.rereadDirectory()
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L718` → after: `L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L953) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L718)

```diff
-       return EE >>> oE.d === oE.o.Item
+       return kk >>> lk.d === lk.p.Item
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L725-L729` → after: `L960-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L960-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L960-L964) · [Before (L725-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L725-L729)

```diff
-         case oE.o.Lifeform:
-           return null !== (mE = cE.g[uE]) && void 0 !== mE ? mE : null;
-         case oE.o.Throwable:
-           return null !== (XE = eE[uE]) && void 0 !== XE ? XE : null;
-         case oE.o.Mesh:
+         case lk.p.Lifeform:
+           return null !== (mk = Mk.g[Qk]) && void 0 !== mk ? mk : null;
+         case lk.p.Throwable:
+           return null !== (Gk = Xk[Qk]) && void 0 !== Gk ? Gk : null;
+         case lk.p.Mesh:
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L731` → after: `L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L966) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L731)

```diff
-         case oE.o.Audio:
+         case lk.p.Audio:
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L733` → after: `L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L968) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L733)

```diff
-         case oE.o.Item:
+         case lk.p.Item:
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L742` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L977) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L742)

```diff
-       if (XE < AE.Rd.HEAD_BYTES) return null;
+       if (Gk < Uk.Yd.HEAD_BYTES) return null;
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L746-L747` → after: `L981-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L981-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L981-L982) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L746-L747)

```diff
-         lE = AE.Rd.HEAD_BYTES + (0, AE.Ce)(OE);
-       if (uE !== AE.Rd.UPDATE && uE !== AE.Rd.REMOVE || OE > XE || lE + pE > XE) return null;
+         xk = Uk.Yd.HEAD_BYTES + (0, Uk.Le)(hk);
+       if (Qk !== Uk.Yd.UPDATE && Qk !== Uk.Yd.REMOVE || hk > Gk || xk + ck > Gk) return null;
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L754` → after: `L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L989) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L754)

```diff
-         name: UE(AE.Rd.HEAD_BYTES, OE),
+         name: Hk(Uk.Yd.HEAD_BYTES, hk),
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L760-L770` → after: `L995-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L995-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L995-L1005) · [Before (L760-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L760-L770)

```diff
-       return new PE.c(`event ${EE} at ${mE} of ${XE} bytes`)
-     }
-     var sE = XE(42235),
-       RE = XE(441);
-     var BE = XE(5845),
-       fE = XE(42084),
-       KE = XE(2647),
-       gE = XE(12553),
-       WE = XE(43883),
-       xE = XE(2595),
-       NE = XE(41986);
+       return new gk.e(`event ${kk} at ${mk} of ${Gk} bytes`)
+     }
+     var uk = Gk(42649),
+       Dk = Gk(434);
+     var ak = Gk(38854),
+       wk = Gk(42489),
+       Ek = Gk(2590),
+       Yk = Gk(12781),
+       Ok = Gk(44323),
+       Kk = Gk(2542),
+       bk = Gk(42382);
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L807` → after: `L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1042) · [Before (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L807)

```diff
-     var Lm = XE(42286);
+     var em = Gk(42704);
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L812` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1047) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L812)

```diff
-       return Math.abs(mE - OE) < 1e-9 ? mE : OE
+       return Math.abs(mk - hk) < 1e-9 ? mk : hk
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L816` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1051) · [Before (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L816)

```diff
-         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.uG = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
+         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.pY = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L861` → after: `L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1096) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L861)

```diff
-           this.phase = "hold", this.uG = 0, uE = Math.max(0, EE - OE), XE = !0
+           this.phase = "hold", this.pY = 0, Qk = Math.max(0, kk - hk), Gk = !0
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L865-L866` → after: `L1100-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1100-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1100-L1101) · [Before (L865-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L865-L866)

```diff
-           this.uG += uE;
-           const EE = Math.min(this.uG - this.holdMs, this.sinceTurnMs - Em);
+           this.pY += Qk;
+           const kk = Math.min(this.pY - this.holdMs, this.sinceTurnMs - mm);
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L874-L875` → after: `L1109-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1109-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1109-L1110) · [Before (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L874-L875)

```diff
-       Gw: 0,
-       mG: 0
+       mY: 0,
+       ZY: 0
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L911` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1146) · [Before (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L911)

```diff
-       return "string" === typeof EE ? EE : Jm(EE, 3) ? zm(EE) : void 0
+       return "string" === typeof kk ? kk : qm(kk, 3) ? Im(kk) : void 0
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L937` → after: `L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1172) · [Before (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L937)

```diff
-       if (void 0 !== EE) return "string" === typeof EE ? ym.includes(EE) ? EE : void 0 : Jm(EE, 4) ? [hm(EE[0], 0, 1, 0), hm(EE[1], Cm, Im, 0), hm(EE[2], 0, 1, 1), hm(EE[3], Cm, Im, 1)] : "linear"
+       if (void 0 !== kk) return "string" === typeof kk ? om.includes(kk) ? kk : void 0 : qm(kk, 4) ? [Lm(kk[0], 0, 1, 0), Lm(kk[1], jm, Mm, 0), Lm(kk[2], 0, 1, 1), Lm(kk[3], jm, Mm, 1)] : "linear"
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L957` → after: `L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1192) · [Before (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L957)

```diff
-         holdMs: hm(null !== (mE = EE.holdMs) && void 0 !== mE ? mE : 0, 0, XE, 0),
+         holdMs: Lm(null !== (mk = kk.holdMs) && void 0 !== mk ? mk : 0, 0, Gk, 0),
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L994-L995` → after: `L1229-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1229-L1230) · [Before (L994-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L994-L995)

```diff
-     var wm = XE(42288),
-       Gm = XE(41793);
+     var Nm = Gk(42706),
+       Wm = Gk(42199);
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1003` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1238) · [Before (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1003)

```diff
-       return null !== (XE = EE.fov) && void 0 !== XE ? XE : mE.getDefaultFov()
+       return null !== (Gk = kk.fov) && void 0 !== Gk ? Gk : mk.getDefaultFov()
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1018` → after: `L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1253) · [Before (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1018)

```diff
-         this.settings = EE, this.NI = mE, this.targets = XE, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.sK = [0, 0, 0, 0, 0, 0], this.started = !1, this.a … [truncated]
+         this.settings = kk, this.hM = mk, this.targets = Gk, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.qD = [0, 0, 0, 0, 0, 0], this.started = !1, this.a … [truncated]
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1022-L1025` → after: `L1257-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1257-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1257-L1260) · [Before (L1022-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1022-L1025)

```diff
-           heading: (0, NE.u)((0, xE.k)(null !== (OE = EE.viewHeading) && void 0 !== OE ? OE : 0)),
-           pitch: (0, NE.k)((0, xE.k)(null !== (pE = EE.viewElevation) && void 0 !== pE ? pE : 45))
-         }, this.closestDistance = null !== (lE = EE.closestDistance) && void 0 !== lE ? lE : Math.min(6, null !== (UE = EE.furthestDistance) && void 0 !== UE ? UE : 1 / 0), this.furthestDistance = null !== (DE = EE.furthestDistance) && void 0 !== DE ? DE : Math.max(64, this.close … [truncated]
-         const qE = (0, NE.h)(this.base.heading, this.base.pitch, this.forward),
+           heading: (0, bk.u)((0, Kk.j)(null !== (hk = kk.viewHeading) && void 0 !== hk ? hk : 0)),
+           pitch: (0, bk.i)((0, Kk.j)(null !== (ck = kk.viewElevation) && void 0 !== ck ? ck : 45))
+         }, this.closestDistance = null !== (xk = kk.closestDistance) && void 0 !== xk ? xk : Math.min(6, null !== (Hk = kk.furthestDistance) && void 0 !== Hk ? Hk : 1 / 0), this.furthestDistance = null !== (Jk = kk.furthestDistance) && void 0 !== Jk ? Jk : Math.max(64, this.close … [truncated]
+         const dk = (0, bk.e)(this.base.heading, this.base.pitch, this.forward),
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1032-L1035` → after: `L1267-L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1267-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1267-L1270) · [Before (L1032-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1032-L1035)

```diff
-         this.placeGoal(null !== (uE = this.settings.fov) && void 0 !== uE ? uE : this.NI.getBaseFov()), this.goal[4] = (0, NE.B)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
-         const pE = null !== (OE = this.settings.smoothMs) && void 0 !== OE ? OE : 400;
-         !this.started || pE < 1 ? (nm(this.goal, this.smoothed), this.sK.fill(0), this.started = !0) : Ym(this.smoothed, this.sK, this.goal, pE, EE), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, NE.k)(this.smoothed[5]), mE.apply(this.angles, XE);
-         const lE = (0, NE.h)(XE.heading, XE.pitch, this.forward);
+         this.placeGoal(null !== (Qk = this.settings.fov) && void 0 !== Qk ? Qk : this.hM.getBaseFov()), this.goal[4] = (0, bk.A)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
+         const ck = null !== (hk = this.settings.smoothMs) && void 0 !== hk ? hk : 400;
+         !this.started || ck < 1 ? (Vm(this.goal, this.smoothed), this.qD.fill(0), this.started = !0) : Am(this.smoothed, this.qD, this.goal, ck, kk), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, bk.i)(this.smoothed[5]), mk.apply(this.angles, Gk);
+         const xk = (0, bk.e)(Gk.heading, Gk.pitch, this.forward);
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1037` → after: `L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1272) · [Before (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1037)

```diff
-         XE.fov = Vm(this.settings, this.NI)
+         Gk.fov = zm(this.settings, this.hM)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1040` → after: `L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1275) · [Before (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1040)

```diff
-         EE instanceof km && (nm(EE.goal, this.goal), nm(EE.smoothed, this.smoothed), nm(EE.sK, this.sK), this.framedTargets = EE.framedTargets, this.started = EE.started)
+         kk instanceof ym && (Vm(kk.goal, this.goal), Vm(kk.smoothed, this.smoothed), Vm(kk.qD, this.qD), this.framedTargets = kk.framedTargets, this.started = kk.started)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1043` → after: `L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1278) · [Before (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1043)

```diff
-         this.sK.fill(0), this.started = !1
+         this.qD.fill(0), this.started = !1
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1054` → after: `L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1289) · [Before (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1054)

```diff
-           const EE = this.targets.aimPoint(this.NI.localPlayerId);
+           const kk = this.targets.aimPoint(this.hM.localPlayerId);
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1070-L1073` → after: `L1305-L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1305-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1305-L1308) · [Before (L1070-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1070-L1073)

```diff
-         const pE = Math.tan((0, xE.k)(EE) / 2),
-           lE = Math.atan(pE * (!0 === this.settings.letterbox ? Gm.c : 1)),
-           UE = Math.atan(pE * this.NI.getAspectRatio()),
-           DE = (OE + (null !== (mE = this.settings.padding) && void 0 !== mE ? mE : 2)) / Math.sin(Math.min(lE, UE));
+         const ck = Math.tan((0, Kk.j)(kk) / 2),
+           xk = Math.atan(ck * (!0 === this.settings.letterbox ? Wm.i : 1)),
+           Hk = Math.atan(ck * this.hM.getAspectRatio()),
+           Jk = (hk + (null !== (mk = this.settings.padding) && void 0 !== mk ? mk : 2)) / Math.sin(Math.min(xk, Hk));
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1085` → after: `L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1320) · [Before (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1085)

```diff
-         this.limits = EE, this.yawOffset = 0, this.pitchOffset = 0, this.fN = 0, this.pointedAt = null
+         this.limits = kk, this.yawOffset = 0, this.pitchOffset = 0, this.jK = 0, this.pointedAt = null
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1088` → after: `L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1323) · [Before (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1088)

```diff
-         this.limits && (this.yawOffset = EE.yawOffset, this.pitchOffset = EE.pitchOffset, this.fN = EE.fN)
+         this.limits && (this.yawOffset = kk.yawOffset, this.pitchOffset = kk.pitchOffset, this.jK = kk.jK)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1093-L1095` → after: `L1328-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1328-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1328-L1330) · [Before (L1093-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1093-L1095)

```diff
-         const uE = Number.isFinite(mE.Gw) ? mE.Gw : 0,
-           OE = Number.isFinite(mE.mG) ? mE.mG : 0;
-         if (mE.pointedAt) this.fN = 0, this.pointedAt = {
+         const Qk = Number.isFinite(mk.mY) ? mk.mY : 0,
+           hk = Number.isFinite(mk.ZY) ? mk.ZY : 0;
+         if (mk.pointedAt) this.jK = 0, this.pointedAt = {
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1099` → after: `L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1334) · [Before (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1099)

```diff
-         else if (0 !== uE || 0 !== OE) this.fN = 0, this.yawOffset += uE, this.pitchOffset += OE;
+         else if (0 !== Qk || 0 !== hk) this.jK = 0, this.yawOffset += Qk, this.pitchOffset += hk;
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1101-L1102` → after: `L1336-L1337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1336-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1336-L1337) · [Before (L1101-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1101-L1102)

```diff
-           const mE = Math.max(0, this.fN + EE - 200) - Math.max(0, this.fN - 200);
-           if (this.fN += EE, void 0 !== XE.returnMs && mE > 0) {
+           const mk = Math.max(0, this.jK + kk - 200) - Math.max(0, this.jK - 200);
+           if (this.jK += kk, void 0 !== Gk.returnMs && mk > 0) {
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1112` → after: `L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1347) · [Before (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1112)

```diff
-           const mE = (0, xE.k)(EE.maxYaw);
+           const mk = (0, Kk.j)(kk.maxYaw);
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1115` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1350) · [Before (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1115)

```diff
-         const mE = (0, xE.k)(EE.maxPitch);
+         const mk = (0, Kk.j)(kk.maxPitch);
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1120` → after: `L1355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1355) · [Before (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1120)

```diff
-         const XE = (0, NE.k)(EE.pitch + this.pitchOffset);
+         const Gk = (0, bk.i)(kk.pitch + this.pitchOffset);
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1124` → after: `L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1359) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1124)

```diff
-         mE.heading = (0, NE.u)(EE.heading - this.yawOffset), mE.pitch = (0, NE.k)(EE.pitch - this.pitchOffset)
+         mk.heading = (0, bk.u)(kk.heading - this.yawOffset), mk.pitch = (0, bk.i)(kk.pitch - this.pitchOffset)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1152` → after: `L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1387) · [Before (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1152)

```diff
-       for (let lE = 0; lE < 3; lE++) pE[lE] = OE ? EE[lE] * uE : XE[lE] - mE[lE];
+       for (let xk = 0; xk < 3; xk++) ck[xk] = hk ? kk[xk] * Qk : Gk[xk] - mk[xk];
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1175-L1178` → after: `L1410-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1410-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1410-L1413) · [Before (L1175-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1175-L1178)

```diff
-       const UE = pE ? EE : 2 * mE - XE,
-         DE = lE ? XE : 2 * mE - EE,
-         qE = pE ? uE : OE,
-         CE = lE ? OE : uE,
+       const Hk = ck ? kk : 2 * mk - Gk,
+         Jk = xk ? Gk : 2 * mk - kk,
+         dk = ck ? Qk : hk,
+         Zk = xk ? hk : Qk,
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1197` → after: `L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1432) · [Before (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1197)

```diff
-       return Math.abs(EE.pitch) >= NE.b
+       return Math.abs(kk.pitch) >= bk.c
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1227` → after: `L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1462) · [Before (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1227)

```diff
-         !lE && pE > 0 && ("tangent" === qE && this.liveTangent(EE, UE), "tangent" === CE && this.liveTangent(EE, DE)), "none" === qE ? (0, NE.n)(DE, UE) : "none" === CE && (0, NE.n)(UE, DE);
+         !xk && ck > 0 && ("tangent" === dk && this.liveTangent(kk, Hk), "tangent" === Zk && this.liveTangent(kk, Jk)), "none" === dk ? (0, bk.l)(Jk, Hk) : "none" === Zk && (0, bk.l)(Hk, Jk);
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1230-L1232` → after: `L1465-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1465-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1465-L1467) · [Before (L1230-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1230-L1232)

```diff
-           LE = (0, NE.B)(UE.heading, DE.heading),
-           ME = pX(EE, IE ? (0, NE.B)(UE.heading, this.beforeAngles.heading) : 0, UE.heading, LE, cE ? (0, NE.B)(LE, this.afterAngles.heading) : 0, IE, cE);
-         XE.heading = (0, NE.u)(ME), XE.pitch = (0, NE.k)(pX(EE, this.beforeAngles.pitch, UE.pitch, DE.pitch, this.afterAngles.pitch, IE, cE))
+           nk = (0, bk.A)(Hk.heading, Jk.heading),
+           ek = xG(kk, jk ? (0, bk.A)(Hk.heading, this.beforeAngles.heading) : 0, Hk.heading, nk, Mk ? (0, bk.A)(nk, this.afterAngles.heading) : 0, jk, Mk);
+         Gk.heading = (0, bk.u)(ek), Gk.pitch = (0, bk.i)(xG(kk, this.beforeAngles.pitch, Hk.pitch, Jk.pitch, this.afterAngles.pitch, jk, Mk))
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1244` → after: `L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1479) · [Before (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1244)

```diff
-         if (OE.lookDirection) return (0, NE.p)(OE.lookDirection, uE), "aim";
+         if (hk.lookDirection) return (0, bk.m)(hk.lookDirection, Qk), "aim";
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1247` → after: `L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1482) · [Before (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1247)

```diff
-           if (EE) return (0, NE.s)(mE, EE, uE), "aim"
+           if (kk) return (0, bk.q)(mk, kk, Qk), "aim"
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1250` → after: `L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1485) · [Before (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1250)

```diff
-         return pE ? ((0, NE.n)(pE, uE), "tangent") : "none"
+         return ck ? ((0, bk.l)(ck, Qk), "tangent") : "none"
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1257` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1492) · [Before (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1257)

```diff
-         return dm(OE) > 1e-9 ? ((0, NE.p)(OE, mE), !0) : !(EX(XE, uE) < Zm) && ((0, NE.p)(XX(XE, uE, EE.u < .5 ? EE.toTangent : EE.fromTangent, OE), mE), !0)
+         return rm(hk) > 1e-9 ? ((0, bk.m)(hk, mk), !0) : !(mG(Gk, Qk) < fm) && ((0, bk.m)(QG(Gk, Qk, kk.u < .5 ? kk.toTangent : kk.fromTangent, hk), mk), !0)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1262` → after: `L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1497) · [Before (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1262)

```diff
-         if (dm(OE) > 1e-9) return (0, NE.p)(OE, {
+         if (rm(hk) > 1e-9) return (0, bk.m)(hk, {
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1266-L1267` → after: `L1501-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1501-L1502) · [Before (L1266-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1266-L1267)

```diff
-         const pE = null !== (uE = this.restDirectionTo(XE, XE + 1, EE, mE)) && void 0 !== uE ? uE : this.restDirectionTo(XE, XE - 1, EE, mE);
-         return pE ? (0, NE.p)(pE, {
+         const ck = null !== (Qk = this.restDirectionTo(Gk, Gk + 1, kk, mk)) && void 0 !== Qk ? Qk : this.restDirectionTo(Gk, Gk - 1, kk, mk);
+         return ck ? (0, bk.m)(ck, {
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1287` → after: `L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1522) · [Before (L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1287)

```diff
-       }(EE.lookDirection, mE.lookDirection) : (uE = EE.lookAt, OE = mE.lookAt, "object" !== typeof uE || "object" !== typeof OE ? uE === OE : EX(uE, OE) < Zm);
+       }(kk.lookDirection, mk.lookDirection) : (Qk = kk.lookAt, hk = mk.lookAt, "object" !== typeof Qk || "object" !== typeof hk ? Qk === hk : mG(Qk, hk) < fm);
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1314` → after: `L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1549) · [Before (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1314)

```diff
-             easing: (0, Lm.q)(null !== (mE = EE.easing) && void 0 !== mE ? mE : "linear")
+             easing: (0, em.v)(null !== (mk = kk.easing) && void 0 !== mk ? mk : "linear")
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1328-L1331` → after: `L1563-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1563-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1563-L1566) · [Before (L1328-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1328-L1331)

```diff
-             const lE = null !== EE && void 0 !== EE ? EE : uX(null !== XE && void 0 !== XE ? XE : mE, mE),
-               UE = null !== XE && void 0 !== XE ? XE : uX(null !== EE && void 0 !== EE ? EE : mE, mE),
-               DE = EE ? uE : OE,
-               qE = XE ? OE : uE,
+             const xk = null !== kk && void 0 !== kk ? kk : hG(null !== Gk && void 0 !== Gk ? Gk : mk, mk),
+               Hk = null !== Gk && void 0 !== Gk ? Gk : hG(null !== kk && void 0 !== kk ? kk : mk, mk),
+               Jk = kk ? Qk : hk,
+               dk = Gk ? hk : Qk,
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1368` → after: `L1603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1603) · [Before (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1368)

```diff
-         return XE.index = uE, XE.toIndex = OE, XE.segmentMs = pE, XE.u = pE > 0 ? (0, Lm.o)((EE - mE[uE].timeMs) / pE, mE[uE].easing) : 1, XE.curved = this.smooth && pE > 0, XE.beforeIndex = this.prevNodes[uE], XE.afterIndex = this.nextNodes[OE], XE.beforeMs = this.prevGaps[uE],  … [truncated]
+         return Gk.index = Qk, Gk.toIndex = hk, Gk.segmentMs = ck, Gk.u = ck > 0 ? (0, em.s)((kk - mk[Qk].timeMs) / ck, mk[Qk].easing) : 1, Gk.curved = this.smooth && ck > 0, Gk.beforeIndex = this.prevNodes[Qk], Gk.afterIndex = this.nextNodes[hk], Gk.beforeMs = this.prevGaps[Qk],  … [truncated]
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1382` → after: `L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1617) · [Before (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1382)

```diff
-         return null !== (XE = this.nodes[EE].keyframe.fov) && void 0 !== XE ? XE : mE
+         return null !== (Gk = this.nodes[kk].keyframe.fov) && void 0 !== Gk ? Gk : mk
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1387` → after: `L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1622) · [Before (L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1387)

```diff
-         return uE >= 0 && uE <= XE ? uE : this.loopMs <= 0 || XE < 2 ? -1 : uE < 0 ? XE - 1 : 1
+         return Qk >= 0 && Qk <= Gk ? Qk : this.loopMs <= 0 || Gk < 2 ? -1 : Qk < 0 ? Gk - 1 : 1
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1395` → after: `L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1630) · [Before (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1395)

```diff
-         const uE = 0 === EE ? XE : EE;
+         const Qk = 0 === kk ? Gk : kk;
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1405` → after: `L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1640) · [Before (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1405)

```diff
-         this.NI = EE, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = mE => EE.getEntityPosition(mE), this.readAimP … [truncated]
+         this.hM = kk, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = mk => kk.getEntityPosition(mk), this.readAimP … [truncated]
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1408` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1643) · [Before (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1408)

```diff
-         return "string" !== typeof EE ? Jm(EE, 3) ? EE : null : this.resolve(EE, this.readAimPoint, this.lastAimPoints)
+         return "string" !== typeof kk ? qm(kk, 3) ? kk : null : this.resolve(kk, this.readAimPoint, this.lastAimPoints)
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1411-L1412` → after: `L1646-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1646-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1646-L1647) · [Before (L1411-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1411-L1412)

```diff
-         const mE = "string" === typeof EE ? this.NI.getEntityAimPoint(EE) : EE;
-         return mE && Jm(mE, 3) ? mE : null
+         const mk = "string" === typeof kk ? this.hM.getEntityAimPoint(kk) : kk;
+         return mk && qm(mk, 3) ? mk : null
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1418-L1419` → after: `L1653-L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1653-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1653-L1654) · [Before (L1418-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1418-L1419)

```diff
-         const mE = CX(this.lastHeadings, EE, this.NI.getEntityHeading(EE));
-         return void 0 !== mE ? mE : EE === this.NI.localPlayerId ? 0 : this.heading(this.NI.localPlayerId)
+         const mk = jG(this.lastHeadings, kk, this.hM.getEntityHeading(kk));
+         return void 0 !== mk ? mk : kk === this.hM.localPlayerId ? 0 : this.heading(this.hM.localPlayerId)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1423` → after: `L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1658) · [Before (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1423)

```diff
-         return null !== (mE = CX(this.lastPitches, EE, this.NI.getEntityPitch(EE))) && void 0 !== mE ? mE : 0
+         return null !== (mk = jG(this.lastPitches, kk, this.hM.getEntityPitch(kk))) && void 0 !== mk ? mk : 0
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1427` → after: `L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1662) · [Before (L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1427)

```diff
-         return null !== (mE = CX(this.lastLookHeadings, EE, this.NI.getEntityLookHeading(EE))) && void 0 !== mE ? mE : this.heading(EE)
+         return null !== (mk = jG(this.lastLookHeadings, kk, this.hM.getEntityLookHeading(kk))) && void 0 !== mk ? mk : this.heading(kk)
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1432` → after: `L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1667) · [Before (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1432)

```diff
-         return uE && Jm(uE, 3) ? (OE || (OE = [0, 0, 0], XE.set(EE, OE)), OE[0] = uE[0], OE[1] = uE[1], OE[2] = uE[2], OE) : OE || (EE === this.NI.localPlayerId ? null : this.resolve(this.NI.localPlayerId, mE, XE))
+         return Qk && qm(Qk, 3) ? (hk || (hk = [0, 0, 0], Gk.set(kk, hk)), hk[0] = Qk[0], hk[1] = Qk[1], hk[2] = Qk[2], hk) : hk || (kk === this.hM.localPlayerId ? null : this.resolve(this.hM.localPlayerId, mk, Gk))
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1448` → after: `L1683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1683) · [Before (L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1448)

```diff
-           UE = lE < 0 || pE <= lE ? pE : pE + (lE - pE) * Math.exp(-uE / 150);
+           Hk = xk < 0 || ck <= xk ? ck : ck + (xk - ck) * Math.exp(-Qk / 150);
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1454` → after: `L1689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1689) · [Before (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1454)

```diff
-       KmE(EE) {
+       Hmk(kk) {
```
