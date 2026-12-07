# Changed — Bundle Modifications Report (Part 014 / 084)

- **Updated at**: `2026-12-08T00:10 JST`
- **Part**: `14 / 84` (**303** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/247.js` (tjvbl.ddc90569 → c6caxy.bad429cd · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/247.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0)

#### 36. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L209-L211` → after: `L1270-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1270-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L1270-L1272) · [Before (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L209-L211)

```diff
-       resize() {
-         for (var FF, cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
-         this.size = IF, null === (FF = this.opened) || void 0 === FF || FF.resize(...IF)
+       getLastPending() {
+         var bb, Lb;
+         return null !== (bb = this.zA) && void 0 !== bb ? bb : null === (Lb = this.sent) || void 0 === Lb ? void 0 : Lb.wX
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L213` → after: `L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L1274) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L213)

```diff
-       close() {
+       getLatest() {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L215` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L1276) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L215)

```diff
-         this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
+         return null !== (bb = this.getLastPending()) && void 0 !== bb ? bb : this.confirmed
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L217-L220` → after: `L1278-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1278-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L1278-L1279) · [Before (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L217-L220)

```diff
-     }
-     const oF = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
+       sF() {
+         return void 0 === this.sent
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L222-L223` → after: `L1281-L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1281-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L1281-L1282) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L222-L223)

```diff
-       setHost(FF) {
-         this.host = FF
+       push(bb) {
+         void 0 === this.sent ? this.sendPick(bb) : this.zA = bb
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L225-L226` → after: `L1284-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1284-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L1284-L1286) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L225-L226)

```diff
-       setDefaultHost(FF) {
-         this.makeDefault = FF
+       takeAnswer(bb, Lb) {
+         var Qb;
+         this.confirmed = Lb, bb === (null === (Qb = this.sent) || void 0 === Qb ? void 0 : Qb.id) && (this.answerTimer.stop(), this.sendHeld())
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L228-L233` → after: `L1288-L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1288-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L1288-L1289) · [Before (L228-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L228-L233)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+       clear() {
+         this.sent = void 0, this.zA = void 0, this.answerTimer.stop()
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L235-L236` → after: `L1291-L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1291-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L1291-L1295) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L235-L236)

```diff
-       openMob(FF) {
-         return new iF(this.current().openMob(FF))
+       sendPick(bb) {
+         this.sent = {
+           wX: bb,
+           id: this.nextId++
+         }, this.answerTimer.restart(), this.send(bb, this.sent.id)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L238-L239` → after: `L1297-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1297-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L1297-L1299) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L238-L239)

```diff
-       openPet(FF) {
-         return new iF(this.current().openPet(FF))
+       sendHeld() {
+         const bb = this.zA;
+         return this.sent = void 0, this.zA = void 0, void 0 !== bb && bb !== this.confirmed && (this.sendPick(bb), !0)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L241-L242` → after: `L1301-L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1301-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L1301-L1308) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L241-L242)

```diff
-       openMobLineup(FF) {
-         return new iF(this.current().openMobLineup(FF))
+     }
+     class kL {
+       constructor(bb, Lb, Qb) {
+         this.closed = bb, this.YF = Lb, this.menu = Qb, this.view = void 0, this.dismiss = () => {
+           this.closePanel() && this.menu.dismiss()
+         }, this.onMenuClosed = () => {
+           this.closePanel()
+         }, this.view = bb
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L244-L245` → after: `L1310-L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1310-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L1310-L1311) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L244-L245)

```diff
-       client() {
-         return this.current().client
+       getView() {
+         return this.view
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L247-L248` → after: `L1313-L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1313-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L1313-L1314) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L247-L248)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+       show(bb) {
+         this.set(bb), this.menu.open(this)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L250-L251` → after: `L1316-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1316-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L1316-L1317) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L250-L251)

```diff
-       openCharacter(FF, cF) {
-         return new bF(this.current().openCharacter(FF, cF))
+       close() {
+         this.closePanel() && this.menu.close()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L253-L264` → after: `L1319-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L1319-L1320) · [Before (L253-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L253-L264)

```diff
-     }
-   },
-   36535: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => KF.e,
-       f: () => KF.g,
-       i: () => KF.j
-     });
-     var KF = IF(36538);
-     class sF {
-       constructor(FF) {
-         this.load = FF, this.loaded = null, this.loading = null
+       set(bb) {
+         this.view = bb, this.YF(bb)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L266-L269` → after: `L1322-L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1322-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L1322-L1323) · [Before (L266-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L266-L269)

```diff
-       run(FF) {
-         return null !== this.loaded ? FF(this.loaded) : (this.loading ??= this.load().then((FF => (this.loaded = FF, FF)), (FF => {
-           throw this.loading = null, FF
-         })), this.loading.then(FF))
+       closePanel() {
+         return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L272-L280` → after: `L1326-L1355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1326-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L1326-L1355) · [Before (L272-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L272-L280)

```diff
-     class AF {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new sF((() => Promise.all([IF.e(92), IF.e(291), IF.e(290), IF.e(315), IF.e(123), IF.e(316), IF.e(96), IF.e(93), IF.e(97), IF.e(313), IF.e(94), IF.e(95), IF.e(323), IF.e(317), IF.e(322), IF.e(320), IF.e(312), I … [truncated]
-       }
-       openMob(FF) {
-         return this.mobScene.run((cF => cF.openMobPreview(FF)))
-       }
-       openPet(FF) {
-         return this.mobScene.run((cF => cF.openPetPreview(FF)))
+     const iL = "greenvilleDepotView",
+       aL = {
+         open: !1,
+         explosives: [],
+         picked: 0,
+         selected: 0,
+         level: 1,
+         line: "demolitionDepotIntro"
+       };
+     class lL extends kL {
+       constructor(bb, Lb, Qb) {
+         super(aL, bb, Lb), this.picks = void 0, this.select = bb => {
+           this.set({
+             ...this.getView(),
+             selected: bb
+           })
+ ... (14 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L282-L283` → after: `L1357-L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1357-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L1357-L1374) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L282-L283)

```diff
-       openMobLineup(FF) {
-         return this.mobScene.run((cF => cF.openMobLineupPreview(FF)))
+       JF(bb) {
+         if ("openDepot" === bb[0]) {
+           const Lb = bb[4];
+           null !== Lb && this.picks.takeAnswer(Lb, bb[2]);
+           const Qb = this.getView();
+           if (null !== Lb && !Qb.open) return;
+           this.picks.confirm(bb[2]);
+           const Yb = this.picks.getLatest(),
+             Vb = !Qb.open;
+           this.show({
+             open: !0,
+             explosives: bb[1],
+             picked: Yb,
+             selected: Vb ? Yb : Qb.selected,
+             level: bb[3],
+             line: Vb ? "demolitionDepotIntro" : Qb.line
+ ... (2 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L285-L286` → after: `L1376-L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1376-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L1376-L1377) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L285-L286)

```diff
-       openCharacter(FF, cF) {
-         return this.characterScene.run((IF => IF.openCharacterPreview(FF, cF)))
+       dropPresses() {
+         this.picks.clear()
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L289-L301` → after: `L1380-L6283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L1380-L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L1380-L6283) · [Before (L289-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L289-L301)

```diff
-     KF.j.setDefaultHost((() => new AF))
-   },
-   56582: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       FrontlineMvpLineup: () => GF
-     });
-     var KF = IF(83),
-       sF = IF(1294),
-       AF = IF.n(sF),
-       uF = IF(36535),
-       iF = IF(55926),
-       bF = IF(55928),
-       oF = IF(1490);
+     var NL = Qb(1729),
+       sL = Qb(1811),
+       xL = Qb(36829),
+       zL = Qb(5354),
+       PL = Qb(2367),
+       gL = Qb(6106);
+ 
+     function JL(bb) {
+       var Lb;
+       let {
+         item: Qb,
+         className: Yb
+       } = bb;
+       return (0, sb.jsx)(PL.d, {
+         className: Yb,
+         text: null !== (Lb = (0, xL.displayNameOf)((0, zL.c)(Qb))) && void 0 !== Lb ? Lb : Qb
+ ... (4888 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L304` → after: `L6286-L6393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R6286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L6286-L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L6286-L6393) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L304)

```diff
-       return uF.i.openMobLineup(FF)
+       let {
+         address: Lb,
+         large: Qb,
+         rootRef: Yb
+       } = bb;
+       const Hb = function(bb) {
+           switch (bb.kind) {
+             case "junction":
+               return [{
+                 street: bb.along,
+                 number: null
+               }, {
+                 street: bb.cross,
+                 number: null
+               }];
+             case "plot":
+ ... (92 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L306` → after: `L6395-L6396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R6395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L6395-L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L6395-L6396) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L306)

```diff
-     const GF = (0, KF.memo)((function(FF) {
+ 
+     function RH(bb) {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L308-L309` → after: `L6398-L6399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R6398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L6398-L6399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L6398-L6399) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L308-L309)

```diff
-         players: cF,
-         className: IF
+         blade: Lb,
+         textRef: Qb
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L311-L322` → after: `L6401-L6480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R6401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L6401-L6480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L6401-L6480) · [Before (L311-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L311-L322)

```diff
-       const sF = (0, KF.useRef)(null),
-         uF = (0, KF.useMemo)((() => cF.map((FF => {
-           let {
-             cosmetics: cF,
-             size: IF,
-             heldGun: KF
-           } = FF;
-           return {
-             cosmetics: cF,
-             size: IF,
-             pD: KF.name,
-             animation: KF.aimed ? iF.b : iF.c
+       return (0, sb.jsxs)("span", {
+         ref: Qb,
+         className: "GreenvilleNavBladeText",
+         children: [null !== Lb.number && (0, sb.jsx)("span", {
+           className: "GreenvilleNavNumber",
+           children: Lb.number
+         }), (0, sb.jsxs)("span", {
+           className: "GreenvilleNavStreet",
+           children: [Lb.street.shortName, " ", (0, sb.jsx)("span", {
+             className: "GreenvilleNavSuffix",
+             children: Lb.street.suffix
+           })]
+         })]
+       })
+     }
+     const dH = "4rem",
+ ... (64 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L324-L338` → after: `L6482-L6494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R6482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L6482-L6494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L6482-L6494) · [Before (L324-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L324-L338)

```diff
-         }))), [cF]),
-         GF = function(FF) {
-           const [cF, IF] = (0, KF.useState)([]);
-           return (0, KF.useEffect)((() => {
-             IF(FF.map((() => !1)));
-             const cF = FF.map(((FF, cF) => {
-               let {
-                 showAfterMs: KF
-               } = FF;
-               return window.setTimeout((() => {
-                 IF((FF => FF.map(((FF, IF) => FF || IF === cF))))
-               }), KF)
-             }));
-             return () => {
-               for (const FF of cF) window.clearTimeout(FF)
+           case "hudHome": {
+             const Qb = Lb.isOwner ? bb("greenvilleGame:placeYourHouse") : bb("greenvilleGame:homePlayersHouse", {
+                 player: (0, kY.g)(Lb.ownerName, Vb)
+               }),
+               Yb = `home|${Lb.ownerName}|${Lb.houseName}`;
+             return null === Lb.houseName ? {
+               key: Yb,
+               name: Qb,
+               eyebrow: null
+             } : {
+               key: Yb,
+               name: Lb.houseName,
+               eyebrow: Qb
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L340-L350` → after: `L6496-L7892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R6496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L6496-L7892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/247.js#L6496-L7892) · [Before (L340-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/247.js#L340-L350)

```diff
-           }), [FF]), cF
-         }(cF),
-         kF = (0, KF.useMemo)((() => ({
-           figures: uF,
-           shown: GF
-         })), [uF, GF]);
-       return (0, bF.d)(sF, rF, kF), (0, oF.jsx)("div", {
-         className: AF()("MobPreview", IF),
-         ref: sF
-       })
-     }))
+           }
+           case "hudSpleef":
+             return {
+               key: "spleef", name: bb("greenvilleGame:placeSpleef"), eyebrow: null
+             }
+         }
+       }(Hb, Pb, gb, Jb, Gb), Kb = eb ? eb.key : null;
+       (0, Vb.useLayoutEffect)((() => {
+         var bb, Lb, Qb, Yb;
+         if (null === Kb) return null === (Qb = Fb.current) || void 0 === Qb || Qb.cancel(), void(null === (Yb = wb.current) || void 0 === Yb || Yb.cancel());
+         if (rb.current === Kb) return;
+         if (rb.current = Kb, Sb) return;
+         const Vb = (0, Ab.d)();
+         null === (bb = Fb.current) || void 0 === bb || bb.cancel(), Fb.current = fb.current.animate(Vb ? QS : LS, {
+           duration: Vb ? 400 : 2200
+         }), null === (Lb = wb.current) || void 0 === Lb || Lb.cancel(), !Vb && mb.current && (wb.current = mb.current.animate(function(bb) {
+ ... (1381 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/248.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/248.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016)

#### 1. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/248.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/248.js#L2)

```diff
- export const ids = [248];
+ export const ids = [248, 272];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L4` → after: `L4-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L4-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/248.js#L4-L82) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/248.js#L4)

```diff
-   56368: (FF, cF, IF) => {
+   39177: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => mb,
+       h: () => fb
+     });
+     var Yb = Qb(39165),
+       Vb = Qb(39157);
+     const Hb = 16,
+       Sb = 40;
+     let rb = null;
+ 
+     function fb(bb) {
+       const Lb = Ab({
+         canvas: bb,
+         x: 0,
+         width: bb.width
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L6-L19` → after: `L84-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L84-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/248.js#L84-L300) · [Before (L6-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/248.js#L6-L19)

```diff
-       MobPreview: () => GF
-     });
-     var KF = IF(83),
-       sF = IF(1294),
-       AF = IF.n(sF),
-       uF = IF(55928),
-       iF = IF(36535),
-       bF = IF(55926),
-       oF = IF(1490);
- 
-     function rF(FF) {
-       return iF.i.openMob(FF)
-     }
-     const GF = (0, KF.memo)((function(FF) {
+       rasterNametag: () => Sb
+     });
+     var Yb = Qb(39189),
+       Vb = Qb(39195),
+       Hb = Qb(39291);
+     async function Sb(bb) {
+       var Lb;
+       await Hb.n.load();
+       const Qb = {
+           name: bb.name,
+           info: null,
+           colour: null !== (Lb = bb.nameColour) && void 0 !== Lb ? Lb : "default",
+           ranks: bb.ranks,
+           effects: [],
+           health: null,
+           CS: null,
+ ... (201 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L21-L24` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/248.js#L302-L303) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/248.js#L21-L24)

```diff
-         mobType: cF,
-         variation: IF = null,
-         animation: sF = bF.d,
-         className: iF
+         canvas: Lb,
+         width: Qb
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L26-L83` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/248.js#L305-L306) · [Before (L26-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/248.js#L26-L83)

```diff
-       const GF = (0, KF.useRef)(null),
-         kF = (0, KF.useMemo)((() => ({
-           mobType: cF,
-           variation: IF,
-           animation: sF
-         })), [cF, IF, sF]);
-       return (0, uF.d)(GF, rF, kF), (0, oF.jsx)("div", {
-         className: AF()("MobPreview", iF),
-         ref: GF
-       })
-     }))
-   },
-   55928: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => AF
-     });
- ... (42 more removed lines; see GitHub link above)
+       if (0 === Qb || 0 === Lb.height) return null;
+       const Yb = Math.min(1, Nb / Lb.height);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L85-L124` → after: `L308-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L308-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/248.js#L308-L340) · [Before (L85-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/248.js#L85-L124)

```diff
-         iF: 3200,
-         loop: !0,
-         oF: {
-           Root: {
-             timeline: [0, .5, 1].map((FF => ({
-               timeFraction: FF,
-               position: {
-                 kF: "catmull-rom-spline",
-                 point: [0, .5 === FF ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((FF => ({
-               timeFraction: FF,
-               rotation: {
- ... (24 more removed lines; see GitHub link above)
+         width: Math.max(1, Math.round(Qb * Yb)),
+         height: Math.max(1, Math.round(Lb.height * Yb))
+       }
+     }
+ 
+     function Jb(bb) {
+       const Lb = gb(bb);
+       if (null === Lb) return null;
+       const {
+         canvas: Qb,
+         x: Yb,
+         width: Vb
+       } = bb, Sb = document.createElement("canvas");
+       Sb.width = Lb.width, Sb.height = Lb.height;
+       const rb = Sb.getContext("2d", {
+         willReadFrequently: !0
+ ... (17 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L146-L153` → after: `L362-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L362-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/248.js#L362-L368) · [Before (L146-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/248.js#L146-L153)

```diff
-   36538: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => sF.d,
-       g: () => AF,
-       j: () => oF
-     });
-     var KF = IF(1826),
-       sF = IF(36544);
+   36889: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Hb,
+       f: () => mb
+     });
+     var Yb = Qb(1933),
+       Vb = Qb(36893);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L158-L159` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/248.js#L373-L374) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/248.js#L158-L159)

```diff
-         ...sF.d.store,
-         yaw: sF.d.store.yaw + (null !== (cF = KF.c[FF].previewYaw) && void 0 !== cF ? cF : 0)
+         ...Vb.c.store,
+         yaw: Vb.c.store.yaw + (null !== (Lb = Yb.d[bb].previewYaw) && void 0 !== Lb ? Lb : 0)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L192-L193` → after: `L407-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L407-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/248.js#L407-L413) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/248.js#L192-L193)

```diff
-         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(FF).then((FF => FF.ready)), uF(FF, (FF => {
-           this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(...this.size))
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(bb).then((bb => bb.ready)), Sb(bb, (bb => {
+           if (this.closed) bb.close();
+           else {
+             this.opened = bb, null !== this.size && bb.resize(...this.size);
+             for (const [Lb, Qb] of this.cosmetics) bb.setCosmetic(Lb, Qb);
+             null !== this.armour && bb.setArmour(this.armour), this.still && bb.setStill(!0), this.parked && bb.setParked(!0)
+           }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L205` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/248.js#L425) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/248.js#L205)

```diff
-         null === (IF = this.opened) || void 0 === IF || IF.setCosmetic(FF, cF)
+         this.cosmetics.set(bb, Lb), null === (Qb = this.opened) || void 0 === Qb || Qb.setCosmetic(bb, Lb)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L273-L279` → after: `L505-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L505-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/248.js#L505-L510) · [Before (L273-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/248.js#L273-L279)

```diff
-   36535: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => KF.e,
-       f: () => KF.g,
-       i: () => KF.j
-     });
-     var KF = IF(36538);
+   36881: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Yb.e,
+       e: () => Yb.f
+     });
+     var Yb = Qb(36889);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L292` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/248.js#L523) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/248.js#L292)

```diff
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new sF((() => Promise.all([IF.e(92), IF.e(291), IF.e(290), IF.e(315), IF.e(123), IF.e(316), IF.e(96), IF.e(93), IF.e(97), IF.e(313), IF.e(94), IF.e(95), IF.e(323), IF.e(317), IF.e(322), IF.e(320), IF.e(312), I … [truncated]
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Vb((() => Promise.all([Qb.e(93), Qb.e(126), Qb.e(298), Qb.e(297), Qb.e(322), Qb.e(323), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(320), Qb.e(95), Qb.e(96), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Q … [truncated]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L307` → after: `L538-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L538-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/248.js#L538-L698) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/248.js#L307)

```diff
-     KF.j.setDefaultHost((() => new AF))
+     Yb.f.setDefaultHost((() => new Hb))
+   },
+   39147: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => ab,
+       d: () => Fb,
+       e: () => Tb,
+       h: () => Xb,
+       j: () => wb,
+       n: () => lb,
+       p: () => kb,
+       q: () => ib,
+       s: () => Gb
+     });
+     const Yb = 30,
+       Vb = 4;
+ ... (145 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/249.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/249.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L4` → after: `L4-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L4-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/249.js#L4-L306) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/249.js#L4)

```diff
-   39329: (FF, cF, IF) => {
+   56767: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Hb
+     });
+     var Yb = Qb(73),
+       Vb = Qb(4805);
+ 
+     function Hb(bb, Lb, Qb) {
+       const Hb = (0, Yb.useRef)(null),
+         {
+           width: Sb,
+           height: rb
+         } = (0, Vb.c)(bb);
+       (0, Yb.useEffect)((() => {
+         const Qb = Lb(bb.current);
+         return Hb.current = Qb, () => {
+ ... (287 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L6-L12` → after: `L308-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L308-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/249.js#L308-L316) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/249.js#L6-L12)

```diff
-       default: () => Ic
-     });
-     var KF = IF(83);
-     const sF = "newPlayerDeal",
-       AF = 36e5,
-       uF = [4, 12, 20, 20, 30];
-     const iF = 12 * AF;
+       FrontlineMvpLineup: () => Fb
+     });
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(36881),
+       rb = Qb(56758),
+       fb = Qb(56767),
+       mb = Qb(1569);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L15-L28` → after: `L319-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L319-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/249.js#L319-L324) · [Before (L15-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/249.js#L15-L28)

```diff
-       return FF - iF
-     }
- 
-     function oF(FF, cF, IF) {
-       const KF = bF(IF);
-       return cF >= KF && cF < IF && (null === FF.lastShownAt || FF.lastShownAt < KF)
-     }
- 
-     function rF(FF, cF) {
-       const {
-         arrival: IF,
-         now: KF,
-         endsAt: sF,
-         playedOnDevice: iF
+       return Sb.e.openMobLineup(bb)
+     }
+     const Fb = (0, Yb.memo)((function(bb) {
+       let {
+         players: Lb,
+         className: Qb
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L30-L112` → after: `L326-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L326-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/249.js#L326-L337) · [Before (L30-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/249.js#L30-L112)

```diff
-       return !(KF >= sF || !iF) && (!(!oF(FF, KF, sF) && 0 !== FF.shownCount && null !== FF.lastShownAt) || "open" === IF && KF - FF.lastShownAt >= (bF = FF.shownCount, uF[Math.min(Math.max(bF, 1), uF.length) - 1] * AF));
-       var bF
-     }
-     var GF = IF(440),
-       kF = IF(1745),
-       QF = IF(26),
-       YF = IF(2387),
-       zF = IF(4724),
-       BF = IF(4252),
-       JF = IF(2329),
-       SF = IF(1400),
-       VF = IF(1322);
-     var tF = IF(1590),
-       RF = IF(49),
-       pF = IF(1048),
-       fF = IF(3930),
- ... (67 more removed lines; see GitHub link above)
+       const Vb = (0, Yb.useRef)(null),
+         Sb = (0, Yb.useMemo)((() => Lb.map((bb => {
+           let {
+             cosmetics: Lb,
+             size: Qb,
+             heldGun: Yb
+           } = bb;
+           return {
+             cosmetics: Lb,
+             size: Qb,
+             TE: Yb.name,
+             animation: Yb.aimed ? rb.c : rb.e
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L114-L126` → after: `L339-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L339-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/249.js#L339-L363) · [Before (L114-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/249.js#L114-L126)

```diff
-         }), (0, lF.jsx)(TF.e, {
-           notice: bF,
-           className: "SmallTextBold NewPlayerDealNotice"
-         }), (0, lF.jsx)(PF.h, {
-           className: "NewPlayerDealNoThanks",
-           padDestructive: !0,
-           onClick: () => {
-             QF((() => {
-               IF(!0)
-             }))
-           },
-           children: AF("newPlayerDeal:noThanks")
-         })]
+         }))), [Lb]),
+         Fb = function(bb) {
+           const [Lb, Qb] = (0, Yb.useState)([]);
+           return (0, Yb.useEffect)((() => {
+             Qb(bb.map((() => !1)));
+             const Lb = bb.map(((bb, Lb) => {
+               let {
+                 showAfterMs: Yb
+               } = bb;
+               return window.setTimeout((() => {
+                 Qb((bb => bb.map(((bb, Qb) => bb || Qb === Lb))))
+               }), Yb)
+             }));
+             return () => {
+               for (const bb of Lb) window.clearTimeout(bb)
+             }
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L128-L659` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/249.js#L365-L366) · [Before (L128-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/249.js#L128-L659)

```diff
-     }
- 
-     function OF(FF) {
-       let {
-         arm: cF,
-         children: IF
-       } = FF;
-       return (0, KF.useEffect)((() => {
-         (0, xF.B)(!0)
-       }), []), (0, xF.K)(cF, "popup"), IF
-     }
- 
-     function UF(FF) {
-       let cF = null;
-       const IF = {
-         current: 1 / 0
- ... (516 more removed lines; see GitHub link above)
+     }))
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/250.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/250.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L4-L8` → after: `L4-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L4-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/250.js#L4-L322) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/250.js#L4-L8)

```diff
-   36578: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => KF
-     });
-     const KF = 10
+   57170: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       MobPreview: () => Fb
+     });
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(56767),
+       rb = Qb(36881),
+       fb = Qb(56758),
+       mb = Qb(1569);
+ 
+     function Ab(bb) {
+       return rb.e.openMob(bb)
+     }
+     const Fb = (0, Yb.memo)((function(bb) {
+ ... (303 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/251.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/251.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L2)

```diff
- export const ids = [250, 251];
+ export const ids = [251];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L4-L6)

```diff
-   39237: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => JF
+   39749: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       GiftOpening: () => SL
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L8-L9)

```diff
-     var KF = IF(83),
-       sF = IF(1294),
+     var Yb = Qb(73),
+       Vb = Qb(1385),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L11-L43` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L11-L27) · [Before (L11-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L11-L43)

```diff
-       uF = IF(39247),
-       iF = IF(39251),
-       bF = IF(39241);
-     const oF = new Map([
-       [bF.ab, () => IF.e(341).then((() => IF(53856))).then((FF => FF.default))]
-     ]);
-     var rF = IF(1625),
-       GF = IF(1490);
-     const kF = new Map;
- 
-     function QF(FF) {
-       var cF;
-       const [IF, sF] = (0, KF.useState)(null);
-       return (0, KF.useEffect)((() => {
-         if (null === FF || kF.has(FF) || ! function(FF) {
-             return oF.has(FF)
- ... (17 more removed lines; see GitHub link above)
+       Sb = Qb(1477),
+       rb = Qb(23),
+       fb = Qb(1852),
+       mb = Qb(36893),
+       Ab = Qb(6106),
+       Fb = Qb(1811),
+       wb = Qb(1729),
+       Xb = Qb(3785),
+       Gb = Qb(4325),
+       Tb = Qb(3772),
+       kb = Qb(1400),
+       ib = Qb(5184),
+       ab = Qb(1569);
+     const lb = {
+       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
+       sweater: "\u2744"
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L47-L48` → after: `L31-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L31-L36) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L47-L48)

```diff
-         src: cF,
-         silhouette: IF
+         wrap: Lb,
+         className: Qb,
+         rootRef: Yb,
+         bodyRef: Vb,
+         lidRef: Sb,
+         seamRef: rb
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L50-L85` → after: `L38-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L38-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L38-L86) · [Before (L50-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L50-L85)

```diff
-       const [sF] = (0, KF.useState)((() => zF++)), [AF, uF] = (0, KF.useState)(!1);
-       if (AF) return null;
-       const iF = `AchievementArtOutline${sF}${IF?"Silhouette":""}`;
-       return (0, GF.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, GF.jsxs)("filter", {
-           id: iF,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, GF.jsx)("feComponentTransfer", {
-             in: IF ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
-             children: (0, GF.jsx)("feFuncA", {
-               type: "table",
-               tableValues: "0 1 1 1"
-             })
- ... (20 more removed lines; see GitHub link above)
+       const fb = lb[Lb];
+       return (0, ab.jsxs)("div", {
+         className: Hb()("GiftBox", `GiftBoxWrap_${Lb}`, Qb),
+         ref: Yb,
+         children: [(0, ab.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, ab.jsxs)("div", {
+           className: "GiftBoxBody",
+           ref: Vb,
+           children: [(0, ab.jsxs)("div", {
+             className: "GiftBoxCube",
+             children: [(0, ab.jsxs)("div", {
+               className: "GiftBoxFace GiftBoxFront",
+               children: [fb && (0, ab.jsx)("span", {
+                 className: "GiftBoxPrint",
+                 children: fb
+ ... (33 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L87-L90` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L88-L90) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L87-L90)

```diff
-           }) : (0, GF.jsx)("feComposite", {
-             in: "art",
-             in2: "outline",
-             operator: "over"
+           }), (0, ab.jsx)("div", {
+             className: "GiftBoxSeam",
+             ref: rb
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L103-L155` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L95-L97) · [Before (L103-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L103-L155)

```diff
-     const JF = (0, KF.memo)((function(FF) {
-       let {
-         scope: cF,
-         id: IF,
-         locked: KF,
-         hidden: sF = !1,
-         lockBadge: bF = !0,
-         className: oF
-       } = FF;
-       const kF = QF(sF ? null : cF),
-         YF = kF && Object.hasOwn(kF, IF) ? kF[IF] : null,
-         zF = sF ? null : function(FF, cF) {
-           var IF, KF;
-           return null !== (IF = null === (KF = uF.e.getDefinition((0, iF.d)(FF, cF))) || void 0 === KF ? void 0 : KF.category) && void 0 !== IF ? IF : null
-         }(cF, IF);
-       return (0, GF.jsxs)("span", {
- ... (37 more removed lines; see GitHub link above)
+     var sb = Qb(5835),
+       xb = Qb(4466),
+       zb = Qb(3612);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L157-L175` → after: `L99-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L99-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L99-L106) · [Before (L157-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L157-L175)

```diff
-     function kF(FF) {
-       let {
-         achievementKey: cF,
-         unlockedAt: IF
-       } = FF;
-       const {
-         t: KF,
-         selectedLanguage: sF
-       } = (0, bF.F)(), iF = (0, AF.l)(cF), kF = uF.e.getDefinition(cF);
-       if (!iF || !kF) return null;
-       const QF = null === IF ? kF.title : `${kF.title}\n${KF("achievements:unlockedOn",{date:(0,rF.c)(sF.code,IF)})}`;
-       return (0, GF.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: QF,
-         children: (0, GF.jsx)(oF.d, {
-           scope: iF.scope,
- ... (3 more removed lines; see GitHub link above)
+     function Pb(bb, Lb) {
+       const [Qb] = Lb.cosmeticPacks;
+       return void 0 !== Qb ? (0, zb.e)(Qb) : Lb.superDays > 0 ? bb("paymentHistory:superRankDays", {
+         count: Lb.superDays
+       }) : Lb.hyperDays > 0 ? bb("paymentHistory:hyperRankDays", {
+         count: Lb.hyperDays
+       }) : bb("paymentHistory:premiumCurrency", {
+         count: Lb.premiumCurrency
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L180-L182` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L111) · [Before (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L180-L182)

```diff
-       let {
-         unlock: cF
-       } = FF;
+       var Lb, Qb;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L185-L194` → after: `L114-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L114-L117) · [Before (L185-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L185-L194)

```diff
-       } = (0, bF.F)();
-       return null !== cF.achKey ? (0, GF.jsx)(kF, {
-         achievementKey: cF.achKey,
-         unlockedAt: cF.achUnlockedAt
-       }) : (0, GF.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: IF("achievements:secretTitle"),
-         children: (0, GF.jsx)(YF, {
-           scope: cF.achScope
-         })
+       } = (0, Sb.F)(), Vb = (0, xb.i)(null !== (Lb = bb.message) && void 0 !== Lb ? Lb : "");
+       return null === Vb ? null : Yb(Vb.key, {
+         name: bb.recipientName,
+         tier: null !== (Qb = bb.tierLabel) && void 0 !== Qb ? Qb : ""
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L200` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L123-L124) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L200)

```diff
-         scope: cF
+         gift: Lb,
+         shown: Qb
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L202-L206` → after: `L126-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L126-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L126-L142) · [Before (L202-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L202-L206)

```diff
-       return (0, GF.jsx)(oF.d, {
-         scope: cF,
-         id: "",
-         locked: !1,
-         hidden: !0
+       const {
+         t: Yb
+       } = (0, Sb.F)(), Vb = gb(Lb);
+       return (0, ab.jsxs)("div", {
+         className: Hb()("GiftOpeningCard", {
+           GiftOpeningCardShown: Qb
+         }),
+         children: [(0, ab.jsx)("div", {
+           className: "GiftOpeningItem SmallTextBold",
+           children: Pb(Yb, Lb.items)
+         }), null !== Vb && (0, ab.jsx)("div", {
+           className: "GiftOpeningCardMessage SmallTextLight",
+           children: Vb
+         }), (0, ab.jsx)("div", {
+           className: "GiftOpeningFrom SmallTextLight",
+           children: Lb.senderName
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L216-L218` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L148) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L216-L218)

```diff
-         showcase: cF,
-         compact: IF = !1,
-         showsEmptySlots: KF = !1
+         gift: Lb
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L221-L242` → after: `L151-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L151-L153) · [Before (L221-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L221-L242)

```diff
-       return (0, GF.jsx)("div", {
-         className: sF()("AchievementShowcaseBanner", {
-           Compact: IF
-         }),
-         children: Array.from({
-           length: KF ? iF.g : AF.length
-         }, ((FF, cF) => {
-           const KF = cF < AF.length ? AF[cF] : null,
-             iF = null === KF ? null : uF.e.getDefinition(KF);
-           return (0, GF.jsxs)("div", {
-             className: sF()("AchievementShowcaseSlot", {
-               Empty: null === iF
-             }),
-             children: [null !== KF && (0, GF.jsx)(kF, {
-               achievementKey: KF,
-               unlockedAt: null
- ... (6 more removed lines; see GitHub link above)
+       return null === Qb ? null : (0, ab.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${Qb}"`
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L263-L274` → after: `L159-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L159-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L159-L163) · [Before (L263-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L263-L274)

```diff
-         player: cF
-       } = FF;
-       const IF = (0, bF.k)((0, bF.e)(cF));
-       return "loaded" === IF.status && null !== IF.response.achView && (0, oF.p)(IF.response.achView, !1) ? (0, rF.jsx)(kF, {
-         view: IF.response.achView
-       }) : null
-     }
- 
-     function kF(FF) {
-       var cF;
-       let {
-         view: IF
+         gift: Lb,
+         preview: Qb,
+         analyticsValue: Yb,
+         onReplay: Vb,
+         onClose: Hb
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L277-L281` → after: `L166-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L166-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L166-L169) · [Before (L277-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L277-L281)

```diff
-         t: bF,
-         selectedLanguage: oF
-       } = (0, sF.F)();
-       if (!KF.e && 0 === IF.achShowcase.length) return null;
-       const GF = (0, KF.l)(null !== (cF = IF.achXp) && void 0 !== cF ? cF : 0);
+         t: mb
+       } = (0, Sb.F)(), {
+         gameState: Ab
+       } = (0, rb.m)(["gameState"]), Xb = !Qb && Lb.items.cosmeticPacks.length > 0 && !(0, rb.e)(Ab);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L283-L289` → after: `L171-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L171-L175) · [Before (L283-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L283-L289)

```diff
-         className: "ProfileCardAchievements",
-         children: [KF.e && (0, rF.jsxs)("span", {
-           className: "ProfileCardAchievementsLevel SmallTextBold",
-           title: (0, iF.J)(bF, oF.code, GF),
-           style: {
-             color: (0, KF.h)(GF.level)
-           },
+         className: "GiftOpeningButtons",
+         children: [Qb && (0, ab.jsxs)(Fb.e, {
+           className: "GiftOpeningButton",
+           touchPressOn: "pointerup",
+           onClick: Vb,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L291-L297` → after: `L177-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L177-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L177-L195) · [Before (L291-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L291-L297)

```diff
-             name: "trophy"
-           }), bF("achievements:accountLevel", {
-             level: GF.level.toLocaleString(oF.code)
-           })]
-         }), (0, rF.jsx)(uF.d, {
-           showcase: IF.achShowcase,
-           compact: !0
+             name: "rotate-right"
+           }), " ", mb("giftOpening:replay")]
+         }), Xb && (0, ab.jsx)(Fb.e, {
+           className: "GiftOpeningButton",
+           padDefaultFocus: !0,
+           touchPressOn: "pointerup",
+           onClick: () => {
+             (0, fb.reportAnalyticsClick)({
+               id: "gift.open_customise",
+               value: Yb
+             }), (0, zb.k)(), Hb()
+           },
+           children: mb("general:customize")
+         }), (0, ab.jsx)(Fb.e, {
+           className: "GiftOpeningButton",
+           padDefaultFocus: !Xb,
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L301-L323` → after: `L199-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L199-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L199-L215) · [Before (L301-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L301-L323)

```diff
-   },
-   39262: (FF, cF, IF) => {
-     IF.d(cF, {
-       B: () => QF,
-       D: () => iF,
-       F: () => rF,
-       G: () => GF,
-       H: () => oF,
-       J: () => pF,
-       c: () => SF,
-       d: () => VF,
-       g: () => zF,
-       j: () => kF,
-       l: () => RF,
-       o: () => BF,
-       s: () => JF,
- ... (7 more removed lines; see GitHub link above)
+     var pb = Qb(39758);
+     const Mb = {
+         1: "harp_pling",
+         2: "exp_levelup",
+         3: "trumpetFlare"
+       },
+       ob = {
+         wobble: "chestClose",
+         pop: "chestOpen",
+         sparkle: "exp_collect"
+       },
+       jb = {
+         wobble: .55,
+         pop: .8,
+         sparkle: .4,
+         sting: .7
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L326-L379` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L218) · [Before (L326-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L326-L379)

```diff
-       return FF(`achievements:set_${cF}`)
-     }
- 
-     function iF(FF, cF, IF, KF) {
-       const iF = KF.filter((FF => {
-         var cF;
-         return (null === (cF = (0, sF.l)(FF)) || void 0 === cF ? void 0 : cF.scope) === IF
-       })).length;
-       if (IF === AF.ab) return 1 === iF ? FF("achievements:toastBackfillAccountOne") : FF("achievements:toastBackfillAccountMany", {
-         count: iF.toLocaleString(cF)
-       });
-       const bF = uF(FF, IF);
-       return 1 === iF ? FF("achievements:toastBackfillOne", {
-         game: bF
-       }) : FF("achievements:toastBackfillMany", {
-         count: iF.toLocaleString(cF),
- ... (38 more removed lines; see GitHub link above)
+       return "sting" === bb ? Mb[Lb] : ob[bb]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L383` → after: `L222-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L222-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L222-L227) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L383)

```diff
-       return FF(`achievements:difficulty_${cF}`)
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         pb.b.play(Ib(bb, Lb), jb[bb]).rate(Math.pow(2, 2 * Qb / 12))
+       } catch (Yb) {
+         console.warn("[gift-opening] a sound failed to play", Yb)
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L385-L387` → after: `L229-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L229-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L229-L549) · [Before (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L385-L387)

```diff
- 
-     function QF(FF, cF) {
-       return cF.hidden ? FF("achievements:secretTitle") : cF.definition.title
+     const Ob = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class Bb {
+       constructor(bb, Lb) {
+         this.parts = bb, this.options = Lb, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
+       }
+       setPhase(bb) {
+         this.phase = bb, this.options.onPhase(bb)
+       }
+       at(bb, Lb) {
+         this.timers.push(setTimeout(Lb, bb))
+       }
+       animate(bb, Lb, Qb) {
+         this.animations.push(bb.animate(Lb, {
+           fill: "forwards",
+           ...Qb
+         }))
+ ... (305 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L390-L393` → after: `L598-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L598-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L598-L603) · [Before (L390-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L390-L393)

```diff
-     function YF(FF, cF) {
-       return FF("achievements:tier", {
-         tier: `${cF.index}/${cF.count}`
-       })
+     function qb(bb) {
+       const Lb = Cb[bb];
+       return {
+         ...Lb,
+         burstAt: Lb.chargeMs + Lb.hitStopMs
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L396-L399` → after: `L611-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L611-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L611-L618) · [Before (L396-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L396-L399)

```diff
-     function zF(FF, cF) {
-       return cF.hidden ? cF.definition.hint ? FF("achievements:secretHint", {
-         hint: cF.definition.hint
-       }) : "" : cF.definition.description
+     function cb(bb, Lb, Qb) {
+       const Yb = document.createElement("canvas"),
+         Vb = Math.ceil(bb * Lb);
+       Yb.width = Vb, Yb.height = Vb;
+       const Hb = Yb.getContext("2d");
+       return Hb && Qb(Hb, Vb), {
+         image: Yb
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L403` → after: `L622-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L622-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L622-L624) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L403)

```diff
-       return null !== cF.unlockedAt || cF.hidden || null === cF.progressLimit ? null : FF(`achievements:progressLimit_${cF.progressLimit}`)
+       return cb(16, Lb, ((Lb, Qb) => {
+         Lb.fillStyle = bb, Lb.fillRect(.3 * Qb, 0, .4 * Qb, Qb)
+       }))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L407-L417` → after: `L628-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L628-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L628-L630) · [Before (L407-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L407-L417)

```diff
-       const KF = FF(`achievements:rarity_${IF.tier}`);
-       if (IF.percent > 0 && IF.percent < .1) return FF("achievements:rarityUnderTenth", {
-         tier: KF
-       });
-       const sF = IF.percent < 1 ? 1 : 0;
-       return FF("achievements:rarityLine", {
-         tier: KF,
-         percent: (Math.floor(IF.percent * 10 ** sF) / 10 ** sF).toLocaleString(cF, {
-           maximumFractionDigits: sF
-         })
-       })
+       return cb(14, Qb, ((Qb, Yb) => {
+         Qb.fillStyle = Lb, Qb.fillRect(0, 0, Yb, Yb), Qb.fillStyle = bb, Qb.fillRect(0, 0, Yb, .35 * Yb)
+       }))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L421-L425` → after: `L634-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L634-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L634-L643) · [Before (L421-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L421-L425)

```diff
-       return new Date(1e3 * cF).toLocaleDateString(FF, {
-         day: "numeric",
-         month: "short",
-         year: "numeric"
-       })
+       return cb(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Lb, ((Lb, Qb) => {
+         const Yb = Qb / 2;
+         Lb.fillStyle = bb, Lb.beginPath();
+         for (let bb = 0; bb < 10; bb++) {
+           const Qb = bb % 2 === 0 ? Yb : .45 * Yb,
+             Vb = -Math.PI / 2 + bb * Math.PI / 5;
+           Lb.lineTo(Yb + Math.cos(Vb) * Qb, Yb + Math.sin(Vb) * Qb)
+         }
+         Lb.closePath(), Lb.fill()
+       }))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L429-L439` → after: `L647-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L647-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L647-L650) · [Before (L429-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L429-L439)

```diff
-       return new Date(cF).toLocaleDateString(FF, {
-         month: "short",
-         year: "numeric",
-         timeZone: "UTC"
-       })
-     }
- 
-     function tF(FF, cF, IF) {
-       return FF(`achievements:timeLeft_${IF.unit}`, {
-         count: IF.count.toLocaleString(cF)
-       })
+       return cb(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Lb, ((Lb, Qb) => {
+         const Yb = Lb.createRadialGradient(Qb / 2, Qb / 2, 0, Qb / 2, Qb / 2, Qb / 2);
+         Yb.addColorStop(0, "rgba(255,255,255,1)"), Yb.addColorStop(.25, bb), Yb.addColorStop(1, "rgba(0,0,0,0)"), Lb.fillStyle = Yb, Lb.fillRect(0, 0, Qb, Qb)
+       }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L442-L482` → after: `L697-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L697-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L697-L699) · [Before (L442-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L442-L482)

```diff
-     function RF(FF, cF, IF) {
-       return FF("achievements:endsIn", {
-         time: tF(FF, cF, IF)
-       })
-     }
- 
-     function pF(FF, cF, IF) {
-       return FF("achievements:levelProgress", {
-         value: IF.xpIntoLevel.toLocaleString(cF),
-         target: IF.xpForNextLevel.toLocaleString(cF),
-         next: (IF.level + 1).toLocaleString(cF)
-       })
-     }
-   },
-   39227: (FF, cF, IF) => {
-     const KF = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_ … [truncated]
- ... (25 more removed lines; see GitHub link above)
+     function vb(bb) {
+       let [Lb, Qb] = bb;
+       return Lb + Math.random() * (Qb - Lb)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L486-L487` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L703) · [Before (L486-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L486-L487)

```diff
-       var cF, IF, KF;
-       return `${null!==(cF=FF.playerUrlId)&&void 0!==cF?cF:""}|${null!==(IF=FF.playerLowerCaseName)&&void 0!==IF?IF:""}|${null!==(KF=FF.achScope)&&void 0!==KF?KF:""}|${!0===FF.achAll}`
+       return bb[Math.floor(Math.random() * bb.length)]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L489-L497` → after: `L705-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L705-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L705-L744) · [Before (L489-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L489-L497)

```diff
-     const zF = new Set([420, 435]);
- 
-     function BF(FF, cF) {
-       const IF = YF(cF),
-         KF = GF.get(IF);
-       if ((null === KF || void 0 === KF ? void 0 : KF.userContext) === FF) return KF.response;
-       const sF = bF.d.makeSocialApiRequest("/social/get-player-achievements", FF, cF).then((FF => function(FF) {
-         var cF, IF;
-         return null === FF.achView ? FF : {
+     class db {
+       constructor(bb, Lb) {
+         var Qb, Yb, Vb;
+         this.canvas = bb, this.options = Lb, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const Lb = Math.min(bb - this.lastAt, 50);
+           this.lastAt = bb, this.spawnLingering(Lb), this.step(Lb), this.draw();
+           const Qb = bb < this.embersUntil || bb < this.rainUntil;
+           this.frame = this.particles.length > 0 || Qb ? requestAnimationFrame(this.pF) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = bb.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Lb.phone ? 1.5 : 2), this.sprites = (Qb = Lb.wrap, Yb = ub[Lb.tier], Vb = this.scale, {
+           burst: Zb[Qb](Vb),
+           spark: Ub(Yb, Vb),
+           rain: [Db("#ffc83d", Vb, 16), yb("#ffc83d", Vb), yb("#fff1b8", Vb)]
+         }), this.resize()
+       }
+       resize() {
+         const {
+ ... (24 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L499-L500` → after: `L746-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L746-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L746-L785) · [Before (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L499-L500)

```diff
-           achReleasedScopes: null !== (cF = FF.achReleasedScopes) && void 0 !== cF ? cF : [],
-           achOwnAll: null !== (IF = FF.achOwnAll) && void 0 !== IF ? IF : null
+           flutter: Math.random() * Math.PI * 2,
+           ageMs: 0
+         }), this.wake()
+       }
+       charge(bb, Lb, Qb) {
+         for (let Yb = 0; Yb < this.count(18 + 8 * this.options.tier); Yb++) {
+           const Yb = Math.random() * Math.PI * 2,
+             Vb = vb([120, 240]);
+           this.add({
+             sprite: this.sprites.spark,
+             motion: "converge",
+             x: bb,
+             y: Lb,
+             fromX: bb + Math.cos(Yb) * Vb,
+             fromY: Lb + Math.sin(Yb) * Vb,
+             size: vb([.5, 1]),
+ ... (24 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L502-L506` → after: `L787-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L787-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L787-L838) · [Before (L502-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L502-L506)

```diff
-       }(FF)));
-       return GF.set(IF, {
-         userContext: FF,
-         response: sF
-       }), sF.catch((FF => {
+         for (let Hb = 0; Hb < this.count(16 + 8 * this.options.tier); Hb++) {
+           const Qb = Math.random() * Math.PI * 2,
+             Yb = vb([300, 900]);
+           this.add({
+             sprite: this.sprites.spark,
+             x: bb,
+             y: Lb,
+             HZ: Math.cos(Qb) * Yb,
+             bZ: Math.sin(Qb) * Yb,
+             gravity: 200,
+             drag: .05,
+             size: vb([.4, .9]),
+             lifeMs: vb([350, 700]),
+             additive: !0
+           })
+         }
+ ... (36 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L508-L518` → after: `L840-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L840-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L840-L882) · [Before (L508-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L508-L518)

```diff
-         ! function(FF) {
-           FF instanceof uF.d && zF.has(FF.httpCode) || (0, iF.reportClientError)("uncaught", FF, `achievements_${(0,oF.h)(FF)}`)
-         }(FF), (null === (cF = GF.get(IF)) || void 0 === cF ? void 0 : cF.response) === sF && GF.delete(IF)
-       })), sF
-     }
- 
-     function JF(FF) {
-       return FF.urlId ? {
-         playerUrlId: FF.urlId
-       } : {
-         playerLowerCaseName: FF.name.toLowerCase()
+         this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (bb = this.context) || void 0 === bb || bb.clearRect(0, 0, this.canvas.width, this.canvas.height)
+       }
+       stop() {
+         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
+       }
+       wake() {
+         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.pF), this.canvas.style.visibility = "visible")
+       }
+       step(bb) {
+         const Lb = bb / 1e3;
+         let Qb = 0;
+         for (const Yb of this.particles)
+           if (Yb.ageMs += bb, !(Yb.ageMs >= Yb.lifeMs)) {
+             if ("converge" === Yb.motion) {
+               const bb = Yb.ageMs / Yb.lifeMs,
+                 Lb = bb * bb * bb;
+ ... (27 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L524-L535` → after: `L897-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L897-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L897-L957) · [Before (L524-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L524-L535)

```diff
-         userContext: cF,
-         isUserContextUpdating: IF
-       } = (0, rF.e)(), sF = null === FF || void 0 === FF ? void 0 : FF.playerUrlId, AF = null === FF || void 0 === FF ? void 0 : FF.playerLowerCaseName, uF = null === FF || void 0 === FF ? void 0 : FF.achScope, iF = null === FF || void 0 === FF ? void 0 : FF.achAll, bF = FF && YF … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
-         }
-       }), [QF, zF] = (0, KF.useState)(0);
-       return (0, KF.useEffect)((() => {
-         const FF = () => {
-           zF((FF => FF + 1))
+         t: Qb
+       } = (0, Sb.F)(), {
+         userContext: Vb
+       } = (0, kb.e)(), {
+         gift: lb,
+         preview: xb
+       } = Lb, {
+         isTouchScreen: zb
+       } = (0, rb.m)(["isTouchScreen"]), Pb = function(bb) {
+         var Lb;
+         const Qb = hb.g.find((Lb => Lb.id === bb));
+         return null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.id) && void 0 !== Lb ? Lb : "classic"
+       }(lb.wrap), gb = (Mb = lb.gems) >= tb[3] ? 3 : Mb >= tb[2] ? 2 : 1;
+       var Mb;
+       const ob = `${Pb}:t${gb}`,
+         [jb] = (0, Yb.useState)((() => function(bb, Lb) {
+ ... (45 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L537-L538` → after: `L959-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L959-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L959-L964) · [Before (L537-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L537-L538)

```diff
-         return kF.add(FF), () => {
-           kF.delete(FF)
+       (0, ib.e)("paused"), (0, Yb.useEffect)((() => {
+         const bb = setTimeout((() => {
+           nb(!0)
+         }), HL);
+         return () => {
+           clearTimeout(bb)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L541-L547` → after: `L967-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L967-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L967-L1002) · [Before (L541-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L541-L547)

```diff
-         if (null === bF || IF) return;
-         let FF = !0;
-         return GF((FF => FF.key === bF && FF.userContext === cF && "loaded" === FF.state.status ? FF : {
-           key: bF,
-           userContext: cF,
-           state: {
-             status: "loading"
+         const bb = (0, VL.d)(),
+           Qb = SL.canvas.current,
+           Yb = Qb && !bb ? new db(Qb, {
+             wrap: Pb,
+             tier: gb,
+             phone: zb
+           }) : null,
+           Vb = () => {
+             null === Yb || void 0 === Yb || Yb.resize()
+           };
+         window.addEventListener("resize", Vb),
+           function(bb) {
+             for (const Lb of ["wobble", "pop", "sparkle", "sting"]) pb.b.preload(Ib(Lb, bb))
+           }(gb), Ob("arrive");
+         const Hb = new Bb({
+           box: SL.box.current,
+ ... (20 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L549-L568` → after: `L1004-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L1004-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L1004-L1130) · [Before (L549-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L549-L568)

```diff
-         })), BF(cF, {
-           playerUrlId: sF,
-           playerLowerCaseName: AF,
-           achScope: uF,
-           achAll: iF
-         }).then((IF => {
-           FF && GF({
-             key: bF,
-             userContext: cF,
-             state: {
-               status: "loaded",
-               response: IF
-             }
-           })
-         })).catch((IF => {
-           console.error("Failed to load player achievements", IF), FF && GF({
- ... (4 more removed lines; see GitHub link above)
+         });
+         return Rb.current = Hb, Hb.arrive(), () => {
+           window.removeEventListener("resize", Vb), Hb.dispose(), Yb && (! function(bb) {
+             if (bb.frameMs.length < 10) return;
+             const Lb = [...bb.frameMs].sort(((bb, Lb) => bb - Lb)),
+               Qb = {
+                 frames: Lb.length,
+                 medianFps: Math.round(1e3 / Math.max(Lb[Math.floor(Lb.length / 2)], 1)),
+                 p95FrameMs: Math.round(Lb[Math.floor(.95 * Lb.length)])
+               };
+             window.giftOpeningFrames = Qb, console.info("[gift-opening] frames", Qb)
+           }(Yb), Yb.stop())
+         }
+       }), [Cb]);
+       const rL = () => {
+           (0, sb.e)(Lb)
+ ... (111 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L570-L572` → after: `L1132-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L1132-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L1132-L1171) · [Before (L570-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L570-L572)

```diff
-           })
-         })), () => {
-           FF = !1
+           }), FL && (0, ab.jsxs)(Fb.f, {
+             className: "GiftOpeningSkip",
+             onClick: fL,
+             children: [Qb("giftOpening:skip"), " ", (0, ab.jsx)(wb.b, {
+               name: "arrow-right"
+             })]
+           }), "done" === Eb && (0, ab.jsx)(Kb, {
+             gift: lb,
+             preview: xb,
+             analyticsValue: ob,
+             onReplay: () => {
+               cb(Cb + 1)
+             },
+             onClose: rL
+           })]
+         })
+ ... (24 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L579` → after: `L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L1175) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L579)

```diff
-   39287: (FF, cF, IF) => {
+   39775: (bb, Lb, Qb) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L582` → after: `L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L1178) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L582)

```diff
-       h: () => bF,
+       i: () => mb,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L584-L586` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L1180) · [Before (L584-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L584-L586)

```diff
-       l: () => oF,
-       o: () => uF,
-       p: () => iF
+       m: () => rb
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L588-L590` → after: `L1182-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L1182-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L1182-L1183) · [Before (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L588-L590)

```diff
-     var KF = IF(39247),
-       sF = IF(39241),
-       AF = IF(39251);
+     var Yb = Qb(745),
+       Vb = Qb(2962);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L593` → after: `L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L1186) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L593)

```diff
-       return FF.achRecent.length > 0 || FF.achSets.some((FF => FF.achUnlocked > 0))
+       return bb === (0, Vb.i)().T_ ? (0, Vb.i)().i_ : bb
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L597-L621` → after: `L1190-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L1190-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L1190-L1191) · [Before (L597-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L597-L621)

```diff
-       var IF;
-       return cF || (null !== (IF = FF.achXp) && void 0 !== IF ? IF : 0) > 0 || uF(FF)
-     }
- 
-     function bF(FF) {
-       let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF.e;
-       const IF = [],
-         uF = [];
-       let iF = 0;
-       for (const KF of FF) {
-         const FF = cF.getDefinition(KF);
-         FF && (cF.isClaimableIn(KF, []) ? (IF.push(KF), iF += (0, sF.Z)(FF)) : uF.push((0, AF.l)(KF).scope))
-       }
-       if (0 === IF.length && 0 === uF.length) return null;
-       const bF = new Set(uF);
-       return {
- ... (9 more removed lines; see GitHub link above)
+       const Qb = Hb(Lb);
+       return String(Qb) === String(bb.i_) ? bb.i_ : Qb
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L626` → after: `L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L1195) · [Before (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L626)

```diff
-       return FF > rF + 1 ? rF : FF
+       return !(0, Yb.I)(bb) && Hb(bb) === (0, Vb.i)().i_
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L629-L630` → after: `L1199-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L1199-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L1199-L1200) · [Before (L629-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L629-L630)

```diff
-     function kF(FF) {
-       return FF.achRecent.filter((cF => null === cF.achKey || !FF.achShowcase.includes(cF.achKey)))
+     function mb() {
+       return (0, Vb.i)().physics[fb][1]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L633` → after: `L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L1203) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L633)

```diff
-   36578: (FF, cF, IF) => {
+   39758: (bb, Lb, Qb) => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L637` → after: `L1207-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L1207-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/251.js#L1207-L1459) · [Before (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/251.js#L637)

```diff
-     const KF = 10
+     var Yb = Qb(39763),
+       Vb = Qb(901),
+       Hb = Qb(6887),
+       Sb = Qb(39766),
+       rb = Qb(39772),
+       fb = Qb(39829),
+       mb = Qb(39775),
+       Ab = Qb(453),
+       Fb = Qb.n(Ab),
+       wb = Qb(2962),
+       Xb = Qb(39827),
+       Gb = Qb(30),
+       Tb = Qb(23),
+       kb = Qb(39777),
+       ib = Qb(39785),
+       ab = Qb(39792),
+ ... (237 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/252.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/252.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/252.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/252.js#L2)

```diff
- export const ids = [250, 252];
+ export const ids = [252];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L4` → after: `L4-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L4-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/252.js#L4-L536) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/252.js#L4)

```diff
-   44388: (FF, cF, IF) => {
+   39743: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => QL
+     });
+     var Yb = Qb(73);
+     const Vb = "newPlayerDeal",
+       Hb = 36e5,
+       Sb = [4, 12, 20, 20, 30];
+     const rb = 12 * Hb;
+ 
+     function fb(bb) {
+       return bb - rb
+     }
+ 
+     function mb(bb, Lb, Qb) {
+       const Yb = fb(Qb);
+ ... (517 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L9-L19` → after: `L541-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L541-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/252.js#L541-L583) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/252.js#L9-L19)

```diff
-     IF(44392);
-     var KF = IF(1294),
-       sF = IF.n(KF),
-       AF = IF(1393),
-       uF = IF(39237),
-       iF = IF(44372),
-       bF = IF(39262),
-       oF = IF(44394),
-       rF = IF(1490);
- 
-     function GF() {
+     Qb(36920);
+     var Yb = Qb(4216),
+       Vb = Qb(1852),
+       Hb = Qb(4208),
+       Sb = Qb(4255),
+       rb = Qb(4280),
+       fb = Qb(4237),
+       mb = Qb(1477),
+       Ab = Qb(1694),
+       Fb = Qb(1400),
+       wb = Qb(1811),
+       Xb = Qb(1729),
+       Gb = Qb(3785),
+       Tb = Qb(4155),
+       kb = Qb(4107),
+       ib = Qb(4111),
+ ... (27 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L39-L81` → after: `L588-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L588-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/252.js#L588-L601) · [Before (L39-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/252.js#L39-L81)

```diff
-         className: "AchievementCreatorGames",
-         children: [(0, rF.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === iF.length ? IF("achievements:creatorGamesEmpty") : IF("achievements:creatorGamesNotice")
-         }), iF.map((FF => (0, rF.jsxs)("section", {
-           className: sF()("AchievementCreatorGame", {
-             Current: FF.current
-           }),
-           children: [(0, rF.jsxs)("div", {
-             className: "AchievementCreatorGameHeading",
-             children: [(0, rF.jsx)("span", {
-               className: "AchievementCreatorGameName",
-               children: FF.name
-             }), (0, rF.jsx)(GF, {}), (0, rF.jsx)("span", {
-               className: "AchievementCreatorGameCount",
-               children: null === FF.total ? IF("achievements:creatorUnlockedCount", {
- ... (27 more removed lines; see GitHub link above)
+         className: "NewPlayerDealAdded",
+         children: [(0, lb.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, lb.jsx)(Xb.b, {
+             name: "circle-check"
+           }), (0, lb.jsx)(Gb.d, {
+             amount: Lb
+           }), (0, lb.jsx)("span", {
+             children: Yb("newPlayerDeal:added")
+           })]
+         }), (0, lb.jsx)(wb.m, {
+           className: "NewPlayerDealAddedOk",
+           onClick: Qb,
+           children: Yb("general:ok")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L87-L200` → after: `L607-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L607-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/252.js#L607-L654) · [Before (L87-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/252.js#L87-L200)

```diff
-       let {
-         view: cF
-       } = FF;
-       const {
-         t: IF,
-         selectedLanguage: KF
-       } = (0, AF.F)(), oF = null === cF.unlockedAt;
-       return (0, rF.jsxs)("div", {
-         className: sF()("AchievementRow", {
-           Locked: oF
-         }),
-         children: [(0, rF.jsx)(uF.d, {
-           className: "AchievementRowIcon",
-           scope: cF.scope,
-           id: cF.id,
-           locked: oF
- ... (98 more removed lines; see GitHub link above)
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const {
+         userContext: Qb
+       } = (0, Fb.e)(), Vb = (bb, Qb) => {
+         Lb(), (0, Hb.b)(bb, Qb, {
+           newPlayerDeal: !0
+         })
+       }, {
+         purchaseUnderWay: rb,
+         notice: mb,
+         buy: Ab
+       } = (0, Sb.b)(Vb), wb = (0, fb.usePageBillingEligible)(Qb), Xb = (0, ib.k)(), Gb = null === Xb ? !wb : Xb.guest && !Qb.isLoggedIn();
+       return {
+         purchaseUnderWay: rb,
+         notice: mb,
+         needsLogin: Gb,
+ ... (32 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L492-L592` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/252.js#L659) · [Before (L492-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/252.js#L492-L592)

```diff
-   44412: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => iF,
-       e: () => uF,
-       i: () => AF
-     });
-     const KF = 5e3;
-     let sF = null;
- 
-     function AF(FF) {
-       sF = {
-         key: FF,
-         atMs: performance.now()
-       }
-     }
- 
- ... (85 more removed lines; see GitHub link above)
+   36920: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/253.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/253.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/253.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/253.js#L2)

```diff
- export const ids = [250, 253];
+ export const ids = [253];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L4-L237` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/253.js#L4) · [Before (L4-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/253.js#L4-L237)

```diff
-   53854: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       GameAchievementsPanel: () => CF,
-       default: () => LF
-     });
-     IF(39227);
-     var KF = IF(83),
-       sF = IF(1294),
-       AF = IF.n(sF),
-       uF = IF(1277),
-       iF = IF(39247),
-       bF = IF(44316),
-       oF = IF(1393),
-       rF = IF(44305),
-       GF = IF(1714),
-       kF = IF(1625),
- ... (218 more removed lines; see GitHub link above)
+   36931: (bb, Lb, Qb) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L239` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/253.js#L6) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/253.js#L239)

```diff
-       b: () => KF
+       d: () => Yb
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/254.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/254.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L2)

```diff
- export const ids = [254, 644];
+ export const ids = [253, 254];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L4-L6)

```diff
-   55873: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       CharacterCustomisationUI: () => ic
+   39643: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => kb,
+       c: () => Xb,
+       d: () => Tb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L8-L14` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L10) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L8-L14)

```diff
-     var KF = IF(83),
-       sF = IF(3361),
-       AF = IF(5286),
-       uF = IF(5258),
-       iF = IF(1316),
-       bF = IF(1322),
-       oF = IF(1294),
+     var Yb = Qb(1385),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L16-L135` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L12-L18) · [Before (L16-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L16-L135)

```diff
-       GF = IF(771),
-       kF = IF(718),
-       QF = IF(709),
-       YF = IF(1393),
-       zF = IF(3444),
-       BF = IF(1826),
-       JF = IF(3961),
-       SF = IF(36585),
-       VF = IF(3450),
-       tF = IF(4876),
-       RF = IF(2361),
-       pF = IF(1714),
-       fF = IF(3368),
-       MF = IF(3629),
-       eF = IF(26),
-       DF = IF(4033),
- ... (104 more removed lines; see GitHub link above)
+       Hb = Qb(39660),
+       Sb = Qb(39652),
+       rb = Qb(39673),
+       fb = Qb(1477),
+       mb = Qb(39645),
+       Ab = Qb(39669),
+       Fb = Qb(1569);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L139-L142` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L22-L23) · [Before (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L139-L142)

```diff
-         wornOutfit: cF,
-         onApply: IF,
-         onOverwrite: sF,
-         onDelete: AF
+         achievementKey: Lb,
+         unlockedAt: Qb
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L145-L244` → after: `L26-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L26-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L26-L38) · [Before (L145-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L145-L244)

```diff
-         t: uF
-       } = (0, YF.F)(), {
-         accountId: bF,
-         data: oF
-       } = (0, DF.k)(qF, !1), {
-         userContext: GF
-       } = (0, iF.e)();
- 
-       function kF(FF) {
-         var IF;
-         return (0, SF.c)(null !== (IF = qF.getState().data) && void 0 !== IF ? IF : [], cF, FF) ? (CF.j.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }), !1) : (qF.save(FF, cF), !0)
-       }
-       return (0, KF.useEffect)((() => {
-         qF.ensureLoaded()
- ... (84 more removed lines; see GitHub link above)
+         t: Yb,
+         selectedLanguage: Vb
+       } = (0, fb.F)(), rb = (0, Hb.n)(Lb), wb = Sb.e.getDefinition(Lb);
+       if (!rb || !wb) return null;
+       const Xb = null === Qb ? wb.title : `${wb.title}\n${Yb("achievements:unlockedOn",{date:(0,Ab.d)(Vb.code,Qb)})}`;
+       return (0, Fb.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: Xb,
+         children: (0, Fb.jsx)(mb.c, {
+           scope: rb.scope,
+           id: rb.name,
+           locked: !1
+         })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L250-L255` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L45-L46) · [Before (L250-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L250-L255)

```diff
-         HI: cF,
-         OI: IF,
-         missingRanks: KF,
-         playerRanks: sF,
-         canBuy: AF,
-         closePopup: uF
+         unlock: Qb,
+         onPick: Yb
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L259-L319` → after: `L50-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L50-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L50-L59) · [Before (L259-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L259-L319)

```diff
-       } = (0, YF.F)(), bF = (0, MF.x)(Date.now()), oF = QF.m.find((FF => sF.includes(FF.rank))), rF = iF((void 0 === oF ? bF : (0, MF.r)(oF.id)).nameKey), {
-         title: GF,
-         subtitle: zF,
-         textOpts: BF,
-         soldRankUnlocks: JF
-       } = function(FF, cF, IF, KF) {
-         const sF = FF.find((FF => !(0, QF.g)(QF.m, FF)));
-         if (void 0 === sF) return {
-           title: IF.unlockWithKey,
-           soldRankUnlocks: !0
-         };
-         if ("youtuber" === sF) return {
-           title: "homePage:youtuberCape",
-           subtitle: "homePage:youtuberCapeHow",
-           textOpts: {
-             subtitle: {
- ... (45 more removed lines; see GitHub link above)
+       } = (0, fb.F)(), Hb = null === Qb.achKey ? null : Sb.e.getDefinition(Qb.achKey);
+       if (null !== Qb.achKey && !Hb) return null;
+       const rb = null !== Qb.achKey ? (0, Fb.jsx)(wb, {
+         achievementKey: Qb.achKey,
+         unlockedAt: Qb.achUnlockedAt
+       }) : (0, Fb.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: Vb("achievements:secretTitle"),
+         children: (0, Fb.jsx)(Gb, {
+           scope: Qb.achScope
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L321` → after: `L61-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L61-L68) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L321)

```diff
-       })
+       });
+       return Yb ? (0, Fb.jsx)("button", {
+         type: "button",
+         className: "RecentAchievementButton",
+         "aria-label": null !== (Lb = null === Hb || void 0 === Hb ? void 0 : Hb.title) && void 0 !== Lb ? Lb : Vb("achievements:secretTitle"),
+         onClick: Yb,
+         children: rb
+       }) : rb
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L347` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L73) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L347)

```diff
-         gets: cF
+         scope: Lb
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L349-L370` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L75-L79) · [Before (L349-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L349-L370)

```diff
-       const {
-         t: IF
-       } = (0, YF.F)();
-       return (0, jF.jsx)("div", {
-         className: "CharCustomisationGetTriedOn",
-         children: cF.map((FF => {
-           let {
-             kind: cF,
-             pack: KF
-           } = FF;
-           return (0, jF.jsxs)(pF.m, {
-             className: "CharCustomisationGetPiece",
-             onClick: () => {
-               (0, XF.g)(KF, "triedOnGet")
-             },
-             children: [(0, jF.jsx)(HF.b, {
- ... (6 more removed lines; see GitHub link above)
+       return (0, Fb.jsx)(mb.c, {
+         scope: Lb,
+         id: "",
+         locked: !1,
+         hidden: !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L376-L406` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L84) · [Before (L376-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L376-L406)

```diff
-       let {
-         pack: cF,
-         ownedPacks: IF,
-         showStoreLink: KF = !1,
-         children: sF
-       } = FF;
-       const {
-         t: AF
-       } = (0, YF.F)(), uF = TF.c[cF].purchasable && !IF.includes(cF) && TF.s.includes(cF), iF = XF.h[cF];
-       return (0, jF.jsxs)("div", {
-         className: rF()("CosmeticPackGroup", {
-           CosmeticPackGroupLocked: uF
-         }),
-         children: [iF && (0, jF.jsx)(iF, {}), (0, jF.jsxs)("div", {
-           className: "CosmeticPackGroupLabel",
-           children: [(0, jF.jsx)("span", {
- ... (15 more removed lines; see GitHub link above)
+       return Sb.e.getKnownKeys(bb)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L411-L522` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L89-L92) · [Before (L411-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L411-L522)

```diff
-         equippedEmoteIds: cF,
-         ownedPacks: IF,
-         canBuy: KF,
-         onUpdateLoadout: sF,
-         onEmoteSelected: AF,
-         onEquipPreviewSkin: uF
-       } = FF;
-       const {
-         t: iF
-       } = (0, YF.F)(), bF = new Set(cF), oF = new Map, kF = Object.keys(zF.d.emote).sort(((FF, cF) => {
-         var IF, KF, sF, AF;
-         return (null !== (IF = null === (KF = (0, zF.j)("emote", FF)) || void 0 === KF ? void 0 : KF.clientIdx) && void 0 !== IF ? IF : 0) - (null !== (sF = null === (AF = (0, zF.j)("emote", cF)) || void 0 === AF ? void 0 : AF.clientIdx) && void 0 !== sF ? sF : 0)
-       })).filter((FF => {
-         const cF = (0, zF.l)("emote", FF),
-           sF = (0, dF.A)("emote", FF, IF);
-         return !(cF.purchasable && !sF && !KF) && (cF.clientSelectable || sF)
- ... (96 more removed lines; see GitHub link above)
+         showcase: Lb,
+         compact: Qb = !1,
+         showsEmptySlots: Yb = !1,
+         onPick: Hb
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L524-L774` → after: `L94-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L94-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L94-L116) · [Before (L524-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L524-L774)

```diff
-       const VF = "characters" === oF ? "skin" : oF,
-         {
-           t: fF
-         } = (0, YF.F)(),
-         {
-           userContext: DF,
-           isUserContextUpdating: LF
-         } = (0, iF.e)(),
-         CF = (0, sF.e)(),
-         {
-           gameState: xF
-         } = (0, eF.n)(["gameState"]),
-         [aF, XF] = (0, KF.useState)({}),
-         UF = (0, KF.useRef)(aF);
-       UF.current = aF;
-       const [mF, nF] = (0, KF.useState)({}), [EF, cc] = (0, KF.useState)(null), {
- ... (235 more removed lines; see GitHub link above)
+       const fb = Tb(Lb);
+       return (0, Fb.jsx)("div", {
+         className: Vb()("AchievementShowcaseBanner", {
+           Compact: Qb
+         }),
+         children: Array.from({
+           length: Yb ? rb.f : fb.length
+         }, ((bb, Lb) => {
+           const Yb = Lb < fb.length ? fb[Lb] : null,
+             rb = null === Yb ? null : Sb.e.getDefinition(Yb),
+             mb = (0, Fb.jsxs)(Fb.Fragment, {
+               children: [null !== Yb && (0, Fb.jsx)(wb, {
+                 achievementKey: Yb,
+                 unlockedAt: null
+               }), !Qb && rb && (0, Fb.jsx)("span", {
+                 className: "AchievementShowcaseSlotTitle",
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L776` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L118) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L776)

```diff
-               gF()
+               Hb(Yb)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L778-L994` → after: `L120-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L120-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L120-L127) · [Before (L778-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L778-L994)

```diff
-             children: fF("general:getItNow")
-           })]
-         }), (0, jF.jsxs)("div", {
-           className: "CharCustomisationBodyInner",
-           children: ["characters" === oF && (0, jF.jsxs)("div", {
-             className: "CharCustomisPartSelectorWrapper",
-             children: [!1, (0, jF.jsx)(NF, {
-               wornOutfit: (0, SF.n)(bc.current),
-               onApply: FF => {
-                 Jc(FF, {
-                   undoable: !0
-                 })
-               },
-               onOverwrite: (FF, cF) => {
-                 cc({
-                   kind: "slot",
- ... (201 more removed lines; see GitHub link above)
+             children: mb
+           }, Yb) : (0, Fb.jsx)("div", {
+             className: Vb()("AchievementShowcaseSlot", {
+               Empty: null === rb
+             }),
+             children: mb
+           }, null !== Yb && void 0 !== Yb ? Yb : `empty${Lb}`)
+         }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L1237-L1242` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L131-L134) · [Before (L1237-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L1237-L1242)

```diff
-   36591: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => kF,
-       g: () => oF,
-       j: () => rF,
-       m: () => GF
+   39631: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       ProfileCardAchievements: () => wb,
+       default: () => Fb
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L1244-L1267` → after: `L136-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L136-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L136-L144) · [Before (L1244-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L1244-L1267)

```diff
-     var KF = IF(3950),
-       sF = IF(3957),
-       AF = IF(1600),
-       uF = IF(1393),
-       iF = IF(1316),
-       bF = IF(1490);
- 
-     function oF(FF, cF) {
-       return null === FF ? null : {
-         collected: new Set(FF.collected),
-         ownedPacks: cF
-       }
-     }
- 
-     function rF(FF, cF, IF) {
-       return null !== FF && !(0, KF.e)(sF.b, cF, IF, FF.collected, FF.ownedPacks)
- ... (8 more removed lines; see GitHub link above)
+     Qb(39640);
+     var Yb = Qb(39705),
+       Vb = Qb(1477),
+       Hb = Qb(1729),
+       Sb = Qb(39643),
+       rb = Qb(39669),
+       fb = Qb(39688),
+       mb = Qb(39696),
+       Ab = Qb(1569);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L1271-L1272` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L148) · [Before (L1271-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L1271-L1272)

```diff
-         locked: cF,
-         children: IF
+         player: Lb
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L1274-L1276` → after: `L150-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L150-L153) · [Before (L1274-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L1274-L1276)

```diff
-       return cF ? (0, bF.jsx)(QF, {
-         children: IF
-       }) : IF
+       const Qb = (0, fb.h)((0, fb.c)(Lb));
+       return "loaded" === Qb.status && null !== Qb.response.achView && (0, mb.q)(Qb.response.achView, !1) ? (0, Ab.jsx)(wb, {
+         view: Qb.response.achView
+       }) : null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L1282` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L159) · [Before (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L1282)

```diff
-         children: IF
+         view: Qb
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L1285-L1293` → after: `L162-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L162-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L162-L183) · [Before (L1285-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L1285-L1293)

```diff
-         t: KF
-       } = (0, uF.F)(), {
-         userContext: sF
-       } = (0, iF.e)(), oF = null !== (cF = sF.dailyDrop) && void 0 !== cF && cF.hidden ? KF("dailyDrop:lockedFromHidden") : KF("dailyDrop:lockedFrom");
-       return (0, bF.jsx)(AF.h, {
-         tooltipInner: (0, bF.jsx)(bF.Fragment, {
-           children: oF
-         }),
-         children: IF
+         t: fb,
+         selectedLanguage: mb
+       } = (0, Vb.F)();
+       if (!Yb.b && 0 === Qb.achShowcase.length) return null;
+       const Fb = (0, Yb.g)(null !== (Lb = Qb.achXp) && void 0 !== Lb ? Lb : 0);
+       return (0, Ab.jsxs)("div", {
+         className: "ProfileCardAchievements",
+         children: [Yb.b && (0, Ab.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, rb.N)(fb, mb.code, Fb),
+           style: {
+             color: (0, Yb.d)(Fb.level)
+           },
+           children: [(0, Ab.jsx)(Hb.b, {
+             name: "trophy"
+           }), fb("achievements:accountLevel", {
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L1297-L1345` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L187) · [Before (L1297-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L1297-L1345)

```diff
-   36580: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => uF
-     });
-     var KF = IF(2300),
-       sF = IF(1756);
-     const AF = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
-       }
-       save(FF, cF) {
-         FF !== this.userContext && this.sendHeld(), this.userContext = FF;
-         for (const [KF, sF] of cF) this.pending.set(KF, sF);
-         if (null !== this.timer) return;
-         const IF = this.lastSentAt + 1100 - Date.now();
-         IF <= 0 ? this.send(FF) : (this.timer = setTimeout((() => {
- ... (33 more removed lines; see GitHub link above)
+   39696: (bb, Lb, Qb) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L1347` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L189-L190) · [Before (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L1347)

```diff
-       d: () => kF,
+       c: () => wb,
+       e: () => fb,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L1352-L1354` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L194) · [Before (L1352-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L1352-L1354)

```diff
-       o: () => GF,
-       s: () => zF,
-       t: () => QF
+       q: () => rb
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L1356-L1376` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L196-L198) · [Before (L1356-L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L1356-L1376)

```diff
-     var KF = IF(3440),
-       sF = IF(1821),
-       AF = IF(3444),
-       uF = IF(1826),
-       iF = IF(36585),
-       bF = IF(771);
- 
-     function oF(FF, cF, IF) {
-       return !(0, KF.t)(FF, cF) && !(0, KF.A)(FF, cF, IF)
-     }
- 
-     function rF(FF, cF, IF, KF) {
-       return Object.entries(FF).filter((FF => {
-         let [sF, AF] = FF;
-         return cF[sF] !== AF && !oF(sF, AF, IF) && !KF(sF, AF)
-       }))
- ... (5 more removed lines; see GitHub link above)
+     var Yb = Qb(39652),
+       Vb = Qb(39650),
+       Hb = Qb(39660);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L1379-L1382` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L201) · [Before (L1379-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L1379-L1382)

```diff
-       return Object.entries(FF).filter((FF => {
-         let [cF, IF] = FF;
-         return !(0, KF.t)(cF, IF)
-       }))
+       return bb.achRecent.length > 0 || bb.achSets.some((bb => bb.achUnlocked > 0))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L1386-L1389` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L205-L206) · [Before (L1386-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L1386-L1389)

```diff
-       return GF(FF, cF) && kF(FF).some((FF => {
-         let [IF, sF] = FF;
-         return (0, KF.A)(IF, sF, cF)
-       }))
+       var Qb;
+       return Lb || (null !== (Qb = bb.achXp) && void 0 !== Qb ? Qb : 0) > 0 || Sb(bb)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L1393` → after: `L210-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L210-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L210-L225) · [Before (L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L1393)

```diff
-       return sF.m.find((cF => (0, sF.f)(cF) === FF))
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.e;
+       const Qb = [],
+         Sb = [];
+       let rb = 0;
+       for (const Yb of bb) {
+         const bb = Lb.getDefinition(Yb);
+         bb && (Lb.isClaimableIn(Yb, []) ? (Qb.push(Yb), rb += (0, Vb._)(bb)) : Sb.push((0, Hb.n)(Yb).scope))
+       }
+       if (0 === Qb.length && 0 === Sb.length) return null;
+       const fb = new Set(Sb);
+       return {
+         keys: Qb,
+         xp: rb,
+         inGames: Sb.length,
+         inGameScope: 1 === fb.size ? [...fb][0] : null
+       }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L1396-L1397` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L228-L229) · [Before (L1396-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L1396-L1397)

```diff
-     function zF(FF, cF) {
-       return sF.s.includes(FF) && null === (0, KF.n)(FF, cF)
+     function mb(bb) {
+       return bb.achSets.filter((bb => bb.achScope !== Vb.db && bb.achUnlocked > 0)).sort(((bb, Lb) => Lb.achUnlocked - bb.achUnlocked || Lb.achUnlocked / Lb.achTotal - bb.achUnlocked / bb.achTotal))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L1400-L1404` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L233-L234) · [Before (L1400-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L1400-L1404)

```diff
-     function BF(FF, cF, IF) {
-       var sF;
-       if (!oF(FF, cF, IF)) return null;
-       const uF = (0, AF.j)(FF, cF).cosmeticPack;
-       return zF(uF, IF) ? uF : null !== (sF = (0, KF.f)(FF, cF).find((FF => zF(FF, IF)))) && void 0 !== sF ? sF : null
+     function Fb(bb) {
+       return bb > Ab + 1 ? Ab : bb
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L1407-L1438` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/254.js#L237-L238) · [Before (L1407-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/254.js#L1407-L1438)

```diff
-     function JF(FF, cF, IF) {
-       const AF = function(FF, cF) {
-           for (const [sF, AF] of Object.entries(uF.c)) {
-             var IF;
-             if (!(0, iF.f)(AF.cosmetics, FF) || !GF(AF.cosmetics, cF)) continue;
-             const uF = null !== (IF = YF(sF)) && void 0 !== IF ? IF : AF.cosmeticPack;
-             if (Object.entries(AF.cosmetics).every((FF => {
-                 let [IF, sF] = FF;
-                 return !oF(IF, sF, cF) || (0, KF.c)(uF, IF, sF)
-               })) && zF(uF, cF)) return uF
-           }
-           return null
-         }(cF, IF),
-         rF = null === AF ? [] : [{
-           kind: "characters",
-           pack: AF
- ... (16 more removed lines; see GitHub link above)
+     function wb(bb) {
+       return bb.achRecent.filter((Lb => null === Lb.achKey || !bb.achShowcase.includes(Lb.achKey)))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/255.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/255.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/255.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/255.js#L2)

```diff
- export const ids = [255];
+ export const ids = [253, 255];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L4` → after: `L4-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L4-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/255.js#L4-L712) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/255.js#L4)

```diff
-   36639: (FF, cF, IF) => {
+   45116: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Xb,
+       g: () => Fb
+     });
+     Qb(45118);
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(1477),
+       Sb = Qb(39645),
+       rb = Qb(45109),
+       fb = Qb(39669),
+       mb = Qb(45126),
+       Ab = Qb(1569);
+ 
+     function Fb() {
+ ... (693 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L8-L13` → after: `L807-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L807-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/255.js#L807-L990) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/255.js#L8-L13)

```diff
-       g: () => sF
-     });
-     let KF = "/";
- 
-     function sF(FF) {
-       KF = FF
+       g: () => fb,
+       j: () => ib,
+       n: () => Gb,
+       p: () => zb,
+       q: () => ab,
+       s: () => lb,
+       u: () => Sb,
+       w: () => kb,
+       y: () => xb
+     });
+     var Yb = Qb(1948),
+       Vb = Qb(39650),
+       Hb = Qb(39660);
+ 
+     function Sb(bb, Lb) {
+       return bb(`achievements:set_${Lb}`)
+ ... (168 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L17-L41` → after: `L994-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L994-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/255.js#L994-L998) · [Before (L17-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/255.js#L17-L41)

```diff
-       return KF
-     }
-     let uF = !1;
-     async function iF(FF, cF) {
-       if (!uF) {
-         uF = !0;
-         try {
-           const [{
-             reloadBloxd: KF
-           }, {
-             NotificationProvider: sF
-           }] = await Promise.all([Promise.resolve().then((() => IF(2029))), Promise.resolve().then((() => IF(1590)))]);
-           if (!FF || !0 === await sF.showPromptPopup({
-               title: "Unsaved changes",
-               subtitle: "Exit and lose your unsaved changes?",
-               confirmText: "Exit",
- ... (9 more removed lines; see GitHub link above)
+       return Vb && performance.now() - Vb.atMs < Yb ? Vb.key : null
+     }
+ 
+     function rb() {
+       Vb = null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L44-L118` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/255.js#L1001) · [Before (L44-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/255.js#L44-L118)

```diff
-   44192: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => rF,
-       i: () => uF,
-       k: () => bF,
-       l: () => AF,
-       o: () => iF,
-       s: () => oF
-     });
-     let KF = null,
-       sF = null;
- 
-     function AF(FF, cF) {
-       return KF = FF, sF = null, iF(cF), () => {
-         KF === FF && (KF = null, sF = null)
-       }
- ... (59 more removed lines; see GitHub link above)
+   45126: (bb, Lb, Qb) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L121-L130` → after: `L1004-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L1004-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/255.js#L1004-L1013) · [Before (L121-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/255.js#L121-L130)

```diff
-       h: () => bF,
-       i: () => iF,
-       j: () => oF
-     });
-     var KF = IF(2313);
-     let sF = null,
-       AF = 0;
-     const uF = new Set;
- 
-     function iF() {
+       g: () => Hb
+     });
+     var Yb = Qb(39660);
+ 
+     function Vb(bb, Lb) {
+       let Qb = 0;
+       for (const Hb in bb.unlocks) {
+         var Vb;
+         (null === (Vb = (0, Yb.n)(Hb)) || void 0 === Vb ? void 0 : Vb.scope) === Lb && Qb++
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L134` → after: `L1017-L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L1017-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/255.js#L1017-L1058) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/255.js#L134)

```diff
-     function bF() {
+     function Hb(bb) {
+       const {
+         creatorSet: Lb
+       } = bb, Qb = [];
+       if (Lb) {
+         const {
+           scope: Hb,
+           name: Sb
+         } = Lb.game, rb = Lb.achievements.map((Lb => {
+           const Qb = (0, Yb.g)(Hb, Lb.id),
+             Vb = Object.hasOwn(bb.unlocks, Qb) ? bb.unlocks[Qb] : null,
+             Sb = Object.hasOwn(bb.counters, Qb) ? bb.counters[Qb] : 0;
+           return {
+             key: Qb,
+             scope: Hb,
+             id: Lb.id,
+ ... (26 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L138-L144` → after: `L1062-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L1062-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/255.js#L1062-L1069) · [Before (L138-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/255.js#L138-L144)

```diff
-     function oF(FF) {
-       sF = FF, AF++, (0, KF.b)();
-       for (const cF of uF) cF()
-     }
- 
-     function rF(FF) {
-       uF.add(FF)
+     function Sb(bb, Lb) {
+       const Qb = (0, Yb.n)(Lb);
+       if (!Qb || !(0, Yb.j)(Qb.scope)) return null;
+       const [Vb] = Hb(bb), Sb = null !== Vb && void 0 !== Vb && Vb.current && Vb.scope === Qb.scope ? Vb.achievements.find((bb => bb.key === Lb)) : void 0;
+       return Sb ? {
+         ...Sb,
+         gameName: Vb.name
+       } : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L147` → after: `L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/255.js#L1072) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/255.js#L147)

```diff
-   44237: (FF, cF, IF) => {
+   36931: (bb, Lb, Qb) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L149-L164` → after: `L1074-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L1074-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/255.js#L1074-L1078) · [Before (L149-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/255.js#L149-L164)

```diff
-       c: () => AF,
-       e: () => sF
-     });
-     let KF = {
-       fire: () => {},
-       close: () => {}
-     };
- 
-     function sF(FF) {
-       KF = FF
-     }
- 
-     function AF() {
-       return KF
-     }
-   }
+       d: () => Yb
+     });
+     const Yb = 10
+   },
+   45118: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/256.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/256.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/256.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/256.js#L2)

```diff
- export const ids = [256];
+ export const ids = [253, 256];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L4` → after: `L4-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L4-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/256.js#L4-L254) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/256.js#L4)

```diff
-   36670: (FF, cF, IF) => {
+   54656: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       GameAchievementsPanel: () => pb,
+       default: () => Kb
+     });
+     Qb(39640);
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(1360),
+       rb = Qb(39652),
+       fb = Qb(45054),
+       mb = Qb(1477),
+       Ab = Qb(45042),
+       Fb = Qb(1811),
+       wb = Qb(1729),
+ ... (235 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L6-L7` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/256.js#L256) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/256.js#L6-L7)

```diff
-       d: () => sF,
-       e: () => AF
+       d: () => Yb
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L9-L458` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/256.js#L258) · [Before (L9-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/256.js#L9-L458)

```diff
-     var KF = IF(5051);
- 
-     function sF() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const FF = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const cF = new BroadcastChannel(KF.i);
-         cF.postMessage({
-           stored: FF
-         }), cF.close()
-       } catch {
-         return null
-       }
-       return FF
-     }
- 
- ... (434 more removed lines; see GitHub link above)
+     const Yb = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/257.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/257.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775)

#### 1. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/257.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/257.js#L2)

```diff
- export const ids = [257];
+ export const ids = [257, 652];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/257.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/257.js#L4)

```diff
-   36675: (FF, cF, IF) => {
+   56722: (bb, Lb, Qb) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/257.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/257.js#L6-L9)

```diff
-       packDisplayName: () => zF,
-       packModelMessage: () => BF,
-       packModelSummary: () => SF,
-       refusedPackModels: () => JF
+       CharacterCustomisationUI: () => mL
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L11-L18` → after: `L8-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L8-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/257.js#L8-L135) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/257.js#L11-L18)

```diff
-     var KF = IF(36680),
-       sF = IF(36687);
-     const AF = "DRACO",
-       uF = 0,
-       iF = 1,
-       bF = 0,
-       oF = 1,
-       rF = 32768;
+     var Yb = Qb(73),
+       Vb = Qb(3552),
+       Hb = Qb(5562),
+       Sb = Qb(5532),
+       rb = Qb(1400),
+       fb = Qb(1403),
+       mb = Qb(1385),
+       Ab = Qb.n(mb),
+       Fb = Qb(773),
+       wb = Qb(717),
+       Xb = Qb(705),
+       Gb = Qb(1477),
+       Tb = Qb(2891),
+       kb = Qb(1933),
+       ib = Qb(4084),
+       ab = Qb(4089),
+ ... (112 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L21-L38` → after: `L138-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L138-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/257.js#L138-L268) · [Before (L21-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/257.js#L21-L38)

```diff
-       const cF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
-       let IF = 0;
-       const KF = () => {
-           if (IF >= FF.byteLength) throw new RangeError("past the stream");
-           return FF[IF++]
-         },
-         sF = () => {
-           if (IF + 4 > FF.byteLength) throw new RangeError("past the stream");
-           const KF = cF.getUint32(IF, !0);
-           return IF += 4, KF
-         },
-         GF = () => {
-           let FF = 0;
-           for (let cF = 0; cF < 35; cF += 7) {
-             const IF = KF();
-             if (FF += (127 & IF) * 2 ** cF, 0 === (128 & IF)) return FF
- ... (2 more removed lines; see GitHub link above)
+       let {
+         wornOutfit: Lb,
+         onApply: Qb,
+         onOverwrite: Vb,
+         onDelete: Hb
+       } = bb;
+       const {
+         t: Sb
+       } = (0, Gb.F)(), {
+         accountId: fb,
+         data: mb
+       } = (0, Jb.h)(ob, !1), {
+         userContext: Fb
+       } = (0, rb.e)();
+ 
+       function wb(bb) {
+ ... (115 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L40-L74` → after: `L270-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L270-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/257.js#L270-L281) · [Before (L40-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/257.js#L40-L74)

```diff
-       try {
-         for (let FF = 0; FF < AF.length; FF++)
-           if (KF() !== AF.charCodeAt(FF)) return null;
-         const cF = KF(),
-           kF = KF(),
-           QF = KF(),
-           YF = KF(),
-           zF = KF() | KF() << 8;
-         if (2 !== cF) return null;
-         0 !== (zF & rF) && function(FF, cF, IF) {
-           const KF = () => {
-               cF(IF())
-             },
-             sF = () => {
-               let IF = 1,
-                 sF = !0;
- ... (19 more removed lines; see GitHub link above)
+         if ("youtuber" === Vb) return {
+           title: "homePage:youtuberCape",
+           subtitle: "homePage:youtuberCapeHow",
+           textOpts: {
+             subtitle: {
+               tierRank: Yb
+             }
+           },
+           soldRankUnlocks: !1
+         };
+         const Hb = {
+           rank: wb.i[Vb].chatTag[0].str
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L88-L90` → after: `L284-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L284-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/257.js#L284-L293) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/257.js#L88-L90)

```diff
-           faces: GF(),
-           vertices: JF,
-           minor: kF
+           title: "homePage:creatorCape",
+           subtitle: Lb.some(wb.o) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
+           textOpts: {
+             title: Hb,
+             subtitle: {
+               ...Hb,
+               tierRank: Yb
+             }
+           },
+           soldRankUnlocks: !1
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L92-L94` → after: `L295-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L295-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/257.js#L295-L321) · [Before (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/257.js#L92-L94)

```diff
-       } catch {
-         return null
-       }
+       }(Yb, Vb, fb, Ab), ab = Hb && ib;
+       return (0, Db.jsx)(nb.g, {
+         className: "RankLockedCosmeticPopup",
+         title: Fb,
+         subtitle: Tb,
+         textOpts: kb,
+         confirm: ab ? {
+           text: "general:getItNow",
+           onClick: () => {
+             Sb(), vb()
+           }
+         } : {
+           text: "general:ok",
+           onClick: Sb
+         },
+         cancel: ab ? {
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L97-L118` → after: `L346-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L346-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/257.js#L346-L383) · [Before (L97-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/257.js#L97-L118)

```diff
-     function kF(FF, cF, IF) {
-       var KF, sF;
-       if (null === (KF = null === (sF = FF.extensionsUsed) || void 0 === sF ? void 0 : sF.includes("KHR_draco_mesh_compression")) || void 0 === KF || !KF) return null;
-       for (const zF of null !== (AF = FF.meshes) && void 0 !== AF ? AF : []) {
-         var AF;
-         for (const KF of zF.primitives) {
-           var uF, iF, bF, oF, rF, kF;
-           const sF = null === (uF = KF.extensions) || void 0 === uF ? void 0 : uF.KHR_draco_mesh_compression;
-           if ("object" !== typeof sF || null === sF) continue;
-           const AF = null === (iF = FF.bufferViews) || void 0 === iF ? void 0 : iF[sF.bufferView];
-           if (null === cF || void 0 === AF) return QF;
-           const zF = null !== (bF = AF.byteOffset) && void 0 !== bF ? bF : 0,
-             BF = GF(cF.subarray(zF, zF + AF.byteLength));
-           if (null === BF && !IF) continue;
-           const JF = null !== (oF = FF.accessors) && void 0 !== oF ? oF : [],
-             SF = null === (rF = JF[KF.attributes.POSITION]) || void 0 === rF ? void 0 : rF.count,
- ... (6 more removed lines; see GitHub link above)
+     function YL(bb) {
+       let {
+         gets: Lb
+       } = bb;
+       const {
+         t: Qb
+       } = (0, Gb.F)();
+       return (0, Db.jsx)("div", {
+         className: "CharCustomisationGetTriedOn",
+         children: Lb.map((bb => {
+           let {
+             kind: Lb,
+             pack: Yb
+           } = bb;
+           return (0, Db.jsxs)(xb.m, {
+             className: "CharCustomisationGetPiece",
+ ... (22 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L125` → after: `L388-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L388-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/257.js#L388-L401) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/257.js#L125)

```diff
-       return null !== (cF = FF.name) && void 0 !== cF ? cF : FF.fromFolderName || FF.id
+       let {
+         children: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, Gb.F)(), {
+         userContext: Vb
+       } = (0, rb.e)(), Hb = null !== (Lb = Vb.dailyDrop) && void 0 !== Lb && Lb.hidden ? Yb("dailyDrop:lockedFromHidden") : Yb("dailyDrop:lockedFrom");
+       return (0, Db.jsx)(cb.d, {
+         tooltipInner: (0, Db.jsx)(Db.Fragment, {
+           children: Hb
+         }),
+         children: Qb
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L128-L129` → after: `L404-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L404-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/257.js#L404-L435) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/257.js#L128-L129)

```diff
-     function BF(FF, cF, IF) {
-       return `Texture pack "${FF}": model "${cF}" was not loaded because it ${IF}. The default model is used instead.`
+     function rL(bb) {
+       let {
+         pack: Lb,
+         ownedPacks: Qb,
+         showStoreLink: Yb = !1,
+         children: Vb
+       } = bb;
+       const {
+         t: Hb
+       } = (0, Gb.F)(), Sb = Ib.b[Lb].purchasable && !Qb.includes(Lb) && Ib.u.includes(Lb), rb = Ob.g[Lb];
+       return (0, Db.jsxs)("div", {
+         className: Ab()("CosmeticPackGroup", {
+           CosmeticPackGroupLocked: Sb
+         }),
+         children: [rb && (0, Db.jsx)(rb, {}), (0, Db.jsxs)("div", {
+           className: "CosmeticPackGroupLabel",
+ ... (16 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L132` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/257.js#L438) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/257.js#L132)

```diff
-     function JF(FF, cF, IF) {
+     function fL(bb) {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L134-L146` → after: `L440-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L440-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/257.js#L440-L637) · [Before (L134-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/257.js#L134-L146)

```diff
-         strictDraco: AF = !1
-       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const uF = {};
-       for (const [iF, bF] of Object.entries(cF)) {
-         let cF;
-         if (bF.startsWith("data:")) try {
-           const FF = new Uint8Array((0, sF.p)(bF));
-           if (cF = (0, KF.e)(FF), null === cF) {
-             const {
-               json: IF,
-               bin: KF
-             } = (0, sF.v)(FF);
-             cF = kF(IF, KF, AF)
+         equippedEmoteIds: Lb,
+         ownedPacks: Qb,
+         canBuy: Yb,
+         onUpdateLoadout: Vb,
+         onEmoteSelected: Hb,
+         onEquipPreviewSkin: Sb
+       } = bb;
+       const {
+         t: rb
+       } = (0, Gb.F)(), fb = new Set(Lb), mb = new Map, wb = Object.keys(Tb.e.emote).sort(((bb, Lb) => {
+         var Qb, Yb, Vb, Hb;
+         return (null !== (Qb = null === (Yb = (0, Tb.k)("emote", bb)) || void 0 === Yb ? void 0 : Yb.clientIdx) && void 0 !== Qb ? Qb : 0) - (null !== (Vb = null === (Hb = (0, Tb.k)("emote", Lb)) || void 0 === Hb ? void 0 : Hb.clientIdx) && void 0 !== Vb ? Vb : 0)
+       })).filter((bb => {
+         const Lb = (0, Tb.n)("emote", bb),
+           Vb = (0, Eb.H)("emote", bb, Qb);
+         return !(Lb.purchasable && !Vb && !Yb) && (Lb.clientSelectable || Vb)
+ ... (182 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L148-L151` → after: `L639-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L639-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/257.js#L639-L1075) · [Before (L148-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/257.js#L148-L151)

```diff
-         } catch {
-           cF = "is not a binary glTF 2.0 file"
-         } else cF = "loads data from outside the file";
-         cF && (uF[iF] = cF, IF && console.warn(BF(FF, iF, cF)))
+           of bb) {
+           if (!Qb) return;
+           Lb = !0, FL.current || lL(Yb, Vb, !1), Kb()
+         }
+         Lb && (FL.current = !0)
+       })), (0, Yb.useEffect)((() => {
+         if (!eb) {
+           for (const [bb, Lb] of Object.entries(Jb.getPlayerCosmetics())) lL(bb, Lb, !1);
+           Kb()
+         }
+       }), [eb]), (0, Yb.useEffect)((() => () => {
+         aL()
+       }), []);
+       const xL = Jb.getOwnedCosmeticPacks(),
+         zL = (0, VL.d)(Jb.dailyDrop, xL),
+         PL = (bb, Lb) => (0, VL.e)(zL, bb, Lb),
+ ... (421 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L157-L161` → after: `L1328-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L1328-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/257.js#L1328-L1334) · [Before (L157-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/257.js#L157-L161)

```diff
-       const IF = Object.keys(cF);
-       if (0 === IF.length) return null;
-       if (1 === IF.length) return BF(FF, IF[0], cF[IF[0]]);
-       const KF = IF.map((FF => `"${FF}" ${cF[FF]}`)).join("; ");
-       return `Texture pack "${FF}": ${IF.length} models were not loaded (${KF}). The default models are used instead.`
+       for (const [Qb, Yb] of Lb) bb.setPlayerCosmetics(Qb, Yb);
+       if (null === Yb.gameBridge.latest("connectedGame").websocketUrl) Hb.save(bb, Lb);
+       else
+         for (const [Qb, Vb] of Lb) Yb.gameBridge.send("updateMyCosmetic", {
+           qV: Qb,
+           uV: Vb
+         })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/258.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/258.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44)

#### 1. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4` → after: `L4-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/258.js#L4-L44) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/258.js#L4)

```diff
-   36680: (FF, cF, IF) => {
+   36990: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => rb,
+       g: () => Hb,
+       j: () => Vb
+     });
+     let Yb = "/";
+ 
+     function Vb(bb) {
+       Yb = bb
+     }
+ 
+     function Hb() {
+       return Yb
+     }
+     let Sb = !1;
+ ... (25 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L8` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/258.js#L48-L51) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/258.js#L8)

```diff
-       k: () => xF
+       j: () => fb,
+       n: () => Hb,
+       p: () => rb,
+       q: () => mb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L10-L67` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/258.js#L53-L54) · [Before (L10-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/258.js#L10-L67)

```diff
-     var KF = IF(36687);
-     const sF = {
-         fileBytes: 4194304,
-         vertices: 65535,
-         indices: 196608,
-         accessorElements: 196608,
-         primitives: 64,
-         nodes: 128,
-         meshes: 64,
-         materials: 8,
-         images: 8,
-         imageSide: 1024
-       },
-       AF = {
-         items: 1024,
-         perFile: 1024,
- ... (42 more removed lines; see GitHub link above)
+     let Yb = null,
+       Vb = null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L69-L70` → after: `L56-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L56-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/258.js#L56-L59) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/258.js#L69-L70)

```diff
-     function BF(FF) {
-       return FF.toLocaleString("en-US")
+     function Hb(bb, Lb) {
+       return Yb = bb, Vb = null, rb(Lb), () => {
+         Yb === bb && (Yb = null, Vb = null)
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L73-L90` → after: `L62-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/258.js#L62-L65) · [Before (L73-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/258.js#L73-L90)

```diff
-     function JF(FF, cF, IF) {
-       return FF > cF ? `has ${BF(FF)} ${IF} (the limit is ${BF(cF)})` : null
-     }
- 
-     function SF(FF, cF) {
-       return Number.isInteger(FF) && FF >= 0 && FF < (null !== cF && void 0 !== cF ? cF : 0)
-     }
- 
-     function VF(FF) {
-       return Number.isInteger(FF) && FF >= 0
-     }
- 
-     function tF(FF, cF) {
-       return void 0 !== FF && (!Array.isArray(FF) || FF.length > cF)
-     }
- 
- ... (2 more removed lines; see GitHub link above)
+     function Sb() {
+       return null === Vb ? null : {
+         ...Vb
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L95` → after: `L70-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/258.js#L70-L72) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/258.js#L95)

```diff
-       return `${FF.normalized?"normalized ":""}${null!==(cF=KF.e[FF.componentType])&&void 0!==cF?cF:FF.componentType} ${FF.type}`
+       null !== (Lb = Yb) && void 0 !== Lb && Lb(bb) && (Vb = {
+         ...bb
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L98-L124` → after: `L75-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L75-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/258.js#L75-L81) · [Before (L98-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/258.js#L98-L124)

```diff
-     function fF(FF) {
-       const cF = cF => {
-         var IF;
-         return null !== (IF = FF[cF]) && void 0 !== IF ? IF : -1
-       };
-       return 255 === cF(0) && 216 === cF(1) ? "JPEG" : 82 === cF(0) && 73 === cF(1) && 87 === cF(8) && 69 === cF(9) ? "WebP" : 171 === cF(0) && 75 === cF(1) && 84 === cF(2) && 88 === cF(3) ? "KTX2" : "non-PNG"
-     }
- 
-     function MF(FF) {
-       return FF.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((cF, IF) => FF[IF] === cF)) && 73 === FF[12] && 72 === FF[13] && 68 === FF[14] && 82 === FF[15]
-     }
- 
-     function eF(FF) {
-       return /^[aeiou]/i.test(FF) ? `an ${FF}` : `a ${FF}`
-     }
- 
- ... (11 more removed lines; see GitHub link above)
+     function fb() {
+       return "undefined" === typeof location ? null : function(bb) {
+         const Lb = new URLSearchParams(bb).get("renderDistanceMax");
+         if (null === Lb || !/^\d{1,2}$/.test(Lb)) return null;
+         const Qb = Number(Lb);
+         return Qb >= 1 && Qb <= 64 ? Qb : null
+       }(location.search)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L128-L143` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/258.js#L85-L88) · [Before (L128-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/258.js#L128-L143)

```diff
-       var IF, sF, AF;
-       const uF = KF.n[cF.type],
-         iF = KF.d[cF.componentType];
-       if (!uF || !iF || !Number.isInteger(cF.count) || cF.count < 0) return !1;
-       if (void 0 === cF.bufferView) return !0;
-       const bF = null === (IF = FF.bufferViews) || void 0 === IF ? void 0 : IF[cF.bufferView],
-         oF = null !== (sF = cF.byteOffset) && void 0 !== sF ? sF : 0;
-       if (!bF || !VF(oF) || oF % iF !== 0) return !1;
-       const rF = uF * iF,
-         GF = null !== (AF = bF.byteStride) && void 0 !== AF ? AF : rF;
-       if (GF < rF) return !1;
-       return (0 === cF.count ? 0 : oF + GF * (cF.count - 1) + rF) <= bF.byteLength
-     }
- 
-     function xF(FF) {
-       return FF > sF.fileBytes ? `is ${(FF/uF).toFixed(1)} MiB (the limit is ${sF.fileBytes/uF} MiB)` : null
+       return null === Lb ? bb : {
+         horizontal: Math.min(bb.horizontal, Lb),
+         vertical: bb.vertical
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L147-L379` → after: `L92-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L92-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/258.js#L92-L108) · [Before (L147-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/258.js#L147-L379)

```diff
-       try {
-         return function(FF, cF) {
-           var IF, uF, GF, BF, VF, xF, aF, qF, PF, TF, dF, XF, yF, lF, HF, OF, UF;
-           const hF = Array.isArray(FF.extensionsUsed) && FF.extensionsUsed.includes("KHR_draco_mesh_compression");
-           if (function(FF, cF) {
-               var IF, KF;
-               const {
-                 items: sF,
-                 perFile: uF,
-                 surfaces: iF,
-                 few: bF,
-                 bounds: oF,
-                 attributeMembers: rF
-               } = AF;
-               if (tF(FF.extensionsRequired, bF) || tF(FF.animations, 1 / 0) || tF(FF.skins, 1 / 0)) return !0;
-               if (null !== (IF = FF.animations) && void 0 !== IF && IF.length || null !== (KF = FF.skins) && void 0 !== KF && KF.length) return !1;
- ... (217 more removed lines; see GitHub link above)
+       return null === Lb ? bb : mb(null !== bb && void 0 !== bb ? bb : {
+         horizontal: 1 / 0,
+         vertical: 1 / 0
+       }, Lb)
+     }
+   },
+   44923: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Vb,
+       g: () => Hb
+     });
+     let Yb = null;
+ 
+     function Vb(bb, Lb) {
+       Yb = {
+         conn: bb,
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L384-L395` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/258.js#L113-L115) · [Before (L384-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/258.js#L384-L395)

```diff
-       const cF = xF(FF.byteLength);
-       if (cF) return cF;
-       try {
-         const {
-           json: cF,
-           bin: IF
-         } = (0, KF.v)(FF);
-         return aF(cF, IF)
-       } catch (IF) {
-         if (IF instanceof KF.l) return IF.reason;
-         throw IF
-       }
+       var Lb;
+       const Qb = (null === (Lb = Yb) || void 0 === Lb ? void 0 : Lb.conn) === bb ? Yb.reason : null;
+       return Yb = null, Qb
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L398` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/258.js#L118) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/258.js#L398)

```diff
-   36687: (FF, cF, IF) => {
+   39298: (bb, Lb, Qb) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L400-L402` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/258.js#L120-L121) · [Before (L400-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/258.js#L400-L402)

```diff
-       d: () => YF,
-       e: () => QF,
-       h: () => BF,
+       c: () => Ab,
+       f: () => fb,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L404-L409` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/258.js#L123) · [Before (L404-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/258.js#L404-L409)

```diff
-       l: () => AF,
-       n: () => zF,
-       p: () => GF,
-       t: () => kF,
-       u: () => iF,
-       v: () => rF
+       l: () => mb
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L411-L416` → after: `L125-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L125-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/258.js#L125-L131) · [Before (L411-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/258.js#L411-L416)

```diff
-     const KF = 1179937895,
-       sF = 1313821514;
-     class AF extends Error {
-       constructor(FF) {
-         super(`GLB refused: it ${FF}`), this.reason = FF, this.name = "GlbRefused"
-       }
+     var Yb = Qb(2429);
+     let Vb = null,
+       Hb = 0;
+     const Sb = new Set;
+ 
+     function rb() {
+       return Vb
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L418-L421` → after: `L133-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/258.js#L133-L135) · [Before (L418-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/258.js#L418-L421)

```diff
-     class uF extends Error {
-       constructor(FF) {
-         super(FF), this.name = "GlbError"
-       }
+ 
+     function fb() {
+       return Hb
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L425-L477` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/258.js#L139-L140) · [Before (L425-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/258.js#L425-L477)

```diff
-       return Reflect.get(FF, "scene")
-     }
-     const bF = 5130562,
-       oF = "is not a binary glTF 2.0 file";
- 
-     function rF(FF) {
-       var cF;
-       const IF = FF instanceof Uint8Array ? FF : new Uint8Array(FF),
-         uF = function(FF) {
-           const cF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
-           if (FF.byteLength < 20 || cF.getUint32(0, !0) !== KF || 2 !== cF.getUint32(4, !0)) return null;
-           const IF = Math.min(cF.getUint32(8, !0), FF.byteLength),
-             AF = cF.getUint32(12, !0);
-           if (cF.getUint32(16, !0) !== sF || 20 + AF > IF) return null;
-           let uF;
-           try {
- ... (37 more removed lines; see GitHub link above)
+       Vb = bb, Hb++, (0, Yb.c)();
+       for (const Lb of Sb) Lb()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L481-L487` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/258.js#L144) · [Before (L481-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/258.js#L481-L487)

```diff
-       const cF = FF.slice(FF.indexOf(",") + 1),
-         IF = Uint8Array.fromBase64;
-       if (IF) return IF(cF).buffer;
-       const KF = atob(cF),
-         sF = new Uint8Array(KF.length);
-       for (let AF = 0; AF < KF.length; AF++) sF[AF] = KF.charCodeAt(AF);
-       return sF.buffer
+       Sb.add(bb)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L489-L493` → after: `L146-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L146-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/258.js#L146-L158) · [Before (L489-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/258.js#L489-L493)

```diff
-     async function kF(FF) {
-       if (FF.startsWith("data:")) return GF(FF);
-       const cF = await fetch(FF);
-       if (!cF.ok) throw new uF(`fetching ${FF} failed: ${cF.status} ${cF.statusText}`);
-       return await cF.arrayBuffer()
+   },
+   44963: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Hb,
+       h: () => Vb
+     });
+     let Yb = {
+       fire: () => {},
+       close: () => {}
+     };
+ 
+     function Vb(bb) {
+       Yb = bb
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L495-L531` → after: `L160-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L160-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/258.js#L160-L163) · [Before (L495-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/258.js#L495-L531)

```diff
-     const QF = {
-         5120: "i8",
-         5121: "u8",
-         5122: "i16",
-         5123: "u16",
-         5125: "u32",
-         5126: "f32"
-       },
-       YF = {
-         5120: 1,
-         5121: 1,
-         5122: 2,
-         5123: 2,
-         5125: 4,
-         5126: 4
-       },
- ... (21 more removed lines; see GitHub link above)
+ 
+     function Hb() {
+       return Yb
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/259.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/259.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L4-L15` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/259.js#L4-L7) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/259.js#L4-L15)

```diff
-   36690: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       animatedBlockTextures: () => bF,
-       armourAtlasUrl: () => uF,
-       averageColors: () => oF,
-       blockAtlasUrls: () => AF,
-       blockAtlasWidth: () => KF,
-       buildHash: () => GF,
-       builtTextureIndexFingerprint: () => rF,
-       imagesPerAtlas: () => sF,
-       outputHash: () => kF,
-       rotatedBlockTextures: () => iF
+   37036: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Vb,
+       h: () => Hb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L17-L11103` → after: `L9-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L9-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/259.js#L9-L458) · [Before (L17-L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/259.js#L17-L11103)

```diff
-     const KF = 8,
-       sF = [256, 256, 256, 256, 256, 256, 130],
-       AF = [IF(36699), IF(36705), IF(36708), IF(36715), IF(36722), IF(36729), IF(36735)],
-       uF = IF(36743),
-       iF = {
-         "alloy_kiln_top[rot[1": IF(36747),
-         "alloy_kiln_top[rot[2": IF(36749),
-         "alloy_kiln_top[rot[3": IF(36755),
-         "alloy_kiln_top[rot[4": IF(36761),
-         "auto_bench_top[rot[1": IF(36770),
-         "auto_bench_top[rot[2": IF(36775),
-         "auto_bench_top[rot[3": IF(36777),
-         "auto_bench_top[rot[4": IF(36783),
-         "belt_tunnel_exit_top[rot[1": IF(36790),
-         "belt_tunnel_exit_top[rot[2": IF(36792),
-         "belt_tunnel_exit_top[rot[3": IF(36797),
- ... (11071 more removed lines; see GitHub link above)
+     var Yb = Qb(5331);
+ 
+     function Vb() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const bb = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const Lb = new BroadcastChannel(Yb.n);
+         Lb.postMessage({
+           stored: bb
+         }), Lb.close()
+       } catch {
+         return null
+       }
+       return bb
+     }
+ 
+ ... (434 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/260.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/260.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L4-L286` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/260.js#L4) · [Before (L4-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/260.js#L4-L286)

```diff
-   38724: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       WasmTextureWorker: () => SF
-     });
-     var KF = IF(730),
-       sF = IF(5006),
-       AF = IF(38730),
-       uF = IF.n(AF);
- 
-     function iF() {
-       return uF()('(()=>{var FF={d:(cF,IF)=>{for(var KF in IF)FF.o(IF,KF)&&!FF.o(cF,KF)&&Object.defineProperty(cF,KF,{enumerable:!0,get:IF[KF]})},o:(FF,cF)=>Object.prototype.hasOwnProperty.call(FF,cF),r:FF=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(F … [truncated]
-     }
-     var bF = IF(38732),
-       oF = IF(5033),
-       rF = IF(5045),
-       GF = IF(5041),
- ... (267 more removed lines; see GitHub link above)
+   37058: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L289-L291` → after: `L7-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L7-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/260.js#L7-L16) · [Before (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/260.js#L289-L291)

```diff
-       g: () => sF,
-       k: () => AF,
-       l: () => uF
+       h: () => Gb,
+       l: () => ib,
+       m: () => Sb,
+       n: () => rb,
+       p: () => Hb,
+       q: () => kb,
+       u: () => wb,
+       y: () => Xb,
+       C: () => fb,
+       G: () => Fb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L293-L302` → after: `L18-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L18-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/260.js#L18-L148) · [Before (L293-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/260.js#L293-L302)

```diff
-     const KF = 1024,
-       sF = 1024 * KF;
- 
-     function AF(FF) {
-       return 2 ** Math.floor(Math.log2(Math.max(1, FF / sF)))
-     }
- 
-     function uF(FF) {
-       return (FF / sF).toFixed(1)
-     }
+     const Yb = 1179937895,
+       Vb = 1313821514;
+     class Hb extends Error {
+       constructor(bb) {
+         super(`GLB refused: it ${bb}`), this.reason = bb, this.name = "GlbRefused"
+       }
+     }
+     class Sb extends Error {
+       constructor(bb) {
+         super(bb), this.name = "GlbError"
+       }
+     }
+     class rb extends Sb {
+       constructor(bb, Lb, Qb) {
+         super(`fetching ${bb} failed: ${0===Lb?Qb:`${Lb} ${Qb}`}`), this.status = Lb
+       }
+ ... (115 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L304-L306` → after: `L150-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L150-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/260.js#L150-L185) · [Before (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/260.js#L304-L306)

```diff
-   38730: FF => {
-     FF.exports = function(FF, cF, IF, KF) {
-       var sF = self || window;
+   37042: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       packDisplayName: () => Tb,
+       packModelMessage: () => kb,
+       packModelSummary: () => ab,
+       refusedPackModels: () => ib
+     });
+     var Yb = Qb(37050),
+       Vb = Qb(37058);
+     const Hb = "DRACO",
+       Sb = 0,
+       rb = 1,
+       fb = 0,
+       mb = 1,
+       Ab = 32768;
+ 
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L308-L313` → after: `L187-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L187-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/260.js#L187-L227) · [Before (L308-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/260.js#L308-L313)

```diff
-         try {
-           var AF;
-           try {
-             AF = new sF.Blob([FF])
-           } catch (oF) {
-             (AF = new(sF.BlobBuilder || sF.WebKitBlobBuilder || sF.MozBlobBuilder || sF.MSBlobBuilder)).append(FF), AF = AF.getBlob()
+         for (let bb = 0; bb < Hb.length; bb++)
+           if (Yb() !== Hb.charCodeAt(bb)) return null;
+         const Lb = Yb(),
+           wb = Yb(),
+           Xb = Yb(),
+           Gb = Yb(),
+           Tb = Yb() | Yb() << 8;
+         if (2 !== Lb) return null;
+         0 !== (Tb & Ab) && function(bb, Lb, Qb) {
+           const Yb = () => {
+               Lb(Qb())
+             },
+             Vb = () => {
+               let Qb = 1,
+                 Vb = !0;
+               for (; Qb > 0;) {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L322-L325` → after: `L230-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L230-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/260.js#L230-L307) · [Before (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/260.js#L322-L325)

```diff
-       } catch (oF) {
-         if (!KF) throw Error("Inline worker is not supported");
-         return new sF[cF](KF, IF)
-       }
+         if (Gb !== mb) return null;
+         Yb(), wb < 2 && Fb();
+         const ib = Fb();
+         return {
+           faces: Fb(),
+           vertices: ib,
+           minor: wb
+         }
+       } catch {
+         return null
+       }
+     }
+ 
+     function wb(bb, Lb, Qb) {
+       var Yb, Vb;
+       if (null === (Yb = null === (Vb = bb.extensionsUsed) || void 0 === Vb ? void 0 : Vb.includes("KHR_draco_mesh_compression")) || void 0 === Yb || !Yb) return null;
+ ... (62 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/261.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/261.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5-L8` → after: `L4-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L4-L67) · [Before (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L5-L8)

```diff
-   42886: (FF, cF, IF) => {
-     function KF() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
+   37050: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => ob,
+       e: () => Mb,
+       h: () => pb
+     });
+     var Yb = Qb(37058);
+     const Vb = {
+         fileBytes: 4194304,
+         vertices: 65535,
+         indices: 196608,
+         accessorElements: 196608,
+         primitives: 64,
+         nodes: 128,
+         meshes: 64,
+         materials: 8,
+ ... (48 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L11` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L70) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L11)

```diff
-       return FF instanceof Uint8Array && (!KF() || !Buffer.isBuffer(FF))
+       return bb.toLocaleString("en-US")
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L14-L15` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L73-L74) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L14-L15)

```diff
-     function AF(FF) {
-       return FF instanceof ArrayBuffer
+     function ib(bb, Lb, Qb) {
+       return bb > Lb ? `has ${kb(bb)} ${Qb} (the limit is ${kb(Lb)})` : null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L18-L37` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L77-L78) · [Before (L18-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L18-L37)

```diff
-     function uF(FF) {
-       return !!KF() && Buffer.isBuffer(FF)
-     }
-     var iF = IF(42892).e,
-       bF = IF(42896).e,
-       oF = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     cF.c = function(FF) {
-       if (!sF(FF) && !AF(FF) && !uF(FF)) throw new TypeError(oF);
-       var cF = !1,
-         IF = !1;
-       sF(FF) ? cF = !0 : AF(FF) && (IF = !0, FF = new Uint8Array(FF));
-       var KF, iF, rF, GF = new bF(FF),
-         kF = GF.maxCompressedLength();
-       if (cF ? (KF = new Uint8Array(kF), rF = GF.compressToBuffer(KF)) : IF ? (KF = new ArrayBuffer(kF), iF = new Uint8Array(KF), rF = GF.compressToBuffer(iF)) : (KF = Buffer.alloc(kF), rF = GF.compressToBuffer(KF)), !KF.slice) {
-         var QF = new Uint8Array(Array.prototype.slice.call(KF, 0, rF));
-         if (cF) return QF;
- ... (4 more removed lines; see GitHub link above)
+     function ab(bb, Lb) {
+       return Number.isInteger(bb) && bb >= 0 && bb < (null !== Lb && void 0 !== Lb ? Lb : 0)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L43-L44` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L81-L82) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L43-L44)

```diff
-     function KF(FF, cF) {
-       return 506832829 * FF >>> cF
+     function lb(bb) {
+       return Number.isInteger(bb) && bb >= 0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L48` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L86) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L48)

```diff
-       return FF[cF] + (FF[cF + 1] << 8) + (FF[cF + 2] << 16) + (FF[cF + 3] << 24)
+       return void 0 !== bb && (!Array.isArray(bb) || bb.length > Lb)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L51-L52` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L89-L90) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L51-L52)

```diff
-     function AF(FF, cF, IF) {
-       return FF[cF] === FF[IF] && FF[cF + 1] === FF[IF + 1] && FF[cF + 2] === FF[IF + 2] && FF[cF + 3] === FF[IF + 3]
+     function sb(bb, Lb) {
+       return "object" === typeof bb && null !== bb && Object.keys(bb).length > Lb
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L55-L60` → after: `L93-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L93-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L93-L95) · [Before (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L55-L60)

```diff
-     function uF(FF, cF, IF, KF, sF) {
-       return IF <= 60 ? (KF[sF] = IF - 1 << 2, sF += 1) : IF < 256 ? (KF[sF] = 240, KF[sF + 1] = IF - 1, sF += 2) : (KF[sF] = 244, KF[sF + 1] = IF - 1 & 255, KF[sF + 2] = IF - 1 >>> 8, sF += 3),
-         function(FF, cF, IF, KF, sF) {
-           var AF;
-           for (AF = 0; AF < sF; AF++) IF[KF + AF] = FF[cF + AF]
-         }(FF, cF, KF, sF, IF), sF + IF
+     function xb(bb) {
+       var Lb;
+       return `${bb.normalized?"normalized ":""}${null!==(Lb=Yb.h[bb.componentType])&&void 0!==Lb?Lb:bb.componentType} ${bb.type}`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L63-L64` → after: `L98-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L98-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L98-L103) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L63-L64)

```diff
-     function iF(FF, cF, IF, KF) {
-       return KF < 12 && IF < 2048 ? (FF[cF] = 1 + (KF - 4 << 2) + (IF >>> 8 << 5), FF[cF + 1] = 255 & IF, cF + 2) : (FF[cF] = 2 + (KF - 1 << 2), FF[cF + 1] = 255 & IF, FF[cF + 2] = IF >>> 8, cF + 3)
+     function zb(bb) {
+       const Lb = Lb => {
+         var Qb;
+         return null !== (Qb = bb[Lb]) && void 0 !== Qb ? Qb : -1
+       };
+       return 255 === Lb(0) && 216 === Lb(1) ? "JPEG" : 82 === Lb(0) && 73 === Lb(1) && 87 === Lb(8) && 69 === Lb(9) ? "WebP" : 171 === Lb(0) && 75 === Lb(1) && 84 === Lb(2) && 88 === Lb(3) ? "KTX2" : "non-PNG"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L67-L69` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L106-L107) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L67-L69)

```diff
-     function bF(FF, cF, IF, KF) {
-       for (; KF >= 68;) cF = iF(FF, cF, IF, 64), KF -= 64;
-       return KF > 64 && (cF = iF(FF, cF, IF, 60), KF -= 60), iF(FF, cF, IF, KF)
+     function Pb(bb) {
+       return bb.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((Lb, Qb) => bb[Qb] === Lb)) && 73 === bb[12] && 72 === bb[13] && 68 === bb[14] && 82 === bb[15]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L72-L105` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L110-L111) · [Before (L72-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L72-L105)

```diff
-     function oF(FF, cF, iF, oF, rF) {
-       for (var GF = 1; 1 << GF <= iF && GF <= 14;) GF += 1;
-       var kF = 32 - (GF -= 1);
-       "undefined" === typeof IF[GF] && (IF[GF] = new Uint16Array(1 << GF));
-       var QF, YF = IF[GF];
-       for (QF = 0; QF < YF.length; QF++) YF[QF] = 0;
-       var zF, BF, JF, SF, VF, tF, RF, pF, fF, MF, eF = cF + iF,
-         DF = cF,
-         LF = cF,
-         CF = !0;
-       if (iF >= 15)
-         for (zF = eF - 15, JF = KF(sF(FF, cF += 1), kF); CF;) {
-           tF = 32, SF = cF;
-           do {
-             if (BF = JF, RF = tF >>> 5, tF += 1, SF = (cF = SF) + RF, cF > zF) {
-               CF = !1;
- ... (18 more removed lines; see GitHub link above)
+     function gb(bb) {
+       return /^[aeiou]/i.test(bb) ? `an ${bb}` : `a ${bb}`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L109` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L115-L116) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L109)

```diff
-       this.array = FF
+       const Lb = bb.byteStride;
+       return void 0 === Lb || Number.isInteger(Lb) && Lb >= 4 && Lb <= 252 && Lb % 4 === 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L131-L133` → after: `L119-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L119-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L119-L124) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L131-L133)

```diff
-     function KF(FF, cF, IF, KF, sF) {
-       var AF;
-       for (AF = 0; AF < sF; AF++) IF[KF + AF] = FF[cF + AF]
+     function eb(bb, Lb, Qb) {
+       var Yb, Vb;
+       const Hb = null === (Yb = bb.bufferViews) || void 0 === Yb ? void 0 : Yb[Qb];
+       if (!Hb || !Lb || 0 !== Hb.buffer) return null;
+       const Sb = null !== (Vb = Hb.byteOffset) && void 0 !== Vb ? Vb : 0;
+       return !lb(Sb) || !lb(Hb.byteLength) || Sb + Hb.byteLength > Lb.byteLength ? null : Lb.subarray(Sb, Sb + Hb.byteLength)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L136-L138` → after: `L127-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L127-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L127-L139) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L136-L138)

```diff
-     function sF(FF, cF, IF, KF) {
-       var sF;
-       for (sF = 0; sF < KF; sF++) FF[cF + sF] = FF[cF - IF + sF]
+     function Kb(bb, Lb) {
+       var Qb, Vb, Hb;
+       const Sb = Yb.q[Lb.type],
+         rb = Yb.d[Lb.componentType];
+       if (!Sb || !rb || !Number.isInteger(Lb.count) || Lb.count < 0) return !1;
+       if (void 0 === Lb.bufferView) return !0;
+       const fb = null === (Qb = bb.bufferViews) || void 0 === Qb ? void 0 : Qb[Lb.bufferView],
+         mb = null !== (Vb = Lb.byteOffset) && void 0 !== Vb ? Vb : 0;
+       if (!fb || !lb(mb) || mb % rb !== 0) return !1;
+       const Ab = Sb * rb,
+         Fb = null !== (Hb = fb.byteStride) && void 0 !== Hb ? Hb : Ab;
+       if (Fb < Ab) return !1;
+       return (0 === Lb.count ? 0 : mb + Fb * (Lb.count - 1) + Ab) <= fb.byteLength
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L142` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L143) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L142)

```diff
-       this.array = FF, this.pos = 0
+       return bb > Vb.fileBytes ? `is ${(bb/Sb).toFixed(1)} MiB (the limit is ${Vb.fileBytes/Sb} MiB)` : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L144-L180` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L145-L146) · [Before (L144-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L144-L180)

```diff
-     AF.prototype.readUncompressedLength = function() {
-       for (var FF, cF, IF = 0, KF = 0; KF < 32 && this.pos < this.array.length;) {
-         if (FF = this.array[this.pos], this.pos += 1, (cF = 127 & FF) << KF >>> KF !== cF) return -1;
-         if (IF |= cF << KF, FF < 128) return IF;
-         KF += 7
-       }
-       return -1
-     }, AF.prototype.uncompressToBuffer = function(FF) {
-       for (var cF, AF, uF, iF, bF = this.array, oF = bF.length, rF = this.pos, GF = 0; rF < bF.length;)
-         if (cF = bF[rF], rF += 1, 0 === (3 & cF)) {
-           if ((AF = 1 + (cF >>> 2)) > 60) {
-             if (rF + 3 >= oF) return !1;
-             uF = AF - 60, AF = 1 + ((AF = bF[rF] + (bF[rF + 1] << 8) + (bF[rF + 2] << 16) + (bF[rF + 3] << 24)) & IF[uF]), rF += uF
-           }
-           if (rF + AF > oF) return !1;
-           KF(bF, rF, FF, GF, AF), rF += AF, GF += AF
- ... (21 more removed lines; see GitHub link above)
+ 
+     function Mb(bb, Lb) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L182-L676` → after: `L148-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L148-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L148-L180) · [Before (L182-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L182-L676)

```diff
-         try {
-           var AF;
-           try {
-             AF = new sF.Blob([FF])
-           } catch (oF) {
-             (AF = new(sF.BlobBuilder || sF.WebKitBlobBuilder || sF.MozBlobBuilder || sF.MSBlobBuilder)).append(FF), AF = AF.getBlob()
-           }
-           var uF = sF.URL || sF.webkitURL,
-             iF = uF.createObjectURL(AF),
-             bF = new sF[cF](iF, IF);
-           return uF.revokeObjectURL(iF), bF
-         } catch (oF) {
-           return new sF[cF]("data:application/javascript,".concat(encodeURIComponent(FF)), IF)
-         }
-       } catch (oF) {
-         if (!KF) throw Error("Inline worker is not supported");
- ... (479 more removed lines; see GitHub link above)
+         return function(bb, Lb) {
+           var Qb, Sb, Fb, kb, lb, pb, Mb, ob, jb, Ib, Eb, Ob, Bb, hb, tb, Cb, qb;
+           const ub = Array.isArray(bb.extensionsUsed) && bb.extensionsUsed.includes("KHR_draco_mesh_compression");
+           if (function(bb, Lb) {
+               var Qb, Yb;
+               const {
+                 items: Vb,
+                 perFile: Sb,
+                 surfaces: rb,
+                 few: fb,
+                 bounds: mb,
+                 attributeMembers: Ab
+               } = Hb;
+               if (Nb(bb.extensionsRequired, fb) || Nb(bb.animations, 1 / 0) || Nb(bb.skins, 1 / 0)) return !0;
+               if (null !== (Qb = bb.animations) && void 0 !== Qb && Qb.length || null !== (Yb = bb.skins) && void 0 !== Yb && Yb.length) return !1;
+               if ([
+ ... (17 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L678-L728` → after: `L182-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L182-L184) · [Before (L678-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L678-L728)

```diff
-           }(0, sF.Hc)(IF);
-           const QF = (0, sF.Hc)(IF);
-           if (0 === QF)(0, sF.Hc)(IF);
-           else if (1 === QF) {
-             IF.skipBits(1), (0, sF.Kc)(IF), (0, sF.Kc)(IF);
-             const FF = (0, sF.Hc)(IF);
-             for (let cF = 0; cF < FF; cF++)(0, sF.Kc)(IF)
-           }(0, sF.Hc)(IF), IF.skipBits(1);
-           const YF = (0, sF.Hc)(IF),
-             BF = (0, sF.Hc)(IF),
-             JF = 16 * (YF + 1),
-             SF = 16 * (BF + 1);
-           let VF = JF,
-             tF = SF;
-           const RF = IF.readBits(1);
-           RF || IF.skipBits(1), IF.skipBits(1);
- ... (35 more removed lines; see GitHub link above)
+               for (const Hb of null !== (Gb = bb.scenes) && void 0 !== Gb ? Gb : []) {
+                 var Gb;
+                 if (Nb(Hb.nodes, Vb)) return !0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L824-L837` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L187-L190) · [Before (L824-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L824-L837)

```diff
-               3 === kF && (QF = cF.readBits(1));
-               const YF = (0, sF.Hc)(cF),
-                 BF = (0, sF.Hc)(cF);
-               let JF = YF,
-                 SF = BF;
-               if (cF.readBits(1)) {
-                 const FF = (0, sF.Hc)(cF),
-                   IF = (0, sF.Hc)(cF),
-                   KF = (0, sF.Hc)(cF),
-                   AF = (0, sF.Hc)(cF);
-                 let uF = 1,
-                   iF = 1;
-                 const bF = 0 === QF ? kF : 0;
-                 1 === bF ? (uF = 2, iF = 2) : 2 === bF && (uF = 2, iF = 1), JF -= (FF + IF) * uF, SF -= (KF + AF) * iF
+               for (const Hb of null !== (kb = bb.nodes) && void 0 !== kb ? kb : []) {
+                 var kb, ib, ab;
+                 if (Nb(Hb.children, Sb)) return !0;
+                 Tb += null !== (ib = null === (ab = Hb.children) || void 0 === ab ? void 0 : ab.length) && void 0 !== ib ? ib : 0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L839-L842` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L192) · [Before (L839-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L839-L842)

```diff
-               const VF = (0, sF.Hc)(cF),
-                 tF = (0, sF.Hc)(cF);
-               (0, sF.Hc)(cF);
-               const RF = cF.readBits(1);
+               if (Tb > Sb) return !0;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L844-L885` → after: `L194-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L194-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L194-L202) · [Before (L844-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L844-L885)

```diff
-               for (let FF = RF ? 0 : IF; FF <= IF; FF++)(0, sF.Hc)(cF), pF = (0, sF.Hc)(cF), (0, sF.Hc)(cF);
-               (0, sF.Hc)(cF), (0, sF.Hc)(cF), (0, sF.Hc)(cF), (0, sF.Hc)(cF), (0, sF.Hc)(cF), (0, sF.Hc)(cF), cF.readBits(1) && cF.readBits(1) && xF(cF), cF.skipBits(1), cF.skipBits(1), cF.readBits(1) && (cF.skipBits(4), cF.skipBits(4), (0, sF.Hc)(cF), (0, sF.Hc)(cF), cF.skipBits … [truncated]
-               const fF = (0, sF.Hc)(cF);
-               if (aF(cF, fF), cF.readBits(1)) {
-                 const FF = (0, sF.Hc)(cF);
-                 for (let IF = 0; IF < FF; IF++)(0, sF.Hc)(cF), cF.skipBits(1)
-               }
-               cF.skipBits(1), cF.skipBits(1);
-               let MF = 2,
-                 eF = 2,
-                 DF = 2,
-                 LF = 0,
-                 qF = 0,
-                 TF = {
-                   num: 1,
-                   den: 1
- ... (26 more removed lines; see GitHub link above)
+               for (const Hb of null !== (xb = bb.meshes) && void 0 !== xb ? xb : []) {
+                 var xb;
+                 if (!Array.isArray(Hb.primitives)) return !0;
+                 if (lb += Hb.primitives.length, lb > Sb) return !0;
+                 for (const bb of Hb.primitives) {
+                   var zb;
+                   const Qb = Lb ? null === (zb = bb.extensions) || void 0 === zb ? void 0 : zb.KHR_draco_mesh_compression : void 0;
+                   if (sb(bb.attributes, Ab) || sb(null === Qb || void 0 === Qb ? void 0 : Qb.attributes, Ab)) return !0
+                 }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L887-L1243` → after: `L204-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L204-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L204-L257) · [Before (L887-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L887-L1243)

```diff
-             } catch (cF) {
-               return AF.d._error("Error parsing HEVC SPS:", cF), null
-             }
-           })(IF[0]);
-           if (!iF) return null;
-           let bF = 0;
-           if (KF.length > 0) {
-             const FF = KF[0],
-               cF = new rF.d(zF(FF));
-             cF.skipBits(16), (0, sF.Hc)(cF), (0, sF.Hc)(cF), cF.skipBits(1), cF.skipBits(1), cF.skipBits(3), cF.skipBits(1), cF.skipBits(1), (0, sF.Hc)(cF), (0, sF.Hc)(cF), (0, sF.Kc)(cF), cF.skipBits(1), cF.skipBits(1), cF.readBits(1) && (0, sF.Hc)(cF), (0, sF.Kc)(cF), (0, sF.Kc … [truncated]
-             const IF = cF.readBits(1),
-               AF = cF.readBits(1);
-             bF = IF || AF ? IF && !AF ? 2 : !IF && AF ? 3 : 0 : 0
-           }
-           const GF = [...cF.length ? [{
-             arrayCompleteness: 1,
- ... (341 more removed lines; see GitHub link above)
+               return !1
+             }(bb, ub)) return rb;
+           const cb = null === (Qb = bb.asset) || void 0 === Qb ? void 0 : Qb.version;
+           if ("string" !== typeof cb || !/^2\.\d+/.test(cb)) return `uses glTF version ${null!==cb&&void 0!==cb?cb:"(none)"}`;
+           const yb = null === (Sb = bb.asset) || void 0 === Sb ? void 0 : Sb.minVersion;
+           if (void 0 !== yb && "2.0" !== yb) return `uses glTF version ${yb}`;
+           for (const Yb of null !== (Wb = bb.extensionsRequired) && void 0 !== Wb ? Wb : []) {
+             var Wb;
+             if (!mb.has(Yb)) return `requires the glTF extension ${Yb}`
+           }
+           if (null !== (Fb = bb.animations) && void 0 !== Fb && Fb.length) return "has animations";
+           if (null !== (kb = bb.skins) && void 0 !== kb && kb.length) return "uses skins";
+           const Db = null !== (lb = bb.buffers) && void 0 !== lb ? lb : [];
+           for (const [Yb, Vb] of Db.entries()) {
+             if (void 0 !== Vb.uri) return fb;
+             if (Yb > 0 || !Lb) return rb
+ ... (38 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1245-L1250` → after: `L259-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L259-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L259-L272) · [Before (L1245-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L1245-L1250)

```diff
-           of UF(FF)) {
-           if (1 !== cF) continue;
-           const FF = new rF.d(IF),
-             KF = FF.readBits(3),
-             sF = (FF.readBits(1), FF.readBits(1));
-           let AF = 0,
+           for (const Yb of Rb) {
+             if (void 0 !== Yb.matrix) return "uses node matrices";
+             if (void 0 !== Yb.skin) return "uses skins";
+             if (void 0 !== Yb.weights) return "uses morph targets";
+             if (void 0 !== Yb.mesh && !ab(Yb.mesh, db.length)) return rb;
+             const bb = [
+               [Yb.translation, 3],
+               [Yb.rotation, 4],
+               [Yb.scale, 3]
+             ];
+             for (const [Lb, Qb] of bb)
+               if (void 0 !== Lb && (!Array.isArray(Lb) || Lb.length !== Qb || !Lb.every((bb => Number.isFinite(bb))))) return rb
+           }
+           let mL = -1,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1252-L1261` → after: `L274-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L274-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L274-L289) · [Before (L1252-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L1252-L1261)

```diff
-             iF = 0;
-           if (sF) AF = FF.readBits(5);
-           else {
-             let cF = 0;
-             if (FF.readBits(1)) {
-               FF.skipBits(32), FF.skipBits(32);
-               if (FF.readBits(1)) {
-                 let cF = 0;
-                 for (; cF < 32 && !FF.readBits(1);) cF++;
-                 cF < 32 && FF.skipBits(cF)
+             FL = 0,
+             wL = null;
+           for (const Vb of db) {
+             if (void 0 !== Vb.weights) return "uses morph targets";
+             if (0 === Vb.primitives.length) return rb;
+             for (const Qb of Vb.primitives) {
+               var XL, GL;
+               const Vb = null !== (XL = Qb.mode) && void 0 !== XL ? XL : 4;
+               var TL;
+               if (4 !== Vb && 0 !== Vb) return `uses ${null!==(TL=Gb[Vb])&&void 0!==TL?TL:`mode ${Vb}`} primitives`;
+               if (void 0 !== Qb.targets) return "uses morph targets";
+               if (void 0 !== Qb.material && !ab(Qb.material, bL.length)) return rb;
+               const Hb = ub ? null === (GL = Qb.extensions) || void 0 === GL ? void 0 : GL.KHR_draco_mesh_compression : void 0;
+               if (Hb) {
+                 if (4 !== Vb) return "uses Draco-compressed points";
+                 if (!eb(bb, Lb, Hb.bufferView) || "object" !== typeof Hb.attributes) return rb
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1263-L1272` → after: `L291-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L291-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L291-L304) · [Before (L1263-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L1263-L1272)

```diff
-               cF = FF.readBits(1), cF && (iF = FF.readBits(5), FF.skipBits(32), FF.skipBits(5), FF.skipBits(5))
-             }
-             const IF = FF.readBits(1),
-               KF = FF.readBits(5);
-             for (let sF = 0; sF <= KF; sF++) {
-               FF.skipBits(12);
-               const KF = FF.readBits(5);
-               if (0 === sF && (AF = KF), KF > 7) {
-                 const cF = FF.readBits(1);
-                 0 === sF && (uF = cF)
+               const Sb = Qb.attributes;
+               if ("object" !== typeof Sb || null === Sb) return rb;
+               if (void 0 === Sb.POSITION) return "has a primitive with no positions";
+               if (!ab(Sb.POSITION, Zb.length)) return rb;
+               const fb = Zb[Sb.POSITION].count;
+               for (const [bb, Lb] of Object.entries(Sb)) {
+                 if (!ab(Lb, Zb.length)) return rb;
+                 if (/^(JOINTS|WEIGHTS)_\d+$/.test(bb)) return "uses skins";
+                 const Qb = Zb[Lb],
+                   Yb = Ab[bb];
+                 if (Yb && (Qb.componentType !== Tb || Qb.normalized || Qb.type !== Yb)) return `stores ${bb} as ${xb(Qb)}`;
+                 const Vb = wb[bb];
+                 if (Vb && (Qb.type !== Vb.type || !Vb.componentTypes.includes(Qb.componentType) || Qb.componentType === Tb === !!Qb.normalized)) return `stores ${bb} as ${xb(Qb)}`;
+                 if (Xb.has(bb) && Qb.count !== fb) return "has vertex attributes of different lengths"
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1275-L1277` → after: `L307-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L307-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L307-L320) · [Before (L1275-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L1275-L1277)

```diff
-                 if (FF.readBits(1)) {
-                   const cF = iF + 1;
-                   FF.skipBits(cF), FF.skipBits(cF), FF.skipBits(1)
+                 if (void 0 === Qb.indices) return rb;
+                 for (const Lb in Hb.attributes)
+                   if (Xb.has(Lb) && void 0 === Sb[Lb]) return rb;
+                 if (void 0 === Hb.attributes.POSITION) return rb;
+                 const bb = ab(Qb.indices, Zb.length) ? Zb[Qb.indices].count : -1;
+                 if (0 === bb) return rb;
+                 if (-1 === mL) mL = Hb.bufferView, AL = fb, FL = bb;
+                 else {
+                   wL ??= new Map([
+                     [mL, [AL, FL]]
+                   ]);
+                   const Lb = wL.get(Hb.bufferView);
+                   if (Lb && (Lb[0] !== fb || Lb[1] !== bb)) return rb;
+                   wL.set(Hb.bufferView, null !== Lb && void 0 !== Lb ? Lb : [fb, bb])
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1280-L1281` → after: `L323-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L323-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L323-L332) · [Before (L1280-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L1280-L1281)

```diff
-               if (IF) {
-                 FF.readBits(1) && FF.skipBits(4)
+               let mb = fb;
+               if (void 0 !== Qb.indices) {
+                 if (!ab(Qb.indices, Zb.length)) return rb;
+                 const bb = Zb[Qb.indices];
+                 if ("SCALAR" !== bb.type) return rb;
+                 if (5121 === bb.componentType) return "uses 8-bit indices";
+                 var kL;
+                 if (5123 !== bb.componentType && 5125 !== bb.componentType) return `stores indices as ${null!==(kL=Yb.h[bb.componentType])&&void 0!==kL?kL:bb.componentType}`;
+                 if (!Hb && void 0 === bb.bufferView) return rb;
+                 mb = bb.count
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1315-L1316` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L338) · [Before (L1315-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L1315-L1316)

```diff
-             RF = 1,
-             pF = 1,
+             aL = 0,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1318-L1503` → after: `L340-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L340-L343) · [Before (L1318-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L1318-L1503)

```diff
-           return BF ? tF = FF.readBits(1) : 1 === JF && 13 === SF && 0 === VF ? (tF = 1, RF = 0, pF = 0) : (tF = FF.readBits(1), 0 === KF ? (RF = 1, pF = 1) : 1 === KF ? (RF = 0, pF = 0) : 12 === zF ? (RF = FF.readBits(1), pF = RF ? FF.readBits(1) : 0) : (RF = 1, pF = 0), RF && p … [truncated]
-             profile: KF,
-             level: AF,
-             tier: uF,
-             bitDepth: zF,
-             monochrome: BF,
-             chromaSubsamplingX: RF,
-             chromaSubsamplingY: pF,
-             chromaSamplePosition: fF,
-             videoFullRangeFlag: tF,
-             colourPrimaries: JF,
-             transferCharacteristics: SF,
-             matrixCoefficients: VF
-           }
-         }
-         return null
- ... (170 more removed lines; see GitHub link above)
+           for (let Yb = 0; Yb < Rb.length; Yb++) {
+             const bb = Rb[Yb].mesh;
+             if (void 0 !== bb && SL.has(Yb))
+               for (const Lb of db[bb].primitives) lL++, iL += Zb[Lb.attributes.POSITION].count, void 0 !== Lb.indices && (aL += Zb[Lb.indices].count)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1505-L1573` → after: `L345-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L345-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L345-L358) · [Before (L1505-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L1505-L1573)

```diff
-           of(0, sF.kc)(cF)) switch (GF) {
-           case "title":
-             oF("TITLE", zF);
-             break;
-           case "description":
-             oF("DESCRIPTION", zF);
-             break;
-           case "artist":
-             oF("ARTIST", zF);
-             break;
-           case "album":
-             oF("ALBUM", zF);
-             break;
-           case "albumArtist":
-             oF("ALBUMARTIST", zF);
-             break;
- ... (53 more removed lines; see GitHub link above)
+           const NL = null !== (Cb = null !== (qb = ib(iL, Vb.vertices, "vertices")) && void 0 !== qb ? qb : ib(aL, Vb.indices, "indices")) && void 0 !== Cb ? Cb : ib(lL, Vb.primitives, "primitives");
+           if (NL) return NL;
+           for (const Yb of bL) {
+             var sL, xL;
+             if (void 0 !== Yb.emissiveTexture) return "uses an emissive texture";
+             const Lb = null !== (sL = Yb.alphaMode) && void 0 !== sL ? sL : "OPAQUE";
+             if ("OPAQUE" !== Lb && "MASK" !== Lb && "BLEND" !== Lb) return rb;
+             const Qb = null === (xL = Yb.pbrMetallicRoughness) || void 0 === xL ? void 0 : xL.baseColorTexture;
+             if (Qb) {
+               var zL, PL, gL, JL, eL;
+               const Lb = null !== (zL = bb.extensionsUsed) && void 0 !== zL && zL.includes("KHR_texture_transform") ? null === (PL = Qb.extensions) || void 0 === PL ? void 0 : PL.KHR_texture_transform : void 0;
+               if (0 !== (null !== (gL = Qb.texCoord) && void 0 !== gL ? gL : 0) || 0 !== (null !== (JL = null === Lb || void 0 === Lb ? void 0 : Lb.texCoord) && void 0 !== JL ? JL : 0)) return "uses a second UV set";
+               const Yb = LL[Qb.index];
+               if (!Yb || !ab(Yb.source, QL.length) || void 0 !== Yb.sampler && !ab(Yb.sampler, null === (eL = bb.samplers) || void 0 === eL ? void 0 : eL.length)) return rb
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1576-L1581` → after: `L361-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L361-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L361-L378) · [Before (L1576-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L1576-L1581)

```diff
-         const rF = new Uint8Array(4);
-         (0, sF.rd)(rF).setUint32(0, bF.length, !0), KF.splice(2, 0, rF);
-         const kF = KF.reduce(((FF, cF) => FF + cF.length), 0),
-           QF = new Uint8Array(kF);
-         let YF = 0;
-         for (const sF of KF) QF.set(sF, YF), YF += sF.length;
+           for (const Yb of QL) {
+             if (void 0 !== Yb.uri) return fb;
+             if (void 0 === Yb.bufferView) return rb;
+             const Qb = eb(bb, Lb, Yb.bufferView);
+             if (!Qb) return rb;
+             if ("image/png" !== Yb.mimeType) {
+               var KL, pL, ML;
+               return `has ${gb(null!==(KL=null!==(pL={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(ML=Yb.mimeType)&&void 0!==ML?ML:""])&&void 0!==pL?pL:Yb.mimeType)&&void 0!==KL?KL:"untyped")} image`
+             }
+             if (!Pb(Qb)) return `has ${gb(zb(Qb))} image`;
+             const Hb = new DataView(Qb.buffer, Qb.byteOffset, Qb.byteLength),
+               Sb = Hb.getUint32(16),
+               mb = Hb.getUint32(20);
+             if (Sb > Vb.imageSide || mb > Vb.imageSide) return `has a ${Sb} \xd7 ${mb} image (the limit is ${Vb.imageSide})`
+           }
+           return null
+ ... (2 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L2684-L2952` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L382) · [Before (L2684-L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L2684-L2952)

```diff
-     const QF = {
-         "very-low": 0,
-         low: .25,
-         medium: .5,
-         high: .75,
-         "very-high": 1
-       },
-       YF = {
-         avc: {
-           min: 0,
-           max: 51,
-           worst: 41,
-           best: 16
-         },
-         hevc: {
-           min: 0,
- ... (253 more removed lines; see GitHub link above)
+ 
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L2954-L3911` → after: `L384-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L384-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L384-L386) · [Before (L2954-L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L2954-L3911)

```diff
-       if (!FF) throw new Error("Assertion failed.")
-     }
-     IF.d(cF, {
-       $c: () => nF,
-       Ac: () => pc,
-       Ad: () => Hc,
-       Bb: () => Vc,
-       C: () => eF,
-       Cd: () => RF,
-       Eb: () => TF,
-       Ec: () => cc,
-       F: () => EF,
-       Fc: () => HF,
-       Hc: () => VF,
-       Ib: () => kc,
-       J: () => Dc,
- ... (942 more removed lines; see GitHub link above)
+       const Lb = pb(bb.byteLength);
+       if (Lb) return Lb;
+       try {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L3913-L8302` → after: `L388-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L388-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/261.js#L388-L394) · [Before (L3913-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/261.js#L3913-L8302)

```diff
-           littleEndian: cF,
-           sampleSize: IF
-         } = (0, sF.O)(FF.track.source._codec);
-         return lF("pcmC", 0, 0, [pF(+cF), pF(8 * IF)])
-       },
-       Vc = FF => {
-         (0, iF.O)(FF.info.primingPacket);
-         const cF = (0, zF.X)(FF.info.primingPacket.data);
-         if (!cF) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
-         const IF = new Uint8Array(3),
-           KF = new BF.d(IF);
-         return KF.writeBits(2, cF.fscod), KF.writeBits(5, cF.bsid), KF.writeBits(3, cF.bsmod), KF.writeBits(3, cF.acmod), KF.writeBits(1, cF.lfeon), KF.writeBits(5, cF.bitRateCode), KF.writeBits(5, 0), yF("dac3", [...IF])
-       },
-       tc = FF => {
-         (0, iF.O)(FF.info.primingPacket);
-         const cF = (0, zF.ab)(FF.info.primingPacket.data);
- ... (4374 more removed lines; see GitHub link above)
+           json: Lb,
+           bin: Qb
+         } = (0, Yb.G)(bb);
+         return Mb(Lb, Qb)
+       } catch (Qb) {
+         if (Qb instanceof Yb.p) return Qb.reason;
+         throw Qb
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/262.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/262.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/262.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/262.js#L4)

```diff
-   44575: (FF, cF, IF) => {
+   37066: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L6` → after: `L6-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/262.js#L6-L15) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/262.js#L6)

```diff
-       default: () => AF
+       animatedBlockTextures: () => fb,
+       armourAtlasUrl: () => Sb,
+       averageColors: () => mb,
+       blockAtlasUrls: () => Hb,
+       blockAtlasWidth: () => Yb,
+       buildHash: () => Fb,
+       builtTextureIndexFingerprint: () => Ab,
+       imagesPerAtlas: () => Vb,
+       outputHash: () => wb,
+       rotatedBlockTextures: () => rb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L8-L37` → after: `L17-L11103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L17-L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/262.js#L17-L11103) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/262.js#L8-L37)

```diff
-     var KF = IF(38730),
-       sF = IF.n(KF);
- 
-     function AF() {
-       return sF()('/*! For license information please see replayMoments.worker.19bcb432.worker.js.LICENSE.txt */\n(()=>{var FF={3:(FF,cF,IF)=>{var KF=IF(8),sF=IF(20);FF.exports={Protocol:KF.Service,assemble:KF.assembleProtocol},sF.copyOwnProperties(KF,FF.exports)},8:(FF,cF,IF)=>{ … [truncated]
-     }
-   },
-   38730: FF => {
-     FF.exports = function(FF, cF, IF, KF) {
-       var sF = self || window;
-       try {
-         try {
-           var AF;
-           try {
-             AF = new sF.Blob([FF])
-           } catch (oF) {
- ... (14 more removed lines; see GitHub link above)
+     const Yb = 8,
+       Vb = [256, 256, 256, 256, 256, 256, 130],
+       Hb = [Qb(37068), Qb(37073), Qb(37081), Qb(37083), Qb(37092), Qb(37098), Qb(37104)],
+       Sb = Qb(37111),
+       rb = {
+         "alloy_kiln_top[rot[1": Qb(37116),
+         "alloy_kiln_top[rot[2": Qb(37121),
+         "alloy_kiln_top[rot[3": Qb(37126),
+         "alloy_kiln_top[rot[4": Qb(37129),
+         "auto_bench_top[rot[1": Qb(37137),
+         "auto_bench_top[rot[2": Qb(37145),
+         "auto_bench_top[rot[3": Qb(37147),
+         "auto_bench_top[rot[4": Qb(37156),
+         "belt_tunnel_exit_top[rot[1": Qb(37161),
+         "belt_tunnel_exit_top[rot[2": Qb(37166),
+         "belt_tunnel_exit_top[rot[3": Qb(37175),
+ ... (11071 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/263.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/263.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696)

#### 1. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L4)

```diff
-   56350: (FF, cF, IF) => {
+   39084: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L6-L7)

```diff
-       loadGlbAsset: () => Dc,
-       loadGlbTree: () => ec
+       WasmTextureWorker: () => ab
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L9-L21` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L8-L10) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L9-L21)

```diff
-     var KF = IF(40896),
-       sF = IF(810),
-       AF = IF(1407);
- 
-     function uF(FF) {
-       return (0, sF.isDiscordClient)() ? `https://${AF.c.discordDomain}/${FF.href}` : FF.href
-     }
-     const iF = {
-       scriptUrl: uF(new IF.U(IF(56358))),
-       wasmBinaryUrl: uF(new IF.U(IF(56363)))
-     };
-     var bF = IF(2729),
-       oF = IF(38730),
+     var Yb = Qb(734),
+       Vb = Qb(5270),
+       Hb = Qb(39088),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L25-L72` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L14) · [Before (L25-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L25-L72)

```diff
-       return rF()('(()=>{class FF extends Error{}function cF(cF,IF){const KF=cF._malloc(IF);if(0===KF)throw new FF(`Draco: the decoder\'s heap refused ${IF} bytes`);return KF}function IF(IF,KF,sF,AF){let uF=null,iF=null,bF=null;try{uF=new IF.Decoder,iF=new IF.DecoderBuffer,iF.Ini … [truncated]
-     }
-     var kF = IF(120),
-       QF = IF(5685),
-       YF = IF(980);
-     const zF = 2;
-     const BF = 1e3;
-     let JF = null,
-       SF = null;
-     const VF = [],
-       tF = [];
-     let RF = 0;
-     const pF = {
-       decodes: 0,
-       workersStarted: 0,
-       mostWorkers: 0
- ... (32 more removed lines; see GitHub link above)
+       return Sb()('(()=>{var bb={d:(Lb,Qb)=>{for(var Yb in Qb)bb.o(Qb,Yb)&&!bb.o(Lb,Yb)&&Object.defineProperty(Lb,Yb,{enumerable:!0,get:Qb[Yb]})},o:(bb,Lb)=>Object.prototype.hasOwnProperty.call(bb,Lb),r:bb=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(b … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L76-L117` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L23) · [Before (L76-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L76-L117)

```diff
-       const cF = VF.indexOf(FF); - 1 !== cF && VF.splice(cF, 1);
-       const IF = tF.shift();
-       IF && LF(IF)
-     }
- 
-     function DF(FF, cF) {
-       FF.busy = !0, FF.releaseTimer && (clearTimeout(FF.releaseTimer), FF.releaseTimer = null);
-       FF.worker.then((IF => {
-         const KF = RF++;
-         IF.onmessage = sF => {
-           let {
-             data: AF
-           } = sF;
-           if (("decoded" === AF.id || "decodeError" === AF.id) && AF.seq === KF) {
-             if (IF.onmessage = null, IF.onerror = null, "decoded" === AF.id) return pF.decodes++, cF.resolve({
-               indices: AF.indices,
- ... (26 more removed lines; see GitHub link above)
+       return "" === bb ? [] : bb.split("\0")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L121-L136` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L27-L28) · [Before (L121-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L121-L136)

```diff
-       const cF = VF.find((FF => !FF.busy));
-       if (cF) DF(cF, FF);
-       else {
-         if (fF ??= (0, QF.c)() ? 1 : function(FF, cF) {
-             const IF = FF ? Math.max(1, Math.min(Math.floor(.5 * FF), 4)) : 1;
-             return cF ? Math.min(IF, zF) : IF
-           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, kF.isMobile)()), VF.length < fF) {
-           const cF = {
-             worker: MF(),
-             busy: !0,
-             releaseTimer: null
-           };
-           return VF.push(cF), pF.mostWorkers = Math.max(pF.mostWorkers, VF.length), void DF(cF, FF)
-         }
-         tF.push(FF)
-       }
+       if ("" !== bb)
+         for (const Lb of bb.split("\n")) console.error(Lb)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L366-L557` → after: `L32-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L32-L37) · [Before (L366-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L366-L557)

```diff
-       var IF;
-       const KF = null !== (IF = yF.get(FF)) && void 0 !== IF ? IF : cF(FF);
-       return yF.set(FF, KF), KF
-     }
- 
-     function HF(FF) {
-       const cF = FF.bufferView,
-         IF = 5125 === FF.componentType ? Uint32Array : Uint16Array,
-         KF = cF.bytes.buffer,
-         sF = cF.bytes.byteOffset + (FF.byteOffset || 0);
-       return sF % IF.BYTES_PER_ELEMENT !== 0 ? new IF(KF.slice(sF, sF + FF.count * IF.BYTES_PER_ELEMENT), 0) : new IF(KF, sF, FF.count)
-     }
- 
-     function OF(FF, cF) {
-       if (FF.min && FF.max) return [new Float64Array(FF.min), new Float64Array(FF.max)];
-       const IF = cF.find((FF => {
- ... (176 more removed lines; see GitHub link above)
+       return async function(bb, Lb) {
+         const Qb = Object.keys(bb),
+           Yb = [],
+           Vb = new Map,
+           Hb = new Uint32Array(Qb.length);
+         for (const [Sb, rb] of Qb.entries()) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L559-L574` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L39-L41) · [Before (L559-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L559-L574)

```diff
-             primitive: IF
-           } = cF, KF = IF.draco;
-           let sF = KF ? FF.get(KF.bufferView.index) : Promise.resolve(UF(IF));
-           sF || (sF = XF(IF, this.decode).then((FF => mF(IF, FF))), FF.set(KF.bufferView.index, sF)), cF.geometry = await sF
-         })))
-       }
-       parentOf(FF) {
-         var cF;
-         return null !== (cF = this.parents.get(FF)) && void 0 !== cF ? cF : null
-       }
-       meshesUnder(FF) {
-         const cF = this.model.nodes.filter((FF => this.uses.has(FF)));
-         for (const KF of cF) {
-           const cF = this.uses.get(KF),
-             IF = cF.find((cF => cF.name === FF));
-           if (IF) return 1 === cF.length ? this.subtree(KF) : this.own.get(KF).includes(IF) ? [IF] : []
+             url: Lb
+           } = bb[rb];
+           Vb.has(Lb) || (Vb.set(Lb, Yb.length), Yb.push(Lb)), Hb[Sb] = Vb.get(Lb)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L634-L650` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L44-L46) · [Before (L634-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L634-L650)

```diff
-           url: this.imageUrl(uF),
-           noMipmap: Fc(AF),
-           invertY: !1,
-           samplingMode: gF(AF),
-           data: {
-             bytes: iF.bytes,
-             mimeType: bF,
-             label: oF,
-             context: `/textures/${KF}`
-           },
-           sets: {
-             wrapU: vF(AF.wrapS),
-             wrapV: vF(AF.wrapT),
-             ...rF,
-             coordinatesIndex: null !== (IF = null === sF || void 0 === sF ? void 0 : sF.texCoord) && void 0 !== IF ? IF : 0,
-             hasAlpha: cF
- ... (1 more removed lines; see GitHub link above)
+           sources: await Lb(Yb),
+           names: Qb.join("\0"),
+           sourceOfName: Hb
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L652-L676` → after: `L48-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L48-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L48-L69) · [Before (L652-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L652-L676)

```diff
-       }
-     }
-     async function sc(FF, cF, IF, KF, sF, AF) {
-       let uF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-       const iF = function(FF, cF, IF) {
-           return "string" !== typeof cF ? {
-             url: "",
-             rootUrl: FF,
-             name: IF()
-           } : cF ? cF.startsWith("data:") ? {
-             url: cF,
-             rootUrl: FF,
-             name: ""
-           } : FF ? {
-             url: FF + cF,
-             rootUrl: FF,
- ... (9 more removed lines; see GitHub link above)
+       }(bb, (async bb => {
+         const Qb = await async function(bb, Lb) {
+           const Qb = new AbortController,
+             Yb = () => {
+               Qb.abort()
+             };
+           Lb.addEventListener("abort", Yb);
+           try {
+             const Lb = await Promise.all(bb.map((async bb => {
+               try {
+                 const Lb = await fetch(bb, {
+                   signal: Qb.signal
+                 });
+                 if (!Lb.ok) throw new Error(`HTTP ${Lb.status}`);
+                 return [bb, await Lb.blob()]
+               } catch (Lb) {
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L678-L695` → after: `L71-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L71-L76) · [Before (L678-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L678-L695)

```diff
-         }(IF, FF, sF),
-         bF = {};
-       cF.addPendingData(bF);
-       try {
-         const IF = dF(await async function(FF, cF) {
-             return "string" !== typeof cF ? cF : FF.url.startsWith("data:") ? (0, qF.p)(FF.url) : await (0, qF.t)(FF.url)
-           }(iF, FF)),
-           bF = new Kc(IF, KF, iF, function(FF, cF) {
-             let {
-               rootUrl: IF,
-               name: KF
-             } = FF;
-             return !IF.startsWith("file:") && KF ? IF : `${IF}${cF()}/`
-           }(iF, sF));
-         return await AF(bF), cF.importedMeshesFiles && (cF.loadingPluginName = "sZ", uF && cF.importedMeshesFiles.push(iF.url)), bF
-       } finally {
- ... (2 more removed lines; see GitHub link above)
+         }(bb.filter((bb => !bb.startsWith("data:"))), Lb);
+         return Promise.all(bb.map((bb => {
+           var Lb;
+           return (0, wb.c)(null !== (Lb = Qb.get(bb)) && void 0 !== Lb ? Lb : bb)
+         })))
+       }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L701-L707` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L79-L81) · [Before (L701-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L701-L707)

```diff
-     function bc(FF) {
-       if (null === FF || void 0 === FF || !FF.min || !FF.max) return null;
-       const [cF, IF, KF] = FF.min, [sF, AF, uF] = FF.max, {
-         BoundingInfo: iF,
-         vY: bF
-       } = (0, Ac.b)();
-       return new iF(new bF(cF, IF, KF), new bF(sF, AF, uF))
+     function kb(bb, Lb) {
+       const Qb = Ab.m.from(bb, Lb ? Ab.l.Optional : Ab.l.Error);
+       return Qb.code !== Ab.l.Fetch && Qb.code !== Ab.l.Error && (0, mb.d)(Qb.message), Qb
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L711` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L85) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L711)

```diff
-       (0, uc.d)(FF) || (FF.geometry && FF.geometry.useBoundingInfoFromGeometry ? FF._updateBoundingInfo() : FF.refreshBoundingInfo(!0, !0))
+       return bb.message ? new Error(`the texture worker failed: ${bb.message}`) : new Ab.m(Ab.l.Load, "the texture worker failed to start")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L714-L747` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L88-L91) · [Before (L714-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L714-L747)

```diff
-       constructor(FF, cF) {
-         this.bB = FF, this.decode = cF, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
-       }
-       viewBytes(FF) {
-         let cF = this.viewData.get(FF.index);
-         return cF || (cF = this.bufferData.then((() => FF.bytes)), this.viewData.set(FF.index, cF)), cF
-       }
-       viewBuffer(FF) {
-         let cF = this.viewBuffers.get(FF.index);
-         return cF || (cF = this.viewBytes(FF).then((FF => new((0, Ac.b)().zG)(this.bB.gY(), FF, !1))), this.viewBuffers.set(FF.index, cF)), cF
-       }
-       vertexBuffer(FF, cF) {
-         const {
-           kind: IF,
-           data: KF
-         } = cF, sF = `${FF.index}:${IF}`;
- ... (18 more removed lines; see GitHub link above)
+       constructor(bb) {
+         this.worker = bb, this.failure = void 0, this.abandonStep = null, bb.addEventListener("error", (bb => {
+           bb.preventDefault(), this.failure ??= ib(bb)
+         }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L749-L759` → after: `L93-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L93-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L93-L101) · [Before (L749-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L749-L759)

```diff
-       load(FF, cF, IF) {
-         const KF = (0, uc.d)(IF),
-           sF = FF => {
-             KF || (IF._delayInfo = IF._delayInfo || [], -1 === IF._delayInfo.indexOf(FF) && IF._delayInfo.push(FF))
-           },
-           AF = cF.draco;
-         if (AF) {
-           for (const FF in AF.attributeIds) sF(FF);
-           let uF = this.dracoGeometry.get(AF.bufferView.index);
-           return uF || (uF = this.viewBytes(AF.bufferView).then((async () => {
-             let sF;
+       static async generateRequired(bb, Lb, Qb, Hb) {
+         let Sb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ab.e,
+           mb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const wb = (0, fb.m)();
+         if (null !== wb) throw kb(new Ab.m(Ab.l.Load, wb), !1);
+         let Xb;
+         const ib = new AbortController;
+         try {
+           Xb = new ab(function() {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L761` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L103) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L761)

```diff
-               sF = await XF(cF, this.decode)
+               return new rb
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L763` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L105) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L763)

```diff
-               throw new qF.j(`${FF}: ${bF instanceof Error?bF.message:String(bF)}`)
+               throw new Ab.m(Ab.l.Load, `the texture worker failed to start: ${(0,Fb.h)(bb)}`)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L765-L827` → after: `L107-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L107-L111) · [Before (L765-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L765-L827)

```diff
-             const AF = mF(cF, sF);
-             if (KF) return AF;
-             const uF = bc(cF.position),
-               iF = new((0, Ac.b)().MirroredGeometry)(IF.name, this.bB);
-             uF && (iF._boundingInfo = uF, iF.useBoundingInfoFromGeometry = !0), AF.indexData && iF.setIndices(AF.indexData);
-             for (const FF of AF.vertexAttributes) iF.setVerticesBuffer(this.layoutVertexBuffer(FF.data, FF), AF.vertexCount);
-             return iF.link(AF), iF
-           })), this.dracoGeometry.set(AF.bufferView.index, uF)), uF
-         }
-         const uF = [],
-           iF = UF(cF);
-         if (KF) return IF.isUnIndexed = !iF.indexData, IF.hasVertexAlpha = (0, ic.g)(cF), Promise.resolve(iF);
-         const bF = new((0, Ac.b)().MirroredGeometry)(IF.name, this.bB),
-           {
-             indexData: oF
-           } = iF;
- ... (47 more removed lines; see GitHub link above)
+           }());
+           const wb = (0, fb.b)().catch((bb => {
+               throw new Ab.m(Ab.l.Load, function(bb) {
+                 return `the texture module didn't load (${(0,Fb.h)(bb)})`
+               }(bb))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L829-L830` → after: `L113-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L113-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L113-L185) · [Before (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L829-L830)

```diff
-             KF = cF.EY.add((() => {
-               for (const FF of [...this.geometries, ...this.meshes, ...this.textures]) FF._rebuild()
+             kb = (async () => {
+               const Hb = function(bb, Lb, Qb) {
+                 const Yb = [],
+                   Vb = new Map,
+                   Hb = bb => {
+                     let Lb = Vb.get(bb);
+                     return void 0 === Lb && (Lb = Yb.length, Yb.push(bb), Vb.set(bb, Lb)), Lb
+                   },
+                   Sb = [],
+                   rb = [],
+                   fb = new Map,
+                   mb = (bb, Lb) => {
+                     const Qb = "object" === typeof bb && null !== bb && "animTextures" in bb ? bb.animTextures : void 0;
+                     if (!Array.isArray(Qb) || !Qb.every((bb => "string" === typeof bb))) throw new Error(`Block ${Lb} has textureInfo the encoding doesn't cover`);
+                     Sb.push(Qb.length, ...Qb.map(Hb))
+                   };
+ ... (57 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L832-L833` → after: `L187-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L187-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L187-L198) · [Before (L832-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L832-L833)

```diff
-           this.release = () => {
-             FF.Iw.remove(IF), cF.EY.remove(KF)
+           return mb > 0 && (Pb.blockAtlasPixels = function(bb, Lb) {
+             const Qb = [];
+             for (let Yb = 0; Yb < Lb; Yb++) {
+               const Vb = bb[Yb];
+               if (void 0 === Vb) throw new Error(`the texture worker's sheet ${Yb} of ${Lb} didn't arrive`);
+               Qb.push(Vb)
+             }
+             return Qb
+           }(zb, Pb.imagesPerAtlas.length)), Gb(Jb), {
+             assets: Pb,
+             layerCap: gb,
+             worker: Xb
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L837-L881` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L205) · [Before (L837-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L837-L881)

```diff
-       getNodes() {
-         return [...this.meshes, ...this.transformNodes]
-       }
-       addAllToScene() {
-         if (this.release) {
-           this.release(), this.release = null;
-           for (const FF of this.meshes) this.bB.tuF(FF);
-           for (const FF of this.materials) this.bB.addMaterial(FF);
-           for (const FF of this.geometries) this.bB.addGeometry(FF);
-           for (const FF of this.transformNodes) this.bB.addTransformNode(FF);
-           for (const FF of this.textures) this.bB.addTexture(FF)
-         }
-       }
-       dispose() {
-         var FF;
-         for (const cF of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
- ... (29 more removed lines; see GitHub link above)
+       async generateOptional() {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L885` → after: `L208-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L208-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L208-L212) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L885)

```diff
-           KF = this.loadScene()
+           bb = await this.request({
+             type: "optional"
+           }, [])
+         } catch (Lb) {
+           throw kb(Lb, !0)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L887-L903` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L214) · [Before (L887-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L887-L903)

```diff
-           null === cF || void 0 === cF || cF._forceBlockMaterialDirtyMechanism(IF)
-         }
-         await KF;
-         const {
-           root: sF,
-           tree: AF
-         } = this;
-         sF && (sF.pR(!0), AF.meshes.push(sF), AF.rootNodes.push(sF));
-         for (const iF of this.asset.model.nodes) {
-           const FF = this.nodeObjects.get(iF.index);
-           FF && ["TransformNode", "LiteNode"].includes(FF.getClassName()) && AF.transformNodes.push(FF);
-           for (const cF of null !== (uF = this.nodePrimitives.get(iF.index)) && void 0 !== uF ? uF : []) {
-             var uF;
-             AF.meshes.push(cF);
-             const FF = cF.geometry;
-             FF && !AF.geometries.includes(FF) && AF.geometries.push(FF)
- ... (1 more removed lines; see GitHub link above)
+           this.terminate()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L906-L915` → after: `L233-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L233-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L233-L235) · [Before (L906-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L906-L915)

```diff
-       createRoot() {
-         const FF = this.node("__root__", !0);
-         this.root = FF, FF.pR(!1), this.bB.useRightHandedSystem || Rc(NF, FF)
-       }
-       loadScene() {
-         const FF = [];
-         for (const cF of this.asset.model.rootNodes) FF.push(this.loadNode(this.asset.model.nodes[cF], (FF => {
-           FF.parent = this.root
-         })));
-         return FF.push(Promise.resolve()), Promise.all(FF).then((() => {}))
+       terminate() {
+         var bb;
+         this.worker.terminate(), null === (bb = this.abandonStep) || void 0 === bb || bb.call(this)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L917-L932` → after: `L237-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L237-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L237-L245) · [Before (L917-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L917-L932)

```diff
-       loadNode(FF, cF) {
-         const IF = `/nodes/${FF.index}`,
-           KF = [],
-           sF = sF => {
-             if (Vc(sF, IF), Rc(FF, sF), FF.hasCamera && !this.bB.useRightHandedSystem) {
-               const {
-                 HG: FF
-               } = sF;
-               FF.set(-1, FF.y, FF.z)
-             }
-             for (const cF of FF.children) KF.push(this.loadNode(this.asset.model.nodes[cF], (FF => {
-               FF.parent = sF
-             })));
-             (IF => {
-               tc(IF, FF.extras), cF(IF)
-             })(sF)
+       request(bb, Lb, Qb) {
+         return new Promise(((Yb, Vb) => {
+           if (void 0 !== this.failure) return void Vb(this.failure);
+           let Hb = Ab.o.None,
+             Sb = 0,
+             rb = null;
+           const fb = () => {
+             var bb;
+             null === (bb = rb) || void 0 === bb || bb.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L934-L942` → after: `L247-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L247-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L247-L252) · [Before (L934-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L934-L942)

```diff
-         if (null === FF.mesh) {
-           const cF = this.node(jF(FF), !1);
-           this.nodeObjects.set(FF.index, cF), sF(cF)
-         } else {
-           const cF = this.asset.model.meshes[FF.mesh];
-           KF.push(this.loadMesh(`/meshes/${cF.index}`, FF, cF, sF))
-         }
-         return Promise.all(KF).then((() => {
-           for (const IF of null !== (cF = this.nodePrimitives.get(FF.index)) && void 0 !== cF ? cF : []) {
+           this.abandonStep = () => {
+             fb(), Vb(new Error("the texture worker was terminated"))
+           }, this.worker.onmessage = Lb => {
+             let {
+               data: mb
+             } = Lb;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L944` → after: `L254-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L254-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L254-L276) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L944)

```diff
-             oc(IF)
+             if ("progress" === mb.type) return Hb = mb.stage, Sb = mb.wasmBytes, void(null === (Fb = rb) || void 0 === Fb || Fb.restart(Hb === Ab.o.Generating ? Ab.g : Ab.i));
+             "sheet" === mb.type && Qb ? Qb(mb.sheet, mb.pixels) : (fb(), "failed" === mb.type ? Vb(mb.moduleLoad ? new Ab.m(Ab.l.Load, mb.reason) : function(bb, Lb) {
+               let {
+                 reason: Qb,
+                 stack: Yb
+               } = bb;
+               const Vb = new Error(lb(Qb, Lb));
+               void 0 !== Yb && (Vb.stack = Yb);
+               return Vb
+             }(mb, Sb)) : mb.type !== bb.type ? Vb(new Error(`the texture worker answered ${mb.type} to ${bb.type}`)) : Yb(mb))
+           }, this.worker.onerror = bb => {
+             fb(), Vb(ib(bb))
+           }, this.worker.onmessageerror = () => {
+             fb(), Vb(new Error("the texture worker's answer couldn't be read"))
+           };
+           try {
+ ... (7 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1030-L1031` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L282-L283) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L1030-L1031)

```diff
-     function Mc() {
-       kc.f.dracoDecodes = pF.decodes, kc.f.dracoWorkersStarted = pF.workersStarted, kc.f.dracoMostWorkers = pF.mostWorkers
+     function lb(bb, Lb) {
+       return Lb > 0 ? `${bb}, its module's memory ${Math.round(Lb/2**20)} MiB` : bb
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1033-L1045` → after: `L285-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L285-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L285-L297) · [Before (L1033-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L1033-L1045)

```diff
-     async function ec(FF, cF, IF, sF, AF) {
-       try {
-         return await async function(FF, cF, IF, sF, AF, uF) {
-           var iF;
-           let bF;
-           const oF = null === (iF = (0, Jc.h)()) || void 0 === iF ? void 0 : iF.UG,
-             rF = null !== oF && void 0 !== oF && oF.tz && cF === oF.vN() ? oF : null,
-             GF = AF && !rF;
-           return await sc(FF, cF, IF, sF, KF.c, (FF => (bF = new pc(cF, GF), new fc(FF, cF, bF, GF, new rc(cF, sF), uF, rF).load())), !AF), bF
-         }(FF, cF, IF, CF, sF, AF)
-       } finally {
-         Mc()
-       }
+   },
+   39103: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Yb,
+       i: () => Vb,
+       l: () => Hb,
+       p: () => Sb
+     });
+     const Yb = 1024,
+       Vb = 1024 * Yb;
+ 
+     function Hb(bb) {
+       return 2 ** Math.floor(Math.log2(Math.max(1, bb / Vb)))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1047-L1052` → after: `L299-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L299-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L299-L301) · [Before (L1047-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L1047-L1052)

```diff
-     async function Dc(FF, cF, IF, sF) {
-       try {
-         return await sc(FF, cF, IF, CF, KF.c, (FF => sF(FF, new rc(cF, CF))))
-       } finally {
-         Mc()
-       }
+ 
+     function Sb(bb) {
+       return (bb / Vb).toFixed(1)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1059` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/263.js#L304) · [Before (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/263.js#L1059)

```diff
-   38730: FF => {
+   39088: bb => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/264.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/264.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42)

#### 1. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L4-L10` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/264.js#L5) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/264.js#L4-L10)

```diff
-   56366: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       default: () => AF
-     });
-     var KF = IF(38730),
-       sF = IF.n(KF);
- 
+   43566: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L12` → after: `L7-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L7-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/264.js#L7-L133) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/264.js#L12)

```diff
-       return sF()('/*! For license information please see tjvbl.procGen.worker.e9f35e39.worker.js.LICENSE.txt */\n(()=>{var FF={58:FF=>{const cF="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,IF=()=>cF.now(),KF=FF=>FF===1/0||(FF=> … [truncated]
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
+ 
+     function Vb(bb) {
+       return bb instanceof Uint8Array && (!Yb() || !Buffer.isBuffer(bb))
+     }
+ 
+     function Hb(bb) {
+       return bb instanceof ArrayBuffer
+     }
+ 
+     function Sb(bb) {
+       return !!Yb() && Buffer.isBuffer(bb)
+     }
+     var rb = Qb(43569).b,
+       fb = Qb(43577).c,
+ ... (111 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L15` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/264.js#L178) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/264.js#L15)

```diff
-   38730: FF => {
+   39088: bb => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/265.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/265.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250)

#### 1. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/265.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/265.js#L4)

```diff
-   56373: (FF, cF, IF) => {
+   45299: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/265.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/265.js#L8)

```diff
-     var KF = IF(38730),
+     var Yb = Qb(39088),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/265.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/265.js#L12)

```diff
-       return sF()('(()=>{var FF={22:(FF,cF,IF)=>{FF.exports=IF.p+"static/media/bloxd_wasm_bg.e5fd1217d1a537f70ec7.wasm"},30:(FF,cF,IF)=>{FF.exports=IF.p+"static/media/bloxd_wasm_textures_bg.c720cb5d3b0f2e2d6d65.wasm"},13:(FF,cF,IF)=>{FF.exports=IF.p+"static/media/zstdDecodeWorker … [truncated]
+       return Vb()('/*! For license information please see replayMoments.worker.eecdcc5d.worker.js.LICENSE.txt */\n(()=>{var bb={4:(bb,Lb,Qb)=>{var Yb=Qb(8),Vb=Qb(15);bb.exports={Protocol:Yb.Service,assemble:Yb.assembleProtocol},Vb.copyOwnProperties(Yb,bb.exports)},8:(bb,Lb,Qb)=>{ … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/265.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/265.js#L15)

```diff
-   38730: FF => {
+   39088: bb => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/266.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/266.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927)

#### 1. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L8` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L4-L14) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L4-L8)

```diff
-   38813: (FF, cF, IF) => {
-     function KF(FF, cF, IF) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(FF, cF).getContext("2d", IF);
-       const KF = document.createElement("canvas");
-       return KF.width = FF, KF.height = cF, KF.getContext("2d", IF)
+   57148: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       loadGlbAsset: () => JL,
+       loadGlbTree: () => gL
+     });
+     var Yb = Qb(41507),
+       Vb = Qb(810),
+       Hb = Qb(1489);
+ 
+     function Sb(bb) {
+       return (0, Vb.isThroughDiscordProxy)() ? `https://${Hb.b.discordDomain}/${bb.href}` : bb.href
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L11-L12` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L24-L25) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L11-L12)

```diff
-     function sF(FF, cF) {
-       return FF.getContext("2d", cF)
+     function Fb() {
+       return Ab()('(()=>{class bb extends Error{}function Lb(Lb,Qb){const Yb=Lb._malloc(Qb);if(0===Yb)throw new bb(`Draco: the decoder\'s heap refused ${Qb} bytes`);return Yb}function Qb(Qb,Yb,Vb,Hb){let Sb=null,rb=null,fb=null;try{Sb=new Qb.Decoder,rb=new Qb.DecoderBuffer,rb.Ini … [truncated]
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L14-L26` → after: `L27-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L27-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L27-L42) · [Before (L14-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L14-L26)

```diff
-     IF.d(cF, {
-       e: () => sF,
-       g: () => KF
-     })
-   },
-   39062: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => iF
-     });
-     const KF = 1 << 20,
-       sF = 1 << 21,
-       AF = 1024,
-       uF = 2048;
+     var wb = Qb(111),
+       Xb = Qb(5934),
+       Gb = Qb(1005);
+     const Tb = 2;
+     const kb = 1e3;
+     let ib = null,
+       ab = null;
+     const lb = [],
+       Nb = [];
+     let sb = 0;
+     const xb = {
+       decodes: 0,
+       workersStarted: 0,
+       mostWorkers: 0
+     };
+     let zb = null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L28-L32` → after: `L44-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L44-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L44-L72) · [Before (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L28-L32)

```diff
-     function iF(FF, cF, IF) {
-       const iF = FF + KF,
-         bF = cF + AF,
-         oF = IF + KF;
-       return iF < 0 || iF >= sF || oF < 0 || oF >= sF || bF < 0 || bF >= uF ? -1 : (iF * sF + oF) * uF + bF
+     function Pb() {
+       if (!ib) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
+       const {
+         scriptUrl: bb,
+         wasmBinaryUrl: Lb
+       } = ib;
+       return ab ??= (0, fb.G)(Lb), ab.catch((() => {
+         ab = null
+       })), xb.workersStarted++, Promise.all([ab, (0, Gb.l)()]).then((Lb => {
+         let [Qb] = Lb;
+         return new Promise(((Lb, Yb) => {
+           const Vb = new Fb;
+           Vb.onerror = bb => {
+             Vb.onmessage = null, Vb.onerror = null, Vb.terminate(), Yb(new Error("Draco: the decode worker failed to start" + (bb.message ? `: ${bb.message}` : " (its script did not load)")))
+           }, Vb.onmessage = bb => {
+             let {
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L49` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L75-L79) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L49)

```diff
-     function KF(FF) {}
+     function gb(bb) {
+       const Lb = lb.indexOf(bb); - 1 !== Lb && lb.splice(Lb, 1);
+       const Qb = Nb.shift();
+       Qb && eb(Qb)
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L51` → after: `L81-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L81-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L81-L118) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L51)

```diff
-     function sF(FF) {}
+     function Jb(bb, Lb) {
+       bb.busy = !0, bb.releaseTimer && (clearTimeout(bb.releaseTimer), bb.releaseTimer = null);
+       bb.worker.then((Qb => {
+         const Yb = sb++;
+         Qb.onmessage = Vb => {
+           let {
+             data: Hb
+           } = Vb;
+           if (("decoded" === Hb.id || "decodeError" === Hb.id) && Hb.seq === Yb) {
+             if (Qb.onmessage = null, Qb.onerror = null, "decoded" === Hb.id) return xb.decodes++, Lb.resolve({
+               indices: Hb.indices,
+               attributes: Hb.attributes,
+               totalVertices: Hb.totalVertices
+             }), void(() => {
+               const Lb = Nb.shift();
+               Lb ? Jb(bb, Lb) : (bb.busy = !1, bb.releaseTimer = setTimeout((() => {
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L53` → after: `L120-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L120-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L120-L137) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L53)

```diff
-     function AF(FF) {}
+     function eb(bb) {
+       const Lb = lb.find((bb => !bb.busy));
+       if (Lb) Jb(Lb, bb);
+       else {
+         if (zb ??= (0, Xb.e)() ? 1 : function(bb, Lb) {
+             const Qb = bb ? Math.max(1, Math.min(Math.floor(.5 * bb), 4)) : 1;
+             return Lb ? Math.min(Qb, Tb) : Qb
+           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, wb.isMobile)()), lb.length < zb) {
+           const Lb = {
+             worker: Pb(),
+             busy: !0,
+             releaseTimer: null
+           };
+           return lb.push(Lb), xb.mostWorkers = Math.max(xb.mostWorkers, lb.length), void Jb(Lb, bb)
+         }
+         Nb.push(bb)
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L55` → after: `L139-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L139-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L139-L160) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L55)

```diff
-     function uF(FF) {}
+     function Kb(bb, Lb, Qb) {
+       return new Promise(((Yb, Vb) => {
+         eb({
+           data: new Int8Array(bb.buffer, bb.byteOffset, bb.byteLength).slice(),
+           attributeIds: Lb,
+           expected: Qb,
+           resolve: Yb,
+           reject: Vb
+         })
+       }))
+     }
+     var pb = Qb(40907),
+       Mb = Qb(40919),
+       ob = Qb(37058),
+       jb = Qb(37050);
+     const Ib = {
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L57` → after: `L162-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L162-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L162-L363) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L57)

```diff
-     function iF(FF) {}
+     function Eb(bb) {
+       const Lb = (0, jb.h)(bb.byteLength);
+       if (Lb) throw new ob.p(Lb);
+       const {
+         json: Qb,
+         bin: Yb
+       } = (0, ob.G)(bb), Vb = (0, jb.e)(Qb, Yb);
+       if (Vb) throw new ob.p(Vb);
+       try {
+         return function(bb, Lb) {
+           var Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb;
+           const ib = new Map,
+             ab = Qb => {
+               let Yb = ib.get(Qb);
+               if (!Yb) {
+                 var Vb;
+ ... (186 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L59` → after: `L365-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L365-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L365-L369) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L59)

```diff
-     function bF(FF, cF, IF) {}
+     function hb(bb, Lb) {
+       var Qb;
+       const Yb = null !== (Qb = Bb.get(bb)) && void 0 !== Qb ? Qb : Lb(bb);
+       return Bb.set(bb, Yb), Yb
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L61` → after: `L371-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L371-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L371-L377) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L61)

```diff
-     function oF(FF) {}
+     function tb(bb) {
+       const Lb = bb.bufferView,
+         Qb = 5125 === bb.componentType ? Uint32Array : Uint16Array,
+         Yb = Lb.bytes.buffer,
+         Vb = Lb.bytes.byteOffset + (bb.byteOffset || 0);
+       return Vb % Qb.BYTES_PER_ELEMENT !== 0 ? new Qb(Yb.slice(Vb, Vb + bb.count * Qb.BYTES_PER_ELEMENT), 0) : new Qb(Yb, Vb, bb.count)
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L63-L183` → after: `L379-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L379-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L379-L389) · [Before (L63-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L63-L183)

```diff
-     function rF(FF) {}
-   },
-   39051: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => RF,
-       g: () => BF,
-       i: () => EF,
-       m: () => xF,
-       n: () => jF,
-       p: () => PF,
-       s: () => TF,
-       u: () => tF,
-       y: () => SF,
-       z: () => VF,
-       C: () => CF,
-       F: () => mF,
- ... (105 more removed lines; see GitHub link above)
+     function Cb(bb, Lb) {
+       if (bb.min && bb.max) return [new Float64Array(bb.min), new Float64Array(bb.max)];
+       const Qb = Lb.find((bb => {
+           let {
+             kind: Lb
+           } = bb;
+           return "position" === Lb
+         })),
+         Yb = Qb ? (0, Mb.f)(Qb, bb.count) : new Float32Array(0);
+       return (0, Mb.r)(Yb.length / 3, ((bb, Lb) => Yb[3 * bb + Lb]))
+     }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L186-L189` → after: `L392-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L392-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L392-L427) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L186-L189)

```diff
-       if (0 === FF) return iF;
-       const cF = new AF.d(KF.Wb);
-       for (let IF = 0; IF < KF.Wb; IF++) cF[IF] = FF >>> 8 * IF & 255;
-       return cF
+       const Lb = bb.attributes.map((bb => {
+           var Lb, Qb;
+           let {
+             kind: Yb,
+             accessor: Vb
+           } = bb;
+           const {
+             bufferView: Hb,
+             numComponents: Sb
+           } = Vb;
+           if (!Hb) {
+             return {
+               kind: Yb,
+               data: hb(Vb, (() => new Float32Array(Sb * Vb.count))),
+               offset: 0,
+               stride: 4 * Sb,
+ ... (20 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L191-L238` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L429) · [Before (L191-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L191-L238)

```diff
-     class oF {
-       constructor(FF, cF) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new uF(cF, {
-           ptr: () => FF.Lk(),
-           capacity: () => FF.riF(),
-           reserve: cF => FF.TiF(cF)
-         }), this.net = new uF(cF, {
-           ptr: () => FF.tiF(),
-           capacity: () => FF.ViF(),
-           reserve: cF => FF.diF(cF)
-         }), this.worker = new uF(cF, {
-           ptr: () => FF.obF(),
-           capacity: () => FF.bbF(),
-           reserve: cF => FF.XiF(cF)
-         }), this.cmd = new uF(cF, {
-           ptr: () => FF.ZuF(),
- ... (32 more removed lines; see GitHub link above)
+     const ub = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L241-L251` → after: `L432-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L432-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L432-L448) · [Before (L241-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L241-L251)

```diff
-       FF.forEachWorkerOut(((IF, sF, AF) => {
-         if ((0, KF.be)(IF)) try {
-           var uF;
-           null === (uF = cF.worldgen) || void 0 === uF || uF.take(IF, AF)
-         } catch (bF) {
-           FF.crash(MF, bF)
-         } else try {
-           var iF;
-           null === (iF = cF.mesh) || void 0 === iF || iF.take(IF, sF, AF)
-         } catch (bF) {
-           FF.crash(TF, bF)
+       const Qb = Lb.attributes.map((bb => {
+         let {
+           kind: Lb,
+           data: Qb,
+           size: Yb,
+           byteOffset: Vb,
+           byteStride: Hb,
+           normalized: Sb
+         } = bb;
+         return {
+           kind: Lb,
+           data: Qb,
+           offset: Vb,
+           stride: Hb,
+           components: Yb,
+           glType: 5120 + ub.indexOf(Qb.constructor),
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L253` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L450-L451) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L253)

```diff
-       }))
+       }));
+       return new Mb.e(Qb, Lb.indices, Lb.totalVertices, ...Cb(bb.position, Qb))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L257-L264` → after: `L454-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L454-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L454-L456) · [Before (L257-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L257-L264)

```diff
-     function yF(FF, cF) {
-       let IF = !1;
-       const KF = () => {
-         IF = !1, cF()
-       };
-       return () => {
-         !IF && FF.cursor >= XF && (IF = !0, queueMicrotask(KF))
-       }
+     function yb(bb) {
+       const Lb = bb.lastIndexOf("/");
+       return Lb < 0 ? bb : bb.substring(Lb + 1)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L269-L276` → after: `L460-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L460-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L460-L470) · [Before (L269-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L269-L276)

```diff
-       return qF.has(FF.site) ? FF.error instanceof WebAssembly.RuntimeError || (0, sF.i)(FF.error) : !lF.has(FF.site) && FF.error instanceof Error
-     }
-     const OF = "events",
-       UF = [],
-       hF = "debugLog",
-       mF = "terrainTextures",
-       nF = "sunShadowTextures",
-       ZF = "joinWarm",
+       const Lb = bb.lastIndexOf("/");
+       return Lb < 0 ? "" : bb.substring(0, Lb + 1)
+     }
+ 
+     function Db(bb) {
+       return bb.name || `node${bb.index}`
+     }
+     const Ub = {
+         rotation: [0, 1, 0, 0],
+         scale: [1, 1, -1]
+       },
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L278-L280` → after: `L472-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L472-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L472-L476) · [Before (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L278-L280)

```diff
-         Home: 0,
-         Play: 1,
-         Joined: 2
+         9728: 12,
+         9729: 2,
+         9984: 9,
+         9985: 11,
+         9986: 10
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L282-L292` → after: `L478-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L478-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L478-L484) · [Before (L282-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L282-L292)

```diff
-       NF = new TextDecoder;
- 
-     function wF(FF, cF) {
-       const {
-         site: IF,
-         error: sF,
-         header: AF
-       } = FF, uF = AF ? (0, KF.Yd)(AF.lastError) : "noFrame", iF = `CORE-${IF===JF?uF:IF}`, bF = null === sF || void 0 === sF ? "" : ` ${(0,GF.n)(sF)}`, oF = {
-         site: IF,
-         wasmBuild: cF.wasm,
-         clientVersion: cF.client
+       nb = {
+         9728: 1,
+         9729: 7,
+         9984: 4,
+         9985: 5,
+         9986: 8,
+         9987: 6
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L294-L297` → after: `L486-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L486-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L486-L512) · [Before (L294-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L294-L297)

```diff
-       return AF && (oF.status = String(AF.status), oF.lastError = uF, oF.lastErrorCode = String(AF.lastError), oF.lastErrorDetail = String(AF.lastErrorDetail), oF.errorCount = String(AF.errorCount), oF.frameIndex = String(AF.frameIndex), oF.tickIndex = String(AF.tickIndex)), {
-         code: iF,
-         message: `core ${IF}, last error ${uF};${bF}`,
-         details: oF
+ 
+     function vb(bb) {
+       var Lb, Qb, Yb, Vb;
+       const Hb = null !== (Lb = bb.minFilter) && void 0 !== Lb ? Lb : 9987;
+       return 9729 === (null !== (Qb = bb.magFilter) && void 0 !== Qb ? Qb : 9729) ? null !== (Yb = Zb[Hb]) && void 0 !== Yb ? Yb : 3 : null !== (Vb = nb[Hb]) && void 0 !== Vb ? Vb : 4
+     }
+     const Rb = {
+       33071: 0,
+       33648: 2
+     };
+ 
+     function db(bb) {
+       var Lb;
+       return null !== (Lb = Rb[null !== bb && void 0 !== bb ? bb : 10497]) && void 0 !== Lb ? Lb : 1
+     }
+ 
+ ... (11 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L301-L326` → after: `L526-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L526-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L526-L553) · [Before (L301-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L301-L326)

```diff
-       constructor(FF, cF, IF) {
-         let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this.core = FF, this.memory = cF, this.handlers = IF, this.webGpu = KF, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loa … [truncated]
-           ptr: 0,
-           len: 0,
-           net: UF,
-           netOffsets: this.netOffsets,
-           kind: "none"
-         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new oF(FF, cF)
-       }
-       get netKeptFrames() {
-         return this.keptFrames
-       }
-       get netWrittenSinceFrame() {
-         return this.rings.net.cursor - this.netKept
-       }
- ... (10 more removed lines; see GitHub link above)
+       constructor(bb, Lb, Qb, Yb) {
+         this.model = bb, this.decode = Lb, this.fileInfo = Qb, this.uniqueRootUrl = Yb, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
+         const Vb = new Set,
+           Hb = (Lb, Qb) => {
+             const Yb = bb.nodes[Lb];
+             if (this.parents.has(Yb)) throw new ob.m(`/nodes/${Lb}: Invalid recursive node hierarchy`);
+             this.parents.set(Yb, Qb);
+             const Sb = null === Yb.mesh ? [] : bb.meshes[Yb.mesh].primitives,
+               rb = Sb.map((bb => {
+                 const Lb = Sb.length > 1;
+                 return {
+                   name: Lb ? `${Db(Yb)}_primitive${bb.index}` : Db(Yb),
+                   node: Yb,
+                   primitive: bb,
+                   part: Lb,
+                   geometry: null
+ ... (12 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L328-L334` → after: `L555-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L555-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L555-L567) · [Before (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L328-L334)

```diff
-       renderMid(FF) {
-         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return KF.Lb.Refused;
-         try {
-           return this.core.GJ(FF, this.rings.input.cursor)
-         } catch (cF) {
-           return this.crash(BF, cF), KF.Lb.Refused
-         }
+       decodeGeometries() {
+         const bb = new Map;
+         return Promise.all(this.primitives.map((async Lb => {
+           const {
+             primitive: Qb
+           } = Lb, Yb = Qb.draco;
+           let Vb = Yb ? bb.get(Yb.bufferView.index) : Promise.resolve(qb(Qb));
+           Vb || (Vb = Ob(Qb, this.decode).then((bb => cb(Qb, bb))), bb.set(Yb.bufferView.index, Vb)), Lb.geometry = await Vb
+         })))
+       }
+       parentOf(bb) {
+         var Lb;
+         return null !== (Lb = this.parents.get(bb)) && void 0 !== Lb ? Lb : null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L336-L341` → after: `L569-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L569-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L569-L574) · [Before (L336-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L336-L341)

```diff
-       midRefusal(FF) {
-         if (this.stopped || this.drawsHeld || void 0 === this.core.SiF) return zF;
-         try {
-           return this.core.SiF(FF)
-         } catch (cF) {
-           return this.crash(BF, cF), zF
+       meshesUnder(bb) {
+         const Lb = this.model.nodes.filter((bb => this.uses.has(bb)));
+         for (const Yb of Lb) {
+           const Lb = this.uses.get(Yb),
+             Qb = Lb.find((Lb => Lb.name === bb));
+           if (Qb) return 1 === Lb.length ? this.subtree(Yb) : this.own.get(Yb).includes(Qb) ? [Qb] : []
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L344-L345` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L579-L580) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L344-L345)

```diff
-       get isStopped() {
-         return this.stopped
+       subtree(bb) {
+         return [...this.own.get(bb), ...bb.children.flatMap((bb => this.subtree(this.model.nodes[bb])))]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L347-L351` → after: `L582-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L582-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L582-L590) · [Before (L347-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L347-L351)

```diff
-       frame(FF, cF) {
-         var IF;
-         let AF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.stopped) return !1;
-         if (!this.writePendingInput()) return !1;
+       worldMatrix(bb, Lb, Qb) {
+         let Yb = QL(LL(Lb ? Ub : {}), null);
+         const Vb = [];
+         for (let Sb = bb.part ? bb.node : this.parentOf(bb.node); Sb; Sb = this.parentOf(Sb)) Vb.unshift(Sb);
+         for (const Sb of Vb) Yb = QL(LL(Sb), Yb);
+         const Hb = LL(bb.part ? {} : bb.node);
+         return void 0 !== Qb && Hb.scale.fill(Qb), QL(Hb, Yb)
+       }
+       floats(bb) {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L353-L391` → after: `L592-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L592-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L592-L605) · [Before (L353-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L353-L391)

```diff
-           input: uF,
-           net: iF,
-           worker: bF,
-           cmd: oF
-         } = this.rings, rF = iF.cursor, GF = cF && !this.drawsHeld;
-         let kF = KF.N.Fatal;
-         const zF = uF.cursor,
-           SF = bF.cursor,
-           VF = oF.cursor;
-         let RF, pF = null;
-         const fF = this.handlers.onSends;
-         try {
-           const cF = (GF ? KF.hb.Draws : 0) | (AF ? KF.hb.NetAll : 0) | (fF ? KF.hb.StopForSends : 0);
-           kF = (0, YF.i)((() => {
-             let IF = this.core.frame(FF, zF, iF.cursor, SF, cF, VF);
-             for (; IF === KF.dd && fF;) {
- ... (23 more removed lines; see GitHub link above)
+           vertexAttributes: Lb,
+           vertexCount: Qb
+         } = bb.geometry;
+         return new Map(Lb.map((bb => [bb.kind, (0, Mb.f)(bb, Qb)])))
+       }
+       imageUrl(bb) {
+         return function(bb, Lb, Qb) {
+           let {
+             name: Yb
+           } = Lb;
+           return `data:${bb}${Yb}#image${Qb}`
+         }(this.uniqueRootUrl, this.fileInfo, bb)
+       }
+       textureDesc(bb, Lb) {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L393-L424` → after: `L607-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L607-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L607-L649) · [Before (L393-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L393-L424)

```diff
-         null !== aF && (this.lastHeader = aF);
-         const PF = null !== aF && kF !== KF.N.Fatal,
-           TF = PF && null !== xF ? xF[KF.ob.NetInKept] : 0,
-           dF = PF && TF <= rF && TF % 4 === 0 ? TF : null;
-         var XF, yF;
-         null !== aF && null !== dF && kF === KF.N.Errors && (null === (XF = (yF = this.handlers).onErrors) || void 0 === XF || XF.call(yF, aF));
-         const lF = null === dF ? UF : this.readEvents(rF);
-         if (iF.consume(rF - (null !== dF && void 0 !== dF ? dF : 0)), this.netKept = null !== dF && void 0 !== dF ? dF : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== pF) return this.crash(BF, void 0 === RF || RF instanceof sF.c ? pF.error : RF), !1;
-         if (void 0 !== RF || null === aF) return this.crashOn(BF, RF), !1;
-         if (CF) return this.crash(JF, null), !1;
-         const HF = this.headerView()[KF.ob.FrameDraw];
-         if (this.lastFrameKind = (0, QF.c)(GF, HF), kF === KF.N.Fatal) return this.crash(JF, null), !1;
-         if (null === dF) return this.crash(tF, `the core kept ${TF} of ${rF} net-in bytes`), !1;
-         if (this.eventWalker) {
-           if (this.stopped) return !1;
-           const FF = this.frameEvents,
- ... (16 more removed lines; see GitHub link above)
+         let {
+           texture: Yb,
+           transform: Vb
+         } = bb;
+         const {
+           sampler: Hb,
+           image: Sb
+         } = this.model.textures[Yb], {
+           bufferView: rb,
+           mimeType: fb,
+           name: mb
+         } = this.model.images[Sb], Ab = Vb && {
+           ...Vb.offset ? {
+             uOffset: Vb.offset[0],
+             vOffset: Vb.offset[1]
+           } : {},
+ ... (27 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L429-L445` → after: `L653-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L653-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L653-L676) · [Before (L429-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L429-L445)

```diff
-       handEnvEvents() {
-         for (const AF of this.graceEvents) {
-           if (this.stopped) return !1;
-           try {
-             var FF, cF;
-             null === (FF = (cF = this.handlers).onReconnectGrace) || void 0 === FF || FF.call(cF, AF)
-           } catch (sF) {
-             return this.crashOn(DF, sF), !1
-           }
-         }
-         for (const AF of this.envEvents) {
-           if (this.stopped) return !1;
-           try {
-             var IF, KF;
-             null === (IF = (KF = this.handlers).onEnvEvent) || void 0 === IF || IF.call(KF, AF)
-           } catch (sF) {
- ... (1 more removed lines; see GitHub link above)
+     }
+     async function VL(bb, Lb, Qb, Yb, Vb, Hb) {
+       let Sb = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+       const rb = function(bb, Lb, Qb) {
+           return "string" !== typeof Lb ? {
+             url: "",
+             rootUrl: bb,
+             name: Qb()
+           } : Lb ? Lb.startsWith("data:") ? {
+             url: Lb,
+             rootUrl: bb,
+             name: ""
+           } : bb ? {
+             url: bb + Lb,
+             rootUrl: bb,
+             name: Lb
+ ... (8 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L447-L451` → after: `L678-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L678-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L678-L694) · [Before (L447-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L447-L451)

```diff
-         }
-         return !this.stopped
-       }
-       setEventWalker(FF) {
-         this.eventWalker = FF
+         }(Qb, bb, Vb),
+         fb = {};
+       Lb.addPendingData(fb);
+       try {
+         const Qb = Eb(await async function(bb, Lb) {
+             return "string" !== typeof Lb ? Lb : bb.url.startsWith("data:") ? (0, ob.u)(bb.url) : await (0, ob.y)(bb.url)
+           }(rb, bb)),
+           fb = new YL(Qb, Yb, rb, function(bb, Lb) {
+             let {
+               rootUrl: Qb,
+               name: Yb
+             } = bb;
+             return !Qb.startsWith("file:") && Yb ? Qb : `${Qb}${Lb()}/`
+           }(rb, Vb));
+         return await Hb(fb), Lb.importedMeshesFiles && (Lb.loadingPluginName = "jR", Sb && Lb.importedMeshesFiles.push(rb.url)), fb
+       } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L453-L481` → after: `L696-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L696-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L696-L715) · [Before (L453-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L453-L481)

```diff
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: FF
-         } = this.rings;
-         try {
-           const cF = this.unsentUiPrefs;
-           cF && FF.writeRecord(KF.vb.UiPrefs, 0, cF.nametagCutDistance, 0, (0, KF.ve)(cF)) && (this.unsentUiPrefs = null);
-           const IF = this.unsentEnvPrefs;
-           IF && FF.writeRecord(KF.vb.EnvPrefs, (0, KF.Zd)(IF), IF.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
-           const sF = this.unsentLookPrefs;
-           sF && FF.writeRecord(KF.vb.Sensitivity, 0, sF.mouse, sF.touch, (0, kF.m)(sF.fovPercent)) && (this.unsentLookPrefs = null);
-           let AF = 0;
-           for (const {
-               aux: KF,
-               payload: uF
- ... (13 more removed lines; see GitHub link above)
+     }
+     var HL = Qb(41056),
+       SL = Qb(40886),
+       rL = Qb(41493);
+ 
+     function fL(bb) {
+       if (null === bb || void 0 === bb || !bb.min || !bb.max) return null;
+       const [Lb, Qb, Yb] = bb.min, [Vb, Hb, Sb] = bb.max, {
+         BoundingInfo: rb,
+         jG: fb
+       } = (0, HL.d)();
+       return new rb(new fb(Lb, Qb, Yb), new fb(Vb, Hb, Sb))
+     }
+ 
+     function mL(bb) {
+       (0, SL.c)(bb) || (bb.geometry && bb.geometry.useBoundingInfoFromGeometry ? bb._updateBoundingInfo() : bb.refreshBoundingInfo(!0, !0))
+ ... (4 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L483-L484` → after: `L717-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L717-L719) · [Before (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L483-L484)

```diff
-       setHoldDraws(FF) {
-         this.drawsHeld = FF
+       viewBytes(bb) {
+         let Lb = this.viewData.get(bb.index);
+         return Lb || (Lb = this.bufferData.then((() => bb.bytes)), this.viewData.set(bb.index, Lb)), Lb
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L486-L489` → after: `L721-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L721-L723) · [Before (L486-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L486-L489)

```diff
-       setUiPrefs(FF) {
-         this.unsentUiPrefs = {
-           ...FF
-         }
+       viewBuffer(bb) {
+         let Lb = this.viewBuffers.get(bb.index);
+         return Lb || (Lb = this.viewBytes(bb).then((bb => new((0, HL.d)().VF)(this.hT.MG(), bb, !1))), this.viewBuffers.set(bb.index, Lb)), Lb
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L491-L498` → after: `L725-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L725-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L725-L733) · [Before (L491-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L491-L498)

```diff
-       setEnvPrefs(FF) {
-         this.unsentEnvPrefs = {
-           ...FF
-         }
-       }
-       setLookPrefs(FF) {
-         this.unsentLookPrefs = {
-           ...FF
+       vertexBuffer(bb, Lb) {
+         const {
+           kind: Qb,
+           data: Yb
+         } = Lb, Vb = `${bb.index}:${Qb}`;
+         let Hb = this.vertexBuffers.get(Vb);
+         if (!Hb) {
+           const Sb = bb.bufferView;
+           Hb = Sb ? this.viewBuffer(Sb).then((bb => this.layoutVertexBuffer(bb, Lb))) : Promise.resolve(Yb).then((bb => new((0, HL.d)().VertexBuffer)(this.hT.MG(), bb, Qb, !1))), this.vertexBuffers.set(Vb, Hb)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L501-L553` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L737) · [Before (L501-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L501-L553)

```diff
-       queueOptions(FF, cF) {
-         return !this.isStopped && (cF.byteLength > KF._b.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
-           aux: FF,
-           payload: cF
-         }), !0))
-       }
-       setChunkCap(FF) {
-         return this.callCore("setChunkCap", null, (cF => cF.ZiF(FF)))
-       }
-       shedMemory(FF) {
-         const cF = this.callCore("shedMemory", null, (cF => cF.IbF(FF)));
-         return 0 === cF ? null : cF
-       }
-       releaseLeftGame() {
-         this.callCore("releaseLeftGame", void 0, (FF => {
-           FF.LiF()
- ... (37 more removed lines; see GitHub link above)
+       layoutVertexBuffer(bb, Lb) {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L555-L557` → after: `L739-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L739-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/266.js#L739-L744) · [Before (L555-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/266.js#L555-L557)

```diff
-           blocks: cF,
-           counts: IF,
-           values: KF
+           kind: Qb,
+           offset: Yb,
+           stride: Vb,
+           components: Hb,
+           glType: Sb,
+           isNormalized: rb
```
