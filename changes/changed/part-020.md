# Changed — Bundle Modifications Report (Part 020 / 084)

- **Updated at**: `2026-12-08T00:10 JST`
- **Part**: `20 / 84` (**299** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (tjvbl.ddc90569 → c6caxy.bad429cd · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (88 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 84. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1276-L1277` → after: `L2040-L2041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2040-L2041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L2040-L2041) · [Before (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1276-L1277)

```diff
-       add(FF) {
-         return new KF(this.width + FF.width, this.height + FF.height)
+       _nextFlushDelay() {
+         return Math.max(KS(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1279-L1280` → after: `L2043-L2045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2043-L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L2043-L2045) · [Before (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1279-L1280)

```diff
-       subtract(FF) {
-         return new KF(this.width - FF.width, this.height - FF.height)
+       _hasQueuedRecords() {
+         const bb = this._instance.getPersistedProperty(fQ.LogsQueue);
+         return !!bb && bb.length > 0
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1282-L1283` → after: `L2047-L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2047-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L2047-L2053) · [Before (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1282-L1283)

```diff
-       scale(FF) {
-         return new KF(this.width * FF, this.height * FF)
+       shutdown(bb) {
+         var Lb = this;
+         return cQ((function*() {
+           Lb._flushTimer.clear();
+           const Qb = Lb.flush().catch((() => {}));
+           void 0 !== bb ? yield XV(Qb, bb): yield Qb
+         }))()
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1285-L1288` → after: `L2055-L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2055-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L2055-L2062) · [Before (L1285-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1285-L1288)

```diff
-       static Lerp(FF, cF, IF) {
-         const sF = FF.width + (cF.width - FF.width) * IF,
-           AF = FF.height + (cF.height - FF.height) * IF;
-         return new KF(sF, AF)
+       flushWithTimeout(bb) {
+         var Lb = this;
+         return cQ((function*() {
+           const Qb = Lb.flush();
+           yield XV(Qb, bb, (() => {
+             Qb.catch((() => {}))
+           }))
+         }))()
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1290` → after: `L2064-L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2064-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/317.js#L2064-L12783) · [Before (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/317.js#L1290)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/318.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/318.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/318.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/318.js#L4-L7)

```diff
-   43700: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => uF,
-       f: () => iF
+   43969: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       playDocsSound: () => fb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L9-L15` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/318.js#L8-L26) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/318.js#L9-L15)

```diff
-     var KF = IF(41720),
-       sF = IF(43481),
-       AF = IF(43672),
-       uF = {};
-     class iF {
-       constructor(FF) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = FF, this.checkInputs = () => {}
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L17-L24` → after: `L28-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L28-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/318.js#L28-L71) · [Before (L17-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/318.js#L17-L24)

```diff
-       add(FF) {
-         const cF = FF.getSimpleName();
-         this.attached[cF] ? KF.e.Warn("camera input of type " + cF + " already exists on camera") : (this.attached[cF] = FF, FF.camera = this.camera, FF.checkInputs && (this.checkInputs = this._addCheckInputs(FF.checkInputs.bind(FF))), this.attachedToElement && FF.attachControl(t … [truncated]
-       }
-       remove(FF) {
-         for (const cF in this.attached) {
-           const IF = this.attached[cF];
-           if (IF === FF) return IF.detachControl(), IF.camera = null, delete this.attached[cF], void this.rebuildInputCheck()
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/319.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/319.js` (115 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L4)

```diff
-   43655: (FF, cF, IF) => {
+   44413: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L6)

```diff
-       c: () => DF
+       d: () => kb,
+       f: () => lb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L8-L14` → after: `L9-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L9-L21) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L8-L14)

```diff
-     var KF = IF(43459),
-       sF = IF(43467),
-       AF = IF(40071),
-       uF = IF(43663),
-       iF = IF(43700),
-       bF = IF(43628),
-       oF = IF(43558);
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L17` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L24-L28) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L17)

```diff
-       let cF, IF, uF, iF, rF, GF, kF, QF, YF, zF, BF, JF = [],
+       let Lb, Qb, Ab, kb, ib, ab, lb, Nb, sb, xb, zb, Pb, gb, Jb, eb, Kb, pb, Mb, ob = fb.d,
+         jb = [],
+         Ib = [],
+         Eb = [],
+         Ob = [],
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L39-L55` → after: `L50-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L50-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L50-L297) · [Before (L39-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L39-L55)

```diff
-       return FF = class {
-         constructor() {
-           this.keysUp = (0, KF.h)(this, JF, [38]), this.keysUpward = ((0, KF.h)(this, SF), (0, KF.h)(this, VF, [33])), this.keysDown = ((0, KF.h)(this, tF), (0, KF.h)(this, RF, [40])), this.keysDownward = ((0, KF.h)(this, pF), (0, KF.h)(this, fF, [34])), this.keysLeft = ((0, KF.h … [truncated]
-         }
-         attachControl(FF) {
-           FF = oF.l.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.vN(), this._engine = this._scene.gY(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
-             this._keys.length = 0
-           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((cF => {
-             const IF = cF.event;
-             if (!IF.metaKey)
-               if (cF.type === bF.d.KEYDOWN) {
-                 if (-1 !== this.keysUp.indexOf(IF.keyCode) || -1 !== this.keysDown.indexOf(IF.keyCode) || -1 !== this.keysLeft.indexOf(IF.keyCode) || -1 !== this.keysRight.indexOf(IF.keyCode) || -1 !== this.keysUpward.indexOf(IF.keyCode) || -1 !== this.keysDownward.indexOf(IF.key … [truncated]
-                   -1 === this._keys.indexOf(IF.keyCode) && this._keys.push(IF.keyCode), FF || IF.preventDefault()
-                 }
-               } else if (-1 !== this.keysUp.indexOf(IF.keyCode) || -1 !== this.keysDown.indexOf(IF.keyCode) || -1 !== this.keysLeft.indexOf(IF.keyCode) || -1 !== this.keysRight.indexOf(IF.keyCode) || -1 !== this.keysUpward.indexOf(IF.keyCode) || -1 !== this.keysDownward.indexOf(I … [truncated]
-               const cF = this._keys.indexOf(IF.keyCode);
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L57` → after: `L299-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L299-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L299-L311) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L57)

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
+         }
+         get leftCamera() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L59-L60` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L313-L314) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L59-L60)

```diff
-         detachControl() {
-           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         get rightCamera() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L62-L71` → after: `L316-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L316-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L316-L326) · [Before (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L62-L71)

```diff
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const FF = this.camera,
-               cF = FF.movement.input,
-               IF = cF.getEntry("keyboard", "translate"),
-               KF = cF.getEntry("keyboard", "rotate"),
-               sF = KF?.sensitivity ?? 1,
-               uF = FF._localDirection.gIF(0, 0, 0);
-             for (let AF = 0; AF < this._keys.length; AF++) {
-               const cF = this._keys[AF]; - 1 !== this.keysLeft.indexOf(cF) ? uF.x -= 1 : -1 !== this.keysUp.indexOf(cF) ? uF.z += 1 : -1 !== this.keysRight.indexOf(cF) ? uF.x += 1 : -1 !== this.keysDown.indexOf(cF) ? uF.z -= 1 : -1 !== this.keysUpward.indexOf(cF) ? uF.y += 1 : -1 … [truncated]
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

#### 9. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L73-L75` → after: `L328-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L328-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L328-L332) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L73-L75)

```diff
-             if (IF && (0 !== uF.x || 0 !== uF.y || 0 !== uF.z)) {
-               const cF = FF._computeLocalCameraSpeed() * (IF.sensitivity ?? 1);
-               uF.normalize().scaleInPlace(cF), FF.vN().useRightHandedSystem && (uF.z *= -1), FF.getViewMatrix().invertToRef(FF._cameraTransformMatrix), AF.o.TransformNormalToRef(uF, FF._cameraTransformMatrix, FF._transformedDirection), FF.cameraDirection.addInPlace(FF._transforme … [truncated]
+             if (this.cameraRigMode = Lb, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = Qb.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== bb.RI … [truncated]
+               const bb = this.createRigCamera(this.name + "_L", 0);
+               bb && (bb._isLeftCamera = !0);
+               const Lb = this.createRigCamera(this.name + "_R", 1);
+               Lb && (Lb._isRightCamera = !0), bb && Lb && (this._rigCameras.push(bb), this._rigCameras.push(Lb))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L79-L80` → after: `L337-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L337-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L337-L359) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L79-L80)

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
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L82-L83` → after: `L361-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L361-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L361-L363) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L82-L83)

```diff
-         _onLostFocus() {
-           this._keys.length = 0
+         VQb(bb) {
+           const Lb = rb.l.Zero();
+           return this.getDirectionToRef(bb, Lb), Lb
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L85-L86` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L365-L366) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L85-L86)

```diff
-         getSimpleName() {
-           return "keyboard"
+         get absoluteRotation() {
+           return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L88-L90` → after: `L368-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L368-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L368-L385) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L88-L90)

```diff
-         _getLocalRotation() {
-           const FF = this.camera._calculateHandednessMultiplier();
-           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * FF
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
+           return this.getWorldMatrix()
+         }
+         _calculateHandednessMultiplier() {
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L93-L96` → after: `L388-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L388-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L388-L391) · [Before (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L93-L96)

```diff
-         const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         cF = [(0, sF.K)()], IF = [(0, sF.K)()], uF = [(0, sF.K)()], iF = [(0, sF.K)()], rF = [(0, sF.K)()], GF = [(0, sF.K)()], kF = [(0, sF.K)()], QF = [(0, sF.K)()], YF = [(0, sF.K)()], zF = [(0, sF.K)()], BF = [(0, sF.K)()], (0, KF.f)(null, null, cF, {
-           kind: "field",
-           name: "keysUp",
+         const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(ob[Symbol.metadata] ?? null) : void 0;
+         Lb = [(0, Vb.A)("position")], Qb = [(0, Vb.A)("upVector")], Ab = [(0, Vb.E)()], kb = [(0, Vb.E)()], ib = [(0, Vb.E)()], ab = [(0, Vb.E)()], lb = [(0, Vb.E)()], Nb = [(0, Vb.E)()], sb = [(0, Vb.E)()], xb = [(0, Vb.E)()], zb = [(0, Vb.E)()], Pb = [(0, Vb.E)()], gb = [(0, Vb … [truncated]
+           kind: "getter",
+           name: "orthoLeft",
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L100-L104` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L395-L396) · [Before (L100-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L100-L104)

```diff
-             has: FF => "keysUp" in FF,
-             get: FF => FF.keysUp,
-             set: (FF, cF) => {
-               FF.keysUp = cF
-             }
+             has: bb => "orthoLeft" in bb,
+             get: bb => bb.orthoLeft
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L107-L109` → after: `L399-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L399-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L399-L401) · [Before (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L107-L109)

```diff
-         }, JF, SF), (0, KF.f)(null, null, IF, {
-           kind: "field",
-           name: "keysUpward",
+         }, null, jb), (0, Yb.i)(bb, null, kb, {
+           kind: "getter",
+           name: "orthoRight",
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L113-L117` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L405-L406) · [Before (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L113-L117)

```diff
-             has: FF => "keysUpward" in FF,
-             get: FF => FF.keysUpward,
-             set: (FF, cF) => {
-               FF.keysUpward = cF
-             }
+             has: bb => "orthoRight" in bb,
+             get: bb => bb.orthoRight
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L120-L122` → after: `L409-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L409-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L409-L411) · [Before (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L120-L122)

```diff
-         }, VF, tF), (0, KF.f)(null, null, uF, {
-           kind: "field",
-           name: "keysDown",
+         }, null, jb), (0, Yb.i)(bb, null, ib, {
+           kind: "getter",
+           name: "orthoBottom",
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L126-L130` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L415-L416) · [Before (L126-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L126-L130)

```diff
-             has: FF => "keysDown" in FF,
-             get: FF => FF.keysDown,
-             set: (FF, cF) => {
-               FF.keysDown = cF
-             }
+             has: bb => "orthoBottom" in bb,
+             get: bb => bb.orthoBottom
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L133-L135` → after: `L419-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L419-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L419-L421) · [Before (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L133-L135)

```diff
-         }, RF, pF), (0, KF.f)(null, null, iF, {
-           kind: "field",
-           name: "keysDownward",
+         }, null, jb), (0, Yb.i)(bb, null, ab, {
+           kind: "getter",
+           name: "orthoTop",
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L139-L143` → after: `L425-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L425-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L425-L446) · [Before (L139-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L139-L143)

```diff
-             has: FF => "keysDownward" in FF,
-             get: FF => FF.keysDownward,
-             set: (FF, cF) => {
-               FF.keysDownward = cF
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

#### 22. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L146` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L449) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L146)

```diff
-         }, fF, MF), (0, KF.f)(null, null, rF, {
+         }, null, jb), (0, Yb.i)(null, null, Lb, {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L148` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L451) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L148)

```diff
-           name: "keysLeft",
+           name: "_position",
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L152-L153` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L455-L456) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L152-L153)

```diff
-             has: FF => "keysLeft" in FF,
-             get: FF => FF.keysLeft,
+             has: bb => "_position" in bb,
+             get: bb => bb._position,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L155` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L458) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L155)

```diff
-               FF.keysLeft = cF
+               bb._position = Lb
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L159` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L462) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L159)

```diff
-         }, eF, DF), (0, KF.f)(null, null, GF, {
+         }, Ib, Eb), (0, Yb.i)(null, null, Qb, {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L161` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L464) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L161)

```diff
-           name: "keysRight",
+           name: "_upVector",
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L165-L166` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L468-L469) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L165-L166)

```diff
-             has: FF => "keysRight" in FF,
-             get: FF => FF.keysRight,
+             has: bb => "_upVector" in bb,
+             get: bb => bb._upVector,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L168` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L471) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L168)

```diff
-               FF.keysRight = cF
+               bb._upVector = Lb
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L172` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L475) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L172)

```diff
-         }, LF, CF), (0, KF.f)(null, null, kF, {
+         }, Ob, Bb), (0, Yb.i)(null, null, lb, {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L174` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L477) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L174)

```diff
-           name: "rotationSpeed",
+           name: "fov",
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L178-L179` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L481-L482) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L178-L179)

```diff
-             has: FF => "rotationSpeed" in FF,
-             get: FF => FF.rotationSpeed,
+             has: bb => "fov" in bb,
+             get: bb => bb.fov,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L181` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L484) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L181)

```diff
-               FF.rotationSpeed = cF
+               bb.fov = Lb
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L185` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L488) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L185)

```diff
-         }, xF, aF), (0, KF.f)(null, null, QF, {
+         }, hb, tb), (0, Yb.i)(null, null, Nb, {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L187` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L490) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L187)

```diff
-           name: "keysRotateLeft",
+           name: "projectionPlaneTilt",
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L191-L192` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L494-L495) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L191-L192)

```diff
-             has: FF => "keysRotateLeft" in FF,
-             get: FF => FF.keysRotateLeft,
+             has: bb => "projectionPlaneTilt" in bb,
+             get: bb => bb.projectionPlaneTilt,
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L194` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L497) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L194)

```diff
-               FF.keysRotateLeft = cF
+               bb.projectionPlaneTilt = Lb
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L198` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L501) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L198)

```diff
-         }, qF, PF), (0, KF.f)(null, null, YF, {
+         }, Cb, qb), (0, Yb.i)(null, null, sb, {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L200` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L503) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L200)

```diff
-           name: "keysRotateRight",
+           name: "minZ",
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L204-L205` → after: `L507-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L507-L508) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L204-L205)

```diff
-             has: FF => "keysRotateRight" in FF,
-             get: FF => FF.keysRotateRight,
+             has: bb => "minZ" in bb,
+             get: bb => bb.minZ,
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L207` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L510) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L207)

```diff
-               FF.keysRotateRight = cF
+               bb.minZ = Lb
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L211` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L514) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L211)

```diff
-         }, TF, dF), (0, KF.f)(null, null, zF, {
+         }, ub, cb), (0, Yb.i)(null, null, xb, {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L213` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L516) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L213)

```diff
-           name: "keysRotateUp",
+           name: "maxZ",
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L217-L218` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L520-L521) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L217-L218)

```diff
-             has: FF => "keysRotateUp" in FF,
-             get: FF => FF.keysRotateUp,
+             has: bb => "maxZ" in bb,
+             get: bb => bb.maxZ,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L220` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L523) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L220)

```diff
-               FF.keysRotateUp = cF
+               bb.maxZ = Lb
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L224` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L527) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L224)

```diff
-         }, XF, yF), (0, KF.f)(null, null, BF, {
+         }, yb, Wb), (0, Yb.i)(null, null, gb, {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L226` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L529) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L226)

```diff
-           name: "keysRotateDown",
+           name: "layerMask",
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L230-L231` → after: `L533-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L533-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L533-L534) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L230-L231)

```diff
-             has: FF => "keysRotateDown" in FF,
-             get: FF => FF.keysRotateDown,
+             has: bb => "layerMask" in bb,
+             get: bb => bb.layerMask,
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L233` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L536) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L233)

```diff
-               FF.keysRotateDown = cF
+               bb.layerMask = Lb
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L237-L333` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L540) · [Before (L237-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L237-L333)

```diff
-         }, lF, HF), AF && Object.defineProperty(FF, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: AF
-         })
-       })(), FF
-     })();
-     iF.d.FreeCameraKeyboardMoveInput = rF;
-     var GF = IF(40097),
-       kF = IF(43623);
-     let QF = (() => {
-       var FF;
-       let cF, IF, AF = [],
-         uF = [],
-         iF = [],
- ... (81 more removed lines; see GitHub link above)
+         }, Db, Ub), (0, Yb.i)(null, null, Jb, {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L335` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L542) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L335)

```diff
-           name: "buttons",
+           name: "fovMode",
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L339-L340` → after: `L546-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L546-L547) · [Before (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L339-L340)

```diff
-             has: FF => "buttons" in FF,
-             get: FF => FF.buttons,
+             has: bb => "fovMode" in bb,
+             get: bb => bb.fovMode,
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L342` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L549) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L342)

```diff
-               FF.buttons = cF
+               bb.fovMode = Lb
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L346` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L553) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L346)

```diff
-         }, AF, uF), (0, KF.f)(null, null, IF, {
+         }, Zb, nb), (0, Yb.i)(null, null, eb, {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L348` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L555) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L348)

```diff
-           name: "angularSensibility",
+           name: "cameraRigMode",
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L352-L353` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L559-L560) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L352-L353)

```diff
-             has: FF => "angularSensibility" in FF,
-             get: FF => FF.angularSensibility,
+             has: bb => "cameraRigMode" in bb,
+             get: bb => bb.cameraRigMode,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L355` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L562) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L355)

```diff
-               FF.angularSensibility = cF
+               bb.cameraRigMode = Lb
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L359-L407` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L566) · [Before (L359-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L359-L407)

```diff
-         }, iF, bF), oF && Object.defineProperty(FF, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: oF
-         })
-       })(), FF
-     })();
-     iF.d.FreeCameraMouseInput = QF;
-     var YF = IF(43637);
-     let zF = (() => {
-       var FF;
-       let cF, IF, AF, uF = [],
-         iF = [],
-         bF = [],
-         rF = [],
- ... (33 more removed lines; see GitHub link above)
+         }, vb, Rb), (0, Yb.i)(null, null, Kb, {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L409` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L568) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L409)

```diff
-           name: "wheelPrecisionX",
+           name: "interaxialDistance",
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L413-L414` → after: `L572-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L572-L573) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L413-L414)

```diff
-             has: FF => "wheelPrecisionX" in FF,
-             get: FF => FF.wheelPrecisionX,
+             has: bb => "interaxialDistance" in bb,
+             get: bb => bb.interaxialDistance,
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L416` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L575) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L416)

```diff
-               FF.wheelPrecisionX = cF
+               bb.interaxialDistance = Lb
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L420` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L579) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L420)

```diff
-         }, uF, iF), (0, KF.f)(null, null, IF, {
+         }, db, bL), (0, Yb.i)(null, null, pb, {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L422` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L581) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L422)

```diff
-           name: "wheelPrecisionY",
+           name: "isStereoscopicSideBySide",
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L426-L427` → after: `L585-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L585-L586) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L426-L427)

```diff
-             has: FF => "wheelPrecisionY" in FF,
-             get: FF => FF.wheelPrecisionY,
+             has: bb => "isStereoscopicSideBySide" in bb,
+             get: bb => bb.isStereoscopicSideBySide,
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L429` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L588) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L429)

```diff
-               FF.wheelPrecisionY = cF
+               bb.isStereoscopicSideBySide = Lb
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L433` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L592) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L433)

```diff
-         }, bF, rF), (0, KF.f)(null, null, AF, {
+         }, LL, QL), (0, Yb.i)(null, null, Mb, {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L435` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L594) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L435)

```diff
-           name: "wheelPrecisionZ",
+           name: "ignoreCameraMaxZ",
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L439-L440` → after: `L598-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L598-L599) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L439-L440)

```diff
-             has: FF => "wheelPrecisionZ" in FF,
-             get: FF => FF.wheelPrecisionZ,
+             has: bb => "ignoreCameraMaxZ" in bb,
+             get: bb => bb.ignoreCameraMaxZ,
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L442` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L601) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L442)

```diff
-               FF.wheelPrecisionZ = cF
+               bb.ignoreCameraMaxZ = Lb
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L452` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L611-L613) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L452)

```diff
-       })(), FF
+       })(), bb._CreateDefaultParsedCamera = (bb, Lb) => {
+         throw (0, Fb.h)("UniversalCamera")
+       }, bb.PERSPECTIVE_CAMERA = 0, bb.ORTHOGRAPHIC_CAMERA = 1, bb.FOVMODE_VERTICAL_FIXED = 0, bb.FOVMODE_HORIZONTAL_FIXED = 1, bb.RIG_MODE_NONE = 0, bb.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, bb.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, bb.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CRO … [truncated]
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L454-L509` → after: `L615-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L615-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L615-L630) · [Before (L454-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L454-L509)

```diff
-     var BF;
-     ! function(FF) {
-       FF[FF.MoveRelative = 0] = "MoveRelative", FF[FF.RotateRelative = 1] = "RotateRelative", FF[FF.MoveScene = 2] = "MoveScene"
-     }(BF || (BF = {}));
-     let JF = (() => {
-       var FF;
-       let cF, IF, uF, iF, bF, oF, rF, GF, kF, QF = zF,
-         YF = [];
-       return FF = class extends QF {
-         constructor() {
-           super(...arguments), this.camera = (0, KF.h)(this, YF), this._moveRelative = AF.o.Zero(), this._rotateRelative = AF.o.Zero(), this._moveScene = AF.o.Zero(), this._wheelXAction = BF.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = BF.MoveRelative, thi … [truncated]
-         }
-         getClassName() {
-           return "FreeCameraMouseWheelInput"
-         }
-         set wheelXMoveRelative(FF) {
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

#### 72. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L511-L512` → after: `L632-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L632-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L632-L718) · [Before (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L511-L512)

```diff
-         set wheelYMoveScene(FF) {
-           null === FF && this._wheelYAction !== BF.MoveScene || (this._wheelYAction = BF.MoveScene, this._wheelYActionCoordinate = FF)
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

#### 73. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L514-L515` → after: `L720-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L720-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L720-L726) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L514-L515)

```diff
-         get wheelYMoveScene() {
-           return this._wheelYAction !== BF.MoveScene ? null : this._wheelYActionCoordinate
+       }
+       getEntries(bb, Lb, Qb) {
+         const Yb = [],
+           Vb = this.inputMap;
+         for (let Hb = 0; Hb < Vb.length; Hb++) {
+           const Sb = Vb[Hb];
+           Sb.source === bb && Sb.interaction === Lb && this._entryConditionsMatch(Sb, Qb) && Yb.push(Sb)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L517-L518` → after: `L728-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L728-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L728-L757) · [Before (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L517-L518)

```diff
-         set wheelZMoveScene(FF) {
-           null === FF && this._wheelZAction !== BF.MoveScene || (this._wheelZAction = BF.MoveScene, this._wheelZActionCoordinate = FF)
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

#### 75. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L520-L521` → after: `L759-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L759-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L759-L766) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L520-L521)

```diff
-         get wheelZMoveScene() {
-           return this._wheelZAction !== BF.MoveScene ? null : this._wheelZActionCoordinate
+         return !0
+       }
+       setInteractions(bb, Lb, Qb) {
+         let Yb = 0;
+         const Vb = this.inputMap;
+         for (let Hb = 0; Hb < Vb.length; Hb++) {
+           const Sb = Vb[Hb];
+           Sb.source === bb && this._entryMatches(Sb, Lb) && (Sb.interaction = Qb, Yb++)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L523-L529` → after: `L768-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L768-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L768-L779) · [Before (L523-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L523-L529)

```diff
-         checkInputs() {
-           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
-           this._moveRelative.RIF(0), this._rotateRelative.RIF(0), this._moveScene.RIF(0), this._updateCamera(), this.camera.vN().useRightHandedSystem && (this._moveRelative.z *= -1);
-           const FF = AF.e.Zero();
-           this.camera.getViewMatrix().invertToRef(FF);
-           const cF = AF.o.Zero();
-           AF.o.TransformNormalToRef(this._moveRelative, FF, cF), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(cF), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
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

#### 77. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L531-L532` → after: `L781-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L781-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L781-L796) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L531-L532)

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

#### 78. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L534-L546` → after: `L798-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L798-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L798-L833) · [Before (L534-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L534-L546)

```diff
-         _updateCameraProperty(FF, cF, IF) {
-           if (0 === FF) return;
-           if (null === cF || null === IF) return;
-           let KF = null;
-           switch (cF) {
-             case BF.MoveRelative:
-               KF = this._moveRelative;
-               break;
-             case BF.RotateRelative:
-               KF = this._rotateRelative;
-               break;
-             case BF.MoveScene:
-               KF = this._moveScene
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

#### 79. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L548-L556` → after: `L835-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L835-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L835-L871) · [Before (L548-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L548-L556)

```diff
-           switch (IF) {
-             case 0:
-               KF.set(FF, 0, 0);
-               break;
-             case 1:
-               KF.set(0, FF, 0);
-               break;
-             case 2:
-               KF.set(0, 0, FF)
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

#### 80. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L558-L581` → after: `L873-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L873-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L873-L889) · [Before (L558-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L558-L581)

```diff
-         }
-       }, (() => {
-         const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(QF[Symbol.metadata] ?? null) : void 0;
-         cF = [(0, sF.K)()], IF = [(0, sF.K)()], uF = [(0, sF.K)()], iF = [(0, sF.K)()], bF = [(0, sF.K)()], oF = [(0, sF.K)()], rF = [(0, sF.K)()], GF = [(0, sF.K)()], kF = [(0, sF.K)()], (0, KF.f)(FF, null, cF, {
-           kind: "setter",
-           name: "wheelXMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "wheelXMoveRelative" in FF,
-             set: (FF, cF) => {
-               FF.wheelXMoveRelative = cF
-             }
-           },
-           metadata: AF
-         }, null, YF), (0, KF.f)(FF, null, IF, {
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

#### 81. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L583-L589` → after: `L891-L7552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L891-L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L891-L7552) · [Before (L583-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L583-L589)

```diff
-           },
-           metadata: AF
-         }, null, YF), (0, KF.f)(FF, null, uF, {
-           kind: "setter",
-           name: "wheelZMoveRelative",
-           static: !1,
-           private: !1,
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
+ ... (6646 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L591` → after: `L7554-L7555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7554-L7555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7554-L7555) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L591)

```diff
-             has: FF => "wheelZMoveRelative" in FF,
+             has: bb => "_position" in bb,
+             get: bb => bb._position,
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L593` → after: `L7557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7557) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L593)

```diff
-               FF.wheelZMoveRelative = cF
+               bb._position = Lb
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L597-L599` → after: `L7561-L7563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7561-L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7561-L7563) · [Before (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L597-L599)

```diff
-         }, null, YF), (0, KF.f)(FF, null, iF, {
-           kind: "setter",
-           name: "wheelXRotateRelative",
+         }, ib, ab), (0, rb.i)(null, null, Qb, {
+           kind: "field",
+           name: "_rotation",
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L603` → after: `L7567-L7568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7567-L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7567-L7568) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L603)

```diff
-             has: FF => "wheelXRotateRelative" in FF,
+             has: bb => "_rotation" in bb,
+             get: bb => bb._rotation,
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L605` → after: `L7570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7570) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L605)

```diff
-               FF.wheelXRotateRelative = cF
+               bb._rotation = Lb
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L609-L611` → after: `L7574-L7576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7574-L7576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7574-L7576) · [Before (L609-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L609-L611)

```diff
-         }, null, YF), (0, KF.f)(FF, null, bF, {
-           kind: "setter",
-           name: "wheelYRotateRelative",
+         }, lb, Nb), (0, rb.i)(null, null, Yb, {
+           kind: "field",
+           name: "_rotationQuaternion",
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L615` → after: `L7580-L7581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7580-L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7580-L7581) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L615)

```diff
-             has: FF => "wheelYRotateRelative" in FF,
+             has: bb => "_rotationQuaternion" in bb,
+             get: bb => bb._rotationQuaternion,
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L617` → after: `L7583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7583) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L617)

```diff
-               FF.wheelYRotateRelative = cF
+               bb._rotationQuaternion = Lb
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L621-L623` → after: `L7587-L7589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7587-L7589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7587-L7589) · [Before (L621-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L621-L623)

```diff
-         }, null, YF), (0, KF.f)(FF, null, oF, {
-           kind: "setter",
-           name: "wheelZRotateRelative",
+         }, sb, xb), (0, rb.i)(null, null, Vb, {
+           kind: "field",
+           name: "_scaling",
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L627` → after: `L7593-L7594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7593-L7594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7593-L7594) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L627)

```diff
-             has: FF => "wheelZRotateRelative" in FF,
+             has: bb => "_scaling" in bb,
+             get: bb => bb._scaling,
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L629` → after: `L7596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7596) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L629)

```diff
-               FF.wheelZRotateRelative = cF
+               bb._scaling = Lb
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L633-L635` → after: `L7600-L7602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7600-L7602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7600-L7602) · [Before (L633-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L633-L635)

```diff
-         }, null, YF), (0, KF.f)(FF, null, rF, {
-           kind: "setter",
-           name: "wheelXMoveScene",
+         }, zb, Pb), (0, rb.i)(null, null, Hb, {
+           kind: "field",
+           name: "_billboardMode",
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L639` → after: `L7606-L7607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7606-L7607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7606-L7607) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L639)

```diff
-             has: FF => "wheelXMoveScene" in FF,
+             has: bb => "_billboardMode" in bb,
+             get: bb => bb._billboardMode,
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L641` → after: `L7609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7609) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L641)

```diff
-               FF.wheelXMoveScene = cF
+               bb._billboardMode = Lb
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L645-L647` → after: `L7613-L7615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7613-L7615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7613-L7615) · [Before (L645-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L645-L647)

```diff
-         }, null, YF), (0, KF.f)(FF, null, GF, {
-           kind: "setter",
-           name: "wheelYMoveScene",
+         }, gb, Jb), (0, rb.i)(null, null, Sb, {
+           kind: "field",
+           name: "scalingDeterminant",
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L651` → after: `L7619-L7620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7619-L7620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7619-L7620) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L651)

```diff
-             has: FF => "wheelYMoveScene" in FF,
+             has: bb => "scalingDeterminant" in bb,
+             get: bb => bb.scalingDeterminant,
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L653` → after: `L7622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7622) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L653)

```diff
-               FF.wheelYMoveScene = cF
+               bb.scalingDeterminant = Lb
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L657-L659` → after: `L7626-L7628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7626-L7628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7626-L7628) · [Before (L657-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L657-L659)

```diff
-         }, null, YF), (0, KF.f)(FF, null, kF, {
-           kind: "setter",
-           name: "wheelZMoveScene",
+         }, eb, Kb), (0, rb.i)(null, null, Xb, {
+           kind: "field",
+           name: "_infiniteDistance",
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L663` → after: `L7632-L7633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7632-L7633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7632-L7633) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L663)

```diff
-             has: FF => "wheelZMoveScene" in FF,
+             has: bb => "_infiniteDistance" in bb,
+             get: bb => bb._infiniteDistance,
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L665` → after: `L7635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7635) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L665)

```diff
-               FF.wheelZMoveScene = cF
+               bb._infiniteDistance = Lb
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L669-L757` → after: `L7639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7639) · [Before (L669-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L669-L757)

```diff
-         }, null, YF), AF && Object.defineProperty(FF, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: AF
-         })
-       })(), FF
-     })();
-     iF.d.FreeCameraMouseWheelInput = JF;
-     let SF = (() => {
-       var FF;
-       let cF, IF, uF = [],
-         iF = [],
-         bF = [],
-         rF = [];
-       return FF = class {
- ... (73 more removed lines; see GitHub link above)
+         }, pb, Mb), (0, rb.i)(null, null, Gb, {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L759` → after: `L7641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7641) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L759)

```diff
-           name: "touchAngularSensibility",
+           name: "ignoreNonUniformScaling",
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L763-L764` → after: `L7645-L7646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7645-L7646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7645-L7646) · [Before (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L763-L764)

```diff
-             has: FF => "touchAngularSensibility" in FF,
-             get: FF => FF.touchAngularSensibility,
+             has: bb => "ignoreNonUniformScaling" in bb,
+             get: bb => bb.ignoreNonUniformScaling,
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L766` → after: `L7648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7648) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L766)

```diff
-               FF.touchAngularSensibility = cF
+               bb.ignoreNonUniformScaling = Lb
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L770` → after: `L7652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7652) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L770)

```diff
-         }, uF, iF), (0, KF.f)(null, null, IF, {
+         }, ob, jb), (0, rb.i)(null, null, Tb, {
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L772` → after: `L7654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7654) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L772)

```diff
-           name: "touchMoveSensibility",
+           name: "reIntegrateRotationIntoRotationQuaternion",
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L776-L777` → after: `L7658-L7659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7658-L7659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7658-L7659) · [Before (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L776-L777)

```diff
-             has: FF => "touchMoveSensibility" in FF,
-             get: FF => FF.touchMoveSensibility,
+             has: bb => "reIntegrateRotationIntoRotationQuaternion" in bb,
+             get: bb => bb.reIntegrateRotationIntoRotationQuaternion,
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L779` → after: `L7661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7661) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L779)

```diff
-               FF.touchMoveSensibility = cF
+               bb.reIntegrateRotationIntoRotationQuaternion = Lb
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L789` → after: `L7671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7671) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L789)

```diff
-       })(), FF
+       })(), bb.BILLBOARDMODE_NONE = 0, bb.BILLBOARDMODE_X = 1, bb.BILLBOARDMODE_Y = 2, bb.BILLBOARDMODE_Z = 4, bb.BILLBOARDMODE_ALL = 7, bb.BILLBOARDMODE_USE_POSITION = 128, bb.BillboardUseParentOrientation = !1, bb._TmpRotation = Fb.d.Zero(), bb._TmpScaling = Fb.l.Zero(), bb._Tm … [truncated]
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L791-L808` → after: `L7673-L7682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7673-L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7673-L7682) · [Before (L791-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L791-L808)

```diff
-     iF.d.FreeCameraTouchInput = SF;
-     var VF, tF, RF, pF = IF(43351);
-     class fF extends iF.f {
-       constructor(FF) {
-         super(FF), this._mouseInput = null, this._mouseWheelInput = null
-       }
-       addKeyboard() {
-         return this.add(new rF), this
-       }
-       addMouse() {
-         let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return this._mouseInput || (this._mouseInput = new QF(FF), this.add(this._mouseInput)), this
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

#### 112. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L810-L811` → after: `L7684-L7700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7684-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7684-L7700) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L810-L811)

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

#### 113. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L813-L814` → after: `L7702-L7710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7702-L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7702-L7710) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L813-L814)

```diff
-       addTouch() {
-         return this.add(new SF), this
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

#### 114. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L816-L817` → after: `L7712-L7741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7712-L7741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7712-L7741) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L816-L817)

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

#### 115. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L819-L1033` → after: `L7743-L7749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7743-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/319.js#L7743-L7749) · [Before (L819-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/319.js#L819-L1033)

```diff
-     }(VF = fF.prototype).addDeviceOrientation ?? (VF.addDeviceOrientation = (0, pF.h)("FreeCameraInputsManager", "addDeviceOrientation")), (tF = fF.prototype).addVirtualJoystick ?? (tF.addVirtualJoystick = (0, pF.h)("FreeCameraInputsManager", "addVirtualJoystick")), (RF = fF.prot … [truncated]
-     var MF = IF(43364),
-       eF = IF(40111);
-     let DF = (() => {
-         var FF;
-         let cF, IF, iF, bF, rF = uF.e,
-           GF = [],
-           kF = [],
-           QF = [],
-           YF = [],
-           zF = [],
-           BF = [],
-           JF = [],
-           SF = [];
-         return FF = class extends rF {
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/320.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/320.js` (112 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68)

#### 1. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L4)

```diff
-   43715: (FF, cF, IF) => {
+   44337: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L8-L16` → after: `L4133-L4595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R4133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L4133-L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L4133-L4595) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L8-L16)

```diff
-     var KF = IF(43459),
-       sF = IF(43467),
-       AF = IF(40071),
-       uF = IF(40184),
-       iF = IF(43675),
-       bF = IF(43585),
-       oF = IF(40111),
-       rF = IF(43652),
-       GF = IF(43481);
+     var Yb = Qb(44315);
+ 
+     function Vb(bb, Lb) {
+       Lb.WHITEBALANCE && bb.push("whiteBalanceMatrix"), Lb.EXPOSURE && bb.push("exposureLinear"), Lb.CONTRAST && bb.push("contrast"), Lb.COLORGRADING && bb.push("colorTransformSettings"), (Lb.VIGNETTE || Lb.DITHER) && bb.push("vInverseScreenSize"), Lb.VIGNETTE && (bb.push("vignet … [truncated]
+     }
+ 
+     function Hb(bb, Lb) {
+       Lb.COLORGRADING && bb.push("txColorTransform")
+     }
+   },
+   44312: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Kb,
+       g: () => ob
+     });
+     var Yb = Qb(44185),
+ ... (447 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L18-L39` → after: `L4597-L5737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R4597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L4597-L5737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L4597-L5737) · [Before (L18-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L18-L39)

```diff
-       var FF, cF;
-       let IF, kF, QF, YF, zF, BF, JF, SF, VF, tF, RF, pF, fF, MF = iF.c,
-         eF = [],
-         DF = [],
-         LF = [],
-         CF = [],
-         xF = [],
-         aF = [],
-         qF = [],
-         PF = [],
-         TF = [],
-         dF = [],
-         XF = [],
-         yF = [],
-         lF = [],
-         HF = [],
- ... (6 more removed lines; see GitHub link above)
+         var bb;
+         let Lb, Qb, mb, Xb, Gb, Tb, ib, xb, eb, Kb, pb, Mb, ob, jb, Ib, Eb, Ob, Bb, hb, tb, Cb, qb, ub, cb, yb, Wb, Db, Ub, Zb = [],
+           nb = [],
+           vb = [],
+           Rb = [],
+           db = [],
+           bL = [],
+           LL = [],
+           QL = [],
+           YL = [],
+           VL = [],
+           HL = [],
+           SL = [],
+           rL = [],
+           fL = [],
+           mL = [],
+ ... (1125 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L41-L43` → after: `L5739-L5933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R5739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L5739-L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L5739-L5933) · [Before (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L41-L43)

```diff
-       return FF = class extends MF {
-         get range() {
-           return this._range
+       let Fb = Qb;
+       for (; Fb;) Ab.push(Fb), Fb = Object.getPrototypeOf(Fb);
+       for (const Vb of Ab)
+         if (Hb(Vb, Yb)) {
+           const bb = Vb[Yb];
+           for (const Lb in bb) mb[Lb] = bb[Lb]
+         } return Vb.set(Qb, mb), mb
+     }
+   },
+   44189: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       A: () => Fb,
+       E: () => Sb,
+       c: () => lb,
+       d: () => Hb,
+       g: () => ab,
+ ... (179 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L45-L46` → after: `L5935-L5966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R5935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L5935-L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L5935-L5966) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L45-L46)

```diff
-         set range(FF) {
-           this._range = FF, this._inverseSquaredRange = 1 / (this.range * this.range)
+       }
+       static Serialize(bb, Lb) {
+         Lb || (Lb = {}), Vb.e && (Lb.tags = Vb.e.GetTags(bb));
+         const Qb = (0, rb.h)(bb);
+         for (const Yb in Qb) {
+           const Vb = Qb[Yb],
+             Hb = Vb.sourceName || Yb,
+             Sb = Vb.type,
+             rb = bb[Yb];
+           if (void 0 !== rb && null !== rb && ("uniqueId" !== Yb || mb.AllowLoadingUniqueId)) switch (Sb) {
+             case 0:
+               Array.isArray(rb) ? Lb[Hb] = rb.slice() : Lb[Hb] = rb;
+               break;
+             case 1:
+             case 3:
+             case 7:
+ ... (16 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L48-L49` → after: `L5968-L6022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R5968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L5968-L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L5968-L6022) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L48-L49)

```diff
-         get intensityMode() {
-           return this._intensityMode
+         return Lb
+       }
+       static ParseProperties(bb, Lb, Qb, Yb) {
+         Yb || (Yb = "");
+         const Vb = (0, rb.h)(Lb);
+         for (const rb in Vb) {
+           const fb = Vb[rb],
+             Ab = bb[fb.sourceName || rb],
+             Fb = fb.type;
+           if (void 0 !== Ab && null !== Ab && ("uniqueId" !== rb || mb.AllowLoadingUniqueId)) {
+             const bb = Lb;
+             switch (Fb) {
+               case 0:
+                 bb[rb] = Ab;
+                 break;
+               case 1:
+ ... (39 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L51-L52` → after: `L6024-L6132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6024-L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6024-L6132) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L51-L52)

```diff
-         set intensityMode(FF) {
-           this._intensityMode = FF, this._computePhotometricScale()
+       }
+       static Parse(bb, Lb, Qb) {
+         let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         const Hb = bb();
+         return Vb.e && Vb.e.AddTagsTo(Hb, Lb.tags), mb.ParseProperties(Lb, Hb, Qb, Yb), Hb
+       }
+       static Clone(bb, Lb) {
+         return fb(bb, Lb, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
+       }
+       static Instanciate(bb, Lb) {
+         return fb(bb, Lb, !0)
+       }
+     }
+     mb.AllowLoadingUniqueId = !1, mb._ImageProcessingConfigurationParser = bb => {
+       throw (0, Yb.h)("ImageProcessingConfiguration")
+     }, mb._FresnelParametersParser = bb => {
+ ... (93 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L54-L55` → after: `L6134-L6163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6134-L6163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6134-L6163) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L54-L55)

```diff
-         get radius() {
-           return this._radius
+       }
+       indexOf(bb) {
+         const Lb = this.data.indexOf(bb);
+         return Lb >= this.length ? -1 : Lb
+       }
+       contains(bb) {
+         return -1 !== this.indexOf(bb)
+       }
+     }
+     Yb._GlobalId = 0;
+     class Vb extends Yb {
+       constructor() {
+         super(...arguments), this._duplicateId = 0
+       }
+       push(bb) {
+         super.push(bb), bb.__smartArrayFlags || (bb.__smartArrayFlags = {}), bb.__smartArrayFlags[this._id] = this._duplicateId
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L57-L58` → after: `L6165-L6223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6165-L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6165-L6223) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L57-L58)

```diff
-         set radius(FF) {
-           this._radius = FF, this._computePhotometricScale()
+       }
+     }
+   },
+   44211: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Vb
+     });
+     class Yb {
+       static Eval(bb, Lb) {
+         return "true" === (bb = bb.match(/\([^()]*\)/g) ? bb.replace(/\([^()]*\)/g, (bb => (bb = bb.slice(1, bb.length - 1), Yb._HandleParenthesisContent(bb, Lb)))) : Yb._HandleParenthesisContent(bb, Lb)) || "false" !== bb && Yb.Eval(bb, Lb)
+       }
+       static _HandleParenthesisContent(bb, Lb) {
+         let Qb;
+         Lb = Lb || (bb => "true" === bb);
+         const Vb = bb.split("||");
+         for (const Hb in Vb)
+ ... (43 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L60-L61` → after: `L6225-L6273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6225-L6273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6225-L6273) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L60-L61)

```diff
-         get renderPriority() {
-           return (0, KF.b)(this, cF, "f")
+         return bb._tags
+       }
+       static AddTagsTo(bb, Lb) {
+         if (!Lb) return;
+         if ("string" !== typeof Lb) return;
+         const Qb = Lb.split(" ");
+         for (const Yb of Qb) Vb._AddTagTo(bb, Yb)
+       }
+       static _AddTagTo(bb, Lb) {
+         "" !== (Lb = Lb.trim()) && "true" !== Lb && "false" !== Lb && (Lb.match(/[\s]/) || Lb.match(/^([!]|([|]|[&]){2})/) || (Vb.EnableFor(bb), bb._tags[Lb] = !0))
+       }
+       static RemoveTagsFrom(bb, Lb) {
+         if (!Vb.HasTags(bb)) return;
+         const Qb = Lb.split(" ");
+         for (const Yb in Qb) Vb._RemoveTagFrom(bb, Qb[Yb])
+       }
+ ... (33 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L63-L64` → after: `L6275-L6299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6275-L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6275-L6299) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L63-L64)

```diff
-         set renderPriority(FF) {
-           (0, KF.e)(this, cF, FF, "f")
+         return Lb
+       }
+       _rebuild() {
+         const bb = this._vertexBuffers[Yb.j.PositionKind];
+         bb && (bb._rebuild(), this._buildIndexBuffer())
+       }
+       _prepareFrame() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         const Qb = this._scene.activeCamera;
+         return !!Qb && (Lb = Lb || this._getActivePostProcesses(Qb._postProcesses), !(!Lb || 0 === Lb.length || !this._scene.postProcessesEnabled) && (Lb[0].activate(Qb, bb, null !== Lb && void 0 !== Lb), !0))
+       }
+       directRender(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+ ... (9 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L66-L67` → after: `L6301-L6313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6301-L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6301-L6313) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L66-L67)

```diff
-         get shadowEnabled() {
-           return this._shadowEnabled
+         rb.setDepthBuffer(!0), rb.setDepthWrite(!0)
+       }
+       _finalizeFrame(bb, Lb, Qb, Yb) {
+         let Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const Hb = this._scene.activeCamera;
+         if (!Hb) return;
+         if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (Yb = Yb || this._getActivePostProcesses(Hb._postProcesses)).length || !this._scene.postProcessesEnabled) return;
+         const Sb = this._scene.MG();
+         for (let rb = 0, fb = Yb.length; rb < fb; rb++) {
+           const mb = Yb[rb];
+           if (rb < fb - 1 ? mb._outputTexture = Yb[rb + 1].activate(Hb, Lb?.texture) : (Lb ? (Sb.bindFramebuffer(Lb, Qb, void 0, void 0, Vb), mb._outputTexture = Lb) : (Sb.restoreDefaultFramebuffer(), mb._outputTexture = null), Sb._debugInsertMarker?.(`post process ${Yb[rb].name} … [truncated]
+           const Ab = mb.apply();
+           Ab && (mb.onBeforeRenderObservable.notifyObservers(Ab), this._prepareBuffers(), Sb.bindBuffers(this._vertexBuffers, this._indexBuffer, Ab), Sb.drawElementsType(0, 0, 6), mb.onAfterRenderObservable.notifyObservers(Ab))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L69-L70` → after: `L6315-L6368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6315-L6368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6315-L6368) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L69-L70)

```diff
-         set shadowEnabled(FF) {
-           this._shadowEnabled !== FF && (this._shadowEnabled = FF, this._markMeshesAsLightDirty())
+         Sb.setDepthBuffer(!0), Sb.setDepthWrite(!0), Sb.setAlphaMode(0)
+       }
+       dispose() {
+         const bb = this._vertexBuffers[Yb.j.PositionKind];
+         bb && (bb.dispose(), this._vertexBuffers[Yb.j.PositionKind] = null), this._indexBuffer && (this._scene.MG()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
+       }
+     }
+   },
+   44367: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => mb
+     });
+     var Yb = Qb(44306),
+       Vb = Qb(40628);
+     const Hb = [],
+       Sb = [];
+ ... (38 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L72-L73` → after: `L6370-L6372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6370-L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6370-L6372) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L72-L73)

```diff
-         get includedOnlyMeshes() {
-           return this._includedOnlyMeshes
+         if (mb.setStencilBuffer(!1), Hb && this._edgesRenderers.length) {
+           for (let bb = 0; bb < this._edgesRenderers.length; bb++) this._edgesRenderers.data[bb].render();
+           mb.setAlphaMode(0)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L75-L76` → after: `L6374-L6400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6374-L6400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6374-L6400) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L75-L76)

```diff
-         set includedOnlyMeshes(FF) {
-           this._includedOnlyMeshes = FF, this._hookArrayForIncludedOnly(FF)
+         mb.setStencilBuffer(Ab)
+       }
+       _renderOpaqueSorted(bb) {
+         mb._RenderSorted(bb, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
+       }
+       _renderAlphaTestSorted(bb) {
+         mb._RenderSorted(bb, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
+       }
+       _renderTransparentSorted(bb) {
+         mb._RenderSorted(bb, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
+       }
+       static _RenderSorted(bb, Lb, Qb, Yb, Hb) {
+         let Ab, Fb = 0;
+         const wb = Qb ? Qb.globalPosition : mb._ZeroVector;
+         if (Yb && Lb !== mb.PainterSortCompare)
+           for (; Fb < bb.length; Fb++) Ab = bb.data[Fb], Ab._alphaIndex = Ab.getMesh().alphaIndex, Ab._distanceToCamera = Vb.l.Distance(Ab.W9().tAb.centerWorld, wb);
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L78-L79` → after: `L6402-L6418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6402-L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6402-L6418) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L78-L79)

```diff
-         get excludedMeshes() {
-           return this._excludedMeshes
+       }
+       static _DrawSorted(bb, Lb, Qb, Yb) {
+         let Vb;
+         const Hb = bb[0].getMesh().N_();
+         for (let Sb = 0; Sb < Lb; Sb++) {
+           if (Vb = bb[Sb], Hb._activeMeshesFrozenButKeepClipping && !Vb.isInFrustum(Hb._frustumPlanes)) continue;
+           let Lb = !1;
+           if (Qb) {
+             const bb = Vb.OG();
+             if (bb && bb.needDepthPrePass && !Yb) {
+               Lb = !0;
+               const Qb = bb.N_().MG();
+               Qb.setColorWrite(!1), Qb.setAlphaMode(0), Vb.render(!1), Qb.setColorWrite(!0)
+             }
+           }
+           const rb = Vb._renderingMesh;
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L81-L82` → after: `L6420-L6434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6420-L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6420-L6434) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L81-L82)

```diff
-         set excludedMeshes(FF) {
-           this._excludedMeshes = FF, this._hookArrayForExcluded(FF)
+       }
+       static _StableSort(bb, Lb, Qb) {
+         for (let Yb = 0; Yb < Lb; Yb += 16) {
+           const Vb = Math.min(Yb + 16, Lb);
+           for (let Lb = Yb + 1; Lb < Vb; Lb++) {
+             const Vb = bb[Lb];
+             let Hb = Yb,
+               Sb = Lb;
+             for (; Hb < Sb;) {
+               const Lb = Hb + Sb >>> 1;
+               Qb(Vb, bb[Lb]) < 0 ? Sb = Lb : Hb = Lb + 1
+             }
+             for (let Qb = Lb; Qb > Hb; Qb--) bb[Qb] = bb[Qb - 1];
+             bb[Hb] = Vb
+           }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L84-L85` → after: `L6436-L6460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6436-L6460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6436-L6460) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L84-L85)

```diff
-         get excludeWithLayerMask() {
-           return this._excludeWithLayerMask
+         if (!(Lb <= 16)) {
+           fb(Hb, Lb);
+           try {
+             let Yb = bb,
+               Vb = Hb;
+             for (let bb = 16; bb < Lb; bb *= 2) {
+               for (let Sb = 0; Sb < Lb; Sb += 2 * bb) {
+                 const Hb = Math.min(Sb + bb, Lb),
+                   rb = Math.min(Sb + 2 * bb, Lb);
+                 let fb = Sb,
+                   mb = Hb,
+                   Ab = Sb;
+                 if (Hb < rb && Qb(Yb[Hb], Yb[Hb - 1]) < 0)
+                   for (; fb < Hb && mb < rb;) Vb[Ab++] = Qb(Yb[mb], Yb[fb]) < 0 ? Yb[mb++] : Yb[fb++];
+                 for (; fb < Hb;) Vb[Ab++] = Yb[fb++];
+                 for (; mb < rb;) Vb[Ab++] = Yb[mb++]
+ ... (9 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L87-L88` → after: `L6462-L6503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6462-L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6462-L6503) · [Before (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L87-L88)

```diff
-         set excludeWithLayerMask(FF) {
-           this._excludeWithLayerMask = FF, this._resyncMeshes()
+       }
+       static defaultTransparentSortCompare(bb, Lb) {
+         return bb._alphaIndex > Lb._alphaIndex ? 1 : bb._alphaIndex < Lb._alphaIndex ? -1 : mb.backToFrontSortCompare(bb, Lb)
+       }
+       static backToFrontSortCompare(bb, Lb) {
+         return bb._distanceToCamera < Lb._distanceToCamera ? 1 : bb._distanceToCamera > Lb._distanceToCamera ? -1 : 0
+       }
+       static frontToBackSortCompare(bb, Lb) {
+         return bb._distanceToCamera < Lb._distanceToCamera ? -1 : bb._distanceToCamera > Lb._distanceToCamera ? 1 : 0
+       }
+       static PainterSortCompare(bb, Lb) {
+         const Qb = bb.getMesh(),
+           Yb = Lb.getMesh();
+         return Qb.material && Yb.material ? Qb.material.uniqueId - Yb.material.uniqueId : Qb.uniqueId - Yb.uniqueId
+       }
+       prepare() {
+ ... (26 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L90-L91` → after: `L6505-L6513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6505-L6513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6505-L6513) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L90-L91)

```diff
-         get includeOnlyWithLayerMask() {
-           return this._includeOnlyWithLayerMask
+         this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
+       }
+       _renderSprites() {
+         if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
+         const bb = this._scene.activeCamera;
+         this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
+         for (let Lb = 0; Lb < this._spriteManagers.length; Lb++) {
+           const Qb = this._spriteManagers.data[Lb];
+           0 !== (bb && bb.layerMask & Qb.layerMask) && Qb.render()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L93-L94` → after: `L6515-L6553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6515-L6553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6515-L6553) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L93-L94)

```diff
-         set includeOnlyWithLayerMask(FF) {
-           this._includeOnlyWithLayerMask = FF, this._resyncMeshes()
+         this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
+       }
+     }
+     mb._ZeroVector = Vb.l.Zero()
+   },
+   44362: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Hb
+     });
+     var Yb = Qb(44367);
+     class Vb {}
+     class Hb {
+       get disableDepthPrePass() {
+         return this._disableDepthPrePass
+       }
+       set disableDepthPrePass(bb) {
+ ... (23 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L96-L97` → after: `L6555-L6599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6555-L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6555-L6599) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L96-L97)

```diff
-         get lightmapMode() {
-           return this._lightmapMode
+       }
+       get renderingGroups() {
+         return this._renderingGroups
+       }
+       getRenderingGroup(bb) {
+         const Lb = bb || 0;
+         return this._prepareRenderingGroup(Lb), this._renderingGroups[Lb]
+       }
+       _clearDepthStencilBuffer() {
+         let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._depthStencilBufferAlreadyCleaned || (this._scene.MG().clear(null, !1, bb, Lb), this._depthStencilBufferAlreadyCleaned = !0)
+       }
+       render(bb, Lb, Qb, Yb) {
+         let Vb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           Sb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+ ... (29 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L99-L100` → after: `L6601-L6622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6601-L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6601-L6622) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L99-L100)

```diff
-         set lightmapMode(FF) {
-           this._lightmapMode !== FF && (this._lightmapMode = FF, this._markMeshesAsLightDirty())
+       }
+       reset() {
+         if (!this.maintainStateBetweenFrames)
+           for (let bb = Hb.MIN_RENDERINGGROUPS; bb < Hb.MAX_RENDERINGGROUPS; bb++) {
+             const Lb = this._renderingGroups[bb];
+             Lb && Lb.prepare()
+           }
+       }
+       resetSprites() {
+         if (!this.maintainStateBetweenFrames)
+           for (let bb = Hb.MIN_RENDERINGGROUPS; bb < Hb.MAX_RENDERINGGROUPS; bb++) {
+             const Lb = this._renderingGroups[bb];
+             Lb && Lb.prepareSprites()
+           }
+       }
+       dispose() {
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L102-L103` → after: `L6624-L6643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6624-L6643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6624-L6643) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L102-L103)

```diff
-         getViewMatrix(FF) {
-           return null
+       }
+       _prepareRenderingGroup(bb) {
+         void 0 === this._renderingGroups[bb] && (this._renderingGroups[bb] = new Yb.d(bb, this._scene, this._customOpaqueSortCompareFn[bb], this._customAlphaTestSortCompareFn[bb], this._customTransparentSortCompareFn[bb]), this._renderingGroups[bb].disableDepthPrePass = this._dis … [truncated]
+       }
+       dispatchSprites(bb) {
+         this.maintainStateBetweenFrames && bb._wasDispatched || (bb._wasDispatched = !0, this.getRenderingGroup(bb.renderingGroupId).dispatchSprites(bb))
+       }
+       dispatchParticles(bb) {
+         this.maintainStateBetweenFrames && bb._wasDispatched || (bb._wasDispatched = !0, this.getRenderingGroup(bb.renderingGroupId).dispatchParticles(bb))
+       }
+       dispatch(bb, Lb, Qb) {
+         void 0 === Lb && (Lb = bb.getMesh()), this.maintainStateBetweenFrames && bb._wasDispatched || (bb._wasDispatched = !0, this.getRenderingGroup(Lb.renderingGroupId).dispatch(bb, Lb, Qb))
+       }
+       setRenderingOrder(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L105-L106` → after: `L6645-L6652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6645-L6652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6645-L6652) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L105-L106)

```diff
-         getProjectionMatrix(FF, cF) {
-           return null
+       }
+       setRenderingAutoClearDepthStencil(bb, Lb) {
+         let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._autoClearDepthStencil[bb] = {
+           autoClear: Lb,
+           depth: Qb,
+           stencil: Yb
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L108-L109` → after: `L6654-L6705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6654-L6705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6654-L6705) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L108-L109)

```diff
-         constructor(IF, sF, AF) {
-           super(IF, sF, !1), this.diffuse = ((0, KF.h)(this, eF), (0, KF.h)(this, DF, new uF.d(1, 1, 1))), this.specular = ((0, KF.h)(this, LF), (0, KF.h)(this, CF, new uF.d(1, 1, 1))), this.falloffType = ((0, KF.h)(this, xF), (0, KF.h)(this, aF, FF.FALLOFF_DEFAULT)), this.intens … [truncated]
+       }
+       getAutoClearDepthStencilSetup(bb) {
+         return this._autoClearDepthStencil[bb]
+       }
+     }
+     Hb.MAX_RENDERINGGROUPS = 4, Hb.MIN_RENDERINGGROUPS = 0, Hb.AUTOCLEAR = !0
+   },
+   44093: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Yb
+     });
+     class Yb {
+       constructor(bb) {
+         this._supportBlendParametersPerTarget = bb, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled =  … [truncated]
+       }
+       get isDirty() {
+ ... (36 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L111-L112` → after: `L6707-L6713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6707-L6713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6707-L6713) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L111-L112)

```diff
-         transferTexturesToEffect(FF, cF) {
-           return this
+         const Yb = bb;
+         if (this._isAlphaBlendDirty) {
+           for (let Vb = 0; Vb < Lb; Vb++) {
+             const Lb = Vb < this._numTargetEnabled ? Vb : 0;
+             this._alphaBlend[Lb] && 0 === (Qb & 1 << Vb) ? Yb.enableIndexed(bb.BLEND, Vb) : Yb.disableIndexed(bb.BLEND, Vb)
+           }
+           this._isAlphaBlendDirty = !1
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L114-L121` → after: `L6715-L6718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6715-L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6715-L6718) · [Before (L114-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L114-L121)

```diff
-         _bindLight(FF, cF, IF, KF) {
-           let sF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-           const AF = FF.toString();
-           let iF = !1;
-           if (this._uniformBuffer.bindToEffect(IF, "Light" + AF), this._renderId !== cF.getRenderId() || this._lastUseSpecular !== KF || !this._uniformBuffer.useUbo) {
-             this._renderId = cF.getRenderId(), this._lastUseSpecular = KF;
-             const FF = this.getScaledIntensity();
-             this.transferToEffect(IF, AF), this.diffuse.scaleToRef(FF, uF.j.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", uF.j.Color3[0], this.range, AF), KF && (this.specular.scaleToRef(FF, uF.j.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", uF.j. … [truncated]
+         if (this._isBlendFunctionParametersDirty) {
+           for (let bb = 0; bb < Lb; bb++) {
+             const Lb = bb < this._numTargetEnabled ? 4 * bb : 0;
+             Yb.blendFuncSeparateIndexed(bb, this._blendFunctionParameters[Lb + 0], this._blendFunctionParameters[Lb + 1], this._blendFunctionParameters[Lb + 2], this._blendFunctionParameters[Lb + 3])
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L123-L125` → after: `L6720-L6725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6720-L6725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6720-L6725) · [Before (L123-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L123-L125)

```diff
-           if (this.transferTexturesToEffect(IF, AF), cF.shadowsEnabled && this.shadowEnabled && sF) {
-             const FF = this.getShadowGenerator(cF.activeCamera) ?? this.getShadowGenerator();
-             FF && (FF.bindShadowLight(AF, IF), iF = !0)
+           this._isBlendFunctionParametersDirty = !1
+         }
+         if (this._isBlendEquationParametersDirty) {
+           for (let bb = 0; bb < Lb; bb++) {
+             const Lb = bb < this._numTargetEnabled ? 2 * bb : 0;
+             Yb.blendEquationSeparateIndexed(bb, this._blendEquationParameters[Lb + 0], this._blendEquationParameters[Lb + 1])
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L127` → after: `L6727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6727) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L127)

```diff
-           iF ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
+           this._isBlendEquationParametersDirty = !1
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L129-L130` → after: `L6729-L6794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6729-L6794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6729-L6794) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L129-L130)

```diff
-         getClassName() {
-           return "Light"
+       }
+       setAlphaMode(bb, Lb) {
+         let Qb = 32774;
+         switch (bb) {
+           case 0:
+             break;
+           case 7:
+             this.setAlphaBlendFunctionParameters(1, 771, 1, 1, Lb);
+             break;
+           case 8:
+           case 14:
+             this.setAlphaBlendFunctionParameters(1, 771, 1, 771, Lb);
+             break;
+           case 2:
+             this.setAlphaBlendFunctionParameters(770, 771, 1, 1, Lb);
+             break;
+ ... (50 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L132-L136` → after: `L6796-L6866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6796-L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6796-L6866) · [Before (L132-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L132-L136)

```diff
-         toString(FF) {
-           let cF = "Name: " + this.name;
-           if (cF += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
-             for (let IF = 0; IF < this.animations.length; IF++) cF += ", animation[0]: " + this.animations[IF].toString(FF);
-           return cF
+         this.setAlphaEquationParameters(Qb, Qb, Lb)
+       }
+     }
+   },
+   44393: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Yb
+     });
+     class Yb {}
+     Yb._IsPickingAvailable = !1
+   },
+   44283: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => rQ,
+       g: () => HQ
+     });
+ ... (55 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L138-L139` → after: `L6868-L6959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6868-L6959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6868-L6959) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L138-L139)

```diff
-         _syncParentEnabledState() {
-           super._syncParentEnabledState(), this.Ix() || this._resyncMeshes()
+         return null
+       }
+     }
+     var mb = Qb(44211),
+       Ab = Qb(40628),
+       Fb = Qb(44312),
+       wb = Qb(44326),
+       Xb = Qb(44333);
+     class Gb {
+       constructor(bb, Lb, Qb, Yb, Vb, Hb) {
+         this.source = bb, this.pointerX = Lb, this.pointerY = Qb, this.meshUnderPointer = Yb, this.sourceEvent = Vb, this.additionalData = Hb
+       }
+       static CreateNew(bb, Lb, Qb) {
+         const Yb = bb.N_();
+         return new Gb(bb, Yb.pointerX, Yb.pointerY, Yb.meshUnderPointer || bb, Lb, Qb)
+       }
+ ... (76 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L141-L142` → after: `L6961-L6978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6961-L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6961-L6978) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L141-L142)

```diff
-         pR(FF) {
-           super.pR(FF), this._resyncMeshes()
+       }
+       static _CreatePointerEvent(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+         const rb = this._CreateMouseEvent(bb, Lb, Qb, Yb, Vb, Hb);
+         bb === Pb.Mouse ? (rb.deviceType = Pb.Mouse, rb.pointerId = 1, rb.pointerType = "mouse") : (rb.deviceType = Pb.Touch, rb.pointerId = Sb ?? Lb, rb.pointerType = "touch");
+         let fb = 0;
+         return fb += Vb.pollInput(bb, Lb, gb.LeftClick), fb += 2 * Vb.pollInput(bb, Lb, gb.RightClick), fb += 4 * Vb.pollInput(bb, Lb, gb.MiddleClick), rb.buttons = fb, Qb === gb.Move ? rb.type = "pointermove" : Qb >= gb.LeftClick && Qb <= gb.RightClick && (rb.type = 1 === Yb ? " … [truncated]
+       }
+       static _CreateWheelEvent(bb, Lb, Qb, Yb, Vb, Hb) {
+         const Sb = this._CreateMouseEvent(bb, Lb, Qb, Yb, Vb, Hb);
+         switch (Sb.pointerId = 1, Sb.type = "wheel", Sb.deltaMode = jb.b.DOM_DELTA_PIXEL, Sb.deltaX = 0, Sb.deltaY = 0, Sb.deltaZ = 0, Qb) {
+           case gb.MouseWheelX:
+             Sb.deltaX = Yb;
+             break;
+           case gb.MouseWheelY:
+             Sb.deltaY = Yb;
+             break;
+ ... (2 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L144-L146` → after: `L6980-L7027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R6980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L6980-L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L6980-L7027) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L144-L146)

```diff
-         getShadowGenerator() {
-           let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return null === this._shadowGenerators ? null : this._shadowGenerators.get(FF) ?? null
+         return Sb
+       }
+       static _CreateMouseEvent(bb, Lb, Qb, Yb, Vb, Hb) {
+         const Sb = this._CreateEvent(Hb),
+           rb = Vb.pollInput(bb, Lb, gb.Horizontal),
+           fb = Vb.pollInput(bb, Lb, gb.Vertical);
+         return Hb ? (Sb.movementX = 0, Sb.movementY = 0, Sb.offsetX = Sb.movementX - Hb.getBoundingClientRect().x, Sb.offsetY = Sb.movementY - Hb.getBoundingClientRect().y) : (Sb.movementX = Vb.pollInput(bb, Lb, 10), Sb.movementY = Vb.pollInput(bb, Lb, 11), Sb.offsetX = 0, Sb.off … [truncated]
+       }
+       static _CreateKeyboardEvent(bb, Lb, Qb, Yb) {
+         const Vb = this._CreateEvent(Yb);
+         return this._CheckNonCharacterKeys(Vb, Qb), Vb.deviceType = Pb.Keyboard, Vb.deviceSlot = 0, Vb.inputIndex = bb, Vb.type = 1 === Lb ? "keydown" : "keyup", Vb.key = String.fromCharCode(bb), Vb.keyCode = bb, Vb
+       }
+       static _CheckNonCharacterKeys(bb, Lb) {
+         const Qb = Lb.isDeviceAvailable(Pb.Keyboard),
+           Yb = Qb && 1 === Lb.pollInput(Pb.Keyboard, 0, 18),
+           Vb = Qb && 1 === Lb.pollInput(Pb.Keyboard, 0, 17),
+ ... (32 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L148-L149` → after: `L7029-L7063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R7029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L7029-L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L7029-L7063) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L148-L149)

```diff
-         getShadowGenerators() {
-           return this._shadowGenerators
+       }
+     }
+     const Ob = Object.keys(gb).length / 2;
+     class Bb {
+       constructor(bb, Lb, Qb, Vb) {
+         this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = Yb.g.IsSafari(), this._usingMacOs = (0, lb.f)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = bb => {}, this._keyboardUpEvent = bb => {}, this._k … [truncated]
+           this._enableEvents()
+         })
+       }
+       pollInput(bb, Lb, Qb) {
+         const Vb = this._inputs[bb][Lb];
+         if (!Vb) throw `Unable to find device ${Pb[bb]}`;
+         bb >= Pb.DualShock && bb <= Pb.DualSense && this._updateDevice(bb, Lb, Qb);
+         const Hb = Vb[Qb];
+         if (void 0 === Hb) throw `Unable to find input ${Qb} for device ${Pb[bb]} in slot ${Lb}`;
+         return Qb === gb.Move && Yb.g.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), Hb
+ ... (19 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L151-L152` → after: `L7065-L7072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R7065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L7065-L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L7065-L7072) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L151-L152)

```diff
-         getAbsolutePosition() {
-           return AF.o.Zero()
+       }
+       _disableEvents() {
+         this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._el … [truncated]
+       }
+       _checkForConnectedDevices() {
+         if (navigator.getGamepads) {
+           const bb = navigator.getGamepads();
+           for (const Lb of bb) Lb && this._addGamePad(Lb)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L154-L155` → after: `L7074-L7090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R7074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L7074-L7090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L7074-L7090) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L154-L155)

```diff
-         canAffectMesh(FF) {
-           return !FF || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(FF)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(FF)) && ((0 === this.includeOnlyWithLayerMask | … [truncated]
+         "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(Pb.Mouse, 0, 0, 0)
+       }
+       _addGamePad(bb) {
+         const Lb = this._getGamepadDeviceType(bb.id),
+           Qb = bb.index;
+         this._gamepads = this._gamepads || new Array(bb.index + 1), this._registerDevice(Lb, Qb, bb.buttons.length + bb.axes.length), this._gamepads[Qb] = Lb
+       }
+       _addPointerDevice(bb, Lb, Qb, Yb) {
+         this._pointerActive || (this._pointerActive = !0), this._registerDevice(bb, Lb, Ob);
+         const Vb = this._inputs[bb][Lb];
+         Vb[0] = Qb, Vb[1] = Yb
+       }
+       _registerDevice(bb, Lb, Qb) {
+         if (void 0 === Lb) throw `Unable to register device ${Pb[bb]} to undefined slot.`;
+         if (this._inputs[bb] || (this._inputs[bb] = {}), !this._inputs[bb][Lb]) {
+           const Yb = new Array(Qb);
+ ... (1 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L157-L162` → after: `L7092-L7116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R7092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L7092-L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L7092-L7116) · [Before (L157-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L157-L162)

```diff
-         dispose(FF) {
-           let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._shadowGenerators) {
-             const FF = this._shadowGenerators.values();
-             for (let cF = FF.next(); !0 !== cF.done; cF = FF.next()) {
-               cF.value.dispose()
+       }
+       _unregisterDevice(bb, Lb) {
+         this._inputs[bb][Lb] && (delete this._inputs[bb][Lb], this._onDeviceDisconnected(bb, Lb))
+       }
+       _handleKeyActions() {
+         this._keyboardDownEvent = bb => {
+           this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(Pb.Keyboard, 0, 255));
+           const Lb = this._inputs[Pb.Keyboard][0];
+           if (Lb) {
+             Lb[bb.keyCode] = 1;
+             const Qb = bb;
+             Qb.inputIndex = bb.keyCode, this._usingMacOs && bb.metaKey && "Meta" !== bb.key && (this._metaKeys.includes(bb.keyCode) || this._metaKeys.push(bb.keyCode)), this._onInputChanged(Pb.Keyboard, 0, Qb)
+           }
+         }, this._keyboardUpEvent = bb => {
+           this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(Pb.Keyboard, 0, 255));
+           const Lb = this._inputs[Pb.Keyboard][0];
+ ... (9 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L164` → after: `L7118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R7118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L7118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L7118) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L164)

```diff
-             this._shadowGenerators = null
+             this._onInputChanged(Pb.Keyboard, 0, Qb)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L166-L168` → after: `L7120-L7128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R7120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L7120-L7128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L7120-L7128) · [Before (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L166-L168)

```diff
-           if (this.vN().stopAnimation(this), this._parentContainer) {
-             const FF = this._parentContainer.lights.indexOf(this);
-             FF > -1 && this._parentContainer.lights.splice(FF, 1), this._parentContainer = null
+         }, this._keyboardBlurEvent = () => {
+           if (this._keyboardActive) {
+             const bb = this._inputs[Pb.Keyboard][0];
+             for (let Lb = 0; Lb < bb.length; Lb++)
+               if (0 !== bb[Lb]) {
+                 bb[Lb] = 0;
+                 const Qb = Ib.CreateDeviceEvent(Pb.Keyboard, 0, Lb, 0, this, this._elementToAttachTo);
+                 this._onInputChanged(Pb.Keyboard, 0, Qb)
+               } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L170-L275` → after: `L7130-L7205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R7130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L7130-L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L7130-L7205) · [Before (L170-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L170-L275)

```diff
-           for (const IF of this.vN().meshes) IF._removeLightSource(this, !0);
-           this._uniformBuffer.dispose(), this.vN().removeLight(this), super.dispose(FF, cF)
-         }
-         getTypeID() {
-           return 0
-         }
-         getScaledIntensity() {
-           return this._photometricScale * this.intensity
-         }
-         clone(cF) {
-           let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           const KF = FF.GetConstructorFromName(this.getTypeID(), cF, this.vN());
-           if (!KF) return null;
-           const sF = GF.b.Clone(KF, this);
-           return cF && (sF.name = cF), IF && (sF.parent = IF), sF.pR(this.isEnabled()), this.onClonedObservable.notifyObservers(sF), sF
-         }
- ... (90 more removed lines; see GitHub link above)
+         }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
+       }
+       _handlePointerActions() {
+         this._maxTouchPoints = (0, lb.f)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
+         for (let Yb = 0; Yb < this._maxTouchPoints; Yb++) this._activeTouchIds[Yb] = -1;
+         this._pointerMoveEvent = bb => {
+           const Lb = this._getPointerType(bb);
+           let Qb = Lb === Pb.Mouse ? 0 : this._activeTouchIds.indexOf(bb.pointerId);
+           if (Lb === Pb.Touch && -1 === Qb) {
+             if (0 === bb.buttons) return;
+             const Vb = this._activeTouchIds.indexOf(-1);
+             if (!(Vb >= 0)) return void Yb.g.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
+             Qb = Vb, this._activeTouchIds[Vb] = bb.pointerId, this._onDeviceConnected(Lb, Qb)
+           }
+           this._inputs[Lb] || (this._inputs[Lb] = {}), this._inputs[Lb][Qb] || this._addPointerDevice(Lb, Qb, bb.clientX, bb.clientY);
+           const Vb = this._inputs[Lb][Qb];
+ ... (60 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L277-L288` → after: `L7207-L7229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R7207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L7207-L7229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L7207-L7229) · [Before (L277-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L277-L288)

```diff
-               break;
-             case FF.LIGHTTYPEID_DIRECTIONALLIGHT:
-               switch (KF) {
-                 case FF.INTENSITYMODE_ILLUMINANCE:
-                   cF = 1;
-                   break;
-                 case FF.INTENSITYMODE_LUMINANCE: {
-                   let FF = this.radius;
-                   FF = Math.max(FF, .001);
-                   cF = 2 * Math.PI * (1 - Math.cos(FF));
-                   break
-                 }
+           } else this._pointerCancelTouch(bb.pointerId)
+         }, this._pointerLeaveEvent = bb => {
+           "pen" === bb.pointerType && this._pointerCancelTouch(bb.pointerId)
+         }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
+         let bb = !1;
+         const Lb = function() {};
+         try {
+           const Qb = Object.defineProperty({}, "passive", {
+             get: function() {
+               bb = !0
+             }
+           });
+           this._elementToAttachTo.addEventListener("test", Lb, Qb), this._elementToAttachTo.removeEventListener("test", Lb, Qb)
+         } catch (Qb) {}
+         this._pointerBlurEvent = () => {
+           if (this.isDeviceAvailable(Pb.Mouse)) {
+ ... (7 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L295-L387` → after: `L7232-L7240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R7232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L7232-L7240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L7232-L7240) · [Before (L295-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L295-L387)

```diff
-           return cF
-         }
-         _reorderLightsInScene() {
-           const FF = this.vN();
-           0 != this._renderPriority && (FF.requireLightSorting = !0), this.vN().sortLightsByPriority()
-         }
-         areLightTexturesReady() {
-           return !0
-         }
-         _isReady() {
-           return !0
-         }
-       }, cF = new WeakMap, (() => {
-         const cF = "function" === typeof Symbol && Symbol.metadata ? Object.create(MF[Symbol.metadata] ?? null) : void 0;
-         IF = [(0, sF.k)()], kF = [(0, sF.k)()], QF = [(0, sF.K)()], YF = [(0, sF.K)()], zF = [(0, sF.K)()], BF = [(0, sF.K)()], JF = [(0, sF.K)()], SF = [(0, sF.K)()], VF = [(0, sF.d)("_reorderLightsInScene")], tF = [(0, sF.K)("shadowEnabled")], RF = [(0, sF.K)("excludeWithLayerM … [truncated]
-           kind: "getter",
- ... (77 more removed lines; see GitHub link above)
+           if (this.isDeviceAvailable(Pb.Touch)) {
+             const bb = this._inputs[Pb.Touch];
+             for (let Lb = 0; Lb < this._activeTouchIds.length; Lb++) {
+               const Qb = this._activeTouchIds[Lb];
+               if (this._elementToAttachTo.hasPointerCapture?.(Qb) && this._elementToAttachTo.releasePointerCapture(Qb), -1 !== Qb && 1 === bb[Lb]?.[gb.LeftClick]) {
+                 bb[Lb][gb.LeftClick] = 0;
+                 const Yb = Ib.CreateDeviceEvent(Pb.Touch, Lb, gb.LeftClick, 0, this, this._elementToAttachTo, Qb);
+                 this._onInputChanged(Pb.Touch, Lb, Yb), this._activeTouchIds[Lb] = -1, this._onDeviceDisconnected(Pb.Touch, Lb)
+               }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L389-L400` → after: `L7242-L7305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R7242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L7242-L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L7242-L7305) · [Before (L389-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L389-L400)

```diff
-           },
-           metadata: cF
-         }, aF, qF), (0, KF.f)(null, null, YF, {
-           kind: "field",
-           name: "intensity",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "intensity" in FF,
-             get: FF => FF.intensity,
-             set: (FF, cF) => {
-               FF.intensity = cF
+           }
+         }, this._pointerWheelEvent = bb => {
+           const Lb = Pb.Mouse;
+           this._inputs[Lb] || (this._inputs[Lb] = []), this._inputs[Lb][0] || (this._pointerActive = !0, this._registerDevice(Lb, 0, Ob));
+           const Qb = this._inputs[Lb][0];
+           if (Qb) {
+             Qb[gb.MouseWheelX] = bb.deltaX || 0, Qb[gb.MouseWheelY] = bb.deltaY || bb.wheelDelta || 0, Qb[gb.MouseWheelZ] = bb.deltaZ || 0;
+             const Yb = bb;
+             void 0 === bb.pointerId && (bb.pointerId = this._mouseId), 0 !== Qb[gb.MouseWheelX] && (Yb.inputIndex = gb.MouseWheelX, this._onInputChanged(Lb, 0, Yb)), 0 !== Qb[gb.MouseWheelY] && (Yb.inputIndex = gb.MouseWheelY, this._onInputChanged(Lb, 0, Yb)), 0 !== Qb[gb.MouseWh … [truncated]
+           }
+         }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = bb => {
+           bb.buttons > 1 && this._pointerCancelEvent(bb)
+         }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._p … [truncated]
+           passive: !1
+         }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
+           if (this.isDeviceAvailable(Pb.Mouse)) {
+ ... (48 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L402-L413` → after: `L7307-L7319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R7307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L7307-L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L7307-L7319) · [Before (L402-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L402-L413)

```diff
-           },
-           metadata: cF
-         }, PF, TF), (0, KF.f)(null, null, SF, {
-           kind: "field",
-           name: "_renderPriority",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "_renderPriority" in FF,
-             get: FF => FF._renderPriority,
-             set: (FF, cF) => {
-               FF._renderPriority = cF
+           }
+           this._registeredManagers.push(bb)
+         }, this.unregisterManager = bb => {
+           const Lb = this._registeredManagers.indexOf(bb);
+           Lb > -1 && this._registeredManagers.splice(Lb, 1)
+         };
+         const Lb = Object.keys(Pb).length / 2;
+         this._devices = new Array(Lb);
+         const Qb = (bb, Lb) => {
+             this._devices[bb] || (this._devices[bb] = new Array), this._devices[bb][Lb] || (this._devices[bb][Lb] = Lb);
+             for (const Qb of this._registeredManagers) {
+               const Yb = new hb(this._deviceInputSystem, bb, Lb);
+               Qb._addDevice(Yb)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L416-L427` → after: `L7322-L7324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R7322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L7322-L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L7322-L7324) · [Before (L416-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L416-L427)

```diff
-           metadata: cF
-         }, dF, XF), (0, KF.f)(null, null, tF, {
-           kind: "field",
-           name: "_shadowEnabled",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "_shadowEnabled" in FF,
-             get: FF => FF._shadowEnabled,
-             set: (FF, cF) => {
-               FF._shadowEnabled = cF
-             }
+           Yb = (bb, Lb) => {
+             this._devices[bb]?.[Lb] && delete this._devices[bb][Lb];
+             for (const Qb of this._registeredManagers) Qb._removeDevice(bb, Lb)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L429-L439` → after: `L7326-L7536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R7326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L7326-L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L7326-L7536) · [Before (L429-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L429-L439)

```diff
-           metadata: cF
-         }, HF, OF), (0, KF.f)(null, null, RF, {
-           kind: "field",
-           name: "_excludeWithLayerMask",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "_excludeWithLayerMask" in FF,
-             get: FF => FF._excludeWithLayerMask,
-             set: (FF, cF) => {
-               FF._excludeWithLayerMask = cF
+           Vb = (bb, Lb, Qb) => {
+             if (Qb)
+               for (const Yb of this._registeredManagers) Yb._onInputChanged(bb, Lb, Qb)
+           };
+         "undefined" !== typeof _native ? this._deviceInputSystem = new Eb(Qb, Yb, Vb) : this._deviceInputSystem = new Bb(bb, Qb, Yb, Vb)
+       }
+       dispose() {
+         this._deviceInputSystem.dispose()
+       }
+     }
+     class Cb {
+       getDeviceSource(bb, Lb) {
+         if (void 0 === Lb) {
+           if (void 0 === this._firstDevice[bb]) return null;
+           Lb = this._firstDevice[bb]
+         }
+ ... (195 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L441-L452` → after: `L7538-L7584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R7538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L7538-L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L7538-L7584) · [Before (L441-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L441-L452)

```diff
-           },
-           metadata: cF
-         }, UF, hF), (0, KF.f)(null, null, pF, {
-           kind: "field",
-           name: "_includeOnlyWithLayerMask",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "_includeOnlyWithLayerMask" in FF,
-             get: FF => FF._includeOnlyWithLayerMask,
-             set: (FF, cF) => {
-               FF._includeOnlyWithLayerMask = cF
+             Yb.hasSpecificTrigger(8) && window.setTimeout((() => {
+               const bb = Qb.wX(this._unTranslatedPointerX, this._unTranslatedPointerY, (bb => bb.CT && bb.isVisible && bb.isReady() && bb.actionManager && bb.actionManager.hasSpecificTrigger(8) && bb === this._pickedDownMesh), !1, Qb.cameraToUseForPointers);
+               bb?.pickedMesh && Yb && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > cb.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, Yb.processTrigger(8, Gb.CreateNew(bb.pickedMesh, Lb)))
+             }), cb.LongPressDelay)
+           }
+         } else
+           for (const Hb of Qb._pointerDownStage) bb = Hb.action(this._unTranslatedPointerX, this._unTranslatedPointerY, bb, Lb, !1);
+         let Yb;
+         const Vb = xb.c.POINTERDOWN;
+         bb ? (Qb.onPointerDown && Qb.onPointerDown(Lb, bb, Vb), Yb = new xb.f(Vb, Lb, bb), this._setRayOnPointerInfo(bb, Lb)) : Yb = new xb.f(Vb, Lb, null, this), Qb.onPointerObservable.hasObservers() && Qb.onPointerObservable.notifyObservers(Yb, Vb)
+       }
+       _isPointerSwiping() {
+         return this._isSwiping
+       }
+       simulatePointerUp(bb, Lb, Qb) {
+         const Yb = new PointerEvent("pointerup", Lb);
+ ... (31 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L454-L465` → after: `L7586-L7634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R7586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L7586-L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L7586-L7634) · [Before (L454-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L454-L465)

```diff
-           },
-           metadata: cF
-         }, mF, nF), (0, KF.f)(null, null, fF, {
-           kind: "field",
-           name: "_lightmapMode",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "_lightmapMode" in FF,
-             get: FF => FF._lightmapMode,
-             set: (FF, cF) => {
-               FF._lightmapMode = cF
+           }
+         }
+       }
+       isPointerCaptured() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._pointerCaptures[bb]
+       }
+       attachControl() {
+         let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         const Vb = this._scene,
+           Hb = Vb.MG();
+         Yb || (Yb = Hb.getInputElement()), this._alreadyAttached && this.detachControl(), Yb && (this._alreadyAttachedTo = Yb), this._deviceSourceManager = new Cb(Hb), this._initActionManager = bb => {
+           if (!this._meshPickProceed) {
+ ... (33 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L467-L473` → after: `L7636-L7725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R7636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L7636-L7725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L7636-L7725) · [Before (L467-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L467-L473)

```diff
-           },
-           metadata: cF
-         }, ZF, jF), cF && Object.defineProperty(FF, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: cF
+           }
+           rb || Yb(Vb, this._currentPickResult)
+         }, this._onPointerMove = bb => {
+           if (this._updatePointerPosition(bb), this._latestPointerMoveEvents.set(bb.pointerId, {
+               event: bb,
+               pointerX: this._pointerX,
+               pointerY: this._pointerY,
+               unTranslatedPointerX: this._unTranslatedPointerX,
+               unTranslatedPointerY: this._unTranslatedPointerY
+             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > cb.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > cb.DragMovementThreshold), Hb.isPointerLo … [truncated]
+           if (!Vb.cameraToUseForPointers && !Vb.activeCamera) return;
+           if (Vb.skipPointerMovePicking) return void this._processPointerMove(new Xb.d, bb);
+           this._ensurePointerMovePredicate();
+           const Lb = Vb._registeredActions > 0 || Vb.constantlyUpdateMeshUnderPointer ? this._pickMove(bb) : null;
+           this._processPointerMove(Lb, bb)
+         }, this._onPointerDown = bb => {
+ ... (74 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L475-L488` → after: `L7727-L7749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R7727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L7727-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L7727-L7749) · [Before (L475-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L475-L488)

```diff
-       })(), FF.FALLOFF_DEFAULT = rF.e.FALLOFF_DEFAULT, FF.FALLOFF_PHYSICAL = rF.e.FALLOFF_PHYSICAL, FF.FALLOFF_GLTF = rF.e.FALLOFF_GLTF, FF.FALLOFF_STANDARD = rF.e.FALLOFF_STANDARD, FF.LIGHTMAP_DEFAULT = rF.e.LIGHTMAP_DEFAULT, FF.LIGHTMAP_SPECULAR = rF.e.LIGHTMAP_SPECULAR, FF.LIG … [truncated]
-     })()
-   },
-   43675: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => GF
-     });
-     var KF = IF(43459),
-       sF = IF(40071),
-       AF = IF(43467),
-       uF = IF(40097),
-       iF = IF(40093),
-       bF = IF(43351),
-       oF = IF(43481);
+       }
+       getPointerOverMesh() {
+         return this.meshUnderPointer
+       }
+       _invalidateMesh(bb) {
+         this._pointerOverMesh === bb && (this._pointerOverMesh = null), this._pickedDownMesh === bb && (this._pickedDownMesh = null), this._pickedUpMesh === bb && (this._pickedUpMesh = null);
+         for (const Lb in this._meshUnderPointerId) this._meshUnderPointerId[Lb] === bb && delete this._meshUnderPointerId[Lb]
+       }
+     }
+     cb.DragMovementThreshold = 10, cb.LongPressDelay = 500, cb.DoubleClickDelay = 300, cb.ExclusiveDoubleClickMode = !1;
+     var yb = Qb(44137),
+       Wb = Qb(40749),
+       Db = Qb(41345);
+     class Ub {
+       static get UniqueId() {
+         const bb = this._UniqueIdCounter;
+ ... (7 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L491` → after: `L7752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R7752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L7752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L7752) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L491)

```diff
-         this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new uF.c, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedO … [truncated]
+         this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L494-L524` → after: `L7755-L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R7755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L7755-L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L7755-L7794) · [Before (L494-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L494-L524)

```diff
-     let GF = (() => {
-       var FF;
-       let cF, IF, GF, kF, QF, YF = [],
-         zF = [],
-         BF = [],
-         JF = [],
-         SF = [],
-         VF = [],
-         tF = [],
-         RF = [],
-         pF = [],
-         fF = [];
-       return FF = class {
-         static AddNodeConstructor(FF, cF) {
-           this._NodeConstructors[FF] = cF
-         }
- ... (15 more removed lines; see GitHub link above)
+     var db, bL, LL, QL, YL, VL, HL, SL, rL, fL, mL, AL, FL, wL, XL, GL, TL, kL, iL, aL, lL, NL, sL, xL, zL, PL, gL, JL, eL, KL, pL, ML, oL, jL, IL, EL, OL, BL, hL, tL, CL, qL, uL, cL, yL, WL, DL, UL, ZL, nL, vL, RL, dL, bQ = Qb(42366),
+       LQ = Qb(40674);
+     const QQ = new Ab.m,
+       YQ = new Ab.m;
+     var VQ;
+     ! function(bb) {
+       bb[bb.BackwardCompatible = 0] = "BackwardCompatible", bb[bb.Intermediate = 1] = "Intermediate", bb[bb.Aggressive = 2] = "Aggressive"
+     }(VQ || (VQ = {}));
+     class HQ {
+       static DefaultMaterialFactory(bb) {
+         throw (0, sb.h)("StandardMaterial")
+       }
+       static CollisionCoordinatorFactory() {
+         throw (0, sb.h)("DefaultCollisionCoordinator")
+       }
+       get clearColor() {
+ ... (24 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L526-L527` → after: `L7796-L8044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R7796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L7796-L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L7796-L8044) · [Before (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L526-L527)

```diff
-         Ix() {
-           return this._nodeDataStorage._isDisposed
+       }
+       set forceWireframe(bb) {
+         this._forceWireframe !== bb && (this._forceWireframe = bb, this.markAllMaterialsAsDirty(16))
+       }
+       get forceWireframe() {
+         return this._forceWireframe
+       }
+       set skipFrustumClipping(bb) {
+         this._skipFrustumClipping !== bb && (this._skipFrustumClipping = bb)
+       }
+       get skipFrustumClipping() {
+         return this._skipFrustumClipping
+       }
+       set forcePointsCloud(bb) {
+         this._forcePointsCloud !== bb && (this._forcePointsCloud = bb, this.markAllMaterialsAsDirty(16))
+       }
+ ... (233 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L529-L533` → after: `L8046-L8198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8046-L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8046-L8198) · [Before (L529-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L529-L533)

```diff
-         set parent(FF) {
-           if (this._parentNode === FF) return;
-           const cF = this._parentNode;
-           if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
-             const cF = this._parentNode._children.indexOf(this); - 1 !== cF && this._parentNode._children.splice(cF, 1), FF || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
+       }
+       Hrb(bb) {
+         this._components.push(bb), this._transientComponents.push(bb);
+         const Lb = bb;
+         Lb.addFromContainer && Lb.serialize && this._serializableComponents.push(Lb)
+       }
+       _getComponent(bb) {
+         for (const Lb of this._components)
+           if (Lb.name === bb) return Lb;
+         return null
+       }
+       get uniqueId() {
+         return this._uniqueId
+       }
+       constructor(bb, Lb) {
+         this._inputManager = new cb(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new Wb.e(.2, .2, .3, 1), this.onClearColorChangedObservable = new Sb.c, … [truncated]
+ ... (137 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L535` → after: `L8200-L8211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8200-L8211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8200-L8211) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L535)

```diff
-           this._parentNode = FF, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), cF || this._removeFromSceneRootNodes()), this … [truncated]
+           const Hb = Yb.hasThinInstances || "InstancedMesh" === Yb.getClassName() || "InstancedLinesMesh" === Yb.getClassName() || Qb.getCaps().instancedArrays && Yb.instances.length > 0;
+           for (let bb = 0, Lb = this._isReadyForMeshStage; bb < Lb.length; bb++) {
+             Lb[bb].action(Yb, Hb) || (Vb = !1)
+           }
+           if (!Lb) continue;
+           const Sb = Yb.material || this.defaultMaterial;
+           if (Sb)
+             if (Sb._storeEffectOnSubMeshes)
+               for (const bb of Yb.bC) {
+                 const Lb = bb.OG();
+                 Lb && Lb.hasRenderTargetTextures && null != Lb.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Lb) && (this._processedMaterials.push(Lb), this._materialsRenderTargets.concatWithNoDuplicate(Lb.getRenderTargetTextures()))
+               } else Sb.hasRenderTargetTextures && null != Sb.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Sb) && (this._processedMaterials.push(Sb), this._materialsRenderTargets.concatWithNoDuplicate(Sb.getRenderTargetTextures()))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L537-L538` → after: `L8213-L8219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8213-L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8213-L8219) · [Before (L537-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L537-L538)

```diff
-         get parent() {
-           return this._parentNode
+         if (Lb) {
+           for (bb = 0; bb < this._materialsRenderTargets.length; ++bb) {
+             this._materialsRenderTargets.data[bb].isReadyForRendering() || (Vb = !1)
+           }
+           for (bb = 0; bb < this.customRenderTargets.length; ++bb) {
+             this.customRenderTargets[bb].isReadyForRendering() || (Vb = !1)
+           }
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L540-L541` → after: `L8221-L8222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8221-L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8221-L8222) · [Before (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L540-L541)

```diff
-         get inheritVisibility() {
-           return this._nodeDataStorage._inheritVisibility
+         for (bb = 0; bb < this.geometries.length; bb++) {
+           2 === this.geometries[bb].delayLoadState && (Vb = !1)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L543-L544` → after: `L8224-L8355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8224-L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8224-L8355) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L543-L544)

```diff
-         set inheritVisibility(FF) {
-           this._nodeDataStorage._inheritVisibility = FF
+         if (this.activeCameras && this.activeCameras.length > 0)
+           for (const Hb of this.activeCameras) Hb.isReady(!0) || (Vb = !1);
+         else this.activeCamera && (this.activeCamera.isReady(!0) || (Vb = !1));
+         for (const Hb of this.YC) Hb.isReady() || (Vb = !1);
+         if (this.proceduralTexturesEnabled)
+           for (const Hb of this.proceduralTextures) Hb.isReady() || (Vb = !1);
+         if (this.layers)
+           for (const Hb of this.layers) Hb.isReady() || (Vb = !1);
+         if (this.effectLayers)
+           for (const Hb of this.effectLayers) Hb.isLayerReady() || (Vb = !1);
+         for (const Hb of this._isReadyChecks) Hb.isReady() || (Vb = !1);
+         return Qb.areAllEffectsReady() || (Vb = !1), Qb.currentRenderPassId = Yb, Vb
+       }
+       resetCachedMaterial() {
+         this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
+       }
+ ... (116 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L546-L547` → after: `L8357-L8363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8357-L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8357-L8363) · [Before (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L546-L547)

```diff
-         get isVisible() {
-           return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
+       }
+       h_(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Qb = this.meshes.indexOf(bb);
+         if (-1 !== Qb && (this.meshes.splice(Qb, 1), bb.parent || bb._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(bb), this.onMeshRemovedObservable.notifyObservers(bb), Lb) {
+           const Lb = bb.getChildMeshes();
+           for (const bb of Lb) this.h_(bb)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L549-L550` → after: `L8365-L8377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8365-L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8365-L8377) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L549-L550)

```diff
-         set isVisible(FF) {
-           this._nodeDataStorage._isVisible = FF
+         return Qb
+       }
+       addTransformNode(bb) {
+         this._blockEntityCollection || bb.N_() === this && -1 !== bb._indexInSceneTransformNodesArray || (bb._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(bb), bb.parent || bb._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable … [truncated]
+       }
+       removeTransformNode(bb) {
+         const Lb = bb._indexInSceneTransformNodesArray;
+         if (-1 !== Lb) {
+           if (Lb !== this.transformNodes.length - 1) {
+             const bb = this.transformNodes[this.transformNodes.length - 1];
+             this.transformNodes[Lb] = bb, bb._indexInSceneTransformNodesArray = Lb
+           }
+           bb._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), bb.parent || bb._removeFromSceneRootNodes()
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L552-L553` → after: `L8379-L8393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8379-L8393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8379-L8393) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L552-L553)

```diff
-         _serializeAsParent(FF) {
-           FF.parentId = this.uniqueId
+         return this.onTransformNodeRemovedObservable.notifyObservers(bb), Lb
+       }
+       removeSkeleton(bb) {
+         const Lb = this.skeletons.indexOf(bb);
+         return -1 !== Lb && (this.skeletons.splice(Lb, 1), this.onSkeletonRemovedObservable.notifyObservers(bb), this._executeActiveContainerCleanup(this._activeSkeletons)), Lb
+       }
+       removeMorphTargetManager(bb) {
+         const Lb = this.morphTargetManagers.indexOf(bb);
+         return -1 !== Lb && this.morphTargetManagers.splice(Lb, 1), Lb
+       }
+       removeLight(bb) {
+         const Lb = this.lights.indexOf(bb);
+         if (-1 !== Lb) {
+           for (const Lb of this.meshes) Lb._removeLightSource(bb, !1);
+           this.lights.splice(Lb, 1), this.sortLightsByPriority(), bb.parent || bb._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(bb)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L555-L556` → after: `L8395-L8400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8395-L8400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8395-L8400) · [Before (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L555-L556)

```diff
-         _addToSceneRootNodes() {
-           -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
+         return Lb
+       }
+       removeCamera(bb) {
+         const Lb = this.cameras.indexOf(bb);
+         if (-1 !== Lb && (this.cameras.splice(Lb, 1), bb.parent || bb._removeFromSceneRootNodes()), this.activeCameras) {
+           const Lb = this.activeCameras.indexOf(bb); - 1 !== Lb && this.activeCameras.splice(Lb, 1)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L558-L562` → after: `L8402-L8426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8402-L8426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8402-L8426) · [Before (L558-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L558-L562)

```diff
-         _removeFromSceneRootNodes() {
-           if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
-             const FF = this._scene.rootNodes,
-               cF = FF.length - 1;
-             FF[this._nodeDataStorage._sceneRootNodesIndex] = FF[cF], FF[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
+         return this.activeCamera === bb && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(bb), Lb
+       }
+       removeParticleSystem(bb) {
+         const Lb = this.YC.indexOf(bb);
+         return -1 !== Lb && (this.YC.splice(Lb, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(bb), Lb
+       }
+       removeAnimation(bb) {
+         const Lb = this.animations.indexOf(bb);
+         return -1 !== Lb && this.animations.splice(Lb, 1), Lb
+       }
+       stopAnimation(bb, Lb, Qb) {}
+       removeAnimationGroup(bb) {
+         const Lb = this.animationGroups.indexOf(bb);
+         return -1 !== Lb && this.animationGroups.splice(Lb, 1), this.onAnimationGroupRemovedObservable.notifyObservers(bb), Lb
+       }
+       removeMultiMaterial(bb) {
+ ... (9 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L565-L566` → after: `L8430-L8462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8430-L8462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8430-L8462) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L565-L566)

```diff
-         get animationPropertiesOverride() {
-           return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
+         return this.onMaterialRemovedObservable.notifyObservers(bb), Lb
+       }
+       removeActionManager(bb) {
+         const Lb = this.actionManagers.indexOf(bb);
+         return -1 !== Lb && this.actionManagers.splice(Lb, 1), Lb
+       }
+       removeTexture(bb) {
+         const Lb = this.textures.indexOf(bb);
+         return -1 !== Lb && this.textures.splice(Lb, 1), this.onTextureRemovedObservable.notifyObservers(bb), Lb
+       }
+       removeFrameGraph(bb) {
+         const Lb = this.frameGraphs.indexOf(bb);
+         return -1 !== Lb && this.frameGraphs.splice(Lb, 1), this.onFrameGraphRemovedObservable.notifyObservers(bb), Lb
+       }
+       removeObjectRenderer(bb) {
+         const Lb = this.objectRenderers.indexOf(bb);
+ ... (17 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L568-L569` → after: `L8464-L8553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8464-L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8464-L8553) · [Before (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L568-L569)

```diff
-         set animationPropertiesOverride(FF) {
-           this._animationPropertiesOverride = FF
+       }
+       sortLightsByPriority() {
+         this.requireLightSorting && this.lights.sort(nb.c.CompareLightsPriority)
+       }
+       addCamera(bb) {
+         this._blockEntityCollection || (this.cameras.push(bb), Vb.d.SetImmediate((() => {
+           this.onNewCameraAddedObservable.notifyObservers(bb)
+         })), bb.parent || bb._addToSceneRootNodes())
+       }
+       addSkeleton(bb) {
+         this._blockEntityCollection || (this.skeletons.push(bb), Vb.d.SetImmediate((() => {
+           this.onNewSkeletonAddedObservable.notifyObservers(bb)
+         })))
+       }
+       addParticleSystem(bb) {
+         this._blockEntityCollection || (this.YC.push(bb), Vb.d.SetImmediate((() => {
+ ... (74 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L571-L572` → after: `L8555-L8616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8555-L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8555-L8616) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L571-L572)

```diff
-         getClassName() {
-           return "Node"
+         if (bb)
+           for (let Qb = 0; Qb < this.multiMaterials.length; Qb++) {
+             const bb = this.multiMaterials[Qb];
+             if (Lb(bb)) return bb
+           }
+         return null
+       }
+       getMaterialByUniqueID(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this.getMaterialByUniqueId(bb, Lb)
+       }
+       getMaterialByUniqueId(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(Lb, (Lb => Lb.uniqueId === bb))
+       }
+       getMaterialById(bb) {
+ ... (46 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L574-L575` → after: `L8618-L8624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8618-L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8618-L8624) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L574-L575)

```diff
-         set onDispose(FF) {
-           this._onDisposeObserver && this.Iw.remove(this._onDisposeObserver), this._onDisposeObserver = this.Iw.add(FF)
+         return null
+       }
+       getBoneByName(bb) {
+         for (let Lb = 0; Lb < this.skeletons.length; Lb++) {
+           const Qb = this.skeletons[Lb];
+           for (let Lb = 0; Lb < Qb.bones.length; Lb++)
+             if (Qb.bones[Lb].name === bb) return Qb.bones[Lb]
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L577-L578` → after: `L8626-L8679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8626-L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8626-L8679) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L577-L578)

```diff
-         get onEnabledStateChangedObservable() {
-           return this._nodeDataStorage._onEnabledStateChangedObservable
+         return null
+       }
+       getLightByName(bb) {
+         for (let Lb = 0; Lb < this.lights.length; Lb++)
+           if (this.lights[Lb].name === bb) return this.lights[Lb];
+         return null
+       }
+       getLightById(bb) {
+         for (let Lb = 0; Lb < this.lights.length; Lb++)
+           if (this.lights[Lb].id === bb) return this.lights[Lb];
+         return null
+       }
+       getLightByUniqueId(bb) {
+         for (let Lb = 0; Lb < this.lights.length; Lb++)
+           if (this.lights[Lb].uniqueId === bb) return this.lights[Lb];
+         return null
+ ... (38 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L580-L582` → after: `L8681-L8739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8681-L8739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8681-L8739) · [Before (L580-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L580-L582)

```diff
-         get onEffectiveEnabledStateChangedObservable() {
-           var FF;
-           return (FF = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (FF._onEffectiveEnabledStateChangedObservable = new uF.c)
+         return this._geometriesByUniqueId && (this._geometriesByUniqueId[bb.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(bb), !0
+       }
+       getGeometries() {
+         return this.geometries
+       }
+       getMeshById(bb) {
+         for (let Lb = 0; Lb < this.meshes.length; Lb++)
+           if (this.meshes[Lb].id === bb) return this.meshes[Lb];
+         return null
+       }
+       getMeshesById(bb) {
+         return this.meshes.filter((function(Lb) {
+           return Lb.id === bb
+         }))
+       }
+       getTransformNodeById(bb) {
+ ... (43 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L584-L585` → after: `L8741-L8808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8741-L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8741-L8808) · [Before (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L584-L585)

```diff
-         get onClonedObservable() {
-           return this._nodeDataStorage._onClonedObservable
+         return null
+       }
+       getNodeById(bb) {
+         const Lb = this.getMeshById(bb);
+         if (Lb) return Lb;
+         const Qb = this.getTransformNodeById(bb);
+         if (Qb) return Qb;
+         const Yb = this.getLightById(bb);
+         if (Yb) return Yb;
+         const Vb = this.getCameraById(bb);
+         if (Vb) return Vb;
+         const Hb = this.getBoneById(bb);
+         return Hb || null
+       }
+       getNodeByName(bb) {
+         const Lb = this.getMeshByName(bb);
+ ... (52 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L587-L590` → after: `L8810-L8818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8810-L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8810-L8818) · [Before (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L587-L590)

```diff
-         constructor(FF) {
-           let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-             IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-           this._isDirty = !1, this._nodeDataStorage = new rF, this.name = (0, KF.h)(this, YF, void 0), this.id = ((0, KF.h)(this, zF), (0, KF.h)(this, BF, void 0)), this.uniqueId = ((0, KF.h)(this, JF), (0, KF.h)(this, SF, void 0)), this.state = ((0, KF.h)(this, VF), (0, KF.h)(th … [truncated]
+         return null
+       }
+       getMorphTargetByName(bb) {
+         for (let Lb = 0; Lb < this.morphTargetManagers.length; ++Lb) {
+           const Qb = this.morphTargetManagers[Lb];
+           for (let Lb = 0; Lb < Qb.numTargets; ++Lb) {
+             const Yb = Qb.getTarget(Lb);
+             if (Yb.name === bb) return Yb
+           }
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L592-L593` → after: `L8820-L8825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8820-L8825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8820-L8825) · [Before (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L592-L593)

```diff
-         vN() {
-           return this._scene
+         return null
+       }
+       getPostProcessByName(bb) {
+         for (let Lb = 0; Lb < this.postProcesses.length; ++Lb) {
+           const Qb = this.postProcesses[Lb];
+           if (Qb.name === bb) return Qb
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L595-L596` → after: `L8827-L8853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8827-L8853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8827-L8853) · [Before (L595-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L595-L596)

```diff
-         gY() {
-           return this._scene.gY()
+         return null
+       }
+       isActiveMesh(bb) {
+         return -1 !== this._activeMeshes.indexOf(bb)
+       }
+       get uid() {
+         return this._uid || (this._uid = Yb.g.RandomId()), this._uid
+       }
+       addExternalData(bb, Lb) {
+         return this._externalData || (this._externalData = new fb), this._externalData.add(bb, Lb)
+       }
+       getExternalData(bb) {
+         return this._externalData ? this._externalData.get(bb) : null
+       }
+       getOrAddExternalDataWithFactory(bb, Lb) {
+         return this._externalData || (this._externalData = new fb), this._externalData.getOrAddWithFactory(bb, Lb)
+ ... (11 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L598-L602` → after: `L8855-L8912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8855-L8912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8855-L8912) · [Before (L598-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L598-L602)

```diff
-         addBehavior(FF) {
-           let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           return -1 !== this._behaviors.indexOf(FF) || (FF.init(), this._scene.isLoading && !cF ? this._scene.onDataLoadedObservable.addOnce((() => {
-             this._behaviors.includes(FF) && FF.attach(this)
-           })) : FF.attach(this), this._behaviors.push(FF)), this
+       }
+       freeProcessedMaterials() {
+         this._processedMaterials.dispose()
+       }
+       get blockfreeActiveMeshesAndRenderingGroups() {
+         return this._preventFreeActiveMeshesAndRenderingGroups
+       }
+       set blockfreeActiveMeshesAndRenderingGroups(bb) {
+         this._preventFreeActiveMeshesAndRenderingGroups !== bb && (bb && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = bb)
+       }
+       freeActiveMeshes() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
+           for (let bb = 0; bb < this.activeCameras.length; bb++) {
+             const Lb = this.activeCameras[bb];
+             Lb && Lb._activeMeshes && Lb._activeMeshes.dispose()
+           }
+ ... (42 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L604-L606` → after: `L8914-L8925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8914-L8925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8914-L8925) · [Before (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L604-L606)

```diff
-         removeBehavior(FF) {
-           const cF = this._behaviors.indexOf(FF);
-           return -1 === cF || (this._behaviors.splice(cF, 1), FF.detach()), this
+         return this.executeWhenReady((() => {
+           if (this.activeCamera) {
+             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Hb, this._skipEvaluateActiveMeshesCompletely = bb, Yb)
+               for (let bb = 0; bb < this._activeMeshes.length; bb++) this._activeMeshes.data[bb]._freeze();
+             Lb && Lb()
+           } else Qb && Qb("No active camera found")
+         })), this
+       }
+       unfreezeActiveMeshes() {
+         for (let bb = 0; bb < this.meshes.length; bb++) {
+           const Lb = this.meshes[bb];
+           Lb._internalAbstractMeshDataInfo && (Lb._internalAbstractMeshDataInfo._isActive = !1)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L608-L609` → after: `L8927-L8950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8927-L8950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8927-L8950) · [Before (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L608-L609)

```diff
-         get behaviors() {
-           return this._behaviors
+         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
+           const bb = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
+           for (const Lb of bb) Lb.objectRenderer._unfreezeActiveMeshes()
+         } else
+           for (let bb = 0; bb < this._activeMeshes.length; bb++) this._activeMeshes.data[bb]._unFreeze();
+         return this._activeMeshesFrozen = !1, this
+       }
+       _executeActiveContainerCleanup(bb) {
+         (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => bb.dispose()))
+       }
+       _evaluateActiveMeshes() {
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._acti … [truncated]
+         if (this._activeMeshesFrozen && this._activeMeshes.length) {
+           if (!this._skipEvaluateActiveMeshesCompletely) {
+             const bb = this._activeMeshes.length;
+             for (let Lb = 0; Lb < bb; Lb++) {
+ ... (8 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L611-L614` → after: `L8952-L8955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8952-L8955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8952-L8955) · [Before (L611-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L611-L614)

```diff
-         getBehaviorByName(FF) {
-           for (const cF of this._behaviors)
-             if (cF.name === FF) return cF;
-           return null
+         if (!this.activeCamera) return;
+         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
+         for (let Vb = 0, Hb = this._beforeEvaluateActiveMeshStage; Vb < Hb.length; Vb++) {
+           Hb[Vb].action()
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L616-L617` → after: `L8957-L8975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8957-L8975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8957-L8975) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L616-L617)

```diff
-         getWorldMatrix() {
-           return this._currentRenderId !== this._scene.getRenderId() && this.computeWorldMatrix(), this._worldMatrix
+         const bb = this.getActiveMeshCandidates(),
+           Lb = bb.length,
+           Qb = yb.e.Enabled,
+           Yb = this.customLODSelector;
+         for (let Vb = 0; Vb < Lb; Vb++) {
+           const Lb = bb.data[Vb],
+             Hb = !Yb && !Lb.P_ && !Lb._internalMeshDataInfo?._LODLevels.length;
+           let Sb, rb;
+           if ((Hb || (Sb = Lb._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), Sb ? Sb[1] = -1 : (Sb = [Lb, -1], Lb._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, Sb))), !Lb.isBlocked) && (Qb && this._totalVertices.addCount(Lb.getTotalVertices() … [truncated]
+             if (Lb.computeWorldMatrix(), Lb.actionManager && Lb.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(Lb), Hb) rb = Lb;
+             else if (rb = Yb ? Yb(Lb, this.activeCamera) : Lb.getLOD(this.activeCamera), Sb[0] = rb, Sb[1] = this._frameId, void 0 === rb || null === rb) continue;
+             if (rb !== Lb && 0 !== rb.billboardMode && rb.computeWorldMatrix(), Lb._preActivate(), Lb.isVisible && Lb.visibility > 0 && 0 !== (Lb.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || Lb.oG || Lb.isInFrustum(this._frustumPlanes))) {
+               this._activeMeshes.push(Lb), this.activeCamera._activeMeshes.push(Lb), rb !== Lb && rb._activate(this._renderId, !1);
+               for (let bb = 0, Qb = this._preActiveMeshStage; bb < Qb.length; bb++) {
+                 Qb[bb].action(Lb)
+               }
+ ... (3 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L619-L620` → after: `L8977-L8985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8977-L8985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8977-L8985) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L619-L620)

```diff
-         _getWorldMatrixDeterminant() {
-           return this._worldMatrixDeterminantIsDirty && (this._worldMatrixDeterminantIsDirty = !1, this._worldMatrixDeterminant = this._worldMatrix.determinant()), this._worldMatrixDeterminant
+         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
+           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
+           for (let bb = 0; bb < this.YC.length; bb++) {
+             const Lb = this.YC[bb];
+             if (!Lb.isStarted() || !Lb.emitter) continue;
+             const Qb = Lb.emitter;
+             Qb.position && !Qb.isEnabled() || (this._activeParticleSystems.push(Lb), Lb.animate(), this._renderingManager.dispatchParticles(Lb))
+           }
+           this.onAfterParticlesRenderingObservable.notifyObservers(this)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L622-L623` → after: `L8987-L9001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8987-L9001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L8987-L9001) · [Before (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L622-L623)

```diff
-         get worldMatrixFromCache() {
-           return this._worldMatrix
+       }
+       _prepareSkeleton(bb) {
+         this._skeletonsEnabled && bb.skeleton && (this._activeSkeletons.pushNoDuplicate(bb.skeleton) && (bb.skeleton.prepare(), this._activeBones.addCount(bb.skeleton.bones.length, !1)), bb.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(bb) && this.frameG … [truncated]
+       }
+       _activeMesh(bb, Lb) {
+         this._prepareSkeleton(Lb);
+         let Qb = bb.SFb || bb.P_ || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || Lb.oG;
+         if (Lb && Lb.bC && Lb.bC.length > 0) {
+           const Yb = this.getActiveSubMeshCandidates(Lb),
+             Vb = Yb.length;
+           Qb = Qb || 1 === Vb;
+           for (let Hb = 0; Hb < Vb; Hb++) {
+             const Vb = Yb.data[Hb];
+             this._evaluateSubMesh(Vb, Lb, bb, Qb)
+           }
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L625-L626` → after: `L9003-L9031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9003-L9031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9003-L9031) · [Before (L625-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L625-L626)

```diff
-         _initCache() {
-           this._cache = {}
+       }
+       updateTransformMatrix(bb) {
+         const Lb = this.activeCamera;
+         if (Lb)
+           if (Lb._renderingMultiview) {
+             const Qb = Lb._rigCameras[0],
+               Yb = Lb._rigCameras[1];
+             this.setTransformMatrix(Qb.getViewMatrix(), Qb.getProjectionMatrix(bb), Yb.getViewMatrix(), Yb.getProjectionMatrix(bb))
+           } else this.setTransformMatrix(Lb.getViewMatrix(), Lb.getProjectionMatrix(bb))
+       }
+       _bindFrameBuffer(bb) {
+         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._useCurrentFrameBuffer || (bb && bb._multiviewTexture ? bb._multiviewTexture._bindFrameBuffer() : bb && bb.outputRenderTarget ? bb.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
+       }
+       _clearFrameBuffer(bb) {
+         if (bb && bb._multiviewTexture);
+ ... (13 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L628-L629` → after: `L9033-L9036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9033-L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9033-L9036) · [Before (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L628-L629)

```diff
-         updateCache(FF) {
-           !FF && this.isSynchronized() || this._updateCache()
+         this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = bb.outputRenderTarget?.renderPassId ?? bb.renderPassId ?? 0, this._evaluateActiveMeshes();
+         for (let Yb = 0; Yb < this._softwareSkinnedMeshes.length; Yb++) {
+           const bb = this._softwareSkinnedMeshes.data[Yb];
+           bb.applySkeleton(bb.skeleton)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L631-L632` → after: `L9038-L9040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9038-L9040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9038-L9040) · [Before (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L631-L632)

```diff
-         _getActionManagerForTrigger(FF) {
-           return this.parent ? this.parent._getActionManagerForTrigger(FF, !1) : null
+         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), bb.customRenderTargets && bb.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(bb.customRenderTargets), Lb  … [truncated]
+         for (let Yb = 0, rb = this._gatherActiveCameraRenderTargetsStage; Yb < rb.length; Yb++) {
+           rb[Yb].action(this._renderTargets)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L634-L636` → after: `L9042-L9066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9042-L9066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9042-L9066) · [Before (L634-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L634-L636)

```diff
-         _updateCache(FF) {}
-         _isSynchronized() {
-           return !0
+         let Hb = !1;
+         if (this.renderTargetsEnabled) {
+           let bb;
+           if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
+             Yb.g.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
+             const Lb = this.getBoundingBoxRenderer?.();
+             for (let Qb = 0; Qb < this._renderTargets.length; Qb++) {
+               const Yb = this._renderTargets.data[Qb];
+               if (Yb._shouldRender()) {
+                 this._renderId++;
+                 const Qb = Yb.activeCamera && Yb.activeCamera !== this.activeCamera;
+                 Lb && !bb && (bb = Lb.renderList.length > 0 ? Lb.renderList.data.slice() : [], bb.length = Lb.renderList.length), Yb.render(Qb, this.dumpNextRenderTargets), Hb = !0
+               }
+             }
+             Lb && bb && (Lb.renderList.data = bb, Lb.renderList.length = bb.length), Yb.g.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
+           }
+ ... (9 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L638-L639` → after: `L9068-L9070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9068-L9070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9068-L9070) · [Before (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L638-L639)

```diff
-         _markSyncedWithParent() {
-           this._parentNode && (this._parentUpdateId = this._parentNode._childUpdateId)
+         Hb && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || bb._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
+         for (let Yb = 0, rb = this._beforeCameraDrawStage; Yb < rb.length; Yb++) {
+           rb[Yb].action(this.activeCamera)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L641-L642` → after: `L9072-L9076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9072-L9076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9072-L9076) · [Before (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L641-L642)

```diff
-         isSynchronizedWithParent() {
-           return !this._parentNode || !this._parentNode._isDirty && this._parentUpdateId === this._parentNode._childUpdateId && this._parentNode.isSynchronized()
+         this.onBeforeDrawPhaseObservable.notifyObservers(this);
+         const Sb = Vb.snapshotRendering && 1 === Vb.snapshotRenderingMode;
+         Sb && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !Sb), this.onAfterDrawPhaseObservable.notifyObservers(this);
+         for (let Yb = 0, rb = this._afterCameraDrawStage; Yb < rb.length; Yb++) {
+           rb[Yb].action(this.activeCamera)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L644-L645` → after: `L9078-L9080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9078-L9080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9078-L9080) · [Before (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L644-L645)

```diff
-         isSynchronized() {
-           return !(this._parentNode && !this.isSynchronizedWithParent()) && this._isSynchronized()
+         if (this.postProcessManager && !bb._multiviewTexture) {
+           const Lb = bb.outputRenderTarget ? bb.outputRenderTarget.renderTarget : void 0;
+           this.postProcessManager._finalizeFrame(bb.isIntermediate, Lb)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L647-L648` → after: `L9082-L9083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9082-L9083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9082-L9083) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L647-L648)

```diff
-         isReady() {
-           return this._nodeDataStorage._isReady
+         for (let Yb = 0, rb = this._afterCameraPostProcessStage; Yb < rb.length; Yb++) {
+           rb[Yb].action(this.activeCamera)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L650-L651` → after: `L9085-L9093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9085-L9093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9085-L9093) · [Before (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L650-L651)

```diff
-         lsF(FF) {
-           return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
+         this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
+       }
+       _processSubCameras(bb) {
+         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (0 === bb.cameraRigMode || bb._renderingMultiview) return bb._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(bb, void 0, Lb), void this.onAfterRenderCameraObservable.notifyObservers(bb);
+         if (bb._useMultiviewToSingleView) this._renderMultiviewToSingleView(bb);
+         else {
+           this.onBeforeCameraRenderObservable.notifyObservers(bb);
+           for (let Lb = 0; Lb < bb._rigCameras.length; Lb++) this._renderForCamera(bb._rigCameras[Lb], bb)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L653-L654` → after: `L9095-L9113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9095-L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9095-L9113) · [Before (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L653-L654)

```diff
-         isEnabled() {
-           return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
+         this._activeCamera = bb, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(bb)
+       }
+       _checkIntersections() {
+         for (let bb = 0; bb < this._meshesForIntersections.length; bb++) {
+           const Lb = this._meshesForIntersections.data[bb];
+           if (Lb.actionManager)
+             for (let bb = 0; Lb.actionManager && bb < Lb.actionManager.actions.length; bb++) {
+               const Qb = Lb.actionManager.actions[bb];
+               if (12 === Qb.trigger || 13 === Qb.trigger) {
+                 const bb = Qb.getTriggerParameter(),
+                   Yb = bb.mesh ? bb.mesh : bb,
+                   Vb = Yb.QFb(Lb, bb.usePreciseIntersection),
+                   Hb = Lb._intersectionsInProgress.indexOf(Yb);
+                 Vb && -1 === Hb ? 12 === Qb.trigger ? (Qb._executeCurrent(Gb.CreateNew(Lb, void 0, Yb)), Lb._intersectionsInProgress.push(Yb)) : 13 === Qb.trigger && Lb._intersectionsInProgress.push(Yb) : !Vb && Hb > -1 && (13 === Qb.trigger && Qb._executeCurrent(Gb.CreateNew(Lb, … [truncated]
+                   const Lb = bb.mesh ? bb.mesh : bb;
+                   return Yb === Lb
+ ... (3 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L656-L658` → after: `L9115-L9130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9115-L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9115-L9130) · [Before (L656-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L656-L658)

```diff
-         _hasEffectiveEnabledStateObservers() {
-           const FF = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
-           return !!FF && FF.hasObservers()
+       }
+       _advancePhysicsEngineStep(bb) {}
+       _animate(bb) {}
+       animate() {
+         if (this._engine.isDeterministicLockStep()) {
+           let bb = Math.max(HQ.MinDeltaTime, Math.min(this._engine.getDeltaTime(), HQ.MaxDeltaTime)) + this._timeAccumulator;
+           const Lb = this._engine.getTimeStep(),
+             Qb = 1e3 / Lb / 1e3;
+           let Yb = 0;
+           const Vb = this._engine.getLockstepMaxSteps();
+           let Hb = Math.floor(bb / Lb);
+           for (Hb = Math.min(Hb, Vb); bb > 0 && Yb < Hb;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = Lb * Qb, this._animate(Lb), this.onAfterAnimationsObservable.notifyObservers(this), this.Pbb && this._advancePhysicsEngineStep(Lb), this.onAfterStep … [truncated]
+           this._timeAccumulator = bb < 0 ? 0 : bb
+         } else {
+           const bb = this.useConstantAnimationDeltaTime ? 16 : Math.max(HQ.MinDeltaTime, Math.min(this._engine.getDeltaTime(), HQ.MaxDeltaTime));
+           this._animationRatio = .06 * bb, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.Pbb && this._advancePhysicsEngineStep(bb)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L660-L667` → after: `L9132-L9140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9132-L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9132-L9140) · [Before (L660-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L660-L667)

```diff
-         _syncParentEnabledState() {
-           const FF = this._hasEffectiveEnabledStateObservers(),
-             cF = FF ? this.isEnabled() : null;
-           if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
-             for (const IF of this._children) IF._syncParentEnabledState();
-           if (FF) {
-             const FF = this.isEnabled();
-             FF !== cF && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(FF)
+       }
+       _clear() {
+         (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
+       }
+       _checkCameraRenderTarget(bb) {
+         if (bb?.outputRenderTarget && !bb?.isRigCamera && (bb.outputRenderTarget._cleared = !1), bb?.rigCameras?.length)
+           for (let Lb = 0; Lb < bb.rigCameras.length; ++Lb) {
+             const Qb = bb.rigCameras[Lb].outputRenderTarget;
+             Qb && (Qb._cleared = !1)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L670-L676` → after: `L9160-L9169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9160-L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9160-L9169) · [Before (L670-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L670-L676)

```diff
-         pR(FF) {
-           if (this._nodeDataStorage._isEnabled === FF) return;
-           const cF = this._hasEffectiveEnabledStateObservers(),
-             IF = cF ? this.isEnabled() : null;
-           if (this._nodeDataStorage._isEnabled = FF, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(FF), cF) {
-             const FF = this.isEnabled();
-             FF !== IF && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(FF)
+       }
+       _renderWithFrameGraphAfterBeforeRender(bb) {
+         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
+         const Lb = this._frameGraph?.findMainCamera() ?? null;
+         if (this.renderTargetsEnabled) {
+           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), Yb.g.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
+           for (let bb = 0; bb < this._renderTargets.length; bb++) {
+             const Qb = this._renderTargets.data[bb],
+               Yb = Qb.activeCamera || Lb;
+             this._renderRenderTarget(Qb, Yb, !0, this.dumpNextRenderTargets)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L679-L680` → after: `L9173-L9175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9173-L9175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9173-L9175) · [Before (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L679-L680)

```diff
-         isDescendantOf(FF) {
-           return !!this.parent && (this.parent === FF || this.parent.isDescendantOf(FF))
+         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
+         for (let Qb = 0, Yb = this._beforeClearStage; Qb < Yb.length; Qb++) {
+           Yb[Qb].action()
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L682-L688` → after: `L9177-L9189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9177-L9189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9177-L9189) · [Before (L682-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L682-L688)

```diff
-         _getDescendants(FF) {
-           let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             IF = arguments.length > 2 ? arguments[2] : void 0;
-           if (this._children)
-             for (let KF = 0; KF < this._children.length; KF++) {
-               const sF = this._children[KF];
-               IF && !IF(sF) || FF.push(sF), cF || sF._getDescendants(FF, !1, IF)
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+         else {
+           const Lb = this.getActiveMeshCandidates(),
+             Qb = Lb.length;
+           if (this._activeMeshesFrozen) {
+             if (!this._skipEvaluateActiveMeshesCompletely)
+               for (let bb = 0; bb < Qb; bb++) {
+                 const Qb = Lb.data[bb];
+                 Qb._internalAbstractMeshDataInfo._wasActiveLastFrame && Qb.computeWorldMatrix()
+               }
+             if (this.particlesEnabled) {
+               const bb = this._activeParticleSystems.length;
+               for (let Lb = 0; Lb < bb; Lb++) this._activeParticleSystems.data[Lb].animate()
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L691-L697` → after: `L9206-L9213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9206-L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9206-L9213) · [Before (L691-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L691-L697)

```diff
-         getDescendants(FF, cF) {
-           const IF = [];
-           return this._getDescendants(IF, FF, cF), IF
-         }
-         getChildMeshes(FF, cF) {
-           const IF = [];
-           return this._getDescendants(IF, FF, (FF => (!cF || cF(FF)) && void 0 !== FF.cullingStrategy)), IF
+         this.frameGraph?.execute()
+       }
+       _renderRenderTarget(bb, Lb) {
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this._intermediateRendering = !0, bb._shouldRender()) {
+           if (this._renderId++, this.activeCamera = Lb, !this.activeCamera) throw new Error("Active camera not set");
+           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), bb.render(Qb, Yb)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L699-L701` → after: `L9215-L9225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9215-L9225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9215-L9225) · [Before (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L699-L701)

```diff
-         getChildren(FF) {
-           let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-           return this.getDescendants(cF, FF)
+         this._intermediateRendering = !1
+       }
+       render() {
+         let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.nC) return;
+         const Qb = this._renderingMeshEvaluationDepth;
+         try {
+           this._renderFrame(bb, Lb)
+         } finally {
+           this._renderingMeshEvaluationDepth = Qb
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L703-L704` → after: `L9227-L9233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9227-L9233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9227-L9233) · [Before (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L703-L704)

```diff
-         _setReady(FF) {
-           FF !== this._nodeDataStorage._isReady && (FF ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
+       }
+       _renderFrame(bb, Lb) {
+         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), kb.b.N_ = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
+           for (const Qb of this.activeCameras) this._checkCameraRenderTarget(Qb);
+         this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimatio … [truncated]
+         for (let Qb = 0, Yb = this._beforeCameraUpdateStage; Qb < Yb.length; Qb++) {
+           Yb[Qb].action()
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L706-L709` → after: `L9235-L9262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9235-L9262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9235-L9262) · [Before (L706-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L706-L709)

```diff
-         getAnimationByName(FF) {
-           for (let cF = 0; cF < this.animations.length; cF++) {
-             const IF = this.animations[cF];
-             if (IF.name === FF) return IF
+         if (bb)
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let Qb = 0; Qb < this.activeCameras.length; Qb++) {
+               const bb = this.activeCameras[Qb];
+               if (bb.update(), 0 !== bb.cameraRigMode)
+                 for (let Lb = 0; Lb < bb._rigCameras.length; Lb++) bb._rigCameras[Lb].update()
+             } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
+               for (let Qb = 0; Qb < this.activeCamera._rigCameras.length; Qb++) this.activeCamera._rigCameras[Qb].update();
+         if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(bb, Lb);
+         else {
+           this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
+           const bb = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
+           if (this.renderTargetsEnabled) {
+             Yb.g.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
+             for (let Lb = 0; Lb < this.customRenderTargets.length; Lb++) {
+               const Qb = this.customRenderTargets[Lb],
+ ... (12 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L711` → after: `L9264-L9273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9264-L9273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9264-L9273) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L711)

```diff
-           return null
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let Lb = 0; Lb < this.activeCameras.length; Lb++) this._processSubCameras(this.activeCameras[Lb], Lb > 0);
+           else {
+             if (!this.activeCamera) throw new Error("No camera defined");
+             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
+           }
+         }
+         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
+         for (let Qb = 0, Yb = this._afterRenderStage; Qb < Yb.length; Qb++) {
+           Yb[Qb].action()
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L713-L716` → after: `L9275-L9278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9275-L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9275-L9278) · [Before (L713-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L713-L716)

```diff
-         createAnimationRange(cF, IF, KF) {
-           if (!this._ranges[cF]) {
-             this._ranges[cF] = FF._AnimationRangeFactory(cF, IF, KF);
-             for (let FF = 0, sF = this.animations.length; FF < sF; FF++) this.animations[FF] && this.animations[FF].createRange(cF, IF, KF)
+         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
+           for (let bb = 0; bb < this._toBeDisposed.length; bb++) {
+             const Lb = this._toBeDisposed[bb];
+             Lb && Lb.dispose()
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L719-L722` → after: `L9282-L9294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9282-L9294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9282-L9294) · [Before (L719-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L719-L722)

```diff
-         deleteAnimationRange(FF) {
-           let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-           for (let IF = 0, KF = this.animations.length; IF < KF; IF++) this.animations[IF] && this.animations[IF].deleteRange(FF, cF);
-           this._ranges[FF] = null
+         this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
+       }
+       freezeMaterials() {
+         for (let bb = 0; bb < this.materials.length; bb++) this.materials[bb].freeze()
+       }
+       unfreezeMaterials() {
+         for (let bb = 0; bb < this.materials.length; bb++) this.materials[bb].unfreeze()
+       }
+       dispose() {
+         if (this.nC) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+           for (const bb of this._activeAnimatables) bb.onAnimationEndObservable.clear(), bb.onAnimationEnd = null;
+           this.stopAllAnimations()
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L724-L725` → after: `L9296-L9303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9296-L9303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9296-L9303) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L724-L725)

```diff
-         getAnimationRange(FF) {
-           return this._ranges[FF] || null
+         this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSyste … [truncated]
+         const bb = this._activeRequests.slice();
+         for (const Hb of bb) Hb.abort();
+         this._activeRequests.length = 0;
+         try {
+           this.x_.notifyObservers(this)
+         } catch (Vb) {
+           bQ.d.Error("An error occurred while calling onDisposeObservable!", Vb)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L727-L733` → after: `L9305-L9320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9305-L9320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9305-L9320) · [Before (L727-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L727-L733)

```diff
-         clone(cF, IF, KF) {
-           const sF = oF.b.Clone((() => new FF(cF, this.vN())), this);
-           if (IF && (sF.parent = IF), !KF) {
-             const FF = this.getDescendants(!0);
-             for (let IF = 0; IF < FF.length; IF++) {
-               const KF = FF[IF];
-               KF.clone(cF + "." + KF.name, sF)
+         this.detachControl();
+         const Lb = this._engine.getInputElement?.();
+         if (Lb)
+           for (let Hb = 0; Hb < this.cameras.length; Hb++) this.cameras[Hb].detachControl();
+         this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (bb => bb.dispose(!0))), this._disp … [truncated]
+         const Qb = this.cameras;
+         this._disposeList(Qb), this._disposeList(this.YC), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multivi … [truncated]
+         let Yb = this._engine.scenes.indexOf(this);
+         if (Yb > -1 && this._engine.scenes.splice(Yb, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, kb.g)(), Nb.e._LastCreatedScene === this) {
+           Nb.e._LastCreatedScene = null;
+           let bb = Nb.e.Instances.length - 1;
+           for (; bb >= 0;) {
+             const Lb = Nb.e.Instances[bb];
+             if (Lb.scenes.length > 0) {
+               Nb.e._LastCreatedScene = Lb.scenes[this._engine.scenes.length - 1];
+               break
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L738-L742` → after: `L9325-L9339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9325-L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9325-L9339) · [Before (L738-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L738-L742)

```diff
-         getAnimationRanges() {
-           const FF = [];
-           let cF;
-           for (cF in this._ranges) FF.push(this._ranges[cF]);
-           return FF
+         Yb = this._engine._virtualScenes.indexOf(this), Yb > -1 && this._engine._virtualScenes.splice(Yb, 1), this._engine.wipeCaches(!0), this.x_.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
+       }
+       _disposeList(bb, Lb) {
+         const Qb = bb.slice(0);
+         Lb = Lb ?? (bb => bb.dispose());
+         for (const Yb of Qb) Lb(Yb);
+         bb.length = 0
+       }
+       get nC() {
+         return this._isDisposed
+       }
+       clearCachedVertexData() {
+         for (let bb = 0; bb < this.meshes.length; bb++) {
+           const Lb = this.meshes[bb].geometry;
+           Lb && Lb.clearCachedData()
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L744-L746` → after: `L9341-L9344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9341-L9344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9341-L9344) · [Before (L744-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L744-L746)

```diff
-         beginAnimation(FF, cF, IF, KF) {
-           const sF = this.getAnimationRange(FF);
-           return sF ? this._scene.beginAnimation(this, sF.from, sF.to, cF, IF, KF) : null
+       }
+       cleanCachedTextureBuffer() {
+         for (const bb of this.textures) {
+           bb._buffer && (bb._buffer = null)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L748-L756` → after: `L9346-L9357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9346-L9357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9346-L9357) · [Before (L748-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L748-L756)

```diff
-         serializeAnimationRanges() {
-           const FF = [];
-           for (const cF in this._ranges) {
-             const IF = this._ranges[cF];
-             if (!IF) continue;
-             const KF = {};
-             KF.name = cF, KF.from = IF.from, KF.to = IF.to, FF.push(KF)
-           }
-           return FF
+       }
+       getWorldExtends(bb) {
+         const Lb = new Ab.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           Qb = new Ab.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         bb = bb || (() => !0);
+         const Yb = this.meshes.filter(bb);
+         for (const Vb of Yb) {
+           if (Vb.computeWorldMatrix(!0), !Vb.bC || 0 === Vb.bC.length || Vb.infiniteDistance) continue;
+           const bb = Vb.W9(),
+             Yb = bb.boundingBox.minimumWorld,
+             Hb = bb.boundingBox.maximumWorld;
+           Ab.l.CheckExtends(Yb, Lb, Qb), Ab.l.CheckExtends(Hb, Lb, Qb)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L758-L802` → after: `L9359-L9364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9359-L9364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9359-L9364) · [Before (L758-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L758-L802)

```diff
-         computeWorldMatrix(FF) {
-           return this._worldMatrix || (this._worldMatrix = sF.e.Identity()), this._worldMatrix
-         }
-         dispose(FF) {
-           let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._nodeDataStorage._isDisposed = !0, !FF) {
-             const IF = this.getDescendants(!0);
-             for (const KF of IF) KF.dispose(FF, cF)
-           }
-           this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.Iw.notifyObservers(this), this.Iw.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
-           for (const IF of this._behaviors) IF.detach();
-           this._behaviors.length = 0, this.metadata = null
-         }
-         static ParseAnimationRanges(FF, cF, IF) {
-           if (cF.xB)
-             for (let KF = 0; KF < cF.xB.length; KF++) {
- ... (29 more removed lines; see GitHub link above)
+         return Lb.x === Number.MAX_VALUE ? {
+           min: Ab.l.Zero(),
+           max: Ab.l.Zero()
+         } : {
+           min: Lb,
+           max: Qb
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L804-L875` → after: `L9366-L9623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9366-L9623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9366-L9623) · [Before (L804-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L804-L875)

```diff
-       }, (() => {
-         const sF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         cF = [(0, AF.K)()], IF = [(0, AF.K)()], GF = [(0, AF.K)()], kF = [(0, AF.K)()], QF = [(0, AF.K)()], (0, KF.f)(null, null, cF, {
-           kind: "field",
-           name: "name",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "name" in FF,
-             get: FF => FF.name,
-             set: (FF, cF) => {
-               FF.name = cF
-             }
-           },
-           metadata: sF
-         }, YF, zF), (0, KF.f)(null, null, IF, {
- ... (56 more removed lines; see GitHub link above)
+       }
+       createPickingRay(bb, Lb, Qb, Yb) {
+         throw (0, sb.h)("Ray")
+       }
+       createPickingRayToRef(bb, Lb, Qb, Yb, Vb) {
+         throw (0, sb.h)("Ray")
+       }
+       createPickingRayInCameraSpace(bb, Lb, Qb) {
+         throw (0, sb.h)("Ray")
+       }
+       createPickingRayInCameraSpaceToRef(bb, Lb, Qb, Yb) {
+         throw (0, sb.h)("Ray")
+       }
+       wX(bb, Lb, Qb, Yb, Vb, Hb) {
+         const Sb = (0, sb.h)("Ray", !0);
+         return Sb && bQ.d.Warn(Sb), new Xb.d
+ ... (242 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L877-L880` → after: `L9625-L9692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R9625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L9625-L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/320.js#L9625-L9692) · [Before (L877-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/320.js#L877-L880)

```diff
-       })(), FF._AnimationRangeFactory = (FF, cF, IF) => {
-         throw (0, bF.j)("AnimationRange")
-       }, FF._NodeConstructors = {}, FF
-     })()
+       }
+       clear() {
+         this.length = 0
+       }
+     }
+   },
+   44185: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb,
+       g: () => rb,
+       i: () => Yb,
+       l: () => Vb,
+       m: () => Hb
+     });
+ 
+     function Yb(bb, Lb, Qb, Yb, Vb, Hb) {
+ ... (52 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/321.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/321.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/321.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/321.js#L2)

```diff
- export const ids = [321];
+ export const ids = [321, 713];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/321.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/321.js#L4)

```diff
-   44453: (FF, cF, IF) => {
+   44028: (bb, Lb, Qb) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/321.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/321.js#L6)

```diff
-       c: () => OF
+       e: () => Yb
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L19-L20` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/321.js#L9-L10) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/321.js#L19-L20)

```diff
-       constructor() {
-         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.ShadersRepository : Yb.ShadersRepositoryWGSL
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L22-L23` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/321.js#L12-L13) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/321.js#L22-L23)

```diff
-       get name() {
-         return "AutoRotation"
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.ShadersStore : Yb.ShadersStoreWGSL
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L25-L343` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/321.js#L15-L16) · [Before (L25-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/321.js#L25-L343)

```diff
-       set zoomStopsAnimation(FF) {
-         this._zoomStopsAnimation = FF
-       }
-       get zoomStopsAnimation() {
-         return this._zoomStopsAnimation
-       }
-       set idleRotationSpeed(FF) {
-         this._idleRotationSpeed = FF
-       }
-       get idleRotationSpeed() {
-         return this._idleRotationSpeed
-       }
-       set idleRotationWaitTime(FF) {
-         this._idleRotationWaitTime = FF
-       }
-       get idleRotationWaitTime() {
- ... (303 more removed lines; see GitHub link above)
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.IncludesShadersStore : Yb.IncludesShadersStoreWGSL
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L346-L2135` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/321.js#L19) · [Before (L346-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/321.js#L346-L2135)

```diff
-     JF.EasingFunction = new class extends YF {
-       constructor() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
-         super(), this.exponent = FF
-       }
-       easeInCore(FF) {
-         return this.exponent <= 0 ? FF : (Math.exp(this.exponent * FF) - 1) / (Math.exp(this.exponent) - 1)
-       }
-     }, JF.EasingMode = YF.EASINGMODE_EASEINOUT, JF.IgnoreBoundsSizeMode = 0, JF.FitFrustumSidesMode = 1;
-     var SF = IF(43672),
-       VF = IF(43663),
-       tF = IF(43700),
-       RF = IF(43558);
-     let pF = (() => {
-         var FF;
-         let cF, IF = [],
- ... (1774 more removed lines; see GitHub link above)
+     Yb.ShadersRepository = "src/Shaders/", Yb.ShadersStore = {}, Yb.IncludesShadersStore = {}, Yb.ShadersRepositoryWGSL = "src/ShadersWGSL/", Yb.ShadersStoreWGSL = {}, Yb.IncludesShadersStoreWGSL = {}
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L2137-L2147` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/321.js#L21-L23) · [Before (L2137-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/321.js#L2137-L2147)

```diff
-   43705: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => KF.e
-     });
-     var KF = IF(43708);
-     (0, KF.g)()
-   },
-   43708: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => rF,
-       g: () => kF
+   68036: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       postprocessVertexShader: () => Sb
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L2149-L2235` → after: `L25-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/321.js#L25-L31) · [Before (L2149-L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/321.js#L2149-L2235)

```diff
-     var KF = IF(43459),
-       sF = IF(43467),
-       AF = IF(40071),
-       uF = IF(40184),
-       iF = IF(43715),
-       bF = IF(43675),
-       oF = IF(40111);
-     let rF = (() => {
-         var FF;
-         let cF, IF, bF = iF.c,
-           oF = [],
-           rF = [],
-           GF = [],
-           kF = [];
-         return FF = class extends bF {
-           constructor(FF, cF, IF, sF) {
- ... (71 more removed lines; see GitHub link above)
+     var Yb = Qb(44028);
+     const Vb = "postprocessVertexShader",
+       Hb = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     Yb.e.ShadersStore[Vb] || (Yb.e.ShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/322.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/322.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L4)

```diff
-   43852: (FF, cF, IF) => {
+   44258: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L6)

```diff
-       b: () => sF
+       e: () => wb,
+       g: () => Fb,
+       j: () => fb,
+       l: () => Xb,
+       n: () => mb,
+       r: () => rb,
+       u: () => Ab
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L8` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L14-L15) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L8)

```diff
-     var KF = IF(43471);
+     var Yb = Qb(42366),
+       Vb = Qb(44260);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L10-L37` → after: `L17-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L17-L21) · [Before (L10-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L10-L37)

```diff
-     function sF(FF) {
-       return class extends FF {
-         constructor() {
-           super(...arguments);
-           const FF = new.target;
-           if (!FF[Symbol.metadata]) {
-             const cF = Object.getPrototypeOf(FF)?.[Symbol.metadata];
-             FF[Symbol.metadata] = cF ? Object.create(cF) : {}
-           }
-           const cF = (0, KF.b)(FF[Symbol.metadata]);
-           cF._imageProcessingConfiguration || (cF._imageProcessingConfiguration = {
-             type: 9,
-             sourceName: void 0
-           })
-         }
-         get imageProcessingConfiguration() {
- ... (12 more removed lines; see GitHub link above)
+     function Hb(bb, Lb, Qb, Yb) {
+       switch (Lb) {
+         case 5120: {
+           let Lb = bb.getInt8(Qb);
+           return Yb && (Lb = Math.max(Lb / 127, -1)), Lb
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L39-L40` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L23-L25) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L39-L40)

```diff
-         set cameraColorCurvesEnabled(FF) {
-           this.imageProcessingConfiguration.colorCurvesEnabled = FF
+         case 5121: {
+           let Lb = bb.getUint8(Qb);
+           return Yb && (Lb /= 255), Lb
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L42-L43` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L27-L29) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L42-L43)

```diff
-         get cameraColorGradingEnabled() {
-           return this.imageProcessingConfiguration.colorGradingEnabled
+         case 5122: {
+           let Lb = bb.getInt16(Qb, !0);
+           return Yb && (Lb = Math.max(Lb / 32767, -1)), Lb
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L45-L46` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L31-L33) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L45-L46)

```diff
-         set cameraColorGradingEnabled(FF) {
-           this.imageProcessingConfiguration.colorGradingEnabled = FF
+         case 5123: {
+           let Lb = bb.getUint16(Qb, !0);
+           return Yb && (Lb /= 65535), Lb
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L48-L67` → after: `L35-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L35-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L35-L107) · [Before (L48-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L48-L67)

```diff
-         get cameraToneMappingEnabled() {
-           return this._imageProcessingConfiguration.toneMappingEnabled
-         }
-         set cameraToneMappingEnabled(FF) {
-           this._imageProcessingConfiguration.toneMappingEnabled = FF
-         }
-         get cameraExposure() {
-           return this._imageProcessingConfiguration.exposure
-         }
-         set cameraExposure(FF) {
-           this._imageProcessingConfiguration.exposure = FF
-         }
-         get cameraContrast() {
-           return this._imageProcessingConfiguration.contrast
-         }
-         set cameraContrast(FF) {
- ... (4 more removed lines; see GitHub link above)
+         case 5131:
+           return (0, Vb.c)(bb.getUint16(Qb, !0));
+         case 5124:
+           return bb.getInt32(Qb, !0);
+         case 5125:
+           return bb.getUint32(Qb, !0);
+         case 5126:
+           return bb.getFloat32(Qb, !0);
+         default:
+           throw new Error(`Invalid component type ${Lb}`)
+       }
+     }
+ 
+     function Sb(bb, Lb, Qb, Yb, Hb) {
+       switch (Lb) {
+         case 5120:
+ ... (57 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L69-L70` → after: `L109-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L109-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L109-L116) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L69-L70)

```diff
-         set cameraColorGradingTexture(FF) {
-           this._imageProcessingConfiguration.colorGradingTexture = FF
+       } else {
+         const Xb = ArrayBuffer.isView(bb) ? new DataView(bb.buffer, bb.byteOffset, bb.byteLength) : new DataView(bb),
+           Gb = rb(Vb);
+         for (let bb = 0; bb < fb; bb += Yb) {
+           for (let bb = 0, Qb = Lb; bb < Yb; bb++, Qb += Gb) Fb[bb] = wb[bb] = Hb(Xb, Vb, Qb, mb);
+           Ab(wb, bb);
+           for (let bb = 0, Qb = Lb; bb < Yb; bb++, Qb += Gb) Fb[bb] !== wb[bb] && Sb(Xb, Vb, Qb, mb, wb[bb]);
+           Lb += Qb
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L72-L73` → after: `L118-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L118-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L118-L133) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L72-L73)

```diff
-         get cameraColorCurves() {
-           return this._imageProcessingConfiguration.colorCurves
+       }
+     }
+ 
+     function mb(bb, Lb, Qb, Vb, Hb, Sb, mb, Ab) {
+       const Fb = Lb * rb(Qb),
+         wb = mb * Lb;
+       if (5126 !== Qb || Hb !== Fb) {
+         const Yb = new Float32Array(wb);
+         return fb(bb, Vb, Hb, Lb, Qb, wb, Sb, ((bb, Qb) => {
+           for (let Vb = 0; Vb < Lb; Vb++) Yb[Qb + Vb] = bb[Vb]
+         })), Yb
+       }
+       if (!(bb instanceof Array || bb instanceof Float32Array) || 0 !== Vb || bb.length !== wb) {
+         if (bb instanceof Array) {
+           const Lb = Vb / 4;
+           return bb.slice(Lb, Lb + wb)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L75-L76` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L135-L137) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L75-L76)

```diff
-         set cameraColorCurves(FF) {
-           this._imageProcessingConfiguration.colorCurves = FF
+         if (ArrayBuffer.isView(bb)) {
+           const Lb = bb.byteOffset + Vb;
+           return 0 !== (3 & Lb) && (Yb.d.Warn("Float array must be aligned to 4-bytes border"), Ab = !0), Ab ? new Float32Array(bb.buffer.slice(Lb, Lb + wb * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(bb.buffer, Lb, wb)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L88-L91` → after: `L144-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L144-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L144-L178) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L88-L91)

```diff
-     function sF(FF) {
-       return class extends FF {
-         constructor() {
-           super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING … [truncated]
+     function Ab(bb, Lb, Qb, Vb, Hb, Sb, mb) {
+       const Ab = rb(Qb),
+         Fb = function(bb) {
+           switch (bb) {
+             case 5120:
+               return Int8Array;
+             case 5121:
+               return Uint8Array;
+             case 5122:
+               return Int16Array;
+             case 5123:
+             case 5131:
+               return Uint16Array;
+             case 5124:
+               return Int32Array;
+             case 5125:
+ ... (19 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L95-L97` → after: `L197-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L197-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L197-L225) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L95-L97)

```diff
-     class AF extends KF.b {
-       constructor() {
-         super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this. … [truncated]
+ 
+     function Fb(bb, Lb, Qb, Vb, Hb, Sb, mb, Ab) {
+       const Fb = Lb * rb(Qb),
+         wb = mb * Lb;
+       if (Ab.length !== wb) throw new Error("Output length is not valid");
+       if (5126 === Qb && Hb === Fb)
+         if (bb instanceof Array) {
+           const Lb = Vb / 4;
+           Ab.set(bb, Lb)
+         } else if (ArrayBuffer.isView(bb)) {
+         const Lb = bb.byteOffset + Vb;
+         if (0 !== (3 & Lb)) return Yb.d.Warn("Float array must be aligned to 4-bytes border"), void Ab.set(new Float32Array(bb.buffer.slice(Lb, Lb + wb * Float32Array.BYTES_PER_ELEMENT)));
+         const Qb = new Float32Array(bb.buffer, Lb, wb);
+         Ab.set(Qb)
+       } else {
+         const Lb = new Float32Array(bb, Vb, wb);
+ ... (13 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L101` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L237) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L101)

```diff
-   43820: (FF, cF, IF) => {
+   44070: (bb, Lb, Qb) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L103` → after: `L239-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L239-L243) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L103)

```diff
-       e: () => GF
+       c: () => Pb,
+       f: () => xb,
+       l: () => zb,
+       j: () => ob,
+       o: () => jb
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L105-L112` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L245) · [Before (L105-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L105-L112)

```diff
-     var KF = IF(43459),
-       sF = IF(43757),
-       AF = IF(43467),
-       uF = IF(43809),
-       iF = IF(43749),
-       bF = IF(43824),
-       oF = IF(43798);
-     class rF extends iF.b {
+     class Yb {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L114` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L247) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L114)

```diff
-         super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
+         this.children = []
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L116-L204` → after: `L249-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L249-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L249-L269) · [Before (L116-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L116-L204)

```diff
-     }
-     let GF = (() => {
-       var FF, cF, IF, iF;
-       let GF, kF, QF, YF, zF, BF, JF = bF.b,
-         SF = [],
-         VF = [],
-         tF = [],
-         RF = [],
-         pF = [],
-         fF = [],
-         MF = [],
-         eF = [],
-         DF = [],
-         LF = [],
-         CF = [],
-         xF = [];
- ... (73 more removed lines; see GitHub link above)
+       isValid(bb) {
+         return !0
+       }
+       process(bb, Lb, Qb) {
+         let Yb = "";
+         if (this.line) {
+           let Qb = this.line;
+           const Vb = Lb.processor;
+           if (Vb) {
+             Vb.lineProcessor && (Qb = Vb.lineProcessor(Qb, Lb.isFragment, Lb.processingContext));
+             const Yb = Lb.processor?.attributeKeywordName ?? "attribute",
+               Hb = Lb.isFragment && Lb.processor?.varyingFragmentKeywordName ? Lb.processor?.varyingFragmentKeywordName : !Lb.isFragment && Lb.processor?.varyingVertexKeywordName ? Lb.processor?.varyingVertexKeywordName : "varying";
+             if (!Lb.isFragment && Vb.attributeProcessor && this.line.startsWith(Yb)) Qb = Vb.attributeProcessor(this.line, bb, Lb.processingContext);
+             else if (Vb.varyingProcessor && (Vb.varyingCheck?.(this.line, Lb.isFragment) || !Vb.varyingCheck && this.line.startsWith(Hb))) Qb = Vb.varyingProcessor(this.line, Lb.isFragment, bb, Lb.processingContext);
+             else if (Vb.uniformProcessor && Vb.uniformRegexp && Vb.uniformRegexp.test(this.line)) Lb.lookForClosingBracketForUniformBuffer || (Qb = Vb.uniformProcessor(this.line, Lb.isFragment, bb, Lb.processingContext));
+             else if (Vb.uniformBufferProcessor && Vb.uniformBufferRegexp && Vb.uniformBufferRegexp.test(this.line)) Lb.lookForClosingBracketForUniformBuffer || (Qb = Vb.uniformBufferProcessor(this.line, Lb.isFragment, Lb.processingContext), Lb.lookForClosingBracketForUniformBuffe … [truncated]
+ ... (5 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L207-L299` → after: `L273-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L273-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L273-L276) · [Before (L207-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L207-L299)

```diff
-       }, cF = new WeakMap, IF = new WeakMap, iF = new WeakMap, (() => {
-         const cF = "function" === typeof Symbol && Symbol.metadata ? Object.create(JF[Symbol.metadata] ?? null) : void 0;
-         GF = [(0, AF.A)("detailTexture"), (0, AF.d)("_markAllSubMeshesAsTexturesDirty")], kF = [(0, AF.K)()], QF = [(0, AF.K)()], YF = [(0, AF.K)()], zF = [(0, AF.K)(), (0, AF.d)("_markAllSubMeshesAsTexturesDirty")], BF = [(0, AF.K)(), (0, AF.d)("_markAllSubMeshesAsTexturesDirty" … [truncated]
-           kind: "accessor",
-           name: "texture",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "texture" in FF,
-             get: FF => FF.texture,
-             set: (FF, cF) => {
-               FF.texture = cF
-             }
-           },
-           metadata: cF
-         }, SF, VF), (0, KF.f)(FF, null, zF, {
- ... (77 more removed lines; see GitHub link above)
+         for (const Vb of this.children) Yb += Vb.process(bb, Lb, Qb);
+         return this.additionalDefineKey && (bb[this.additionalDefineKey] = this.additionalDefineValue || "true", Qb[this.additionalDefineKey] = bb[this.additionalDefineKey]), Yb
+       }
+     }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L301-L303` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L278-L279) · [Before (L301-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L301-L303)

```diff
-       constructor(FF) {
-         if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, … [truncated]
-           for (const cF in FF) Object.prototype.hasOwnProperty.call(FF, cF) && this._setDefaultValue(cF)
+       constructor() {
+         this._lines = []
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L305-L306` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L281-L282) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L305-L306)

```diff
-       get isDirty() {
-         return this._isDirty
+       get currentLine() {
+         return this._lines[this.lineIndex]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L308-L309` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L284-L285) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L308-L309)

```diff
-       markAsProcessed() {
-         this._isDirty = !1, this._areAttributesDirty = !1, this._areTexturesDirty = !1, this._areFresnelDirty = !1, this._areLightsDirty = !1, this._areLightsDisposed = !1, this._areMiscDirty = !1, this._arePrePassDirty = !1, this._areImageProcessingDirty = !1
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L311-L312` → after: `L287-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L287-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L287-L311) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L311-L312)

```diff
-       markAsUnprocessed() {
-         this._isDirty = !0
+       set lines(bb) {
+         this._lines.length = 0;
+         for (const Lb of bb) {
+           if (!Lb || "\r" === Lb) continue;
+           if ("#" === Lb[0]) {
+             this._lines.push(Lb);
+             continue
+           }
+           const bb = Lb.trim();
+           if (!bb) continue;
+           if (bb.startsWith("//")) {
+             this._lines.push(Lb);
+             continue
+           }
+           const Qb = bb.indexOf(";");
+           if (-1 === Qb) this._lines.push(bb);
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L314-L315` → after: `L313-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L313-L320) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L314-L315)

```diff
-       markAllAsDirty() {
-         this._areTexturesDirty = !0, this._areAttributesDirty = !0, this._areLightsDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._isDirty = !0
+     }
+     class Hb extends Yb {
+       process(bb, Lb, Qb) {
+         for (let Yb = 0; Yb < this.children.length; Yb++) {
+           const Vb = this.children[Yb];
+           if (Vb.isValid(bb)) return Vb.process(bb, Lb, Qb)
+         }
+         return ""
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L317-L318` → after: `L322-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L322-L325) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L317-L318)

```diff
-       markAsImageProcessingDirty() {
-         this._areImageProcessingDirty = !0, this._isDirty = !0
+     }
+     class Sb extends Yb {
+       isValid(bb) {
+         return this.testExpression.isTrue(bb)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L320-L322` → after: `L327-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L327-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L327-L330) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L320-L322)

```diff
-       markAsLightDirty() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || FF, this._isDirty = !0
+     }
+     class rb {
+       isTrue(bb) {
+         return !0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L324-L325` → after: `L332-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L332-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L332-L340) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L324-L325)

```diff
-       markAsAttributesDirty() {
-         this._areAttributesDirty = !0, this._isDirty = !0
+       static postfixToInfix(bb) {
+         const Lb = [];
+         for (const Qb of bb)
+           if (void 0 === rb._OperatorPriority[Qb]) Lb.push(Qb);
+           else {
+             const bb = Lb[Lb.length - 1],
+               Yb = Lb[Lb.length - 2];
+             Lb.length -= 2, Lb.push(`(${Yb}${Qb}${bb})`)
+           } return Lb[Lb.length - 1]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L327-L328` → after: `L342-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L342-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L342-L375) · [Before (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L327-L328)

```diff
-       markAsTexturesDirty() {
-         this._areTexturesDirty = !0, this._isDirty = !0
+       static infixToPostfix(bb) {
+         const Lb = rb._InfixToPostfixCache.get(bb);
+         if (Lb) return Lb.accessTime = Date.now(), Lb.result;
+         if (!bb.includes("&&") && !bb.includes("||") && !bb.includes(")") && !bb.includes("(")) return [bb];
+         const Qb = [];
+         let Yb = -1;
+         const Vb = () => {
+             Ab = Ab.trim(), "" !== Ab && (Qb.push(Ab), Ab = "")
+           },
+           Hb = bb => {
+             Yb < rb._Stack.length - 1 && (rb._Stack[++Yb] = bb)
+           },
+           Sb = () => rb._Stack[Yb],
+           fb = () => -1 === Yb ? "!!INVALID EXPRESSION!!" : rb._Stack[Yb--];
+         let mb = 0,
+           Ab = "";
+ ... (18 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L330-L331` → after: `L377-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L377-L379) · [Before (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L330-L331)

```diff
-       markAsFresnelDirty() {
-         this._areFresnelDirty = !0, this._isDirty = !0
+       static ClearCache() {
+         const bb = Array.from(rb._InfixToPostfixCache.entries()).sort(((bb, Lb) => bb[1].accessTime - Lb[1].accessTime));
+         for (let Lb = 0; Lb < rb.InfixToPostfixCacheCleanupSize; Lb++) rb._InfixToPostfixCache.delete(bb[Lb][0])
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L333-L334` → after: `L381-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L381-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L381-L391) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L333-L334)

```diff
-       markAsMiscDirty() {
-         this._areMiscDirty = !0, this._isDirty = !0
+     }
+     rb.InfixToPostfixCacheLimitSize = 5e4, rb.InfixToPostfixCacheCleanupSize = 25e3, rb._InfixToPostfixCache = new Map, rb._OperatorPriority = {
+       ")": 0,
+       "(": 1,
+       "||": 2,
+       "&&": 3
+     }, rb._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
+     class fb extends rb {
+       constructor(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         super(), this.define = bb, this.not = Lb
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L336-L337` → after: `L393-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L393-L395) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L336-L337)

```diff
-       markAsPrePassDirty() {
-         this._arePrePassDirty = !0, this._isDirty = !0
+       isTrue(bb) {
+         let Lb = void 0 !== bb[this.define];
+         return this.not && (Lb = !Lb), Lb
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L339-L343` → after: `L397-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L397-L400) · [Before (L339-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L339-L343)

```diff
-       rebuild() {
-         this._keys.length = 0;
-         for (const FF of Object.keys(this)) "_" !== FF[0] && this._keys.push(FF);
-         if (this._externalProperties)
-           for (const FF in this._externalProperties) - 1 === this._keys.indexOf(FF) && this._keys.push(FF)
+     }
+     class mb extends rb {
+       isTrue(bb) {
+         return this.leftOperand.isTrue(bb) || this.rightOperand.isTrue(bb)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L345-L351` → after: `L402-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L402-L405) · [Before (L345-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L345-L351)

```diff
-       isEqual(FF) {
-         if (this._keys.length !== FF._keys.length) return !1;
-         for (let cF = 0; cF < this._keys.length; cF++) {
-           const IF = this._keys[cF];
-           if (this[IF] !== FF[IF]) return !1
-         }
-         return !0
+     }
+     class Ab extends rb {
+       isTrue(bb) {
+         return this.leftOperand.isTrue(bb) && this.rightOperand.isTrue(bb)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L353-L358` → after: `L407-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L407-L410) · [Before (L353-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L353-L358)

```diff
-       cloneTo(FF) {
-         this._keys.length !== FF._keys.length && (FF._keys = this._keys.slice(0));
-         for (let cF = 0; cF < this._keys.length; cF++) {
-           const IF = this._keys[cF];
-           FF[IF] = this[IF]
-         }
+     }
+     class Fb extends rb {
+       constructor(bb, Lb, Qb) {
+         super(), this.define = bb, this.operand = Lb, this.testValue = Qb
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L360-L361` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L412-L413) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L360-L361)

```diff
-       reset() {
-         for (const FF of this._keys) this._setDefaultValue(FF)
+       toString() {
+         return `${this.define} ${this.operand} ${this.testValue}`
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L363-L368` → after: `L415-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L415-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L415-L422) · [Before (L363-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L363-L368)

```diff
-       _setDefaultValue(FF) {
-         const cF = this._externalProperties?.[FF]?.type ?? typeof this[FF],
-           IF = this._externalProperties?.[FF]?.default;
-         switch (cF) {
-           case "number":
-             this[FF] = IF ?? 0;
+       isTrue(bb) {
+         let Lb = !1;
+         const Qb = parseInt(void 0 != bb[this.define] ? bb[this.define] : this.define),
+           Yb = parseInt(void 0 != bb[this.testValue] ? bb[this.testValue] : this.testValue);
+         if (isNaN(Qb) || isNaN(Yb)) return !1;
+         switch (this.operand) {
+           case ">":
+             Lb = Qb > Yb;
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L370-L371` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L424-L425) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L370-L371)

```diff
-           case "string":
-             this[FF] = IF ?? "";
+           case "<":
+             Lb = Qb < Yb;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L373-L389` → after: `L427-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L427-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L427-L437) · [Before (L373-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L373-L389)

```diff
-           default:
-             this[FF] = IF ?? !1
-         }
-       }
-       toString() {
-         let FF = "";
-         for (let cF = 0; cF < this._keys.length; cF++) {
-           const IF = this._keys[cF],
-             KF = this[IF];
-           switch (typeof KF) {
-             case "number":
-             case "string":
-               FF += "#define " + IF + " " + KF + "\n";
-               break;
-             default:
-               KF && (FF += "#define " + IF + "\n")
- ... (1 more removed lines; see GitHub link above)
+           case "<=":
+             Lb = Qb <= Yb;
+             break;
+           case ">=":
+             Lb = Qb >= Yb;
+             break;
+           case "==":
+             Lb = Qb === Yb;
+             break;
+           case "!=":
+             Lb = Qb !== Yb
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L394-L401` → after: `L442-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L442-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L442-L451) · [Before (L394-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L394-L401)

```diff
-   },
-   43842: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => iF,
-       h: () => uF,
-       l: () => AF
-     });
-     var KF, sF = IF(40071);
+     var wb = Qb(44066),
+       Xb = Qb(44060);
+     const Gb = /defined\s*?\((.+?)\)/g,
+       Tb = /defined\s*?\[(.+?)\]/g,
+       kb = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
+       ib = /__decl__/,
+       ab = /light\{X\}.(\w*)/g,
+       lb = /\{X\}/g,
+       Nb = [],
+       sb = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L403-L407` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L453-L454) · [Before (L403-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L403-L407)

```diff
-     function AF(FF, cF) {
-       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
-       const KF = cF(FF);
-       if (!Number.isInteger(KF) || KF < 0 || KF > IF) throw new Error(`Invalid geometry object ID ${KF} for mesh "${FF.name}". Object IDs must be integers between 0 and 0x${IF.toString(16).toUpperCase()}.`);
-       return KF
+     function xb(bb) {
+       bb.processor && bb.processor.initializeShaders && bb.processor.initializeShaders(bb.processingContext)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L410-L475` → after: `L457-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L457-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L457-L485) · [Before (L410-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L410-L475)

```diff
-     function uF(FF, cF) {
-       const IF = cF(FF);
-       if (!Number.isInteger(IF) || IF < 0 || IF > 255 || 0 !== IF && 0 === (63 & IF)) throw new Error(`Invalid geometry mesh-blending tag ${IF} for mesh "${FF.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
-       return IF
-     }! function(FF) {
-       FF[FF.Zero = 0] = "Zero", FF[FF.One = 1] = "One", FF[FF.MaxViewZ = 2] = "MaxViewZ", FF[FF.NoClear = 3] = "NoClear"
-     }(KF || (KF = {}));
-     class iF {
-       static CreateConfiguration(FF) {
-         return iF._Configurations[FF] = {
-           defines: {},
-           previousWorldMatrices: {},
-           previousViewProjection: sF.e.Zero(),
-           currentViewProjection: sF.e.Zero(),
-           previousBones: {},
-           lastUpdateFrameId: -1,
- ... (50 more removed lines; see GitHub link above)
+     function zb(bb, Lb, Qb, Yb) {
+       Lb.processor?.preProcessShaderCode && (bb = Lb.processor.preProcessShaderCode(bb, Lb.isFragment)), ob(bb, Lb, (bb => {
+         Lb.processCodeAfterIncludes && (bb = Lb.processCodeAfterIncludes(Lb.isFragment ? "fragment" : "vertex", bb, Lb.defines));
+         const Vb = function(bb, Lb, Qb) {
+           let Yb = function(bb, Lb) {
+             if (Lb.processor?.noPrecision) return bb;
+             const Qb = Lb.shouldUseHighPrecisionShader; - 1 === bb.indexOf("precision highp float") ? bb = Qb ? "precision highp float;\n" + bb : "precision mediump float;\n" + bb : Qb || (bb = bb.replace("precision highp float", "precision mediump float"));
+             return bb
+           }(bb, Lb);
+           if (!Lb.processor) return Yb;
+           if (0 === Lb.processor.shaderLanguage && -1 !== Yb.indexOf("#version 3") && (Yb = Yb.replace("#version 300 es", ""), !Lb.processor.parseGLES3)) return Yb;
+           const Vb = Lb.defines,
+             Hb = Mb(Lb, Qb);
+           Lb.processor.preProcessor && (Yb = Lb.processor.preProcessor(Yb, Vb, Hb, Lb.isFragment, Lb.processingContext));
+           const Sb = {};
+           Yb = pb(Yb, Hb, Lb, Sb), Lb.processor.postProcessor && (Yb = Lb.processor.postProcessor(Yb, Vb, Lb.isFragment, Lb.processingContext, Qb ? {
+ ... (13 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L477` → after: `L487-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L487-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L487-L510) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L477)

```diff
-       static MarkAsDirty(FF, cF) {
+     }
+ 
+     function gb(bb) {
+       const Lb = /defined\((.+)\)/.exec(bb);
+       if (Lb && Lb.length) return new fb(Lb[1].trim(), "!" === bb[0]);
+       const Qb = ["==", "!=", ">=", "<=", "<", ">"];
+       let Yb = "",
+         Vb = 0;
+       for (Yb of Qb)
+         if (Vb = bb.indexOf(Yb), Vb > -1) break;
+       if (-1 === Vb) return new fb(bb);
+       const Hb = bb.substring(0, Vb).trim(),
+         Sb = bb.substring(Vb + Yb.length).trim();
+       return new Fb(Hb, Yb, Sb)
+     }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L479-L507` → after: `L512-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L512-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L512-L518) · [Before (L479-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L479-L507)

```diff
-           if (IF.dL)
-             for (const cF of IF.dL) cF._removeDrawWrapper(FF)
-       }
-       static PrepareDefines(FF, cF, IF) {
-         if (!IF._arePrePassDirty) return;
-         const KF = iF._Configurations[FF];
-         if (!KF) return;
-         IF.PREPASS = !0;
-         let sF = 0;
-         for (let AF = 0; AF < iF.GeometryTextureDescriptions.length; AF++) {
-           const FF = iF.GeometryTextureDescriptions[AF],
-             cF = FF.define,
-             uF = FF.defineIndex,
-             bF = KF.defines[uF];
-           void 0 !== bF ? (IF[cF] = !0, IF[uF] = bF, sF++) : (IF[cF] = !1, delete IF[uF])
-         }
- ... (13 more removed lines; see GitHub link above)
+           if ("||" !== Vb && "&&" !== Vb) Qb.push(Vb);
+           else if (Qb.length >= 2) {
+           let bb = Qb[Qb.length - 1],
+             Lb = Qb[Qb.length - 2];
+           Qb.length -= 2;
+           const Yb = "&&" == Vb ? new Ab : new mb;
+           "string" === typeof bb && (bb = bb.replace(Tb, "defined($1)")), "string" === typeof Lb && (Lb = Lb.replace(Tb, "defined($1)")), Yb.leftOperand = "string" === typeof Lb ? gb(Lb) : Lb, Yb.rightOperand = "string" === typeof bb ? gb(bb) : bb, Qb.push(Yb)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L509-L511` → after: `L520-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L520-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L520-L532) · [Before (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L509-L511)

```diff
-         if (void 0 !== bF.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
-           const FF = bF.meshBlendTagProvider ? uF(IF, bF.meshBlendTagProvider) : IF.meshBlendingTag;
-           cF.setInt("meshBlendTag", FF)
+         let Yb = Qb[Qb.length - 1];
+         return "string" === typeof Yb && (Yb = Yb.replace(Tb, "defined($1)")), "string" === typeof Yb ? gb(Yb) : Yb
+       }(Vb), Qb
+     }
+ 
+     function eb(bb, Lb, Qb, Vb) {
+       let Hb;
+       for (; Kb(bb, Qb, Vb);) {
+         Hb = bb.currentLine;
+         const Sb = Hb.substring(0, 5).toLowerCase();
+         if ("#else" === Sb) {
+           const Qb = new Yb;
+           return Lb.children.push(Qb), void Kb(bb, Qb, Vb)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L513-L522` → after: `L534-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L534-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L534-L536) · [Before (L513-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L513-L522)

```diff
-         if (void 0 !== bF.defines.PREPASS_VELOCITY_INDEX || void 0 !== bF.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
-           const FF = bF._currentWorldMatrices ?? (bF._currentWorldMatrices = {}),
-             sF = bF._worldMatrixFrameIds ?? (bF._worldMatrixFrameIds = {});
-           if (FF[IF.uniqueId] || (FF[IF.uniqueId] = KF.clone(), bF.previousWorldMatrices[IF.uniqueId] = KF.clone()), sF[IF.uniqueId] !== rF.frameId && (bF.previousWorldMatrices[IF.uniqueId].vy(FF[IF.uniqueId]), sF[IF.uniqueId] = rF.frameId), FF[IF.uniqueId].vy(KF), -1 === bF.last … [truncated]
-             const FF = IF.skeleton;
-             if (!FF.isUsingTextureForMatrices || -1 === cF.getUniformIndex("boneTextureInfo")) {
-               const KF = FF.getTransformMatrices(IF);
-               KF && (bF.previousBones[IF.uniqueId] || (bF.previousBones[IF.uniqueId] = KF.slice()), cF.setMatrices("mPreviousBones", bF.previousBones[IF.uniqueId]), bF.previousBones[IF.uniqueId].set(KF))
-             }
-           }
+         if ("#elif" === Sb) {
+           const bb = Jb(Hb, 5);
+           Lb.children.push(bb), Qb = bb
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L526-L754` → after: `L540-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L540-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L540-L572) · [Before (L526-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L526-L754)

```diff
-     iF.GeometryTextureDescriptions = [{
-       type: 0,
-       name: "IrradianceLegacy",
-       clearType: 0,
-       define: "PREPASS_IRRADIANCE_LEGACY",
-       defineIndex: "PREPASS_IRRADIANCE_LEGACY_INDEX"
-     }, {
-       type: 1,
-       name: "WorldPosition",
-       clearType: 0,
-       define: "PREPASS_POSITION",
-       defineIndex: "PREPASS_POSITION_INDEX"
-     }, {
-       type: 2,
-       name: "Velocity",
-       clearType: 0,
- ... (213 more removed lines; see GitHub link above)
+ 
+     function Kb(bb, Lb, Qb) {
+       for (; bb.canRead;) {
+         bb.lineIndex++;
+         const Vb = bb.currentLine;
+         if (Vb.indexOf("#") >= 0) {
+           const Yb = sb.exec(Vb);
+           if (Yb && Yb.length) {
+             switch (Yb[0]) {
+               case "#ifdef": {
+                 const Yb = new Hb;
+                 Lb.children.push(Yb);
+                 const Sb = Jb(Vb, 6);
+                 Yb.children.push(Sb), eb(bb, Yb, Sb, Qb);
+                 break
+               }
+ ... (17 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L758` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L575) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L758)

```diff
-             break
+             continue
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L761-L817` → after: `L578-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L578-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L578-L581) · [Before (L761-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L761-L817)

```diff
-       }
-       _collectPointNames(FF, cF) {
-         if (cF)
-           for (const IF in cF) this._codeInjectionPoints[FF] || (this._codeInjectionPoints[FF] = {}), this._codeInjectionPoints[FF][IF] = !0
-       }
-       _injectCustomCode(FF, cF) {
-         return (IF, KF) => {
-           cF && (KF = cF(IF, KF)), this._uboDeclaration && (KF = KF.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (KF = KF.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && ( … [truncated]
-           const sF = this._codeInjectionPoints?.[IF];
-           if (!sF) return KF;
-           let bF = null;
-           for (let cF in sF) {
-             let sF = "";
-             for (const KF of this._activePlugins) {
-               const iF = this._material.shaderLanguage;
-               let oF = KF.getCustomCode(IF, iF)?.[cF];
- ... (41 more removed lines; see GitHub link above)
+         const Sb = new Yb;
+         if (Sb.line = Vb, Lb.children.push(Sb), "#" === Vb[0] && "d" === Vb[1]) {
+           const bb = Vb.replace(";", "").split(" ");
+           Sb.additionalDefineKey = bb[1], 3 === bb.length && (Sb.additionalDefineValue = bb[2])
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L823-L827` → after: `L587-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L587-L590) · [Before (L823-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L823-L827)

```diff
-     function oF(FF, cF) {
-       return FF.replace(/\$(\d+)/g, ((FF, IF) => {
-         const KF = Number(IF);
-         return KF < cF.length ? cF[KF] : ""
-       }))
+     function pb(bb, Lb, Qb, Hb) {
+       const Sb = new Yb,
+         rb = new Vb;
+       return rb.lineIndex = -1, rb.lines = bb.split("\n"), Kb(rb, Sb, Hb), Sb.process(Lb, Qb, Hb)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L972-L985` → after: `L593-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L593-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L593-L598) · [Before (L972-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L972-L985)

```diff
-     function YF() {
-       QF || (QF = !0, (0, GF.i)("BABYLON.MaterialPluginBase", kF))
-     }
-   },
-   43734: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => KF
-     });
-     class KF {
-       constructor() {
-         this.previousWorldMatrices = {}, this.previousBones = {}
-       }
-       static AddUniforms(FF) {
-         FF.push("previousWorld", "previousViewProjection", "mPreviousBones")
+     function Mb(bb, Lb) {
+       const Qb = bb.defines,
+         Yb = {};
+       for (const Vb of Qb) {
+         const bb = Vb.replace("#define", "").replace(";", "").trim().split(" ");
+         Yb[bb[0]] = bb.length > 1 ? bb[1] : ""
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L987-L992` → after: `L600-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L600-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L600-L642) · [Before (L987-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L987-L992)

```diff
-       static AddSamplers(FF) {}
-       bindForSubMesh(FF, cF, IF, KF, sF) {
-         if (cF.prePassRenderer && cF.prePassRenderer.enabled && cF.prePassRenderer.currentRTisSceneRT && (-1 !== cF.prePassRenderer.getIndex(2) || -1 !== cF.prePassRenderer.getIndex(11))) {
-           this.previousWorldMatrices[IF.uniqueId] || (this.previousWorldMatrices[IF.uniqueId] = KF.clone()), this.previousViewProjection || (this.previousViewProjection = cF.getTransformMatrix().clone(), this.currentViewProjection = cF.getTransformMatrix().clone());
-           const sF = cF.gY();
-           this.currentViewProjection.updateFlag !== cF.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = sF.frameId, this.previousViewProjection.vy(this.currentViewProjection), this.currentViewProjection.vy(cF.getTransformMatrix())) : this._lastUpdateFrameId !== sF.fra … [truncated]
+       return 0 === bb.processor?.shaderLanguage && (Yb.GL_ES = "true"), Yb.__VERSION__ = bb.version, Yb[bb.platformName] = "true", (0, Xb.m)(Yb, Lb?.isNDCHalfZRange, Lb?.Irb, Lb?.useExactSrgbConversions), Yb
+     }
+ 
+     function ob(bb, Lb, Qb) {
+       let Yb;
+       for (Nb.length = 0; null !== (Yb = kb.exec(bb));) Nb.push(Yb);
+       let Vb = [bb],
+         Hb = !1;
+       for (const rb of Nb) {
+         let bb = rb[1];
+         if (-1 !== bb.indexOf("__decl__") && (bb = bb.replace(ib, ""), Lb.supportsUniformBuffers && (bb = bb.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), bb += "Declaration"), !Lb.includesShadersStore[bb]) {
+           const Yb = Lb.shadersRepository + "ShadersInclude/" + bb + ".fx";
+           return void jb.loadFile(Yb, (Yb => {
+             Lb.includesShadersStore[bb] = Yb, ob(Vb.join(""), Lb, Qb)
+           }))
+         } {
+ ... (27 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L996-L1002` → after: `L649-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L649-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L649-L651) · [Before (L996-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L996-L1002)

```diff
-   },
-   43848: (FF, cF, IF) => {
-     function KF(FF) {
-       return class extends FF {
-         constructor() {
-           super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, th … [truncated]
-         }
+     const jb = {
+       loadFile: (bb, Lb, Qb, Yb, Vb, Hb) => {
+         throw (0, wb.h)("FileTools")
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1016` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L655) · [Before (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L1016)

```diff
-   43725: (FF, cF, IF) => {
+   44060: (bb, Lb, Qb) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1018-L1019` → after: `L657-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L657-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L657-L661) · [Before (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L1018-L1019)

```diff
-       c: () => XF,
-       f: () => TF
+       e: () => Vb,
+       i: () => Hb,
+       m: () => rb,
+       q: () => Sb,
+       s: () => fb
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1021-L1055` → after: `L663-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L663-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L663-L667) · [Before (L1021-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L1021-L1055)

```diff
-     var KF = IF(43459),
-       sF = IF(43467),
-       AF = IF(43571),
-       uF = IF(43549),
-       iF = IF(40184),
-       bF = IF(43592),
-       oF = IF(43734),
-       rF = IF(43740),
-       GF = IF(43573),
-       kF = IF(43757),
-       QF = IF(43749),
-       YF = IF(43813),
-       zF = IF(43809),
-       BF = IF(43815),
-       JF = IF(43820),
-       SF = IF(43805),
- ... (19 more removed lines; see GitHub link above)
+     var Yb = Qb(44066);
+     const Vb = {};
+ 
+     function Hb(bb, Lb) {
+       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (Lb ? Lb + "\n" : "") + bb
```
