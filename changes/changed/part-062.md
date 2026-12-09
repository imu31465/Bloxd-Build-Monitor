# Changed — Bundle Modifications Report (Part 062 / 133)

- **Updated at**: `2026-12-10T00:50 JST`
- **Part**: `62 / 133` (**294** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 061](part-061.md) · [Part 063 →](part-063.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/256.js` (i61msn.7a9e44af → 8wx45.6e265ffb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/256.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1)

#### 46. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L684-L687` → after: `L243-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L243-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L243-L245) · [Before (L684-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L684-L687)

```diff
-       scheduleFeed() {
-         this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
-           this.isFeedScheduled = !1, this.feed()
-         })))
+       resize() {
+         for (var tt, pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
+         this.size = ht, null === (tt = this.opened) || void 0 === tt || tt.resize(...ht)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L689-L697` → after: `L247-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L247-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L247-L249) · [Before (L689-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L689-L697)

```diff
-       feed() {
-         if (!this.isHeld && (this.waiting = this.waiting.filter((PP => !GP.i.joinAchievement((JP => IP(JP, PP))))), !this.options.isAchievementsMenuOpen()))
-           for (; this.waiting.length > 0 && GP.i.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
-             const [PP, ...JP] = this.waiting;
-             this.waiting = JP, GP.i.showAchievement("moreUnlocks" === PP.kind && 1 === PP.events.length ? {
-               kind: "unlock",
-               event: PP.events[0]
-             } : PP)
-           }
+       close() {
+         var tt;
+         this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L753-L755` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L253-L254) · [Before (L753-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L753-L755)

```diff
-       constructor(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.fetchRarities = PP, this.now = JP, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+       constructor() {
+         this.host = null, this.makeDefault = null
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L757-L758` → after: `L256-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L256-L257) · [Before (L757-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L757-L758)

```diff
-       get() {
-         return this.rarities
+       setHost(tt) {
+         this.host = tt
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L760-L762` → after: `L259-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L259-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L259-L265) · [Before (L760-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L760-L762)

```diff
-       subscribe(PP) {
-         return this.listeners.add(PP), () => {
-           this.listeners.delete(PP)
+       setDefaultHost(tt) {
+         this.makeDefault = tt
+       }
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L765-L773` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L269-L270) · [Before (L765-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L765-L773)

```diff
-       load() {
-         const PP = this.now();
-         this.mocked || this.fetching || null !== this.fetchedAtMs && PP - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = PP, this.fetchRarities().then((PP => {
-           this.mocked || this.set(sP(PP))
-         }), (PP => {
-           console.error("Failed to load achievement rarities", PP)
-         })).finally((() => {
-           this.fetching = !1
-         })))
+       openMob(tt) {
+         return new Ut(this.current().openMob(tt))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L775-L776` → after: `L272-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L272-L273) · [Before (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L775-L776)

```diff
-       setMock(PP) {
-         this.mocked = !0, this.set(sP(PP))
+       openPet(tt) {
+         return new Ut(this.current().openPet(tt))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L778-L780` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L275-L276) · [Before (L778-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L778-L780)

```diff
-       set(PP) {
-         this.rarities = PP;
-         for (const JP of this.listeners) JP()
+       openMobLineup(tt) {
+         return new Ut(this.current().openMobLineup(tt))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L782-L995` → after: `L278-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L278-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L278-L285) · [Before (L782-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L782-L995)

```diff
-     }((async () => SP.e.makeSocialApiRequest("/social/get-achievement-rarity", await GP.userContextManager.getCurrentUserContext())));
- 
-     function gP() {
-       const [PP, JP] = (0, AP.useState)((() => IP.get()));
-       return (0, AP.useEffect)((() => (IP.load(), JP(IP.get()), IP.subscribe((() => {
-         JP(IP.get())
-       })))), []), PP
-     }
-     const jP = (0, AP.createContext)(null);
- 
-     function vP() {
-       const PP = (0, AP.useContext)(jP),
-         {
-           gameState: JP
-         } = (0, lP.q)(["gameState"]),
-         {
- ... (198 more removed lines; see GitHub link above)
+       client() {
+         return this.current().client
+       }
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
+       }
+       openCharacter(tt, pt) {
+         return new Gt(this.current().openCharacter(tt, pt))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L1007` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L289) · [Before (L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L1007)

```diff
-   45545: (PP, JP, RP) => {
+   37499: (tt, pt, ht) => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L1009-L1010` → after: `L291-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L291-L293) · [Before (L1009-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L1009-L1010)

```diff
-       d: () => SP,
-       e: () => sP
+       e: () => Lt.c,
+       g: () => bt,
+       j: () => Lt.g
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L1012-L1018` → after: `L295-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L295-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L295-L303) · [Before (L1012-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L1012-L1018)

```diff
-     var AP = RP(4063);
- 
-     function fP(PP, JP) {
-       let RP = 0;
-       for (const sP in PP.unlocks) {
-         var fP;
-         (null === (fP = (0, AP.i)(sP)) || void 0 === fP ? void 0 : fP.scope) === JP && RP++
+     var Lt = ht(37503);
+     class Rt {
+       constructor(tt) {
+         this.load = tt, this.loaded = null, this.loading = null
+       }
+       run(tt) {
+         return null !== this.loaded ? tt(this.loaded) : (this.loading ??= this.load().then((tt => (this.loaded = tt, tt)), (tt => {
+           throw this.loading = null, tt
+         })), this.loading.then(tt))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L1022-L1055` → after: `L306-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L306-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L306-L320) · [Before (L1022-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L1022-L1055)

```diff
- 
-     function sP(PP) {
-       const {
-         creatorSet: JP
-       } = PP, RP = [];
-       if (JP) {
-         const {
-           scope: sP,
-           name: SP
-         } = JP.game, GP = JP.achievements.map((JP => {
-           const RP = (0, AP.d)(sP, JP.id),
-             fP = Object.hasOwn(PP.unlocks, RP) ? PP.unlocks[RP] : null,
-             SP = Object.hasOwn(PP.counters, RP) ? PP.counters[RP] : 0;
-           return {
-             key: RP,
-             scope: sP,
- ... (18 more removed lines; see GitHub link above)
+     class At {
+       constructor() {
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Rt((() => Promise.all([ht.e(94), ht.e(127), ht.e(305), ht.e(304), ht.e(328), ht.e(329), ht.e(98), ht.e(95), ht.e(99), ht.e(326), ht.e(96), ht.e(97), ht.e(336), ht.e(330), ht.e(335), ht.e(333), ht.e(325), h … [truncated]
+       }
+       openMob(tt) {
+         return this.mobScene.run((pt => pt.openMobPreview(tt)))
+       }
+       openPet(tt) {
+         return this.mobScene.run((pt => pt.openPetPreview(tt)))
+       }
+       openMobLineup(tt) {
+         return this.mobScene.run((pt => pt.openMobLineupPreview(tt)))
+       }
+       openCharacter(tt, pt) {
+         return this.characterScene.run((ht => ht.openCharacterPreview(tt, pt)))
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L1068-L1075` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L324-L325) · [Before (L1068-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L1068-L1075)

```diff
-     function SP(PP, JP) {
-       const RP = (0, AP.i)(JP);
-       if (!RP || !(0, AP.g)(RP.scope)) return null;
-       const [fP] = sP(PP), SP = null !== fP && void 0 !== fP && fP.current && fP.scope === RP.scope ? fP.achievements.find((PP => PP.key === JP)) : void 0;
-       return SP ? {
-         ...SP,
-         gameName: fP.name
-       } : null
+     function bt(tt) {
+       return Lt.g.openMobLineup(tt)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L1077-L1084` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L327-L328) · [Before (L1077-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L1077-L1084)

```diff
-   },
-   37218: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => AP
-     });
-     const AP = 10
-   },
-   45539: () => {}
+     Lt.g.setDefaultHost((() => new At))
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/257.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/257.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775)

#### 1. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L2)

```diff
- export const ids = [254, 257];
+ export const ids = [257];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L4)

```diff
-   55252: (PP, JP, RP) => {
+   40297: (tt, pt, ht) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L6-L7)

```diff
-       GameAchievementsPanel: () => mP,
-       default: () => WP
+       GiftOpening: () => Up
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L9-L11` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L8-L9) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L9-L11)

```diff
-     RP(39906);
-     var AP = RP(71),
-       fP = RP(1337),
+     var Lt = ht(64),
+       Rt = ht(1330),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L13-L28` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L11-L27) · [Before (L13-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L13-L28)

```diff
-       SP = RP(1316),
-       GP = RP(39921),
-       lP = RP(45458),
-       wP = RP(1442),
-       IP = RP(45442),
-       gP = RP(1784),
-       jP = RP(1706),
-       vP = RP(45476),
-       yP = RP(45524),
-       zP = (RP(45539), RP(4067)),
-       pP = RP(39917),
-       xP = RP(45504),
-       LP = RP(45518),
-       HP = RP(45527),
-       ZP = RP(39930),
-       nP = RP(1536);
+       bt = ht(1418),
+       Ut = ht(22),
+       Gt = ht(1797),
+       et = ht(37510),
+       kt = ht(6434),
+       mt = ht(1762),
+       Tt = ht(1679),
+       Ot = ht(3907),
+       rt = ht(4448),
+       ft = ht(3896),
+       Kt = ht(1345),
+       it = ht(5507),
+       qt = ht(1504);
+     const ot = {
+       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
+       sweater: "\u2744"
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L32-L33` → after: `L31-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L31-L36) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L32-L33)

```diff
-         view: JP,
-         className: RP
+         wrap: pt,
+         className: ht,
+         rootRef: Lt,
+         bodyRef: Rt,
+         lidRef: bt,
+         seamRef: Ut
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L37-L41` → after: `L116-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L116-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L116-L119) · [Before (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L37-L41)

```diff
-       } = (0, wP.A)(), fP = (0, ZP.s)(AP, JP);
-       return null !== fP && (0, nP.jsx)("span", {
-         className: sP()("AchievementProgressNote", RP),
-         title: AP("achievements:progressLimitDetail"),
-         children: fP
+       } = (0, bt.A)(), Rt = (0, Yt.g)(null !== (pt = tt.message) && void 0 !== pt ? pt : "");
+       return null === Rt ? null : Lt(Rt.key, {
+         name: tt.recipientName,
+         tier: null !== (ht = tt.tierLabel) && void 0 !== ht ? ht : ""
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L48-L49` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L125-L126) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L48-L49)

```diff
-         view: JP,
-         context: RP
+         gift: pt,
+         shown: ht
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L52-L56` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L129-L130) · [Before (L52-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L52-L56)

```diff
-         t: AP,
-         selectedLanguage: fP
-       } = (0, wP.A)(), SP = null === JP.unlockedAt, GP = (0, ZP.l)(AP, JP), lP = SP || JP.toClaim ? (0, ZP.P)(AP, fP.code, JP.xp) : null, IP = RP.rarities.get(JP.key), gP = (0, LP.g)(AP, fP.code, JP, Date.now()), vP = null === RP.claims && JP.scope !== zP.nb ? AP("achievements:cl … [truncated]
-         game: (0, ZP.A)(AP, JP.scope)
-       }) : AP("achievements:toClaimTag");
+         t: Lt
+       } = (0, bt.A)(), Rt = Mt(pt);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L58-L59` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L132-L133) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L58-L59)

```diff
-         className: sP()("AchievementRow", (0, xP.e)(JP.difficulty), {
-           Locked: SP
+         className: At()("GiftOpeningCard", {
+           GiftOpeningCardShown: ht
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L61-L113` → after: `L135-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L135-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L135-L143) · [Before (L61-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L61-L113)

```diff
-         children: [(0, nP.jsx)(pP.b, {
-           className: "AchievementRowIcon",
-           scope: JP.scope,
-           id: JP.id,
-           locked: SP,
-           hidden: JP.hidden
-         }), (0, nP.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, nP.jsxs)("div", {
-             className: "AchievementRowHeading",
-             children: [(0, nP.jsxs)("span", {
-               className: "AchievementRowTitle",
-               children: [(0, ZP.J)(AP, JP), JP.tier && (0, nP.jsx)("span", {
-                 className: "AchievementRowTier",
-                 title: (0, ZP.E)(AP, JP.tier),
-                 children: `${(0,TP.u)(JP.tier.index)}/${(0,TP.u)(JP.tier.count)}`
- ... (37 more removed lines; see GitHub link above)
+         children: [(0, qt.jsx)("div", {
+           className: "GiftOpeningItem SmallTextBold",
+           children: Dt(Lt, pt.items)
+         }), null !== Rt && (0, qt.jsx)("div", {
+           className: "GiftOpeningCardMessage SmallTextLight",
+           children: Rt
+         }), (0, qt.jsx)("div", {
+           className: "GiftOpeningFrom SmallTextLight",
+           children: pt.senderName
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L120` → after: `L150-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L150-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L150-L165) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L120)

```diff
-         secrets: JP
+         gift: pt
+       } = tt;
+       const ht = Mt(pt);
+       return null === ht ? null : (0, qt.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${ht}"`
+       })
+     }
+ 
+     function lt(tt) {
+       let {
+         gift: pt,
+         preview: ht,
+         analyticsValue: Lt,
+         onReplay: Rt,
+         onClose: At
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L123-L125` → after: `L168-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L168-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L168-L171) · [Before (L123-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L123-L125)

```diff
-         t: RP,
-         selectedLanguage: AP
-       } = (0, wP.A)();
+         t: et
+       } = (0, bt.A)(), {
+         gameState: kt
+       } = (0, Ut.l)(["gameState"]), Ot = !ht && pt.items.cosmeticPacks.length > 0 && !(0, Ut.d)(kt);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L127-L152` → after: `L173-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L173-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L173-L197) · [Before (L127-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L127-L152)

```diff
-         className: "AchievementRow Locked AchievementSecretsRow",
-         children: [(0, nP.jsx)(pP.b, {
-           className: "AchievementRowIcon",
-           scope: JP[0].scope,
-           id: JP[0].id,
-           locked: !0,
-           hidden: !0
-         }), (0, nP.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, nP.jsx)("span", {
-             className: "AchievementRowTitle",
-             children: 1 === JP.length ? RP("achievements:secretCountOne") : RP("achievements:secretCountMany", {
-               count: JP.length.toLocaleString(AP.code)
-             })
-           }), (0, TP.k)(JP).map((PP => {
-             let [JP, fP] = PP;
- ... (10 more removed lines; see GitHub link above)
+         className: "GiftOpeningButtons",
+         children: [ht && (0, qt.jsxs)(mt.e, {
+           className: "GiftOpeningButton",
+           touchPressOn: "pointerup",
+           onClick: Rt,
+           children: [(0, qt.jsx)(Tt.e, {
+             name: "rotate-right"
+           }), " ", et("giftOpening:replay")]
+         }), Ot && (0, qt.jsx)(mt.e, {
+           className: "GiftOpeningButton",
+           padDefaultFocus: !0,
+           touchPressOn: "pointerup",
+           onClick: () => {
+             (0, Gt.reportAnalyticsClick)({
+               id: "gift.open_customise",
+               value: Lt
+ ... (9 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L156-L157` → after: `L201-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L201-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L201-L598) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L156-L157)

```diff
-     var YP = RP(39941);
-     const iP = 6;
+     var Xt = ht(40304);
+     const st = {
+         1: "harp_pling",
+         2: "exp_levelup",
+         3: "trumpetFlare"
+       },
+       dt = {
+         wobble: "chestClose",
+         pop: "chestOpen",
+         sparkle: "exp_collect"
+       },
+       Wt = {
+         wobble: .55,
+         pop: .8,
+         sparkle: .4,
+         sting: .7
+ ... (382 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L160-L177` → after: `L601-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L601-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L601-L626) · [Before (L160-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L160-L177)

```diff
-       var JP;
-       let {
-         gameNameWithVariation: RP,
-         inEventPanel: AP
-       } = PP;
-       const fP = function(PP) {
-           var JP;
-           return null !== (JP = GP.g.getAchievementSetsForGame((0, SP.f)(PP, !0))[0]) && void 0 !== JP ? JP : null
-         }(RP),
-         sP = (0, YP.f)(fP && {
-           achScope: fP.scope
-         }),
-         wP = "loaded" === sP.status ? sP.response : null;
-       return fP && null !== (null === wP || void 0 === wP ? void 0 : wP.achView) && (0, lP.h)(null !== (JP = null === wP || void 0 === wP ? void 0 : wP.achReleasedScopes) && void 0 !== JP ? JP : lP.e.releasedSets, fP.scope) ? (0, nP.jsx)(mP, {
-         set: fP,
-         response: wP,
- ... (2 more removed lines; see GitHub link above)
+       const pt = Zt[tt];
+       return {
+         ...pt,
+         burstAt: pt.chargeMs + pt.hitStopMs
+       }
+     }
+     const Nt = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
+ 
+     function wt(tt, pt, ht) {
+       const Lt = document.createElement("canvas"),
+         Rt = Math.ceil(tt * pt);
+       Lt.width = Rt, Lt.height = Rt;
+ ... (10 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L182-L184` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L896) · [Before (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L182-L184)

```diff
-         set: JP,
-         response: RP,
-         inEventPanel: fP
+         request: pt
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L187-L213` → after: `L899-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L899-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L899-L1042) · [Before (L187-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L187-L213)

```diff
-         t: SP,
-         selectedLanguage: GP
-       } = (0, wP.A)(), [zP, pP] = (0, AP.useState)(!1), xP = (0, AP.useMemo)((() => function(PP) {
-         var JP, RP, AP, fP, sP, SP, GP, wP;
-         return (0, IP.c)({
-           hasRecord: null !== PP,
-           releasedScopes: null !== (JP = null === PP || void 0 === PP ? void 0 : PP.achReleasedScopes) && void 0 !== JP ? JP : lP.e.releasedSets,
-           scopes: [],
-           rewardScopes: [],
-           unlocks: null !== (RP = null === PP || void 0 === PP || null === (AP = PP.achOwnSet) || void 0 === AP ? void 0 : AP.achUnlocks) && void 0 !== RP ? RP : {},
-           claims: null !== (fP = null === PP || void 0 === PP || null === (sP = PP.achOwnSet) || void 0 === sP ? void 0 : sP.achClaims) && void 0 !== fP ? fP : {},
-           counters: null !== (SP = null === PP || void 0 === PP || null === (GP = PP.achOwnSet) || void 0 === GP ? void 0 : GP.achCounters) && void 0 !== SP ? SP : {},
-           showcase: null !== (wP = null === PP || void 0 === PP ? void 0 : PP.achView.achShowcase) && void 0 !== wP ? wP : [],
-           creatorGames: [],
-           creatorSet: null,
-           companions: {}
- ... (11 more removed lines; see GitHub link above)
+         t: ht
+       } = (0, bt.A)(), {
+         userContext: Rt
+       } = (0, Kt.d)(), {
+         gift: ot,
+         preview: Yt
+       } = pt, {
+         isTouchScreen: Bt
+       } = (0, Ut.l)(["isTouchScreen"]), Dt = function(tt) {
+         var pt;
+         const ht = nt.g.find((pt => pt.id === tt));
+         return null !== (pt = null === ht || void 0 === ht ? void 0 : ht.id) && void 0 !== pt ? pt : "classic"
+       }(ot.wrap), Mt = (st = ot.gems) >= vt[3] ? 3 : st >= vt[2] ? 2 : 1;
+       var st;
+       const dt = `${Dt}:t${Mt}`,
+         [Wt] = (0, Lt.useState)((() => function(tt, pt) {
+ ... (128 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L215-L232` → after: `L1044-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L1044-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L1044-L1052) · [Before (L215-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L215-L232)

```diff
-           className: "GameAchievementsPanelCard",
-           children: [(0, nP.jsxs)("div", {
-             className: "GameAchievementsPanelHeader",
-             children: [(0, nP.jsxs)("h2", {
-               className: "GameAchievementsPanelTitle",
-               children: [(0, nP.jsx)(jP.b, {
-                 name: "trophy"
-               }), SP("achievements:tab")]
-             }), null !== RP && DP.total > 0 && (0, nP.jsx)(yP.b, {
-               value: DP.unlocked,
-               target: DP.total,
-               compact: !0
-             }), null === RP && DP.total > 0 && (0, nP.jsx)("span", {
-               className: "GameAchievementsPanelCount",
-               children: SP("achievements:gameToEarn", {
-                 count: DP.total.toLocaleString(GP.code)
- ... (2 more removed lines; see GitHub link above)
+           className: At()("GiftOpening", `GiftOpeningTier${Mt}`, `GiftOpeningPhase_${Pt}`, {
+             GiftOpeningDrawn: xt
+           }),
+           style: Op,
+           ref: Up.shake,
+           children: [(0, qt.jsx)("div", {
+             className: "GiftOpeningBackdrop"
+           }), (0, qt.jsx)("div", {
+             className: "GiftOpeningRays"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L234-L239` → after: `L1054-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L1054-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L1054-L1101) · [Before (L234-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L234-L239)

```diff
-             className: "GameAchievementsPanelList",
-             children: [(zP ? HP : HP.slice(0, iP)).map((PP => (0, nP.jsx)(hP, {
-               view: PP,
-               context: YP
-             }, PP.key))), zP && ZP.length > 0 && (0, nP.jsx)(aP, {
-               secrets: ZP
+             className: "GiftOpeningStage",
+             children: [(0, qt.jsx)("div", {
+               className: "GiftOpeningBeam",
+               ref: Up.beam
+             }), (0, qt.jsxs)("div", {
+               className: "GiftOpeningCharacter",
+               ref: Up.character,
+               children: [(0, qt.jsx)(Lt.Suspense, {
+                 fallback: null,
+                 children: (0, qt.jsx)(rt.d, {
+                   ref: St,
+                   framing: "store",
+                   owner: "other",
+                   turntableFromYaw: mp ? null : et.e.store.yaw,
+                   onNoWebGl: () => {
+                     ct(!0)
+ ... (32 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L241-L242` → after: `L1103-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L1103-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L1103-L1129) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L241-L242)

```diff
-           }), WP && (0, nP.jsx)(gP.O, {
-             className: "GameAchievementsPanelMore SmallTextLight",
+           }), (0, qt.jsx)("canvas", {
+             className: "GiftOpeningFx",
+             ref: Up.canvas
+           }), (0, qt.jsx)("div", {
+             className: "GiftOpeningFlash",
+             ref: Up.flash
+           }), mp && (0, qt.jsxs)("div", {
+             className: "GiftOpeningTitle",
+             children: [(0, qt.jsx)("div", {
+               className: "SmallTextBold",
+               children: ht("giftOpening:sentYou", {
+                 name: ot.senderName
+               })
+             }), (0, qt.jsx)(jt, {
+               gift: ot
+             })]
+ ... (11 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L244` → after: `L1131-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L1131-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L1131-L1145) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L244)

```diff
-               pP(!zP)
+               var tt;
+               ("wait" !== Pt || kp) && (null === (tt = Jt.current) || void 0 === tt || tt.tap())
+             }
+           }), Tp && (0, qt.jsxs)(mt.h, {
+             className: "GiftOpeningSkip",
+             onClick: ep,
+             children: [ht("giftOpening:skip"), " ", (0, qt.jsx)(Tt.e, {
+               name: "arrow-right"
+             })]
+           }), "done" === Pt && (0, qt.jsx)(lt, {
+             gift: ot,
+             preview: Yt,
+             analyticsValue: dt,
+             onReplay: () => {
+               wt(Zt + 1)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L246-L248` → after: `L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L1147) · [Before (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L246-L248)

```diff
-             children: zP ? SP("achievements:showLess") : SP("achievements:showAll", {
-               count: LP.length.toLocaleString(GP.code)
-             })
+             onClose: Gp
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L254` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L1153) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L254)

```diff
-   37218: (PP, JP, RP) => {
+   37510: (tt, pt, ht) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L258` → after: `L1157-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L1157-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/257.js#L1157-L1461) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/257.js#L258)

```diff
-     const AP = 10
+     const Lt = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       Rt = {
+         ...Lt,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+       At = {
+         player: Lt,
+         store: Rt,
+         showcase: {
+           ...Rt,
+ ... (289 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/258.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/258.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44)

#### 1. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L2)

```diff
- export const ids = [258, 654];
+ export const ids = [258];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L4)

```diff
-   57163: (PP, JP, RP) => {
+   40292: (tt, pt, ht) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L6)

```diff
-       CharacterCustomisationUI: () => xJ
+       default: () => Lp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L8-L61` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L8-L15) · [Before (L8-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L8-L61)

```diff
-     var AP = RP(71),
-       fP = RP(3609),
-       sP = RP(5666),
-       SP = RP(5632),
-       GP = RP(1357),
-       lP = RP(1364),
-       wP = RP(1337),
-       IP = RP.n(wP),
-       gP = RP(795),
-       jP = RP(752),
-       vP = RP(741),
-       yP = RP(445),
-       zP = RP(1442),
-       pP = RP(2951),
-       xP = RP(1918),
-       LP = RP(4154),
- ... (38 more removed lines; see GitHub link above)
+     var Lt = ht(64);
+     const Rt = "newPlayerDeal",
+       At = 36e5,
+       bt = [4, 12, 20, 20, 30];
+     const Ut = 12 * At;
+ 
+     function Gt(tt) {
+       return tt - Ut
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L63-L127` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L17-L20) · [Before (L63-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L63-L127)

```diff
-     class qP extends NP.e {
-       constructor() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new kP;
-         super("saved outfits", (async JP => {
-           const RP = PP.isFor(JP.whamm),
-             AP = new Map(PP.slots),
-             fP = await cP.e.getSavedOutfits(JP);
-           return RP ? PP.overlay(fP, AP) : fP
-         })), this.unsaved = PP, this.started = !1, this.sending = !1
-       }
-       ensureLoaded() {
-         if (this.started) {
-           if (!this.getState().failed) return
-         } else this.started = !0, this.watchAccount();
-         this.refresh()
-       }
- ... (49 more removed lines; see GitHub link above)
+ 
+     function et(tt, pt, ht) {
+       const Lt = Gt(ht);
+       return pt >= Lt && pt < ht && (null === tt.lastShownAt || tt.lastShownAt < Lt)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L129-L131` → after: `L22-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L22-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L22-L59) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L129-L131)

```diff
-     const eP = new qP;
-     var dP = RP(1658),
-       KP = RP(1536);
+ 
+     function kt(tt, pt) {
+       const {
+         arrival: ht,
+         now: Lt,
+         endsAt: Rt,
+         playedOnDevice: Ut
+       } = pt;
+       return !(Lt >= Rt || !Ut) && (!(!et(tt, Lt, Rt) && 0 !== tt.shownCount && null !== tt.lastShownAt) || "open" === ht && Lt - tt.lastShownAt >= (Gt = tt.shownCount, bt[Math.min(Math.max(Gt, 1), bt.length) - 1] * At));
+       var Gt
+     }
+     var mt = ht(424),
+       Tt = ht(1797),
+       Ot = ht(22),
+       rt = ht(2477),
+       ft = ht(4346),
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L135-L136` → after: `L63-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L63-L65) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L135-L136)

```diff
-         wornOutfit: JP,
-         onApply: RP
+         shownView: pt,
+         close: ht,
+         shownAt: Rt
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L140-L156` → after: `L69-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L69-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L69-L88) · [Before (L140-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L140-L156)

```diff
-       } = (0, zP.A)(), {
-         accountId: sP,
-         data: SP
-       } = (0, NP.j)(eP, !1), {
-         userContext: lP
-       } = (0, GP.e)();
- 
-       function wP(PP) {
-         var RP;
-         (0, HP.d)(null !== (RP = eP.getState().data) && void 0 !== RP ? RP : [], JP, PP) ? FP.i.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }): eP.save(PP, JP)
-       }
-       return (0, AP.useEffect)((() => {
-         eP.ensureLoaded()
-       }), []), null === SP || sP !== lP.whamm ? null : (0, KP.jsxs)("div", {
- ... (1 more removed lines; see GitHub link above)
+       } = (0, dt.A)(), bt = (0, Xt.L)(), {
+         purchaseUnderWay: Ut,
+         notice: Gt,
+         needsLogin: et,
+         buyPack: kt
+       } = (0, Ft.c)("popup", (() => {
+         ht(!1)
+       })), mt = null === bt;
+       (0, Lt.useEffect)((() => {
+         mt && ht(!1)
+       }), [mt, ht]);
+       const Tt = null !== bt && void 0 !== bt ? bt : pt;
+       (0, Lt.useLayoutEffect)((() => {
+         Rt.current = performance.now()
+       }), [Rt]);
+       const Ot = tt => {
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L158-L159` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L90-L91) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L158-L159)

```diff
-           className: "CharCustomisationGroupLabel",
-           children: fP("homePage:myOutfits")
+           className: "NewPlayerDealPopupTitle",
+           children: At("newPlayerDeal:title")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L161-L224` → after: `L93-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L93-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L93-L125) · [Before (L161-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L161-L224)

```diff
-           className: "CharacterPresetsGrid SavedOutfitsGrid",
-           children: SP.map(((PP, AP) => {
-             const SP = (0, HP.l)(PP);
-             return (0, KP.jsxs)("div", {
-               className: IP()("SavedOutfitSlot", {
-                 SavedOutfitSlotFilled: !SP
-               }),
-               children: [(0, KP.jsxs)("div", {
-                 ...(0, DP.X)(),
-                 role: SP ? "button" : "link",
-                 "data-pad-focusable": !0,
-                 className: IP()("CharacterPresetCard SavedOutfitCard", {
-                   SavedOutfitCardEmpty: SP,
-                   CharacterPresetCardActive: !SP && (0, HP.g)(PP, JP)
-                 }),
-                 onClick: () => {
- ... (48 more removed lines; see GitHub link above)
+           className: "NewPlayerDealPopupSub",
+           children: At("newPlayerDeal:samePrice")
+         }), (0, nt.jsx)(Pt.d, {
+           className: "NewPlayerDealClockBig",
+           endsAt: Tt.endsAt,
+           children: (0, nt.jsx)("span", {
+             className: "NewPlayerDealClockLimit",
+             children: At("newPlayerDeal:limit")
+           })
+         }), (0, nt.jsx)(Pt.g, {
+           view: Tt,
+           needsLogin: et,
+           busy: Ut,
+           highlight: null,
+           lit: !0,
+           limitBelow: !1,
+ ... (17 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L242-L247` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L132-L133) · [Before (L242-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L242-L247)

```diff
-         YA: JP,
-         iA: RP,
-         missingRanks: AP,
-         playerRanks: fP,
-         canBuy: sP,
-         closePopup: SP
+         arm: pt,
+         children: ht
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L249-L313` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L135-L137) · [Before (L249-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L249-L313)

```diff
-       const {
-         t: GP
-       } = (0, zP.A)(), lP = (0, TP.r)(Date.now()), wP = vP.n.find((PP => fP.includes(PP.rank))), IP = GP((void 0 === wP ? lP : (0, TP.l)(wP.id)).nameKey), {
-         title: gP,
-         subtitle: yP,
-         textOpts: pP,
-         soldRankUnlocks: xP
-       } = function(PP, JP, RP, AP) {
-         const fP = PP.find((PP => !(0, vP.g)(vP.n, PP)));
-         if (void 0 === fP) return {
-           title: RP.unlockWithKey,
-           soldRankUnlocks: !0
-         };
-         if ("youtuber" === fP) return {
-           title: "homePage:youtuberCape",
-           subtitle: "homePage:youtuberCapeHow",
- ... (49 more removed lines; see GitHub link above)
+       return (0, Lt.useEffect)((() => {
+         (0, Xt.B)(!0)
+       }), []), (0, Xt.N)(pt, "popup"), ht
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L318-L320` → after: `L140-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L140-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L140-L165) · [Before (L318-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L318-L320)

```diff
-     function EP(PP, JP) {
-       const RP = (0, pP.j)(PP, JP);
-       return void 0 === (null === RP || void 0 === RP ? void 0 : RP.colourGroup) ? null : `${RP.cosmeticPack}_${PP}_${RP.colourGroup}`
+     function yt(tt) {
+       let pt = null;
+       const ht = {
+         current: 1 / 0
+       };
+       let Lt = () => {};
+       It.NotificationProvider.showCustomPopup({
+         body: Rt => (Lt = Rt, (0, nt.jsx)(Zt, {
+           arm: tt.arm,
+           children: (0, nt.jsx)(vt, {
+             shownView: tt,
+             close: tt => {
+               pt ??= tt, Rt()
+             },
+             shownAt: ht
+           })
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L323-L330` → after: `L172-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L172-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L172-L179) · [Before (L323-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L323-L330)

```diff
-     function uP(PP, JP) {
-       const RP = new Set,
-         AP = new Set;
-       for (const fP of Object.keys(pP.f[PP])) {
-         const sP = EP(PP, fP);
-         null !== sP && ((0, VP.t)(PP, fP, JP) ? AP : RP).add(sP)
-       }
-       return new Set([...RP].filter((PP => AP.has(PP))))
+     function Vt(tt) {
+       const pt = Date.now() + Ht;
+       return new Promise((ht => {
+         const Lt = () => {
+           tt() ? (0, Mt.g)() || It.NotificationProvider.hasPopup() || (0, Dt.l)() || (0, Xt.p)() || null !== Ot.b.get("openEverythingMenuName") ? Date.now() > pt ? ht(!1) : setTimeout(Lt, xt) : ht(!0) : ht(!1)
+         };
+         Lt()
+       }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L333` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L185) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L333)

```diff
-     function PJ(PP, JP, RP) {
+     function St(tt, pt) {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L335-L338` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L187) · [Before (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L335-L338)

```diff
-       const fP = (0, pP.j)(PP, JP);
-       if (void 0 === (null === fP || void 0 === fP ? void 0 : fP.colourGroup)) return null;
-       const sP = null === (AP = YP.e[fP.cosmeticPack].colourGroups) || void 0 === AP ? void 0 : AP[fP.colourGroup];
-       return !0 !== (null === sP || void 0 === sP ? void 0 : sP.showSwatchSelector) || RP.has(EP(PP, JP)) ? null : sP
+       return (null === (ht = Et) || void 0 === ht ? void 0 : ht.accountId) === pt && Et.shownCount === tt.shownCount
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L341-L344` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L190-L191) · [Before (L341-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L341-L344)

```diff
-     function JJ(PP, JP, RP, AP) {
-       const fP = (0, pP.m)(PP, JP),
-         sP = (0, iP.L)(PP, JP, RP);
-       return !(fP.purchasable && !sP && !AP) && (fP.clientSelectable || sP)
+     function Jt(tt, pt, ht) {
+       return !!St(pt, ht) && (Et = null, (0, Xt.t)(ht), yt(tt), !0)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L346-L362` → after: `L193-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L193-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L193-L205) · [Before (L346-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L346-L362)

```diff
- 
-     function RJ(PP, JP, RP, AP) {
-       const fP = uP(PP, JP),
-         sP = [],
-         SP = Object.keys(pP.f[PP]).sort(((JP, RP) => {
-           var AP, fP, sP, SP;
-           return (null !== (AP = null === (fP = (0, pP.j)(PP, JP)) || void 0 === fP ? void 0 : fP.clientIdx) && void 0 !== AP ? AP : 0) - (null !== (sP = null === (SP = (0, pP.j)(PP, RP)) || void 0 === SP ? void 0 : SP.clientIdx) && void 0 !== sP ? sP : 0)
-         }));
-       for (const lP of SP) {
-         var GP;
-         if (!JJ(PP, lP, JP, RP)) continue;
-         const SP = PJ(PP, lP, fP),
-           wP = (0, pP.g)(lP);
-         if (null === SP || !wP) {
-           sP.push({
-             iA: lP,
- ... (1 more removed lines; see GitHub link above)
+     async function tp(tt, pt, ht, Lt) {
+       if (zt) return !1;
+       let Rt;
+       zt = !0;
+       try {
+         Rt = await async function(tt) {
+           const {
+             newPlayerDeal: pt,
+             counted: ht
+           } = await (0, ot.postJsonWithMetricsCookiesAndJsonResponse)(`${qt.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
+             shownCount: tt
+           }, {
+             retries: 1
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L364-L371` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L207-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L207-L215) · [Before (L364-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L364-L371)

```diff
-           continue
-         }
-         const IP = (0, YP.k)(SP.colours),
-           gP = null !== (GP = AP[EP(PP, lP)]) && void 0 !== GP ? GP : IP;
-         (null === (0, pP.j)(PP, `${PP}_${wP[0]}_${gP}`) ? IP : gP).toString() === wP[1].toString() && sP.push({
-           iA: lP,
-           hasColours: !0
-         })
+           return {
+             newPlayerDeal: pt,
+             counted: !0 === ht
+           }
+         }(pt.shownCount)
+       } catch (At) {
+         return console.error("New player deal: counting a showing of its popup failed", At), !1
+       } finally {
+         zt = !1
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L373` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L217-L220) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L373)

```diff
-       return sP
+       return (0, Xt.E)(ht, Rt.newPlayerDeal), Rt.counted && null !== Rt.newPlayerDeal && (Et = {
+         accountId: Lt,
+         shownCount: Rt.newPlayerDeal.shownCount
+       }, "landingPage" === Ot.b.get("gameState") && Jt(tt, Rt.newPlayerDeal, Lt)), !0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L375-L386` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L222) · [Before (L375-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L375-L386)

```diff
-     const AJ = CSS.supports("content-visibility", "auto");
- 
-     function fJ(PP, JP, RP) {
-       const fP = (0, AP.useRef)(null),
-         sP = (0, AP.useRef)(new Map),
-         SP = (0, AP.useRef)(null),
-         GP = (0, AP.useRef)(null),
-         [lP, wP] = (0, AP.useState)(new Set);
- 
-       function IP() {
-         null !== GP.current && (cancelAnimationFrame(GP.current), GP.current = null)
-       }
+     let pp = null;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L388-L413` → after: `L224-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L224-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L224-L265) · [Before (L388-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L388-L413)

```diff
-       function gP(PP, JP, RP) {
-         if (0 === RP) return void(GP.current = null);
-         const AP = fP.current,
-           sP = AP.scrollTop;
-         AP.scrollTop += PP.getBoundingClientRect().top - AP.getBoundingClientRect().top;
-         const SP = AP.scrollTop === sP ? JP + 1 : 0;
-         GP.current = SP > 2 ? null : requestAnimationFrame((() => {
-           gP(PP, SP, RP - 1)
-         }))
-       }
-       return (0, AP.useEffect)((() => {
-         if (AJ) return;
-         const PP = new Map;
-         for (const [RP, AP] of sP.current) PP.set(AP, RP);
-         const JP = new IntersectionObserver((JP => {
-           const RP = JP.filter((PP => PP.isIntersecting));
- ... (10 more removed lines; see GitHub link above)
+     function hp(tt, pt, ht, Rt, At) {
+       var bt;
+       const {
+         gameState: Ut
+       } = (0, Ot.l)(["gameState"]), Tt = "landingPage" === Ut, {
+         pointing: rt
+       } = (0, Bt.g)(), ft = (0, Lt.useRef)(rt);
+       ft.current = rt;
+       const Kt = (0, Lt.useRef)(tt);
+       Kt.current = tt;
+       const qt = (0, Lt.useRef)(pt);
+       qt.current = pt;
+       const ot = (0, Lt.useRef)(ht);
+       ot.current = ht;
+       const [It, Dt] = (0, Lt.useState)(null), Mt = (0, Lt.useRef)(0), Ct = (0, Lt.useRef)(0), jt = (0, Lt.useRef)(!1), lt = (0, Lt.useCallback)((tt => {
+         "open" === function(tt) {
+ ... (26 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L415` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L267) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L415)

```diff
-           JP.disconnect()
+           clearTimeout(pt)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L417-L427` → after: `L269-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L269-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L269-L274) · [Before (L417-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L417-L427)

```diff
-       }), [PP]), (0, AP.useLayoutEffect)((() => {
-         var AP;
-         const fP = 0 === JP.seq ? PP[0] : PP.includes(JP.tab) ? JP.tab : null !== (AP = SP.current) && void 0 !== AP ? AP : PP[0];
-         SP.current = fP, RP(fP);
-         const GP = sP.current.get(JP.tab);
-         return 0 !== JP.seq && GP && gP(GP, 0, 30), IP
-       }), [JP]), {
-         listRef: fP,
-         listProps: {
-           onScroll: function() {
-             if (null !== GP.current) return;
+       }), [Tt, Xt, lt]);
+       const st = null !== tt && null !== Rt && null === At;
+       (0, Lt.useEffect)((() => {
+         if (null === It || !st || Ct.current >= It.seq) return;
+         const tt = () => Mt.current === It.seq && "landingPage" === Ot.b.get("gameState"),
+           pt = setTimeout((() => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L429-L445` → after: `L276-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L276-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L276-L298) · [Before (L429-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L429-L445)

```diff
-               AP = JP.getBoundingClientRect().top,
-               lP = JP.scrollTop + JP.clientHeight >= JP.scrollHeight - 2;
-             let wP = PP[0];
-             for (const RP of PP) {
-               const PP = sP.current.get(RP);
-               PP && (lP || PP.getBoundingClientRect().top <= AP + 48) && (wP = RP)
-             }
-             wP !== SP.current && (SP.current = wP, RP(wP))
-           },
-           onWheel: IP,
-           onTouchStart: IP,
-           onPointerDown: IP,
-           onKeyDown: IP
-         },
-         isSectionDrawn: PP => AJ || lP.has(PP),
-         sectionRef: PP => JP => {
- ... (1 more removed lines; see GitHub link above)
+               ht = qt.current;
+             if (null === pt || null === ht || !tt()) return;
+             Ct.current = It.seq;
+             const Lt = Date.now(),
+               At = St(ht, Rt);
+             if (!(At || kt(ht, {
+                 arrival: It.kind,
+                 now: Lt,
+                 endsAt: pt.endsAt,
+                 playedOnDevice: Qt.g.getItem(mt.Rb) > 0
+               }))) return void(jt.current = !1);
+             const bt = et(ht, Lt, pt.endsAt);
+             Vt(tt).then((async tt => {
+               const pt = Kt.current;
+               tt && null !== pt && qt.current === ht && (!ft.current || bt || function(tt, pt) {
+                 return Qt.g.getItem(ct + tt) === pt
+ ... (7 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L447` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L300) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L447)

```diff
-       }
+       }), [It, st, Rt])
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L453-L461` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L303) · [Before (L453-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L453-L461)

```diff
-     function lJ(PP) {
-       let {
-         emotes: JP,
-         equippedEmoteIds: RP,
-         ownedPacks: AP,
-         onUpdateLoadout: fP,
-         onEmoteSelected: sP,
-         onEquipPreviewSkin: SP
-       } = PP;
+     function Lp() {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L463-L481` → after: `L305-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L305-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L305-L316) · [Before (L463-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L463-L481)

```diff
-         t: GP
-       } = (0, zP.A)(), lP = new Set(RP), wP = RP.length >= gP.k;
-       return (0, KP.jsxs)(KP.Fragment, {
-         children: [!1, (0, KP.jsxs)("div", {
-           className: "EmoteLoadoutSummary",
-           children: [(0, KP.jsx)("span", {
-             className: "EmoteLoadoutSummaryText SmallTextBold",
-             children: GP("emotes:equippedCount", {
-               count: RP.length,
-               max: gP.k
-             })
-           }), (0, KP.jsx)("span", {
-             className: "EmoteLoadoutSummaryHint SmallTextLight",
-             children: GP("emotes:loadoutHint")
-           })]
-         }), (0, KP.jsx)("div", {
- ... (3 more removed lines; see GitHub link above)
+         userContext: tt
+       } = (0, jt.d)(), pt = (0, rt.usePurchasesAllowed)(), [ht, At] = (0, Lt.useState)(st.j);
+       (0, Lt.useEffect)((() => (At((0, st.j)()), (0, st.l)(At))), []);
+       const bt = (0, Xt.d)(tt);
+       ! function(tt, pt, ht) {
+         const [At, bt] = (0, Lt.useState)(0);
+         (0, Lt.useEffect)((() => {
+           if (!pt || null === tt) return;
+           if (null !== ht) return void(0, Xt.A)(tt, (0, st.f)());
+           if (null !== (0, Xt.g)(tt)) return;
+           let Lt, At = !1;
+           return (0, Kt.getBillingClient)().getOfferings(Rt).then((pt => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L483` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L318) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L483)

```diff
-               iA: gP
+               offering: ht
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L485-L542` → after: `L320-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L320-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L320-L425) · [Before (L485-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L485-L542)

```diff
-             const jP = gP,
-               vP = RP.indexOf(jP),
-               yP = -1 !== vP,
-               zP = (0, VP.t)("emote", jP, AP),
-               pP = zP || !yP && wP;
-             return (0, KP.jsxs)("div", {
-               className: IP()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
-                 SelectedCharCustomPartWrapper: yP
-               }),
-               onClick: () => {
-                 sP(jP)
-               },
-               children: [(0, KP.jsxs)("div", {
-                 className: "CharCustomPart EmoteCustomPart",
-                 children: [(0, KP.jsx)("div", {
-                   className: "EmoteCustomPartIcon",
- ... (42 more removed lines; see GitHub link above)
+             (0, Xt.A)(tt, null === ht ? [] : ht.packages.filter(ft.isPricedPackage))
+           }), (tt => {
+             console.error("New player deal: loading its prices failed", tt), At || (Lt = setTimeout((() => {
+               bt((tt => tt + 1))
+             }), wt))
+           })), () => {
+             At = !0, clearTimeout(Lt)
+           }
+         }), [tt, pt, ht, At])
+       }(bt, null !== (0, Xt.i)(tt) && (pt || null !== ht), ht);
+       const Ut = (0, Xt.L)();
+       return hp(Ut, (0, Xt.i)(tt), tt, bt, ht),
+         function() {
+           const {
+             userContext: tt
+           } = (0, jt.d)(), {
+ ... (90 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L549-L552` → after: `L431-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L431-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L431-L436) · [Before (L549-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L549-L552)

```diff
-         YA: RP,
-         iA: AP,
-         colourGroup: fP,
-         onPickColour: sP
+         offered: pt,
+         needsLogin: ht,
+         busy: Lt,
+         highlight: Rt,
+         lit: Gt,
+         onBuy: et
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L554-L558` → after: `L438-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L438-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L438-L442) · [Before (L554-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L554-L558)

```diff
-       const SP = null === (JP = (0, pP.g)(AP)) || void 0 === JP ? void 0 : JP[1].toString(),
-         GP = fP.colours.map(((PP, JP) => ({
-           colour: PP,
-           index: JP
-         }))).sort(((PP, JP) => PP.colour.order - JP.colour.order));
+       const {
+         t: rt
+       } = (0, bt.A)(), {
+         pack: ft
+       } = pt, Kt = (0, mt.g)(pt.package);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L560-L585` → after: `L444-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L444-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L444-L491) · [Before (L560-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L560-L585)

```diff
-         className: "CharCustomisationPiecePanel",
-         children: [(0, KP.jsx)(OP.b, {
-           className: "CharCustomisationPiecePanelIcon",
-           name: yP.K[RP]
-         }), (0, KP.jsx)("div", {
-           className: "CharCustomisationPiecePanelColours",
-           children: GP.map((PP => {
-             let {
-               colour: JP,
-               index: RP
-             } = PP;
-             return (0, KP.jsx)("button", {
-               type: "button",
-               "data-pad-focusable": !0,
-               "aria-label": `${RP+1}`,
-               className: IP()("CosmeticColorOption", {
- ... (10 more removed lines; see GitHub link above)
+         className: At()("NewPlayerDealPack", {
+           NewPlayerDealPackHighlight: Rt
+         }),
+         children: [(0, Ot.jsxs)("div", {
+           className: "NewPlayerDealPackArt",
+           children: [Gt && (0, Ot.jsxs)("span", {
+             className: "NewPlayerDealPackLight",
+             "aria-hidden": !0,
+             children: [(0, Ot.jsx)("span", {
+               className: "NewPlayerDealPackRays"
+             }), (0, Ot.jsx)("i", {
+               className: "NewPlayerDealPackSparkle"
+             }), (0, Ot.jsx)("i", {
+               className: "NewPlayerDealPackSparkle"
+             }), (0, Ot.jsx)("i", {
+               className: "NewPlayerDealPackSparkle"
+ ... (32 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L613-L616` → after: `L498-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L498-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L498-L504) · [Before (L613-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L613-L616)

```diff
-         get: {
-           kind: JP,
-           pack: RP
-         }
+         view: pt,
+         needsLogin: ht,
+         busy: Rt,
+         highlight: Ut,
+         lit: Gt = !1,
+         limitBelow: et = !0,
+         onBuy: kt
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L621-L630` → after: `L509-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L509-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L509-L532) · [Before (L621-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L621-L630)

```diff
-       return (0, KP.jsxs)(DP.G, {
-         className: "CharCustomisationGet",
-         onClick: () => {
-           (0, IJ.l)(RP, "triedOnGet")
-         },
-         children: [(0, KP.jsx)(OP.b, {
-           name: "store"
-         }), "characters" === JP ? AP("homePage:getPack", {
-           name: (0, gJ.f)(RP)
-         }) : AP(jJ[JP])]
+       return (0, Ot.jsxs)("div", {
+         className: At()("NewPlayerDealPacks", pt.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
+         children: [pt.packs.map(((tt, pt) => (0, Ot.jsxs)(Lt.Fragment, {
+           children: [pt > 0 && (0, Ot.jsx)("div", {
+             className: "NewPlayerDealDivider",
+             "aria-hidden": !0,
+             children: (0, Ot.jsx)("i", {})
+           }), (0, Ot.jsx)(ft, {
+             offered: tt,
+             needsLogin: ht,
+             busy: Rt,
+             highlight: Ut === tt.pack.packageId,
+             lit: Gt,
+             onBuy: () => {
+               kt(tt)
+             }
+ ... (8 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L633` → after: `L535-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L535-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L535-L559) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L633)

```diff
-     var yJ = RP(4134);
+   },
+   37525: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Yt,
+       c: () => Dt
+     });
+     ht(37523);
+     var Lt = ht(4337),
+       Rt = ht(1797),
+       At = ht(4327),
+       bt = ht(4375),
+       Ut = ht(4402),
+       Gt = ht(4354),
+       et = ht(1418),
+       kt = ht(1631),
+       mt = ht(1345),
+ ... (9 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L635-L642` → after: `L561-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L561-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L561-L565) · [Before (L635-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L635-L642)

```diff
-     function zJ(PP) {
-       let {
-         locked: JP,
-         children: RP
-       } = PP;
-       return JP ? (0, KP.jsx)(pJ, {
-         children: RP
-       }) : RP
+     function Qt(tt, pt) {
+       null !== tt && (0, Kt.o)(tt) || ((0, Rt.reportAnalyticsClick)({
+         id: "store.purchase_done",
+         value: `self:${pt.pack.packageId}`
+       }), null !== tt && (0, Kt.s)(tt), Yt(pt.pack.gems))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L646-L657` → after: `L569-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L569-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L569-L572) · [Before (L646-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L646-L657)

```diff
-       var JP;
-       let {
-         children: RP
-       } = PP;
-       const {
-         t: AP
-       } = (0, zP.A)(), {
-         userContext: fP
-       } = (0, GP.e)(), sP = null !== (JP = fP.dailyDrop) && void 0 !== JP && JP.hidden ? AP("dailyDrop:lockedFromHidden") : AP("dailyDrop:lockedFrom");
-       return (0, KP.jsx)(GJ.g, {
-         tooltipInner: (0, KP.jsx)(KP.Fragment, {
-           children: sP
+       kt.NotificationProvider.showCustomPopup({
+         body: pt => (0, ot.jsx)(Bt, {
+           gems: tt,
+           close: pt
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L659` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L574-L575) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L659)

```diff
-         children: RP
+         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
+         disableExitButton: !0
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L662-L663` → after: `L578-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L578-L579) · [Before (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L662-L663)

```diff
-     const xJ = (0, AP.memo)((function(PP) {
-       var JP, RP;
+ 
+     function Bt(tt) {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L665-L667` → after: `L581-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L581-L582) · [Before (L665-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L665-L667)

```diff
-         sections: wP,
-         jump: NP,
-         onSectionShown: cP
+         gems: pt,
+         close: ht
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L671-L1067` → after: `L586-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L586-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L586-L596) · [Before (L671-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L671-L1067)

```diff
-       } = (0, zP.A)(), {
-         userContext: kP,
-         isUserContextUpdating: qP
-       } = (0, GP.e)(), eP = (0, fP.c)(), {
-         gameState: CP
-       } = (0, hP.q)(["gameState"]), [MP, JJ] = (0, AP.useState)({}), AJ = (0, AP.useRef)(MP);
-       AJ.current = MP;
-       const [sJ, SJ] = (0, AP.useState)({}), [GJ, IJ] = (0, AP.useState)(null), {
-         previewEmote: gJ,
-         triggerEmote: jJ
-       } = (0, ZP.e)(), pJ = (0, AP.useRef)(gP.p.reduce(((PP, JP) => (PP[JP] = (0, LP.b)(JP), PP)), {})), xJ = (0, AP.useRef)(!1), LJ = (0, AP.useRef)(null), {
-         listRef: HJ,
-         listProps: ZJ,
-         isSectionDrawn: nJ,
-         sectionRef: DJ
-       } = fJ(wP, NP, cP), [TJ, hJ] = (0, AP.useState)(!1), aJ = (0, AP.useRef)(gJ);
- ... (381 more removed lines; see GitHub link above)
+       } = (0, et.A)();
+       return (0, ot.jsxs)("div", {
+         className: "NewPlayerDealAdded",
+         children: [(0, ot.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, ot.jsx)(Ot.e, {
+             name: "circle-check"
+           }), (0, ot.jsx)(rt.b, {
+             amount: pt
+           }), (0, ot.jsx)("span", {
+             children: Lt("newPlayerDeal:added")
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L1069` → after: `L598-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L598-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L598-L602) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L1069)

```diff
-         })
+         }), (0, ot.jsx)(Tt.m, {
+           className: "NewPlayerDealAddedOk",
+           onClick: ht,
+           children: Lt("general:ok")
+         })]
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L1071-L1086` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L604) · [Before (L1071-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L1071-L1086)

```diff
-     }))
-   },
-   57170: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       CharacterPreview: () => xP
-     });
-     var AP = RP(71),
-       fP = RP(4940),
-       sP = RP(795),
-       SP = RP(4154),
-       GP = RP(37190),
-       lP = RP(37184),
-       wP = RP(4890),
-       IP = RP(4500),
-       gP = RP(1556),
-       jP = RP(1536);
+     }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L1088-L1099` → after: `L606-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L606-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L606-L612) · [Before (L1088-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L1088-L1099)

```diff
-     function vP(PP, JP, RP) {
-       let {
-         framing: AP,
-         owner: fP
-       } = RP;
-       try {
-         (0, gP.logClientErrorFromEveryPage)(JP, {
-           site: "characterPreview",
-           step: PP,
-           framing: AP,
-           owner: fP,
-           client: lP.i.client()
+     function Dt(tt) {
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const {
+         userContext: ht
+       } = (0, mt.d)(), Rt = (tt, ht) => {
+         pt(), (0, At.c)(tt, ht, {
+           newPlayerDeal: !0
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L1101-L1218` → after: `L614-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L614-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L614-L630) · [Before (L1101-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L1101-L1218)

```diff
-       } catch (sP) {
-         console.warn("Failed to log the character preview's failure", sP)
-       }
-     }
-     let yP = null;
-     const zP = [],
-       pP = .6 * Math.PI,
-       xP = (0, AP.memo)((0, AP.forwardRef)((function(PP, JP) {
-         let {
-           onReady: RP,
-           onDrawn: gP,
-           onSetupFailed: xP,
-           owner: LP = "other",
-           framing: HP = "player",
-           forcedCosmetics: ZP,
-           JG: nP,
- ... (102 more removed lines; see GitHub link above)
+       }, {
+         purchaseUnderWay: Ut,
+         notice: et,
+         buy: kt
+       } = (0, bt.b)(Rt), Tt = (0, Gt.usePageBillingEligible)(ht), Ot = (0, it.j)(), rt = null === Ot ? !Tt : Ot.guest && !ht.isLoggedIn();
+       return {
+         purchaseUnderWay: Ut,
+         notice: et,
+         needsLogin: rt,
+         buyPack: function(pt, At) {
+           (0, Kt.y)("new_player_deal.buy", (0, qt.c)(pt.arm, tt, At.pack.packageId)), null === Ot ? kt(function(tt) {
+             return {
+               sku: tt.pack.packageId,
+               tier: tt.tier,
+               amount: tt.pack.gems,
+               bonusPercent: 0,
+ ... (1 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L1220-L1350` → after: `L632-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L632-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L632-L655) · [Before (L1220-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L1220-L1350)

```diff
-           }
-         }), [ZP, HP, QP]), (0, AP.useEffect)((() => {
-           const PP = wP.d.register(LP);
-           let JP = !0;
-           const RP = PP => {
-             const RP = mP.current,
-               AP = lP.i.openCharacter(aP.current, HP);
-             if (mP.current = AP, yP = AP, RP) {
-               RP.close();
-               const {
-                 width: PP,
-                 height: JP
-               } = WP.current;
-               PP > 0 && JP > 0 && AP.resize(PP, JP)
-             }
-             rP.current = {}, oP(!1), AP.ready.then((() => {
- ... (115 more removed lines; see GitHub link above)
+           }(At), null, "newPlayerDeal", {
+             followPending: !1
+           }).then((tt => {
+             ! function(tt, pt, ht) {
+               const Rt = (0, Kt.d)(pt);
+               switch (tt.kind) {
+                 case "completed":
+                   Qt(Rt, ht);
+                   break;
+                 case "pending":
+                 case "blocked":
+                   It.followForPage(tt.intentId, (() => {
+                     ft.premiumCurrencyWalletStore.refresh(), Qt(Rt, ht)
+                   }));
+                   break;
+                 case "unknownPackage":
+ ... (8 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L1363` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/258.js#L658-L659) · [Before (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/258.js#L1363)

```diff
-   }
+   },
+   37523: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/259.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/259.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/259.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/259.js#L4)

```diff
-   37289: (PP, JP, RP) => {
+   37529: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/259.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/259.js#L6-L8)

```diff
-       e: () => GP,
-       f: () => sP,
-       i: () => fP
+       d: () => Lt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L10-L163` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/259.js#L8) · [Before (L10-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/259.js#L10-L163)

```diff
-     let AP = "/";
- 
-     function fP(PP) {
-       AP = PP
-     }
- 
-     function sP() {
-       return AP
-     }
-     let SP = !1;
-     async function GP(PP, JP) {
-       if (!SP) {
-         SP = !0;
-         try {
-           const [{
-             reloadBloxd: AP
- ... (138 more removed lines; see GitHub link above)
+     const Lt = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/260.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/260.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/260.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/260.js#L2)

```diff
- export const ids = [260];
+ export const ids = [259, 260];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/260.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/260.js#L4)

```diff
-   37329: (PP, JP, RP) => {
+   40213: (tt, pt, ht) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L7-L27` → after: `L7-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L7-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/260.js#L7-L128) · [Before (L7-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/260.js#L7-L27)

```diff
-       c: () => sP
-     });
-     var AP = RP(5418);
- 
-     function fP() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const PP = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const JP = new BroadcastChannel(AP.k);
-         JP.postMessage({
-           stored: PP
-         }), JP.close()
-       } catch {
-         return null
-       }
-       return PP
- ... (5 more removed lines; see GitHub link above)
+       e: () => Ot,
+       g: () => ft
+     });
+     var Lt = ht(1330),
+       Rt = ht.n(Lt),
+       At = ht(4129),
+       bt = ht(40227),
+       Ut = ht(40247),
+       Gt = ht(1418),
+       et = ht(40222),
+       kt = ht(40239),
+       mt = ht(1504);
+ 
+     function Tt(tt) {
+       let {
+         achievementKey: pt,
+ ... (106 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L30` → after: `L131-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L131-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/260.js#L131-L187) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/260.js#L30)

```diff
-   37323: (PP, JP, RP) => {
+   40204: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       ProfileCardAchievements: () => Tt,
+       default: () => mt
+     });
+     ht(40208);
+     var Lt = ht(40255),
+       Rt = ht(1418),
+       At = ht(1679),
+       bt = ht(40213),
+       Ut = ht(40239),
+       Gt = ht(40250),
+       et = ht(40252),
+       kt = ht(1504);
+ 
+     function mt(tt) {
+ ... (41 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L33-L59` → after: `L190-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L190-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/260.js#L190-L238) · [Before (L33-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/260.js#L33-L59)

```diff
-       f: () => fP,
-       h: () => sP
-     });
-     var AP = RP(5418);
-     async function fP(PP, JP, RP) {
-       let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const sP = SP(await PP.getItem(AP.g, JP));
-       if (null === sP || fP()) return null;
-       const GP = await PP.getItem(AP.i, JP);
-       return fP() ? null : (await async function(PP) {
-         await Promise.all([PP.removeItem(AP.g), PP.removeItem(AP.i)])
-       }(PP).catch(RP), {
-         pack: sP,
-         source: "string" === typeof GP ? GP : null
-       })
-     }
- ... (11 more removed lines; see GitHub link above)
+       c: () => Gt,
+       e: () => mt,
+       i: () => et,
+       k: () => bt,
+       n: () => Ut
+     });
+     var Lt = ht(40227),
+       Rt = ht(4137),
+       At = ht(4129);
+ 
+     function bt(tt) {
+       return tt.achRecent.length > 0 || tt.achSets.some((tt => tt.achUnlocked > 0))
+     }
+ 
+     function Ut(tt, pt) {
+       var ht;
+ ... (33 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L62-L65` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/260.js#L241) · [Before (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/260.js#L62-L65)

```diff
-   58638: (PP, JP, RP) => {
-     function AP(PP) {
-       return null === PP.gameSource ? "player" : "customGame"
-     }
+   37529: (tt, pt, ht) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L67-L458` → after: `L243-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L243-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/260.js#L243-L245) · [Before (L67-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/260.js#L67-L458)

```diff
-       e: () => sP,
-       g: () => zP,
-       h: () => yP,
-       k: () => AP
-     });
-     const fP = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;
- 
-     function sP(PP) {
-       return "" === PP || "string" === typeof PP && fP.test(PP)
-     }
- 
-     function SP(PP) {
-       return "object" === typeof PP && null !== PP && ("earth" === PP.type || Object.entries(PP).every((PP => {
-         let [JP, RP] = PP;
-         return "type" === JP || sP(RP)
-       })))
- ... (376 more removed lines; see GitHub link above)
+       d: () => Lt
+     });
+     const Lt = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/261.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/261.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/261.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/261.js#L2)

```diff
- export const ids = [261];
+ export const ids = [259, 261];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4` → after: `L4-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/261.js#L4-L718) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/261.js#L4)

```diff
-   37339: (PP, JP, RP) => {
+   45800: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => Ot,
+       f: () => mt
+     });
+     ht(45809);
+     var Lt = ht(1330),
+       Rt = ht.n(Lt),
+       At = ht(1418),
+       bt = ht(40222),
+       Ut = ht(45788),
+       Gt = ht(40239),
+       et = ht(45817),
+       kt = ht(1504);
+ 
+     function mt() {
+ ... (699 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7-L13` → after: `L721-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L721-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/261.js#L721-L819) · [Before (L7-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/261.js#L7-L13)

```diff
-       f: () => yP,
-       i: () => xP,
-       l: () => SP,
-       o: () => GP,
-       p: () => sP,
-       r: () => pP,
-       u: () => jP,
+       h: () => et,
+       i: () => Ot
+     });
+     var Lt = ht(64),
+       Rt = ht(45720);
+ 
+     function At(tt) {
+       let {
+         achRarities: pt
+       } = tt;
+       return new Map(Object.entries(pt).map((tt => {
+         let [pt, {
+           achPercent: ht,
+           achTier: Lt
+         }] = tt;
+         return [pt, {
+ ... (83 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L18-L55` → after: `L823-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L823-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/261.js#L823-L1045) · [Before (L18-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/261.js#L18-L55)

```diff
-     const AP = 1179937895,
-       fP = 1313821514;
-     class sP extends Error {
-       constructor(PP) {
-         super(`GLB refused: it ${PP}`), this.reason = PP, this.name = "GlbRefused"
-       }
-     }
-     class SP extends Error {
-       constructor(PP) {
-         super(PP), this.name = "GlbError"
-       }
-     }
-     class GP extends SP {
-       constructor(PP, JP, RP) {
-         super(`fetching ${PP} failed: ${0===JP?RP:`${JP} ${RP}`}`), this.status = JP
-       }
- ... (22 more removed lines; see GitHub link above)
+     var Lt = ht(4137),
+       Rt = ht(4129),
+       At = ht(4659);
+ 
+     function bt(tt, pt) {
+       return tt(`achievements:set_${pt}`)
+     }
+     const Ut = {
+       anyLobby: "achievements:countsInAnyLobby",
+       publicLobbies: "achievements:countsInPublicLobbies",
+       publicGames: "achievements:countsInPublicGames",
+       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
+       publicGameVisits: "achievements:countsInPublicGameVisits",
+       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
+       everywhere: "achievements:countsEverywhere"
+     };
+ ... (207 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L57-L148` → after: `L1047-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L1047-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/261.js#L1047-L1076) · [Before (L57-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/261.js#L57-L148)

```diff
-           return "object" === typeof SP && null !== SP ? {
-             json: SP,
-             jsonEnd: 20 + sP,
-             length: RP
-           } : null
-         }(RP);
-       if (null === SP) throw new sP(IP);
-       const GP = SP.json,
-         {
-           jsonEnd: lP,
-           length: gP
-         } = SP,
-         jP = new DataView(RP.buffer, RP.byteOffset, RP.byteLength);
-       let vP = -1,
-         yP = 0;
-       for (let AP = lP; AP < gP;) {
- ... (76 more removed lines; see GitHub link above)
+         }));
+         ht.push({
+           scope: At,
+           name: bt,
+           current: !0,
+           unlocked: Rt(tt, At),
+           total: Ut.length,
+           achievements: [...Ut.filter((tt => null !== tt.unlockedAt)), ...Ut.filter((tt => null === tt.unlockedAt))]
+         })
+       }
+       for (const Lt of tt.creatorGames) Lt.scope !== (null === pt || void 0 === pt ? void 0 : pt.game.scope) && ht.push({
+         scope: Lt.scope,
+         name: Lt.name,
+         current: !1,
+         unlocked: Rt(tt, Lt.scope),
+         total: null,
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L150-L309` → after: `L1078-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L1078-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/261.js#L1078-L1084) · [Before (L150-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/261.js#L150-L309)

```diff
-   37331: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       packDisplayName: () => zP,
-       packModelMessage: () => pP,
-       packModelSummary: () => LP,
-       refusedPackModels: () => xP
-     });
-     var AP = RP(37337),
-       fP = RP(37339);
-     const sP = "DRACO",
-       SP = 0,
-       GP = 1,
-       lP = 0,
-       wP = 1,
-       IP = 32768;
- 
- ... (144 more removed lines; see GitHub link above)
+   37529: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Lt
+     });
+     const Lt = 10
+   },
+   45809: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/262.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/262.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/262.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/262.js#L2)

```diff
- export const ids = [262];
+ export const ids = [259, 262];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L4` → after: `L4-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L4-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/262.js#L4-L254) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/262.js#L4)

```diff
-   37337: (PP, JP, RP) => {
+   55351: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       GameAchievementsPanel: () => Xt,
+       default: () => lt
+     });
+     ht(40208);
+     var Lt = ht(64),
+       Rt = ht(1330),
+       At = ht.n(Rt),
+       bt = ht(1300),
+       Ut = ht(40227),
+       Gt = ht(45738),
+       et = ht(1418),
+       kt = ht(45731),
+       mt = ht(1762),
+       Tt = ht(1679),
+ ... (235 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L6-L8` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/262.js#L256) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/262.js#L6-L8)

```diff
-       d: () => rP,
-       f: () => OP,
-       g: () => mP
+       d: () => Lt
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L10-L396` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/262.js#L258) · [Before (L10-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/262.js#L10-L396)

```diff
-     var AP = RP(37339);
-     const fP = {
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
-       sP = {
-         items: 1024,
-         perFile: 1024,
- ... (371 more removed lines; see GitHub link above)
+     const Lt = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/263.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/263.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696)

#### 1. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/263.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/263.js#L2)

```diff
- export const ids = [263];
+ export const ids = [263, 658];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/263.js#L4)

```diff
-   37343: (PP, JP, RP) => {
+   57266: (tt, pt, ht) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L6-L15` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/263.js#L6) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/263.js#L6-L15)

```diff
-       animatedBlockTextures: () => lP,
-       armourAtlasUrl: () => SP,
-       averageColors: () => wP,
-       blockAtlasUrls: () => sP,
-       blockAtlasWidth: () => AP,
-       buildHash: () => gP,
-       builtTextureIndexFingerprint: () => IP,
-       imagesPerAtlas: () => fP,
-       outputHash: () => jP,
-       rotatedBlockTextures: () => GP
+       CharacterCustomisationUI: () => qp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L17-L11103` → after: `L8-L1362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L8-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/263.js#L8-L1362) · [Before (L17-L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/263.js#L17-L11103)

```diff
-     const AP = 8,
-       fP = [256, 256, 256, 256, 256, 256, 130],
-       sP = [RP(37346), RP(37351), RP(37354), RP(37357), RP(37363), RP(37371), RP(37373)],
-       SP = RP(37380),
-       GP = {
-         "alloy_kiln_top[rot[1": RP(37386),
-         "alloy_kiln_top[rot[2": RP(37388),
-         "alloy_kiln_top[rot[3": RP(37391),
-         "alloy_kiln_top[rot[4": RP(37400),
-         "auto_bench_top[rot[1": RP(37403),
-         "auto_bench_top[rot[2": RP(37411),
-         "auto_bench_top[rot[3": RP(37420),
-         "auto_bench_top[rot[4": RP(37424),
-         "belt_tunnel_exit_top[rot[1": RP(37431),
-         "belt_tunnel_exit_top[rot[2": RP(37434),
-         "belt_tunnel_exit_top[rot[3": RP(37440),
- ... (11071 more removed lines; see GitHub link above)
+     var Lt = ht(64),
+       Rt = ht(3686),
+       At = ht(5895),
+       bt = ht(5866),
+       Ut = ht(1345),
+       Gt = ht(1348),
+       et = ht(1330),
+       kt = ht.n(et),
+       mt = ht(752),
+       Tt = ht(702),
+       Ot = ht(696),
+       rt = ht(424),
+       ft = ht(1418),
+       Kt = ht(2945),
+       it = ht(1901),
+       qt = ht(4218),
+ ... (1339 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/264.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/264.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42)

#### 1. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/264.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/264.js#L4-L6)

```diff
-   39385: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       WasmTextureWorker: () => LP
+   37603: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Ut,
+       f: () => At,
+       i: () => Rt
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L8-L11` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/264.js#L10-L14) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/264.js#L8-L11)

```diff
-     var AP = RP(759),
-       fP = RP(5357),
-       sP = RP(39393),
-       SP = RP.n(sP);
+     let Lt = "/";
+ 
+     function Rt(tt) {
+       Lt = tt
+     }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L14` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/264.js#L17) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/264.js#L14)

```diff
-       return SP()('(()=>{var PP={d:(JP,RP)=>{for(var AP in RP)PP.o(RP,AP)&&!PP.o(JP,AP)&&Object.defineProperty(JP,AP,{enumerable:!0,get:RP[AP]})},o:(PP,JP)=>Object.prototype.hasOwnProperty.call(PP,JP),r:PP=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(P … [truncated]
+       return Lt
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L16-L20` → after: `L19-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L19-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/264.js#L19-L54) · [Before (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/264.js#L16-L20)

```diff
-     var lP = RP(39397),
-       wP = RP(5386),
-       IP = RP(5402),
-       gP = RP(5398),
-       jP = RP(5366);
+     let bt = !1;
+     async function Ut(tt, pt) {
+       if (!bt) {
+         bt = !0;
+         try {
+           const [{
+             reloadBloxd: Lt
+           }, {
+             NotificationProvider: Rt
+           }] = await Promise.all([Promise.resolve().then((() => ht(2169))), Promise.resolve().then((() => ht(1631)))]);
+           if (!tt || !0 === await Rt.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+               destructive: !0,
+               cancelText: "Cancel",
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L22-L23` → after: `L56-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L56-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/264.js#L56-L65) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/264.js#L22-L23)

```diff
-     function vP(PP) {
-       return "" === PP ? [] : PP.split("\0")
+     function At(tt, pt) {
+       return Lt = tt, Rt = null, Ut(pt), () => {
+         Lt === tt && (Lt = null, Rt = null)
+       }
+     }
+ 
+     function bt() {
+       return null === Rt ? null : {
+         ...Rt
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L27-L28` → after: `L69-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L69-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/264.js#L69-L81) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/264.js#L27-L28)

```diff
-       if ("" !== PP)
-         for (const JP of PP.split("\n")) console.error(JP)
+       var pt;
+       null !== (pt = Lt) && void 0 !== pt && pt(tt) && (Rt = {
+         ...tt
+       })
+     }
+ 
+     function Gt() {
+       return "undefined" === typeof location ? null : function(tt) {
+         const pt = new URLSearchParams(tt).get("renderDistanceMax");
+         if (null === pt || !/^\d{1,2}$/.test(pt)) return null;
+         const ht = Number(pt);
+         return ht >= 1 && ht <= 64 ? ht : null
+       }(location.search)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L32-L278` → after: `L85-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/264.js#L85-L87) · [Before (L32-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/264.js#L32-L278)

```diff
-       return async function(PP, JP) {
-         const RP = Object.keys(PP),
-           AP = [],
-           fP = new Map,
-           sP = new Uint32Array(RP.length);
-         for (const [SP, GP] of RP.entries()) {
-           const {
-             url: JP
-           } = PP[GP];
-           fP.has(JP) || (fP.set(JP, AP.length), AP.push(JP)), sP[SP] = fP.get(JP)
-         }
-         return {
-           sources: await JP(AP),
-           names: RP.join("\0"),
-           sourceOfName: sP
-         }
- ... (231 more removed lines; see GitHub link above)
+       return null === pt ? tt : {
+         horizontal: Math.min(tt.horizontal, pt),
+         vertical: tt.vertical
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L283` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/264.js#L92-L95) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/264.js#L283)

```diff
-       return JP > 0 ? `${PP}, its module's memory ${Math.round(JP/2**20)} MiB` : PP
+       return null === pt ? tt : et(null !== tt && void 0 !== tt ? tt : {
+         horizontal: 1 / 0,
+         vertical: 1 / 0
+       }, pt)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L286` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/264.js#L98) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/264.js#L286)

```diff
-   39411: (PP, JP, RP) => {
+   45606: (tt, pt, ht) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L288-L291` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/264.js#L100-L101) · [Before (L288-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/264.js#L288-L291)

```diff
-       e: () => AP,
-       h: () => fP,
-       k: () => sP,
-       o: () => SP
+       d: () => Rt,
+       e: () => At
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L293-L294` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/264.js#L103) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/264.js#L293-L294)

```diff
-     const AP = 1024,
-       fP = 1024 * AP;
+     let Lt = null;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L296-L297` → after: `L105-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L105-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/264.js#L105-L109) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/264.js#L296-L297)

```diff
-     function sP(PP) {
-       return 2 ** Math.floor(Math.log2(Math.max(1, PP / fP)))
+     function Rt(tt, pt) {
+       Lt = {
+         conn: tt,
+         reason: pt
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L301` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/264.js#L113-L115) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/264.js#L301)

```diff
-       return (PP / fP).toFixed(1)
+       var pt;
+       const ht = (null === (pt = Lt) || void 0 === pt ? void 0 : pt.conn) === tt ? Lt.reason : null;
+       return Lt = null, ht
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L304-L325` → after: `L118-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L118-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/264.js#L118-L162) · [Before (L304-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/264.js#L304-L325)

```diff
-   39393: PP => {
-     PP.exports = function(PP, JP, RP, AP) {
-       var fP = self || window;
-       try {
-         try {
-           var sP;
-           try {
-             sP = new fP.Blob([PP])
-           } catch (wP) {
-             (sP = new(fP.BlobBuilder || fP.WebKitBlobBuilder || fP.MozBlobBuilder || fP.MSBlobBuilder)).append(PP), sP = sP.getBlob()
-           }
-           var SP = fP.URL || fP.webkitURL,
-             GP = SP.createObjectURL(sP),
-             lP = new fP[JP](GP, RP);
-           return SP.revokeObjectURL(GP), lP
-         } catch (wP) {
- ... (6 more removed lines; see GitHub link above)
+   39905: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => kt,
+       g: () => Gt,
+       j: () => Ut,
+       l: () => et
+     });
+     var Lt = ht(2403);
+     let Rt = null,
+       At = 0;
+     const bt = new Set;
+ 
+     function Ut() {
+       return Rt
+     }
+ 
+ ... (29 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/265.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/265.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250)

#### 1. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L5` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L4-L10) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L5)

```diff
-   43952: (PP, JP, RP) => {
+   37634: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Rt,
+       f: () => At
+     });
+     var Lt = ht(5653);
+ 
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L12-L22) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L7)

```diff
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const tt = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const pt = new BroadcastChannel(Lt.l);
+         pt.postMessage({
+           stored: tt
+         }), pt.close()
+       } catch {
+         return null
+       }
+       return tt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L11` → after: `L26-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L26-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L26-L47) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L11)

```diff
-       return PP instanceof Uint8Array && (!AP() || !Buffer.isBuffer(PP))
+       const pt = "object" === typeof tt && null !== tt ? tt.stored : null;
+       return "string" === typeof pt ? pt : null
+     }
+   },
+   37629: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt,
+       g: () => Rt,
+       h: () => At
+     });
+     var Lt = ht(5653);
+     async function Rt(tt, pt, ht) {
+       let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const At = bt(await tt.getItem(Lt.f, pt));
+       if (null === At || Rt()) return null;
+       const Ut = await tt.getItem(Lt.h, pt);
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L15` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L51-L53) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L15)

```diff
-       return PP instanceof ArrayBuffer
+       return (0, Lt.s)() ? Promise.resolve(null) : Rt(tt, !1, (tt => {
+         console.error("Error removing temporary texture pack: ", tt)
+       }), Lt.s)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L19-L37` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L57-L59) · [Before (L19-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L19-L37)

```diff
-       return !!AP() && Buffer.isBuffer(PP)
-     }
-     var GP = RP(43958).c,
-       lP = RP(43966).d,
-       wP = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     JP.c = function(PP) {
-       if (!fP(PP) && !sP(PP) && !SP(PP)) throw new TypeError(wP);
-       var JP = !1,
-         RP = !1;
-       fP(PP) ? JP = !0 : sP(PP) && (RP = !0, PP = new Uint8Array(PP));
-       var AP, GP, IP, gP = new lP(PP),
-         jP = gP.maxCompressedLength();
-       if (JP ? (AP = new Uint8Array(jP), IP = gP.compressToBuffer(AP)) : RP ? (AP = new ArrayBuffer(jP), GP = new Uint8Array(AP), IP = gP.compressToBuffer(GP)) : (AP = Buffer.alloc(jP), IP = gP.compressToBuffer(AP)), !AP.slice) {
-         var vP = new Uint8Array(Array.prototype.slice.call(AP, 0, IP));
-         if (JP) return vP;
-         if (RP) return vP.buffer;
- ... (3 more removed lines; see GitHub link above)
+       if ("object" !== typeof tt || null === tt) return null;
+       const pt = tt.metaData;
+       return "object" !== typeof pt || null === pt || "string" !== typeof pt.id ? null : tt
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L40-L48` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L62-L64) · [Before (L40-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L40-L48)

```diff
-   43966: (PP, JP) => {
-     var RP = new Array(15);
- 
-     function AP(PP, JP) {
-       return 506832829 * PP >>> JP
-     }
- 
-     function fP(PP, JP) {
-       return PP[JP] + (PP[JP + 1] << 8) + (PP[JP + 2] << 16) + (PP[JP + 3] << 24)
+   58777: (tt, pt, ht) => {
+     function Lt(tt) {
+       return null === tt.gameSource ? "player" : "customGame"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L51-L52` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L74-L75) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L51-L52)

```diff
-     function sP(PP, JP, RP) {
-       return PP[JP] === PP[RP] && PP[JP + 1] === PP[RP + 1] && PP[JP + 2] === PP[RP + 2] && PP[JP + 3] === PP[RP + 3]
+     function At(tt) {
+       return "" === tt || "string" === typeof tt && Rt.test(tt)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L55-L61` → after: `L78-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L78-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L78-L89) · [Before (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L55-L61)

```diff
-     function SP(PP, JP, RP, AP, fP) {
-       return RP <= 60 ? (AP[fP] = RP - 1 << 2, fP += 1) : RP < 256 ? (AP[fP] = 240, AP[fP + 1] = RP - 1, fP += 2) : (AP[fP] = 244, AP[fP + 1] = RP - 1 & 255, AP[fP + 2] = RP - 1 >>> 8, fP += 3),
-         function(PP, JP, RP, AP, fP) {
-           var sP;
-           for (sP = 0; sP < fP; sP++) RP[AP + sP] = PP[JP + sP]
-         }(PP, JP, AP, fP, RP), fP + RP
-     }
+     function bt(tt) {
+       return "object" === typeof tt && null !== tt && ("earth" === tt.type || Object.entries(tt).every((tt => {
+         let [pt, ht] = tt;
+         return "type" === pt || At(ht)
+       })))
+     }
+     const Ut = /(?:src|image|image-set|cross-fade)\(/i,
+       Gt = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
+       et = /url\(/gi,
+       kt = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
+       mt = new Set([...kt.map((tt => new URL(tt).origin)), "https://fonts.gstatic.com"]),
+       Tt = new Set(["https://i.imgur.com/MEcjBFQ.png"]);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L63-L64` → after: `L91-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L91-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L91-L110) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L63-L64)

```diff
-     function GP(PP, JP, RP, AP) {
-       return AP < 12 && RP < 2048 ? (PP[JP] = 1 + (AP - 4 << 2) + (RP >>> 8 << 5), PP[JP + 1] = 255 & RP, JP + 2) : (PP[JP] = 2 + (AP - 1 << 2), PP[JP + 1] = 255 & RP, PP[JP + 2] = RP >>> 8, JP + 3)
+     function Ot(tt) {
+       var pt, ht;
+       if (tt.includes("\\") || Ut.test(tt)) return !0;
+       const Lt = [...tt.matchAll(Gt)];
+       return Lt.length !== (null !== (pt = null === (ht = tt.match(et)) || void 0 === ht ? void 0 : ht.length) && void 0 !== pt ? pt : 0) || !Lt.every((tt => {
+         var pt, ht, Lt;
+         let {
+           groups: Rt
+         } = tt;
+         return function(tt) {
+           try {
+             return kt.every((pt => {
+               const ht = new URL(tt, pt);
+               return "data:" === ht.protocol || mt.has(ht.origin) || Tt.has(ht.href)
+             }))
+           } catch {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L67-L69` → after: `L113-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L113-L117) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L67-L69)

```diff
-     function lP(PP, JP, RP, AP) {
-       for (; AP >= 68;) JP = GP(PP, JP, RP, 64), AP -= 64;
-       return AP > 64 && (JP = GP(PP, JP, RP, 60), AP -= 60), GP(PP, JP, RP, AP)
+     function rt(tt) {
+       var pt, ht, Lt, Rt, Ut, Gt, et;
+       const kt = [...Object.values(null !== (pt = tt.textureOverrides) && void 0 !== pt ? pt : {}), ...Object.values(null !== (ht = tt.modelOverrides) && void 0 !== ht ? ht : {})],
+         mt = [...Object.values(null !== (Lt = null === (Rt = tt.customCss) || void 0 === Rt ? void 0 : Rt.fontFaces) && void 0 !== Lt ? Lt : {}), ...Object.values(null !== (Ut = null === (Gt = tt.customCss) || void 0 === Gt ? void 0 : Gt.classStyles) && void 0 !== Ut ? Ut : {})]. … [truncated]
+       return !kt.every(At) || !Object.values(null !== (et = tt.skyBoxes) && void 0 !== et ? et : {}).every(bt) || mt.some((tt => "string" === typeof tt && Ot(tt)))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L72-L103` → after: `L120-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L120-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L120-L135) · [Before (L72-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L72-L103)

```diff
-     function wP(PP, JP, GP, wP, IP) {
-       for (var gP = 1; 1 << gP <= GP && gP <= 14;) gP += 1;
-       var jP = 32 - (gP -= 1);
-       "undefined" === typeof RP[gP] && (RP[gP] = new Uint16Array(1 << gP));
-       var vP, yP = RP[gP];
-       for (vP = 0; vP < yP.length; vP++) yP[vP] = 0;
-       var zP, pP, xP, LP, HP, ZP, nP, DP, TP, hP, aP = JP + GP,
-         YP = JP,
-         iP = JP,
-         WP = !0;
-       if (GP >= 15)
-         for (zP = aP - 15, xP = AP(fP(PP, JP += 1), jP); WP;) {
-           ZP = 32, LP = JP;
-           do {
-             if (pP = xP, nP = ZP >>> 5, ZP += 1, LP = (JP = LP) + nP, JP > zP) {
-               WP = !1;
- ... (16 more removed lines; see GitHub link above)
+     function ft(tt, pt) {
+       if (null === tt || "player" === pt || !rt(tt)) return tt;
+       const ht = {
+         ...tt
+       };
+       return tt.textureOverrides && (ht.textureOverrides = it(tt.textureOverrides, At, "texture")), tt.modelOverrides && (ht.modelOverrides = it(tt.modelOverrides, At, "model")), tt.skyBoxes && (ht.skyBoxes = it(tt.skyBoxes, bt, "sky")), tt.customCss && (ht.customCss = function(t … [truncated]
+         const pt = tt => it(tt, (tt => "string" === typeof tt && !Ot(tt)), "CSS"),
+           {
+             fontFaces: ht,
+             classStyles: Lt
+           } = Kt(tt) ? tt : {},
+           Rt = {};
+         for (const [At, bt] of Object.entries(Kt(Lt) ? Lt : {})) Rt[At] = pt(bt);
+         return {
+           fontFaces: (Array.isArray(ht) ? ht : []).map(pt),
+           classStyles: Rt
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L105` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L137) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L105)

```diff
-       return iP < aP && (IP = SP(PP, iP, aP - iP, wP, IP)), IP
+       }(tt.customCss)), ht
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L109-L133` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L141) · [Before (L109-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L109-L133)

```diff
-       this.array = PP
-     }
-     IP.prototype.maxCompressedLength = function() {
-       var PP = this.array.length;
-       return 32 + PP + Math.floor(PP / 6)
-     }, IP.prototype.compressToBuffer = function(PP) {
-       var JP, RP = this.array,
-         AP = RP.length,
-         fP = 0,
-         sP = 0;
-       for (sP = function(PP, JP, RP) {
-           do {
-             JP[RP] = 127 & PP, (PP >>>= 7) > 0 && (JP[RP] += 128), RP += 1
-           } while (PP > 0);
-           return RP
-         }(AP, PP, sP); fP < AP;) sP = wP(RP, fP, JP = Math.min(AP - fP, 65536), PP, sP), fP += JP;
- ... (9 more removed lines; see GitHub link above)
+       return "object" === typeof tt && null !== tt && !Array.isArray(tt)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L136-L198` → after: `L144-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L144-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L144-L155) · [Before (L136-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L136-L198)

```diff
-     function fP(PP, JP, RP, AP) {
-       var fP;
-       for (fP = 0; fP < AP; fP++) PP[JP + fP] = PP[JP - RP + fP]
-     }
- 
-     function sP(PP) {
-       this.array = PP, this.pos = 0
-     }
-     sP.prototype.readUncompressedLength = function() {
-       for (var PP, JP, RP = 0, AP = 0; AP < 32 && this.pos < this.array.length;) {
-         if (PP = this.array[this.pos], this.pos += 1, (JP = 127 & PP) << AP >>> AP !== JP) return -1;
-         if (RP |= JP << AP, PP < 128) return RP;
-         AP += 7
-       }
-       return -1
-     }, sP.prototype.uncompressToBuffer = function(PP) {
- ... (47 more removed lines; see GitHub link above)
+     function it(tt, pt, ht) {
+       const Lt = Object.entries(Kt(tt) ? tt : {}),
+         Rt = Lt.filter((tt => {
+           let [, ht] = tt;
+           return !pt(ht)
+         }));
+       if (Rt.length > 0) {
+         const tt = Rt.map((tt => {
+           let [pt] = tt;
+           return pt
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${ht} files that name another site: ${tt.join(", ")}`)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L202-L304` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L163) · [Before (L202-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L202-L304)

```diff
-   44127: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => sP,
-       i: () => fP,
-       j: () => wP,
-       k: () => vP,
-       m: () => SP,
-       p: () => yP
-     });
-     var AP = RP(44136);
-     const fP = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
-       sP = [-1, 1, 2, 3, 4, 5, 6, 8],
-       SP = PP => {
-         if (!PP || PP.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
-         const JP = new AP.d(PP),
-           RP = GP(JP),
- ... (87 more removed lines; see GitHub link above)
+   58780: (tt, pt, ht) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L306` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L165-L167) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L306)

```diff
-       d: () => AP
+       d: () => rt,
+       g: () => ot,
+       k: () => qt
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L310-L313` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L185) · [Before (L310-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L310-L313)

```diff
-         this.bytes = PP, this.pos = 0
-       }
-       seekToByte(PP) {
-         this.pos = 8 * PP
+         this.host = tt, this.ready = void 0, this.state = Ot, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L315-L320` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L187-L190) · [Before (L315-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L315-L320)

```diff
-       readBit() {
-         const PP = Math.floor(this.pos / 8),
-           JP = this.bytes[PP] ?? 0,
-           RP = 7 - (7 & this.pos),
-           AP = (JP & 1 << RP) >> RP;
-         return this.pos++, AP
+       readyWithin(tt) {
+         return Promise.race([this.ready, new Promise((pt => {
+           setTimeout(pt, tt)
+         }))])
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L322-L326` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L192-L193) · [Before (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L322-L326)

```diff
-       readBits(PP) {
-         if (1 === PP) return this.readBit();
-         let JP = 0;
-         for (let RP = 0; RP < PP; RP++) JP <<= 1, JP |= this.readBit();
-         return JP
+       current() {
+         return this.state
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L328-L334` → after: `L195-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L195-L198) · [Before (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L328-L334)

```diff
-       writeBits(PP, JP) {
-         const RP = this.pos + PP;
-         for (let AP = this.pos; AP < RP; AP++) {
-           const PP = Math.floor(AP / 8);
-           let fP = this.bytes[PP];
-           const sP = 7 - (7 & AP);
-           fP &= ~(1 << sP), fP |= (JP & 1 << RP - AP - 1) >> RP - AP - 1 << sP, this.bytes[PP] = fP
+       playerState() {
+         return {
+           pack: this.playerPack,
+           gameSource: null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L338-L342` → after: `L201-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L201-L204) · [Before (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L338-L342)

```diff
-       copyBits(PP, JP) {
-         let RP = 0;
-         for (; RP < PP - 7; RP += 8) this.writeBits(8, JP.readBits(8));
-         const AP = PP - RP;
-         AP > 0 && this.writeBits(AP, JP.readBits(AP))
+       onPlayerPackChange(tt) {
+         return this.ownListeners.add(tt), () => {
+           this.ownListeners.delete(tt)
+         }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L344-L348` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L206-L207) · [Before (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L344-L348)

```diff
-       readAlignedByte() {
-         if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
-         const PP = this.pos / 8,
-           JP = this.bytes[PP] ?? 0;
-         return this.pos += 8, JP
+       isUsingCustomGameTexturePack(tt) {
+         return (0, mt.d)(this.state, tt)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L350-L351` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L209-L210) · [Before (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L350-L351)

```diff
-       skipBits(PP) {
-         this.pos += PP
+       setGamePackConfirm(tt) {
+         this.confirmGamePack = tt
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L353-L354` → after: `L212-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L212-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L212-L217) · [Before (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L353-L354)

```diff
-       getBitsLeft() {
-         return 8 * this.bytes.length - this.pos
+       subscribe(tt) {
+         return this.listeners.set(tt, null), this.ready.then((() => {
+           this.deliver(tt)
+         })), () => {
+           this.listeners.delete(tt)
+         }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L356-L358` → after: `L219-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L219-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L219-L226) · [Before (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L356-L358)

```diff
-       clone() {
-         const PP = new AP(this.bytes);
-         return PP.pos = this.pos, PP
+       async setPlayerPack(tt) {
+         const pt = Kt(tt) ? null : tt;
+         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(pt), this.change({
+           pack: pt,
+           gameSource: null
+         }, !1);
+         const ht = await this.storePlayerPack(pt);
+         return ht && this.announce(), ht
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L360-L427` → after: `L228-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L228-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L228-L240) · [Before (L360-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L360-L427)

```diff
-     }
-   },
-   44149: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => uP,
-       e: () => lP,
-       h: () => PJ,
-       j: () => bP,
-       m: () => wP,
-       n: () => BP,
-       q: () => yJ,
-       r: () => xP,
-       s: () => LP,
-       t: () => VP,
-       u: () => nP,
-       w: () => FP,
- ... (52 more removed lines; see GitHub link above)
+       async packForGame(tt, pt, ht) {
+         let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
+         await this.readyWithin(Math.max(0, (null !== ht && void 0 !== ht ? ht : performance.now() + kt.e) - performance.now()));
+         const At = ++this.picks,
+           bt = () => this.Wr || this.picks !== At || !Rt(),
+           Ut = () => {
+             this.Wr || this.picks !== At || Rt() || this.usePlayerPack()
+           },
+           Gt = (0, Lt.j)(tt) ? (0, Lt.o)(tt) : null;
+         if (null === Gt) return void this.usePlayerPack();
+         let mt = null,
+           Ot = null;
+         const rt = function(tt) {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L429-L467` → after: `L242-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L242-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L242-L251) · [Before (L429-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L429-L467)

```diff
-           1 === JP ? PP = AP.getUint8(RP) : 2 === JP ? PP = AP.getUint16(RP, !1) : 3 === JP ? PP = (0, fP.tb)(AP, RP, !1) : ((0, fP.I)(4 === JP), PP = AP.getUint32(RP, !1)), RP += JP, yield {
-             offset: RP,
-             length: PP
-           }, RP += PP
-         }
-       },
-       yP = PP => 31 & PP,
-       zP = PP => {
-         const JP = [],
-           RP = PP.length;
-         for (let AP = 0; AP < RP; AP++) AP + 2 < RP && 0 === PP[AP] && 0 === PP[AP + 1] && 3 === PP[AP + 2] ? (JP.push(0, 0), AP += 2) : JP.push(PP[AP]);
-         return new Uint8Array(JP)
-       },
-       pP = new Uint8Array([0, 0, 0, 1]),
-       xP = PP => {
-         const JP = PP.reduce(((PP, JP) => PP + pP.byteLength + JP.byteLength), 0),
- ... (23 more removed lines; see GitHub link above)
+           const ht = new Promise(((ht, Lt) => {
+             pt = setTimeout((() => {
+               Lt(new Error(`no answer in ${tt} ms`))
+             }), tt)
+           }));
+           return ht.catch((() => {})), {
+             passed: ht,
+             clear: () => {
+               clearTimeout(pt)
+             }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L469-L473` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L253) · [Before (L469-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L469-L473)

```diff
-           sP += JP, AP.set(SP, sP), sP += SP.byteLength
-         }
-         return AP
-       },
-       HP = PP => {
+         }(2e4);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L475-L501` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L255-L258) · [Before (L475-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L475-L501)

```diff
-           const JP = [],
-             RP = [],
-             AP = [];
-           for (const fP of jP(PP)) {
-             const sP = PP.subarray(fP.offset, fP.offset + fP.length),
-               SP = yP(sP[0]);
-             SP === lP.SPS ? JP.push(sP) : SP === lP.PPS ? RP.push(sP) : SP === lP.SPS_EXT && AP.push(sP)
-           }
-           if (0 === JP.length) return null;
-           if (0 === RP.length) return null;
-           const sP = JP[0],
-             SP = TP(sP);
-           (0, fP.I)(null !== SP);
-           const GP = 100 === SP.profileIdc || 110 === SP.profileIdc || 122 === SP.profileIdc || 144 === SP.profileIdc;
-           return {
-             configurationVersion: 1,
- ... (11 more removed lines; see GitHub link above)
+           const tt = await Promise.race([pt.packKey(Gt), rt.passed]);
+           if (null !== tt && this.onGamePack && this.state.gameSource === tt) return void Ut();
+           if (null !== tt && tt === this.skippedKey) return void(this.Wr || this.picks !== At || this.usePlayerPack());
+           mt = null === tt ? null : await Promise.race([ft(Gt, tt, pt), rt.passed])
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L503-L525` → after: `L260-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L260-L262) · [Before (L503-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L503-L525)

```diff
-           return sP.d._error("Error building AVC Decoder Configuration Record:", JP), null
-         }
-       },
-       ZP = PP => {
-         const JP = [];
-         JP.push(PP.configurationVersion), JP.push(PP.avcProfileIndication), JP.push(PP.profileCompatibility), JP.push(PP.avcLevelIndication), JP.push(252 | 3 & PP.lengthSizeMinusOne), JP.push(224 | 31 & PP.sequenceParameterSets.length);
-         for (const RP of PP.sequenceParameterSets) {
-           const PP = RP.byteLength;
-           JP.push(PP >> 8), JP.push(255 & PP);
-           for (let AP = 0; AP < PP; AP++) JP.push(RP[AP])
-         }
-         JP.push(PP.pictureParameterSets.length);
-         for (const RP of PP.pictureParameterSets) {
-           const PP = RP.byteLength;
-           JP.push(PP >> 8), JP.push(255 & PP);
-           for (let AP = 0; AP < PP; AP++) JP.push(RP[AP])
- ... (7 more removed lines; see GitHub link above)
+           const tt = !this.Wr && this.picks === At && this.holdsOtherGamePack(Gt);
+           this.host.warn(`the texture pack of ${Gt} didn't load: ${tt?"the player's own shows":"the pack in play stays"}`, qt), tt && this.usePlayerPack(), Ut(), Ot = {
+             error: qt
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L527-L530` → after: `L264-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L264-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L264-L285) · [Before (L527-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L527-L530)

```diff
-         }
-         return new Uint8Array(JP)
-       },
-       nP = PP => {
+         } finally {
+           rt.clear()
+         }
+         if (null !== Ot) return void(bt() || this.isUsingCustomGameTexturePack(Gt) || !await this.retryAfterFailure(Gt, Ot.error) || bt() || await this.packForGame(tt, pt, void 0, Rt));
+         if (bt()) return void Ut();
+         null !== mt && (0, et.g)(mt.pack) && (this.host.warn(`the texture pack of ${Gt} names files on other sites: the player's own shows`, null), mt = null);
+         const Kt = null !== mt && null !== this.playerPack && (0, Tt.b)(mt.pack, this.playerPack),
+           it = null === mt || Kt || await this.confirmed(mt.pack, Gt) ? null : mt.key;
+         bt() ? Ut() : (null !== it && (this.skippedKey = it, mt = null), null === mt ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
+           pack: mt.pack,
+           gameSource: mt.key
+         }, !0)))
+       }
+       endGamePack() {
+         this.picks++, this.usePlayerPack()
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L532-L577` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L287) · [Before (L532-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L532-L577)

```diff
-           const JP = (0, fP.md)(PP);
-           let RP = 0;
-           const AP = JP.getUint8(RP++),
-             sP = JP.getUint8(RP++),
-             SP = JP.getUint8(RP++),
-             GP = JP.getUint8(RP++),
-             lP = 3 & JP.getUint8(RP++),
-             wP = 31 & JP.getUint8(RP++),
-             IP = [];
-           for (let fP = 0; fP < wP; fP++) {
-             const AP = JP.getUint16(RP, !1);
-             RP += 2, IP.push(PP.subarray(RP, RP + AP)), RP += AP
-           }
-           const gP = JP.getUint8(RP++),
-             jP = [];
-           for (let fP = 0; fP < gP; fP++) {
- ... (30 more removed lines; see GitHub link above)
+           return await ht(tt, pt)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L579-L645` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L289) · [Before (L579-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L579-L645)

```diff
-           return sP.d._error("Error deserializing AVC Decoder Configuration Record:", JP), null
-         }
-       },
-       DP = {
-         1: {
-           num: 1,
-           den: 1
-         },
-         2: {
-           num: 12,
-           den: 11
-         },
-         3: {
-           num: 10,
-           den: 11
-         },
- ... (51 more removed lines; see GitHub link above)
+           return this.host.warn(`the texture pack prompt of ${pt} failed: the pack is skipped`, Lt), !1
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L647-L648` → after: `L291-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L291-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L291-L295) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L647-L648)

```diff
-       },
-       TP = PP => {
+       }
+       async retryAfterFailure(tt, pt) {
+         var ht;
+         const Lt = null === (ht = this.confirmGamePack) || void 0 === ht ? void 0 : ht.failed;
+         if (void 0 === Lt) return !1;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L650-L776` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L297) · [Before (L650-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L650-L776)

```diff
-           const JP = zP(PP),
-             RP = new IP.d(JP);
-           RP.skipBits(1), RP.skipBits(2);
-           if (7 !== RP.readBits(5)) return null;
-           const sP = RP.readAlignedByte(),
-             SP = RP.readAlignedByte(),
-             GP = RP.readAlignedByte();
-           (0, fP.Jc)(RP);
-           let lP = 1,
-             wP = 0,
-             gP = 0,
-             jP = 0;
-           if (100 === sP || 110 === sP || 122 === sP || 244 === sP || 44 === sP || 83 === sP || 86 === sP || 118 === sP || 128 === sP) {
-             lP = (0, fP.Jc)(RP), 3 === lP && (jP = RP.readBits(1)), wP = (0, fP.Jc)(RP), gP = (0, fP.Jc)(RP), RP.skipBits(1);
-             if (RP.readBits(1))
-               for (let PP = 0; PP < (3 !== lP ? 8 : 12); PP++) {
- ... (111 more removed lines; see GitHub link above)
+           return await Lt(tt, pt)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L778-L790` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L299) · [Before (L778-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L778-L790)

```diff
-           return sP.d._error("Error parsing AVC SPS:", JP), null
-         }
-       },
-       hP = PP => {
-         const JP = (0, fP.Jc)(PP);
-         PP.skipBits(4), PP.skipBits(4);
-         for (let RP = 0; RP <= JP; RP++)(0, fP.Jc)(PP), (0, fP.Jc)(PP), PP.skipBits(1);
-         PP.skipBits(5), PP.skipBits(5), PP.skipBits(5), PP.skipBits(5)
-       },
-       aP = (PP, JP) => {
-         if (JP.description) {
-           const RP = 3 & (0, fP.pd)(JP.description)[21];
-           return vP(PP, RP + 1)
+           return this.host.warn(`the texture pack failure prompt of ${tt} failed: the pack is skipped`, pt), !1
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L792-L795` → after: `L301-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L301-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L301-L307) · [Before (L792-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L792-L795)

```diff
-         return jP(PP)
-       },
-       YP = PP => PP >> 1 & 63,
-       iP = PP => {
+       }
+       async readPlayerPack() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== tt && this.ownAnnouncements.delete(tt)) return;
+         await this.ready;
+         const pt = this.ownChanges;
+         let ht;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L797-L937` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L309) · [Before (L797-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L797-L937)

```diff
-           const JP = [],
-             RP = [],
-             AP = [],
-             SP = [];
-           for (const fP of jP(PP)) {
-             const sP = PP.subarray(fP.offset, fP.offset + fP.length),
-               GP = YP(sP[0]);
-             GP === wP.VPS_NUT ? JP.push(sP) : GP === wP.SPS_NUT ? RP.push(sP) : GP === wP.PPS_NUT ? AP.push(sP) : GP !== wP.PREFIX_SEI_NUT && GP !== wP.SUFFIX_SEI_NUT || SP.push(sP)
-           }
-           if (0 === RP.length || 0 === AP.length) return null;
-           const GP = (PP => {
-             try {
-               const JP = new IP.d(zP(PP));
-               JP.skipBits(16), JP.readBits(4);
-               const RP = JP.readBits(3),
-                 AP = JP.readBits(1),
- ... (125 more removed lines; see GitHub link above)
+           ht = await this.host.store.getItem(bt.e, !0)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L939-L999` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L311) · [Before (L939-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L939-L999)

```diff
-           return sP.d._error("Error building HEVC Decoder Configuration Record:", JP), null
-         }
-       },
-       WP = (PP, JP) => {
-         const RP = PP.readBits(2),
-           AP = PP.readBits(1),
-           fP = PP.readBits(5);
-         let sP = 0;
-         for (let IP = 0; IP < 32; IP++) sP = sP << 1 | PP.readBits(1);
-         const SP = new Uint8Array(6);
-         for (let IP = 0; IP < 6; IP++) SP[IP] = PP.readBits(8);
-         const GP = PP.readBits(8),
-           lP = [],
-           wP = [];
-         for (let IP = 0; IP < JP; IP++) lP.push(PP.readBits(1)), wP.push(PP.readBits(1));
-         if (JP > 0)
- ... (45 more removed lines; see GitHub link above)
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Rt)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L1001-L1065` → after: `L313-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L313-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L313-L365) · [Before (L1001-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L1001-L1065)

```diff
-         return sP
-       },
-       XP = (PP, JP) => {
-         let RP = 2,
-           AP = 2,
-           sP = 2,
-           SP = 0,
-           GP = 0,
-           lP = {
-             num: 1,
-             den: 1
-           };
-         if (PP.readBits(1)) {
-           const JP = PP.readBits(8);
-           if (255 === JP) lP = {
-             num: PP.readBits(16),
- ... (49 more removed lines; see GitHub link above)
+         if (this.Wr || this.ownChanges !== pt) return;
+         const Lt = it(ht);
+         (0, Tt.f)(Lt, this.playerPack) || (this.ownChanges++, this.setOwn(Lt), this.onGamePack || this.change({
+           pack: Lt,
+           gameSource: null
+         }, !1))
+       }
+       joinedWithout() {
+         this.picks++
+       }
+       dispose() {
+         this.Wr = !0, this.listeners.clear()
+       }
+       async readStored() {
+         const {
+           store: tt,
+ ... (37 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L1067-L1129` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L367) · [Before (L1067-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L1067-L1129)

```diff
-           const JP = (0, fP.md)(PP);
-           let RP = 0;
-           const AP = JP.getUint8(RP++),
-             sP = JP.getUint8(RP++),
-             SP = sP >> 6 & 3,
-             GP = sP >> 5 & 1,
-             lP = 31 & sP,
-             wP = JP.getUint32(RP, !1);
-           RP += 4;
-           const IP = PP.subarray(RP, RP + 6);
-           RP += 6;
-           const gP = JP.getUint8(RP++),
-             jP = (15 & JP.getUint8(RP++)) << 8 | JP.getUint8(RP++),
-             vP = 3 & JP.getUint8(RP++),
-             yP = 3 & JP.getUint8(RP++),
-             zP = 7 & JP.getUint8(RP++),
- ... (47 more removed lines; see GitHub link above)
+           Lt = it(await this.host.fetchLatest(pt))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L1131-L1350` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L369) · [Before (L1131-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L1131-L1350)

```diff
-           return sP.d._error("Error deserializing HEVC Decoder Configuration Record:", JP), null
-         }
-       };
-     var kP;
-     ! function(PP) {
-       PP[PP.audAllowed = 0] = "audAllowed", PP[PP.beforeFirstVcl = 1] = "beforeFirstVcl", PP[PP.afterFirstVcl = 2] = "afterFirstVcl", PP[PP.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", PP[PP.noMoreDataAllowed = 4] = "noMoreDataAllowed"
-     }(kP || (kP = {}));
-     const qP = {
-         1: {
-           colourPrimaries: 5,
-           transferCharacteristics: 6,
-           matrixCoefficients: 5
-         },
-         2: {
-           colourPrimaries: 1,
-           transferCharacteristics: 1,
- ... (204 more removed lines; see GitHub link above)
+           return void this.host.warn(`texture pack ${pt} didn't update to version ${ht}`, At)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L1352-L1359` → after: `L371-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L371-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L371-L385) · [Before (L1352-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L1352-L1359)

```diff
-       },
-       CP = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
-       MP = PP => {
-         const JP = PP[0] >> 3,
-           RP = 3 & PP[0];
-         let AP;
-         return AP = 0 === RP ? 1 : 1 === RP || 2 === RP ? 2 : 63 & PP[1], {
-           durationInSamples: CP[JP] * AP
+         null === Lt || this.Wr || this.playerPack !== tt || (this.ownChanges++, this.setOwn(Lt), this.onGamePack || this.change({
+           pack: Lt,
+           gameSource: null
+         }, !1), await this.storePlayerPack(Lt) && this.announce())
+       }
+       announce() {
+         const tt = (0, Ut.c)();
+         null !== tt && this.ownAnnouncements.add(tt)
+       }
+       setOwn(tt) {
+         this.playerPack = tt;
+         for (const ht of [...this.ownListeners]) try {
+           ht()
+         } catch (pt) {
+           this.host.warn("a texture pack listener threw", pt)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L1361-L1389` → after: `L387-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L387-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L387-L398) · [Before (L1361-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L1361-L1389)

```diff
-       },
-       UP = PP => {
-         if (PP.length < 7) throw new Error("Setup header is too short.");
-         if (5 !== PP[0]) throw new Error("Wrong packet type in Setup header.");
-         if ("vorbis" !== String.fromCharCode(...PP.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
-         const JP = PP.length,
-           RP = new Uint8Array(JP);
-         for (let IP = 0; IP < JP; IP++) RP[IP] = PP[JP - 1 - IP];
-         const AP = new IP.d(RP);
-         let fP = 0;
-         for (; AP.getBitsLeft() > 97;)
-           if (1 === AP.readBits(1)) {
-             fP = AP.pos;
-             break
-           } if (0 === fP) throw new Error("Invalid Setup header: framing bit not found.");
-         let sP = 0,
- ... (13 more removed lines; see GitHub link above)
+       }
+       usePlayerPack() {
+         this.onGamePack && this.change({
+           pack: this.playerPack,
+           gameSource: null
+         }, !1)
+       }
+       async storePlayerPack(tt) {
+         try {
+           return null === tt ? (await this.host.store.removeItem(bt.e), !0) : await this.host.store.setItem(bt.e, tt)
+         } catch (pt) {
+           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", pt), !1
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L1391-L1398` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L400-L404) · [Before (L1391-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L1391-L1398)

```diff
-         if (!SP) throw new Error("Invalid Setup header: mode header not found.");
-         if (GP > 63) throw new Error(`Unsupported mode count: ${GP}.`);
-         const lP = GP;
-         AP.pos = 0, AP.skipBits(fP);
-         const wP = Array(lP).fill(0);
-         for (let IP = lP - 1; IP >= 0; IP--) AP.skipBits(40), wP[IP] = AP.readBits(1);
-         return {
-           modeBlockflags: wP
+       }
+       change(tt, pt) {
+         if (!this.Wr) {
+           this.changes++, this.onGamePack = pt, this.state = tt;
+           for (const tt of [...this.listeners.keys()]) this.deliver(tt)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L1400-L1477` → after: `L406-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L406-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L406-L413) · [Before (L1400-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L1400-L1477)

```diff
-       },
-       tP = (PP, JP, RP) => {
-         switch (PP) {
-           case "avc":
-             for (const PP of ((PP, JP) => {
-                 if (JP.description) {
-                   const RP = 3 & (0, fP.pd)(JP.description)[4];
-                   return vP(PP, RP + 1)
-                 }
-                 return jP(PP)
-               })(RP, JP)) {
-               const JP = RP[PP.offset],
-                 AP = yP(JP);
-               if (AP >= lP.NON_IDR_SLICE && AP <= lP.SLICE_DPC) return "delta";
-               if (AP === lP.IDR) return "key";
-               if (AP === lP.SEI && !(0, fP.Bb)()) {
- ... (62 more removed lines; see GitHub link above)
+       }
+       deliver(tt) {
+         if (!this.Wr && this.listeners.has(tt) && this.listeners.get(tt) !== this.state) {
+           this.listeners.set(tt, this.state);
+           try {
+             tt(this.state)
+           } catch (pt) {
+             this.host.warn("a texture pack listener threw", pt)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L1485-L2897` → after: `L424-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L424-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L424-L430) · [Before (L1485-L2897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L1485-L2897)

```diff
-     var bP;
-     ! function(PP) {
-       PP[PP.STREAMINFO = 0] = "STREAMINFO", PP[PP.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", PP[PP.PICTURE = 6] = "PICTURE"
-     }(bP || (bP = {}));
-     const VP = (PP, JP, RP) => {
-         const AP = [PP],
-           sP = fP.hd.encode(gP.b);
-         let SP = new Uint8Array(4 + sP.length),
-           GP = new DataView(SP.buffer);
-         GP.setUint32(0, sP.length, !0), SP.set(sP, 4), AP.push(SP);
-         const lP = [],
-           wP = (PP, JP) => {
-             const RP = `${PP}=${JP}`,
-               sP = fP.hd.encode(RP);
-             SP = new Uint8Array(4 + sP.length), GP = new DataView(SP.buffer), GP.setUint32(0, sP.length, !0), SP.set(sP, 4), AP.push(SP), lP.push(PP)
-           };
- ... (1397 more removed lines; see GitHub link above)
+       const Rt = await ht.packKey(tt);
+       if (null === Rt) return null;
+       const At = (0, Gt.c)(await ht.fetchPack(Rt));
+       if (null === At) throw new Error(`no texture pack at ${Rt}`);
+       return {
+         pack: At,
+         key: Rt
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2900-L2952` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L433) · [Before (L2900-L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L2900-L2952)

```diff
-     const SP = PP => {
-         if (!PP || "object" !== typeof PP) throw new TypeError("tags must be an object.");
-         if (void 0 !== PP.title && "string" !== typeof PP.title) throw new TypeError("tags.title, when provided, must be a string.");
-         if (void 0 !== PP.description && "string" !== typeof PP.description) throw new TypeError("tags.description, when provided, must be a string.");
-         if (void 0 !== PP.artist && "string" !== typeof PP.artist) throw new TypeError("tags.artist, when provided, must be a string.");
-         if (void 0 !== PP.album && "string" !== typeof PP.album) throw new TypeError("tags.album, when provided, must be a string.");
-         if (void 0 !== PP.albumArtist && "string" !== typeof PP.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
-         if (void 0 !== PP.trackNumber && (!Number.isInteger(PP.trackNumber) || PP.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
-         if (void 0 !== PP.tracksTotal && (!Number.isInteger(PP.tracksTotal) || PP.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
-         if (void 0 !== PP.discNumber && (!Number.isInteger(PP.discNumber) || PP.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
-         if (void 0 !== PP.discsTotal && (!Number.isInteger(PP.discsTotal) || PP.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
-         if (void 0 !== PP.genre && "string" !== typeof PP.genre) throw new TypeError("tags.genre, when provided, must be a string.");
-         if (void 0 !== PP.date && (!(PP.date instanceof Date) || Number.isNaN(PP.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
-         if (void 0 !== PP.beatsPerMinute && (!Number.isInteger(PP.beatsPerMinute) || PP.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
-         if (void 0 !== PP.lyrics && "string" !== typeof PP.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
-         if (void 0 !== PP.images) {
- ... (37 more removed lines; see GitHub link above)
+ 
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2954-L3551` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L435) · [Before (L2954-L3551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L2954-L3551)

```diff
-       if (!PP) throw new Error("Assertion failed.")
-     }
-     RP.d(JP, {
-       $: () => xJ,
-       Bb: () => jJ,
-       C: () => aJ,
-       Cc: () => DJ,
-       E: () => dP,
-       Ec: () => JJ,
-       Fb: () => yJ,
-       I: () => AP,
-       Ib: () => IJ,
-       Ic: () => qP,
-       Jc: () => HP,
-       Kc: () => ZP,
-       L: () => kP,
- ... (582 more removed lines; see GitHub link above)
+       return null === tt || tt.metaData.id === Rt.c
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L3553-L3632` → after: `L437-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L437-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L437-L440) · [Before (L3553-L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L3553-L3632)

```diff
-     const KJ = PP => null !== PP && "object" === typeof PP && Object.getPrototypeOf(PP) === Object.prototype && Object.values(PP).every((PP => "string" === typeof PP))
-   },
-   44118: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => cR,
-       f: () => FR,
-       g: () => NR,
-       h: () => XR,
-       k: () => qR
-     });
-     var AP = RP(44127),
-       fP = RP(44142);
-     var sP;
-     ! function(PP) {
-       PP[PP.FrameCount = 1] = "FrameCount", PP[PP.FileSize = 2] = "FileSize", PP[PP.Toc = 4] = "Toc"
-     }(sP || (sP = {}));
- ... (64 more removed lines; see GitHub link above)
+ 
+     function it(tt) {
+       const pt = (0, Gt.c)(tt);
+       return Kt(pt) ? null : pt
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L3634-L3684` → after: `L442-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L442-L448) · [Before (L3634-L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L3634-L3684)

```diff
-     var zP = RP(44149),
-       pP = RP(44136);
-     var xP = RP(44158),
-       LP = RP(44156);
-     class HP {
-       constructor(PP) {
-         this.writer = PP, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
-       }
-       writeU32(PP) {
-         this.helperView.setUint32(0, PP, !1), this.writer.write(this.helper.subarray(0, 4))
-       }
-       writeU64(PP) {
-         this.helperView.setUint32(0, Math.floor(PP / 2 ** 32), !1), this.helperView.setUint32(4, PP, !1), this.writer.write(this.helper.subarray(0, 8))
-       }
-       writeAscii(PP) {
-         for (let JP = 0; JP < PP.length; JP++) this.helperView.setUint8(JP % 8, PP.charCodeAt(JP)), JP % 8 === 7 && this.writer.write(this.helper);
- ... (35 more removed lines; see GitHub link above)
+     async function qt(tt) {
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : At.e;
+       if (null === tt.pack) return null;
+       const {
+         packAssets: Lt
+       } = await Promise.all([ht.e(267), ht.e(58)]).then((() => ht(68653)));
+       return Lt(tt, pt)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L3686-L8303` → after: `L450-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L450-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/265.js#L450-L457) · [Before (L3686-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/265.js#L3686-L8303)

```diff
-     const ZP = new Uint8Array(8),
-       nP = new DataView(ZP.buffer),
-       DP = PP => [(PP % 256 + 256) % 256],
-       TP = PP => (nP.setUint16(0, PP, !1), [ZP[0], ZP[1]]),
-       hP = PP => (nP.setInt16(0, PP, !1), [ZP[0], ZP[1]]),
-       aP = PP => (nP.setUint32(0, PP, !1), [ZP[1], ZP[2], ZP[3]]),
-       YP = PP => (nP.setUint32(0, PP, !1), [ZP[0], ZP[1], ZP[2], ZP[3]]),
-       iP = PP => (nP.setInt32(0, PP, !1), [ZP[0], ZP[1], ZP[2], ZP[3]]),
-       WP = PP => (nP.setUint32(0, Math.floor(PP / 2 ** 32), !1), nP.setUint32(4, PP, !1), [ZP[0], ZP[1], ZP[2], ZP[3], ZP[4], ZP[5], ZP[6], ZP[7]]),
-       mP = PP => (nP.setInt32(0, Math.floor(PP / 2 ** 32), !1), nP.setUint32(4, PP, !1), [ZP[0], ZP[1], ZP[2], ZP[3], ZP[4], ZP[5], ZP[6], ZP[7]]),
-       OP = PP => (nP.setInt16(0, 256 * PP, !1), [ZP[0], ZP[1]]),
-       rP = PP => (nP.setInt32(0, 65536 * PP, !1), [ZP[0], ZP[1], ZP[2], ZP[3]]),
-       XP = PP => (nP.setInt32(0, 2 ** 30 * PP, !1), [ZP[0], ZP[1], ZP[2], ZP[3]]),
-       oP = (PP, JP) => {
-         const RP = [];
-         let AP = PP;
- ... (4602 more removed lines; see GitHub link above)
+ 
+     function ot(tt) {
+       const pt = (0, bt.w)();
+       return null === pt ? () => {} : (pt.onmessage = pt => {
+         tt.readPlayerPack((0, Ut.f)(pt.data))
+       }, () => {
+         pt.close()
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/266.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/266.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927)

#### 1. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/266.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/266.js#L4-L6)

```diff
-   45713: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       default: () => sP
+   37652: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => ft,
+       h: () => rt,
+       k: () => it,
+       o: () => bt,
+       r: () => Ut,
+       s: () => At,
+       w: () => Kt,
+       A: () => Tt,
+       D: () => Ot,
+       F: () => Gt,
+       I: () => mt
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L8-L9` → after: `L18-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L18-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/266.js#L18-L34) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/266.js#L8-L9)

```diff
-     var AP = RP(39393),
-       fP = RP.n(AP);
+     const Lt = 1179937895,
+       Rt = 1313821514;
+     class At extends Error {
+       constructor(tt) {
+         super(`GLB refused: it ${tt}`), this.reason = tt, this.name = "GlbRefused"
+       }
+     }
+     class bt extends Error {
+       constructor(tt) {
+         super(tt), this.name = "GlbError"
+       }
+     }
+     class Ut extends bt {
+       constructor(tt, pt, ht) {
+         super(`fetching ${tt} failed: ${0===pt?ht:`${pt} ${ht}`}`), this.status = pt
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L11-L12` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/266.js#L36-L37) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/266.js#L11-L12)

```diff
-     function sP() {
-       return fP()('/*! For license information please see replayMoments.worker.993c2edc.worker.js.LICENSE.txt */\n(()=>{var PP={16:(PP,JP,RP)=>{var AP=RP(19),fP=RP(35);PP.exports={Protocol:AP.Service,assemble:AP.assembleProtocol},fP.copyOwnProperties(AP,PP.exports)},19:(PP,JP,RP) … [truncated]
+     function Gt(tt) {
+       return Reflect.get(tt, "scene")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L15-L17` → after: `L150-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L150-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/266.js#L150-L185) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/266.js#L15-L17)

```diff
-   39393: PP => {
-     PP.exports = function(PP, JP, RP, AP) {
-       var fP = self || window;
+   37640: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       packDisplayName: () => ft,
+       packModelMessage: () => Kt,
+       packModelSummary: () => qt,
+       refusedPackModels: () => it
+     });
+     var Lt = ht(37643),
+       Rt = ht(37652);
+     const At = "DRACO",
+       bt = 0,
+       Ut = 1,
+       Gt = 0,
+       et = 1,
+       kt = 32768;
+ 
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L19-L24` → after: `L187-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L187-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/266.js#L187-L227) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/266.js#L19-L24)

```diff
-         try {
-           var sP;
-           try {
-             sP = new fP.Blob([PP])
-           } catch (wP) {
-             (sP = new(fP.BlobBuilder || fP.WebKitBlobBuilder || fP.MozBlobBuilder || fP.MSBlobBuilder)).append(PP), sP = sP.getBlob()
+         for (let tt = 0; tt < At.length; tt++)
+           if (Lt() !== At.charCodeAt(tt)) return null;
+         const pt = Lt(),
+           Tt = Lt(),
+           Ot = Lt(),
+           rt = Lt(),
+           ft = Lt() | Lt() << 8;
+         if (2 !== pt) return null;
+         0 !== (ft & kt) && function(tt, pt, ht) {
+           const Lt = () => {
+               pt(ht())
+             },
+             Rt = () => {
+               let ht = 1,
+                 Rt = !0;
+               for (; ht > 0;) {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L33-L35` → after: `L230-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L230-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/266.js#L230-L262) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/266.js#L33-L35)

```diff
-       } catch (wP) {
-         if (!AP) throw Error("Inline worker is not supported");
-         return new fP[JP](AP, RP)
+         if (rt !== et) return null;
+         Lt(), Tt < 2 && mt();
+         const it = mt();
+         return {
+           faces: mt(),
+           vertices: it,
+           minor: Tt
+         }
+       } catch {
+         return null
+       }
+     }
+ 
+     function Tt(tt, pt, ht) {
+       var Lt, Rt;
+       if (null === (Lt = null === (Rt = tt.extensionsUsed) || void 0 === Rt ? void 0 : Rt.includes("KHR_draco_mesh_compression")) || void 0 === Lt || !Lt) return null;
+ ... (17 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/267.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/267.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L4-L7)

```diff
-   57566: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       loadGlbAsset: () => YJ,
-       loadGlbTree: () => aJ
+   37643: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => dt,
+       f: () => st,
+       h: () => Xt
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L9-L15` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L10) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L9-L15)

```diff
-     var AP = RP(41835),
-       fP = RP(832),
-       sP = RP(1462);
- 
-     function SP(PP) {
-       return (0, fP.isThroughDiscordProxy)() ? `https://${sP.d.discordDomain}/${PP.href}` : PP.href
-     }
+     var Lt = ht(37652);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L17-L52` → after: `L12-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L12-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L12-L56) · [Before (L17-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L17-L52)

```diff
-       scriptUrl: SP(new RP.U(RP(57571))),
-       wasmBinaryUrl: SP(new RP.U(RP(57575)))
-     };
-     var lP = RP(3042),
-       wP = RP(39393),
-       IP = RP.n(wP);
- 
-     function gP() {
-       return IP()('(()=>{class PP extends Error{}function JP(JP,RP){const AP=JP._malloc(RP);if(0===AP)throw new PP(`Draco: the decoder\'s heap refused ${RP} bytes`);return AP}function RP(RP,AP,fP,sP){let SP=null,GP=null,lP=null;try{SP=new RP.Decoder,GP=new RP.DecoderBuffer,GP.Ini … [truncated]
-     }
-     var jP = RP(115),
-       vP = RP(5993),
-       yP = RP(1020);
-     const zP = 2;
-     const pP = 1e3;
-     let xP = null,
- ... (20 more removed lines; see GitHub link above)
+         fileBytes: 4194304,
+         vertices: 65535,
+         indices: 196608,
+         accessorElements: 196608,
+         primitives: 64,
+         nodes: 128,
+         meshes: 64,
+         materials: 8,
+         images: 8,
+         imageSide: 1024
+       },
+       At = {
+         items: 1024,
+         perFile: 1024,
+         surfaces: 256,
+         few: 64,
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L54-L118` → after: `L58-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L58-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L58-L67) · [Before (L54-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L54-L118)

```diff
-         return new Promise(((JP, AP) => {
-           const fP = new gP;
-           fP.onerror = PP => {
-             fP.onmessage = null, fP.onerror = null, fP.terminate(), AP(new Error("Draco: the decode worker failed to start" + (PP.message ? `: ${PP.message}` : " (its script did not load)")))
-           }, fP.onmessage = PP => {
-             let {
-               data: RP
-             } = PP;
-             fP.onmessage = null, fP.onerror = null, "initDone" === RP.id ? JP(fP) : (fP.terminate(), AP(new Error(`Draco: ${"initError"===RP.id?RP.message:"the worker did not start"}`)))
-           };
-           const sP = RP.slice().buffer,
-             SP = {
-               id: "init",
-               url: PP,
-               wasmBinary: sP
-             };
- ... (49 more removed lines; see GitHub link above)
+         return pt
+       }))),
+       rt = {
+         1: "line",
+         2: "line loop",
+         3: "line strip",
+         5: "triangle strip",
+         6: "triangle fan"
+       },
+       ft = 5126;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L121-L136` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L70) · [Before (L121-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L121-L136)

```diff
-       const JP = HP.find((PP => !PP.busy));
-       if (JP) YP(JP, PP);
-       else {
-         if (TP ??= (0, vP.f)() ? 1 : function(PP, JP) {
-             const RP = PP ? Math.max(1, Math.min(Math.floor(.5 * PP), 4)) : 1;
-             return JP ? Math.min(RP, zP) : RP
-           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, jP.isMobile)()), HP.length < TP) {
-           const JP = {
-             worker: hP(),
-             busy: !0,
-             releaseTimer: null
-           };
-           return HP.push(JP), DP.mostWorkers = Math.max(DP.mostWorkers, HP.length), void YP(JP, PP)
-         }
-         ZP.push(PP)
-       }
+       return tt.toLocaleString("en-US")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L140-L339` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L74) · [Before (L140-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L140-L339)

```diff
-       return new Promise(((AP, fP) => {
-         iP({
-           data: new Int8Array(PP.buffer, PP.byteOffset, PP.byteLength).slice(),
-           attributeIds: JP,
-           expected: RP,
-           resolve: AP,
-           reject: fP
-         })
-       }))
-     }
-     var mP = RP(41273),
-       OP = RP(41282),
-       rP = RP(37339),
-       XP = RP(37337);
-     const oP = {
-       index: -1,
- ... (184 more removed lines; see GitHub link above)
+       return tt > pt ? `has ${Kt(tt)} ${ht} (the limit is ${Kt(pt)})` : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L366-L368` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L78) · [Before (L366-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L366-L368)

```diff
-       var RP;
-       const AP = null !== (RP = FP.get(PP)) && void 0 !== RP ? RP : JP(PP);
-       return FP.set(PP, AP), AP
+       return Number.isInteger(tt) && tt >= 0 && tt < (null !== pt && void 0 !== pt ? pt : 0)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L372-L376` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L82) · [Before (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L372-L376)

```diff
-       const JP = PP.bufferView,
-         RP = 5125 === PP.componentType ? Uint32Array : Uint16Array,
-         AP = JP.bytes.buffer,
-         fP = JP.bytes.byteOffset + (PP.byteOffset || 0);
-       return fP % RP.BYTES_PER_ELEMENT !== 0 ? new RP(AP.slice(fP, fP + PP.count * RP.BYTES_PER_ELEMENT), 0) : new RP(AP, fP, PP.count)
+       return Number.isInteger(tt) && tt >= 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L380-L388` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L86) · [Before (L380-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L380-L388)

```diff
-       if (PP.min && PP.max) return [new Float64Array(PP.min), new Float64Array(PP.max)];
-       const RP = JP.find((PP => {
-           let {
-             kind: JP
-           } = PP;
-           return "position" === JP
-         })),
-         AP = RP ? (0, OP.k)(RP, PP.count) : new Float32Array(0);
-       return (0, OP.s)(AP.length / 3, ((PP, JP) => AP[3 * PP + JP]))
+       return void 0 !== tt && (!Array.isArray(tt) || tt.length > pt)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L432-L456` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L90) · [Before (L432-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L432-L456)

```diff
-       const RP = JP.attributes.map((PP => {
-         let {
-           kind: JP,
-           data: RP,
-           size: AP,
-           byteOffset: fP,
-           byteStride: sP,
-           normalized: SP
-         } = PP;
-         return {
-           kind: JP,
-           data: RP,
-           offset: fP,
-           stride: sP,
-           components: AP,
-           glType: 5120 + KP.indexOf(RP.constructor),
- ... (9 more removed lines; see GitHub link above)
+       return "object" === typeof tt && null !== tt && Object.keys(tt).length > pt
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L460-L461` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L94-L95) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L460-L461)

```diff
-       const JP = PP.lastIndexOf("/");
-       return JP < 0 ? "" : PP.substring(0, JP + 1)
+       var pt;
+       return `${tt.normalized?"normalized ":""}${null!==(pt=Lt.h[tt.componentType])&&void 0!==pt?pt:tt.componentType} ${tt.type}`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L465-L484` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L99-L101) · [Before (L465-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L465-L484)

```diff
-       return PP.name || `node${PP.index}`
-     }
-     const UP = {
-         rotation: [0, 1, 0, 0],
-         scale: [1, 1, -1]
-       },
-       tP = {
-         9728: 12,
-         9729: 2,
-         9984: 9,
-         9985: 11,
-         9986: 10
-       },
-       bP = {
-         9728: 1,
-         9729: 7,
- ... (4 more removed lines; see GitHub link above)
+       const pt = pt => {
+         var ht;
+         return null !== (ht = tt[pt]) && void 0 !== ht ? ht : -1
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L486-L490` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L103) · [Before (L486-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L486-L490)

```diff
- 
-     function VP(PP) {
-       var JP, RP, AP, fP;
-       const sP = null !== (JP = PP.minFilter) && void 0 !== JP ? JP : 9987;
-       return 9729 === (null !== (RP = PP.magFilter) && void 0 !== RP ? RP : 9729) ? null !== (AP = tP[sP]) && void 0 !== AP ? AP : 3 : null !== (fP = bP[sP]) && void 0 !== fP ? fP : 4
+       return 255 === pt(0) && 216 === pt(1) ? "JPEG" : 82 === pt(0) && 73 === pt(1) && 87 === pt(8) && 69 === pt(9) ? "WebP" : 171 === pt(0) && 75 === pt(1) && 84 === pt(2) && 88 === pt(3) ? "KTX2" : "non-PNG"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L498-L499` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L107) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L498-L499)

```diff
-       var JP;
-       return null !== (JP = EP[null !== PP && void 0 !== PP ? PP : 10497]) && void 0 !== JP ? JP : 1
+       return tt.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((pt, ht) => tt[ht] === pt)) && 73 === tt[12] && 72 === tt[13] && 68 === tt[14] && 82 === tt[15]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L503` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L111) · [Before (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L503)

```diff
-       return 9728 === PP.minFilter || 9729 === PP.minFilter
+       return /^[aeiou]/i.test(tt) ? `an ${tt}` : `a ${tt}`
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L507-L513` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L115-L116) · [Before (L507-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L507-L513)

```diff
-       var JP, RP, AP;
-       const fP = Float64Array.from(null !== (JP = PP.scale) && void 0 !== JP ? JP : [1, 1, 1]);
-       return PP.hasCamera && (fP[0] = -1), {
-         translation: Float64Array.from(null !== (RP = PP.translation) && void 0 !== RP ? RP : [0, 0, 0]),
-         rotation: Float64Array.from(null !== (AP = PP.rotation) && void 0 !== AP ? AP : [0, 0, 0, 1]),
-         scale: fP
-       }
+       const pt = tt.byteStride;
+       return void 0 === pt || Number.isInteger(pt) && pt >= 4 && pt <= 252 && pt % 4 === 0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L516-L795` → after: `L119-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L119-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L119-L124) · [Before (L516-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L516-L795)

```diff
-     function RJ(PP, JP) {
-       let {
-         translation: RP,
-         rotation: AP,
-         scale: fP
-       } = PP;
-       const sP = new Float32Array(16);
-       return (0, mP.e)(fP, 0, AP, 0, RP, 0, sP), JP && (0, mP.n)(sP, JP, 0, sP), sP
-     }
-     class AJ {
-       constructor(PP, JP, RP, AP) {
-         this.model = PP, this.decode = JP, this.fileInfo = RP, this.uniqueRootUrl = AP, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
-         const fP = new Set,
-           sP = (JP, RP) => {
-             const AP = PP.nodes[JP];
-             if (this.parents.has(AP)) throw new rP.l(`/nodes/${JP}: Invalid recursive node hierarchy`);
- ... (264 more removed lines; see GitHub link above)
+     function jt(tt, pt, ht) {
+       var Lt, Rt;
+       const At = null === (Lt = tt.bufferViews) || void 0 === Lt ? void 0 : Lt[ht];
+       if (!At || !pt || 0 !== At.buffer) return null;
+       const bt = null !== (Rt = At.byteOffset) && void 0 !== Rt ? Rt : 0;
+       return !ot(bt) || !ot(At.byteLength) || bt + At.byteLength > pt.byteLength ? null : pt.subarray(bt, bt + At.byteLength)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L806-L809` → after: `L128-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L128-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L128-L139) · [Before (L806-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L806-L809)

```diff
-       PP.metadata = PP.metadata || {};
-       const RP = PP._internalMetadata = PP._internalMetadata || {},
-         AP = RP.JC = RP.JC || {};
-       (AP.pointers = AP.pointers || []).push(JP)
+       var ht, Rt, At;
+       const bt = Lt.w[pt.type],
+         Ut = Lt.d[pt.componentType];
+       if (!bt || !Ut || !Number.isInteger(pt.count) || pt.count < 0) return !1;
+       if (void 0 === pt.bufferView) return !0;
+       const Gt = null === (ht = tt.bufferViews) || void 0 === ht ? void 0 : ht[pt.bufferView],
+         et = null !== (Rt = pt.byteOffset) && void 0 !== Rt ? Rt : 0;
+       if (!Gt || !ot(et) || et % Ut !== 0) return !1;
+       const kt = bt * Ut,
+         mt = null !== (At = Gt.byteStride) && void 0 !== At ? At : kt;
+       if (mt < kt) return !1;
+       return (0 === pt.count ? 0 : et + mt * (pt.count - 1) + kt) <= Gt.byteLength
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L812-L816` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L142-L143) · [Before (L812-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L812-L816)

```diff
-     function ZJ(PP, JP) {
-       if (JP && Object.keys(JP).length > 0) {
-         const RP = PP.metadata = PP.metadata || {};
-         (RP.JC = RP.JC || {}).extras = JP
-       }
+     function Xt(tt) {
+       return tt > Rt.fileBytes ? `is ${(tt/bt).toFixed(1)} MiB (the limit is ${Rt.fileBytes/bt} MiB)` : null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L820-L833` → after: `L147-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L147-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L147-L212) · [Before (L820-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L820-L833)

```diff
-       JP.position = PP.translation ? vJ.Cy.FromArray(PP.translation) : vJ.Cy.Zero(), JP.rotationQuaternion = PP.rotation ? vJ.Quaternion.FromArray(PP.rotation) : vJ.Quaternion.Identity(), JP.rg = PP.scale ? vJ.Cy.FromArray(PP.scale) : vJ.Cy.One()
-     }
-     class DJ {
-       constructor(PP, JP) {
-         if (this.Rp = PP, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, JP) {
-           const JP = PP.Ky(),
-             RP = PP.PU.add((() => {
-               this.dispose()
-             })),
-             AP = JP.ey.add((() => {
-               for (const PP of [...this.geometries, ...this.meshes, ...this.textures]) PP._rebuild()
-             }));
-           this.release = () => {
-             PP.PU.remove(RP), JP.ey.remove(AP)
+       try {
+         return function(tt, pt) {
+           var ht, bt, mt, Kt, ot, Xt, st, dt, Wt, ut, Pt, gt, Ft, nt, vt, Zt, yt;
+           const Nt = Array.isArray(tt.extensionsUsed) && tt.extensionsUsed.includes("KHR_draco_mesh_compression");
+           if (function(tt, pt) {
+               var ht, Lt;
+               const {
+                 items: Rt,
+                 perFile: bt,
+                 surfaces: Ut,
+                 few: Gt,
+                 bounds: et,
+                 attributeMembers: kt
+               } = At;
+               if (It(tt.extensionsRequired, Gt) || It(tt.animations, 1 / 0) || It(tt.skins, 1 / 0)) return !0;
+               if (null !== (ht = tt.animations) && void 0 !== ht && ht.length || null !== (Lt = tt.skins) && void 0 !== Lt && Lt.length) return !1;
+ ... (50 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L835-L898` → after: `L214-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L214-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L214-L221) · [Before (L835-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L835-L898)

```diff
-         }
-       }
-       getNodes() {
-         return [...this.meshes, ...this.transformNodes]
-       }
-       addAllToScene() {
-         if (this.release) {
-           this.release(), this.release = null;
-           for (const PP of this.meshes) this.Rp.JGP(PP);
-           for (const PP of this.materials) this.Rp.addMaterial(PP);
-           for (const PP of this.geometries) this.Rp.addGeometry(PP);
-           for (const PP of this.transformNodes) this.Rp.addTransformNode(PP);
-           for (const PP of this.textures) this.Rp.addTexture(PP)
-         }
-       }
-       dispose() {
- ... (48 more removed lines; see GitHub link above)
+           if (null !== (mt = tt.animations) && void 0 !== mt && mt.length) return "has animations";
+           if (null !== (Kt = tt.skins) && void 0 !== Kt && Kt.length) return "uses skins";
+           const Vt = null !== (ot = tt.buffers) && void 0 !== ot ? ot : [];
+           for (const [Lt, Rt] of Vt.entries()) {
+             if (void 0 !== Rt.uri) return Gt;
+             if (Lt > 0 || !pt) return Ut
+           }
+           for (const [Lt, Rt] of(null !== (ct = tt.bufferViews) && void 0 !== ct ? ct : []).entries()) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L900-L902` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L223) · [Before (L900-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L900-L902)

```diff
-             sP.meshes.push(JP);
-             const PP = JP.geometry;
-             PP && !sP.geometries.includes(PP) && sP.geometries.push(PP)
+             if (!jt(tt, pt, Lt) || !Ct(Rt)) return Ut
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L904-L925` → after: `L225-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L225-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L225-L248) · [Before (L904-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L904-L925)

```diff
-         }
-       }
-       createRoot() {
-         const PP = this.node("__root__", !0);
-         this.root = PP, PP.lD(!1), this.Rp.useRightHandedSystem || nJ(UP, PP)
-       }
-       loadScene() {
-         const PP = [];
-         for (const JP of this.asset.model.rootNodes) PP.push(this.loadNode(this.asset.model.nodes[JP], (PP => {
-           PP.parent = this.root
-         })));
-         return PP.push(Promise.resolve()), Promise.all(PP).then((() => {}))
-       }
-       loadNode(PP, JP) {
-         const RP = `/nodes/${PP.index}`,
-           AP = [],
- ... (6 more removed lines; see GitHub link above)
+           const zt = null !== (Xt = tt.accessors) && void 0 !== Xt ? Xt : [];
+           for (const Lt of zt) {
+             if (void 0 !== Lt.sparse) return "uses sparse accessors";
+             const pt = Number.isInteger(Lt.count) ? it(Lt.count, Rt.accessorElements, "elements in an accessor") : null;
+             if (pt) return pt;
+             if (!lt(tt, Lt)) return Ut
+           }
+           const Et = null !== (st = tt.scenes) && void 0 !== st ? st : [];
+           if (1 !== Et.length) return `has ${Et.length} scenes`;
+           const St = (0, Lt.F)(tt);
+           if (void 0 !== St && 0 !== St) return Ut;
+           const Jt = null !== (dt = tt.nodes) && void 0 !== dt ? dt : [],
+             tp = null !== (Wt = tt.meshes) && void 0 !== Wt ? Wt : [],
+             pp = null !== (ut = tt.materials) && void 0 !== ut ? ut : [],
+             hp = null !== (Pt = tt.textures) && void 0 !== Pt ? Pt : [],
+             Lp = null !== (gt = tt.images) && void 0 !== gt ? gt : [],
+ ... (8 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L927-L942` → after: `L250-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L250-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L250-L255) · [Before (L927-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L927-L942)

```diff
-             for (const JP of PP.children) AP.push(this.loadNode(this.asset.model.nodes[JP], (PP => {
-               PP.parent = fP
-             })));
-             (RP => {
-               ZJ(RP, PP.extras), JP(RP)
-             })(fP)
-           };
-         if (null === PP.mesh) {
-           const JP = this.node(MP(PP), !1);
-           this.nodeObjects.set(PP.index, JP), fP(JP)
-         } else {
-           const JP = this.asset.model.meshes[PP.mesh];
-           AP.push(this.loadMesh(`/meshes/${JP.index}`, PP, JP, fP))
-         }
-         return Promise.all(AP).then((() => {
-           for (const RP of null !== (JP = this.nodePrimitives.get(PP.index)) && void 0 !== JP ? JP : []) {
+           const Up = new Set,
+             Gp = tt => {
+               var pt;
+               return !Up.has(tt) && (Up.add(tt), (null !== (pt = Jt[tt].children) && void 0 !== pt ? pt : []).every(Gp))
+             };
+           for (const Lt of null !== (ep = Et[0].nodes) && void 0 !== ep ? ep : []) {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L944` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L257) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L944)

```diff
-             wJ(RP)
+             if (!qt(Lt, Jt.length) || Ap.has(Lt) || !Gp(Lt)) return Ut
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L946-L973` → after: `L259-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L259-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L259-L279) · [Before (L946-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L946-L973)

```diff
-           return this.nodeObjects.get(PP.index)
-         }))
-       }
-       loadMesh(PP, JP, RP, AP) {
-         const fP = [],
-           sP = MP(JP);
-         if (1 === RP.primitives.length) {
-           const AP = RP.primitives[0];
-           fP.push(this.loadPrimitive(`${PP}/primitives/${AP.index}`, sP, AP, (PP => {
-             this.nodeObjects.set(JP.index, PP), this.nodePrimitives.set(JP.index, [PP])
-           })))
-         } else {
-           const AP = this.node(sP, !1);
-           this.nodeObjects.set(JP.index, AP);
-           const SP = [];
-           this.nodePrimitives.set(JP.index, SP);
- ... (12 more removed lines; see GitHub link above)
+           for (const Lt of Jt) {
+             if (void 0 !== Lt.matrix) return "uses node matrices";
+             if (void 0 !== Lt.skin) return "uses skins";
+             if (void 0 !== Lt.weights) return "uses morph targets";
+             if (void 0 !== Lt.mesh && !qt(Lt.mesh, tp.length)) return Ut;
+             const tt = [
+               [Lt.translation, 3],
+               [Lt.rotation, 4],
+               [Lt.scale, 3]
+             ];
+             for (const [pt, ht] of tt)
+               if (void 0 !== pt && (!Array.isArray(pt) || pt.length !== ht || !pt.every((tt => Number.isFinite(tt))))) return Ut
+           }
+           let kp = -1,
+             mp = 0,
+             Tp = 0,
+ ... (5 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L975-L1019` → after: `L281-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L281-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L281-L374) · [Before (L975-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L975-L1019)

```diff
-               const AP = PP;
-               sP.replaceModel(AP, Int32Array.of(0, null !== (JP = null === (RP = AP.indexData) || void 0 === RP ? void 0 : RP.length) && void 0 !== JP ? JP : AP.vertexCount, 0, AP.vertexCount))
-             } else this.create((() => (PP.applyToMesh(sP), PP)))
-           }))), this.materials) {
-           const PP = 0 === RP.mode ? zJ.d.PointListDrawMode : zJ.d.TriangleFillMode,
-             JP = null === RP.material ? null : this.asset.model.materials[RP.material];
-           fP.push(this.loadMaterial(JP, PP, (PP => {
-             sP.material = PP
-           })))
-         }
-         return HJ(sP, PP), AP(sP), Promise.all(fP).then((() => sP))
-       }
-       loadMaterial(PP, JP, RP) {
-         var AP;
-         const fP = `${null!==(AP=null===PP||void 0===PP?void 0:PP.index)&&void 0!==AP?AP:"default"}:${JP}`;
-         let sP = this.materialData.get(fP);
- ... (29 more removed lines; see GitHub link above)
+               const Rt = null !== (rp = ht.mode) && void 0 !== rp ? rp : 4;
+               var Kp;
+               if (4 !== Rt && 0 !== Rt) return `uses ${null!==(Kp=rt[Rt])&&void 0!==Kp?Kp:`mode ${Rt}`} primitives`;
+               if (void 0 !== ht.targets) return "uses morph targets";
+               if (void 0 !== ht.material && !qt(ht.material, pp.length)) return Ut;
+               const At = Nt ? null === (fp = ht.extensions) || void 0 === fp ? void 0 : fp.KHR_draco_mesh_compression : void 0;
+               if (At) {
+                 if (4 !== Rt) return "uses Draco-compressed points";
+                 if (!jt(tt, pt, At.bufferView) || "object" !== typeof At.attributes) return Ut
+               }
+               const bt = ht.attributes;
+               if ("object" !== typeof bt || null === bt) return Ut;
+               if (void 0 === bt.POSITION) return "has a primitive with no positions";
+               if (!qt(bt.POSITION, zt.length)) return Ut;
+               const Gt = zt[bt.POSITION].count;
+               for (const [tt, pt] of Object.entries(bt)) {
+ ... (78 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L1021-L1026` → after: `L376-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L376-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L376-L379) · [Before (L1021-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L1021-L1026)

```diff
-           ZJ(SP, PP.extras), HJ(SP, JP)
-         }
-         return this.tree.materials.push(SP), {
-           material: SP,
-           promise: GP
-         }
+           return null
+         }(tt, pt)
+       } catch {
+         return Ut
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L1030-L1061` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L383-L385) · [Before (L1030-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L1030-L1061)

```diff
-     function hJ() {
-       jJ.f.dracoDecodes = DP.decodes, jJ.f.dracoWorkersStarted = DP.workersStarted, jJ.f.dracoMostWorkers = DP.mostWorkers
-     }
-     async function aJ(PP, JP, RP, fP, sP) {
-       try {
-         return await async function(PP, JP, RP, fP, sP, SP) {
-           var GP;
-           let lP;
-           const wP = null === (GP = (0, xJ.h)()) || void 0 === GP ? void 0 : GP.og,
-             IP = null !== wP && void 0 !== wP && wP.jz && JP === wP.YM() ? wP : null,
-             gP = sP && !IP;
-           return await fJ(PP, JP, RP, fP, AP.e, (PP => (lP = new DJ(JP, gP), new TJ(PP, JP, lP, gP, new IJ(JP, fP), SP, IP).load())), !sP), lP
-         }(PP, JP, RP, WP, fP, sP)
-       } finally {
-         hJ()
-       }
- ... (16 more removed lines; see GitHub link above)
+     function dt(tt) {
+       const pt = Xt(tt.byteLength);
+       if (pt) return pt;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L1063-L1076` → after: `L387-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L387-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L387-L391) · [Before (L1063-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L1063-L1076)

```diff
-         try {
-           var sP;
-           try {
-             sP = new fP.Blob([PP])
-           } catch (wP) {
-             (sP = new(fP.BlobBuilder || fP.WebKitBlobBuilder || fP.MozBlobBuilder || fP.MSBlobBuilder)).append(PP), sP = sP.getBlob()
-           }
-           var SP = fP.URL || fP.webkitURL,
-             GP = SP.createObjectURL(sP),
-             lP = new fP[JP](GP, RP);
-           return SP.revokeObjectURL(GP), lP
-         } catch (wP) {
-           return new fP[JP]("data:application/javascript,".concat(encodeURIComponent(PP)), RP)
-         }
+         const {
+           json: pt,
+           bin: ht
+         } = (0, Lt.I)(tt);
+         return st(pt, ht)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L1078-L1079` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/267.js#L393-L394) · [Before (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/267.js#L1078-L1079)

```diff
-         if (!AP) throw Error("Inline worker is not supported");
-         return new fP[JP](AP, RP)
+         if (ht instanceof Lt.s) return ht.reason;
+         throw ht
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/268.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/268.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813)

#### 1. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/268.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/268.js#L4)

```diff
-   57581: (PP, JP, RP) => {
+   37657: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L6` → after: `L6-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/268.js#L6-L15) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/268.js#L6)

```diff
-       default: () => sP
+       animatedBlockTextures: () => Gt,
+       armourAtlasUrl: () => bt,
+       averageColors: () => et,
+       blockAtlasUrls: () => At,
+       blockAtlasWidth: () => Lt,
+       buildHash: () => mt,
+       builtTextureIndexFingerprint: () => kt,
+       imagesPerAtlas: () => Rt,
+       outputHash: () => Tt,
+       rotatedBlockTextures: () => Ut
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L8-L13` → after: `L17-L10119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L17-L10119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/268.js#L17-L10119) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/268.js#L8-L13)

```diff
-     var AP = RP(39393),
-       fP = RP.n(AP);
- 
-     function sP() {
-       return fP()('/*! For license information please see i61msn.procGen.worker.5adb82f4.worker.js.LICENSE.txt */\n(()=>{var PP={45:PP=>{const JP="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,RP=()=>JP.now(),AP=PP=>PP===1/0||(PP= … [truncated]
-     }
+     const Lt = 8,
+       Rt = [256, 256, 256, 256, 256, 256, 130],
+       At = [ht(37659), ht(37661), ht(37665), ht(37669), ht(37671), ht(37676), ht(37681)],
+       bt = ht(37690),
+       Ut = {
+         "alloy_kiln_top[rot[1": ht(37699),
+         "alloy_kiln_top[rot[2": ht(37708),
+         "alloy_kiln_top[rot[3": ht(37711),
+         "alloy_kiln_top[rot[4": ht(37715),
+         "auto_bench_top[rot[1": ht(37721),
+         "auto_bench_top[rot[2": ht(37728),
+         "auto_bench_top[rot[3": ht(37734),
+         "auto_bench_top[rot[4": ht(37737),
+         "belt_tunnel_exit_top[rot[1": ht(37743),
+         "belt_tunnel_exit_top[rot[2": ht(37748),
+         "belt_tunnel_exit_top[rot[3": ht(37757),
+ ... (10087 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L16-L37` → after: `L10122-L11103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R10122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L10122-L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/268.js#L10122-L11103) · [Before (L16-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/268.js#L16-L37)

```diff
-     PP.exports = function(PP, JP, RP, AP) {
-       var fP = self || window;
-       try {
-         try {
-           var sP;
-           try {
-             sP = new fP.Blob([PP])
-           } catch (wP) {
-             (sP = new(fP.BlobBuilder || fP.WebKitBlobBuilder || fP.MozBlobBuilder || fP.MSBlobBuilder)).append(PP), sP = sP.getBlob()
-           }
-           var SP = fP.URL || fP.webkitURL,
-             GP = SP.createObjectURL(sP),
-             lP = new fP[JP](GP, RP);
-           return SP.revokeObjectURL(GP), lP
-         } catch (wP) {
-           return new fP[JP]("data:application/javascript,".concat(encodeURIComponent(PP)), RP)
- ... (6 more removed lines; see GitHub link above)
+     tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAAA4klEQVR42mPQN7b6jw8zgIjFq7b8l5FTgeNr//6DxeAKiqta//8/Muv/oTij//+fXwPTLp5BqArCYtJQMIYCkNEHDh//39E9AczGqgAkCVKEoQDkIJAAMkZxJEFvkhwOR/5iC4drO/6fzLAFh8PmcD0yw2HJ8jVgjDMc … [truncated]
+   },
+   39398: tt => {
+     tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAfElEQVR42mPYvPvs/xmzV/1fvW4fCgaJgeQYQIzi4nqsGCTHAFKdmJT/X0lZGQWDxEBycAXaOroomHQFjpse//c69BFMgzBcAcghIA66A0FiYEcS9OaQCwe3Xa/AeKSHA3KaGKnhAEsLIz09gNLBaPkwGg6j4YBZPtAm … [truncated]
+   },
+   39406: tt => {
+     tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAnUlEQVR42mPYvPvs/xmzV/1fvW4fCgaJgeQYQIzi4nqsGCTHAFKdmJT/X0lZGQWDxEBycAXaOrooGEOB46bHcOx16CN2BSAJmCK4ApBDQBx0B4LEwI4k6M3BFA5uu16BMciLIBprOCArGqbhAIpqrNGNnmBgikZAOGBN … [truncated]
+   },
+   39412: tt => {
+     tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAq0lEQVR42mPYvPvs/xmzV/1fvW4fCgaJgeQYQIzi4nqsGCTHAFKdmJT/X0lZGQWDxEBycAVehz6CseOmx2AaQwFIAoZxKoCZAMJwBSCHgDjoDgSJgR1J0JuDKRzcdr0CY5ACEI01HJAVDdNwQFaA4k30BANTNDTDgWB0 … [truncated]
+   },
+   39418: tt => {
+     tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAvUlEQVR42mPYvPvs/xmzV/1fvW4fCgaJgeQYQIzi4nqsGCTHAFKdmJT/3+vQRzB23PQYjEFiIDmsCkA0hgKYTrwKsFoBcgiIg+5AkBjYkQS9Sb1wcNv1CoxBDgTRpIcDQRNgEjBFgzIcCMYmwXAgmKKQjR/04QCKLPKi … [truncated]
+   },
+   39426: tt => {
+     tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAiElEQVR42mNoaZ/6H4SLi+v/Y2MzhDxm+A/CSVuZ/mNjMzj/EfkPwjHHFeCCyGy4AhAHG5uwAmRjCSrA6gaC3qQ8HHw+cP0HYZC9yGwqhgM2KyKuCgyucMAWWVQOB1xJbtCGA7aIo2I4gNIAVisGWzhgjSzqhQOyIIo3 … [truncated]
+ ... (966 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/269.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/269.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/269.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/269.js#L4)

```diff
-   57589: (PP, JP, RP) => {
+   39647: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/269.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/269.js#L6)

```diff
-       default: () => sP
+       WasmTextureWorker: () => qt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L8` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/269.js#L8-L10) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/269.js#L8)

```diff
-     var AP = RP(39393),
+     var Lt = ht(709),
+       Rt = ht(5584),
+       At = ht(39649),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L12` → after: `L14-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L14-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/269.js#L14-L301) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/269.js#L12)

```diff
-       return fP()('(()=>{var PP={6:(PP,JP,RP)=>{PP.exports=RP.p+"static/media/bloxd_wasm_bg.844d6f4518ad22c45527.wasm"},13:(PP,JP,RP)=>{PP.exports=RP.p+"static/media/bloxd_wasm_textures_bg.fc1ceb04f866b7e9246f.wasm"},4:(PP,JP,RP)=>{PP.exports=RP.p+"static/media/zstdDecodeWorker.0 … [truncated]
+       return bt()('(()=>{var tt={d:(pt,ht)=>{for(var Lt in ht)tt.o(ht,Lt)&&!tt.o(pt,Lt)&&Object.defineProperty(pt,Lt,{enumerable:!0,get:ht[Lt]})},o:(tt,pt)=>Object.prototype.hasOwnProperty.call(tt,pt),r:tt=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(t … [truncated]
+     }
+     var Gt = ht(39658),
+       et = ht(5619),
+       kt = ht(5642),
+       mt = ht(5633),
+       Tt = ht(5593);
+ 
+     function Ot(tt) {
+       return "" === tt ? [] : tt.split("\0")
+     }
+ 
+     function rt(tt) {
+       if ("" !== tt)
+         for (const pt of tt.split("\n")) console.error(pt)
+     }
+ ... (272 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L15` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/269.js#L304) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/269.js#L15)

```diff
-   39393: PP => {
+   39649: tt => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (95 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L4-L11` → after: `L5-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L5-L8) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L4-L11)

```diff
-   39762: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => GP
-     });
-     const AP = 1 << 20,
-       fP = 1 << 21,
-       sP = 1024,
-       SP = 2048;
+   44250: (tt, pt, ht) => {
+     function Lt() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L13-L17` → after: `L10-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L10-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L10-L37) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L13-L17)

```diff
-     function GP(PP, JP, RP) {
-       const GP = PP + AP,
-         lP = JP + sP,
-         wP = RP + AP;
-       return GP < 0 || GP >= fP || wP < 0 || wP >= fP || lP < 0 || lP >= SP ? -1 : (GP * fP + wP) * SP + lP
+     function Rt(tt) {
+       return tt instanceof Uint8Array && (!Lt() || !Buffer.isBuffer(tt))
+     }
+ 
+     function At(tt) {
+       return tt instanceof ArrayBuffer
+     }
+ 
+     function bt(tt) {
+       return !!Lt() && Buffer.isBuffer(tt)
+     }
+     var Ut = ht(44253).e,
+       Gt = ht(44256).d,
+       et = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     pt.d = function(tt) {
+       if (!Rt(tt) && !At(tt) && !bt(tt)) throw new TypeError(et);
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L20-L32` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L40-L41) · [Before (L20-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L20-L32)

```diff
-   39753: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => AP,
-       e: () => SP,
-       i: () => fP,
-       j: () => sP,
-       k: () => IP,
-       n: () => wP,
-       r: () => lP,
-       u: () => GP
-     });
-     RP(4995);
-     RP(39762);
+   44256: (tt, pt) => {
+     var ht = new Array(15);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L34` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L43-L45) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L34)

```diff
-     function AP(PP) {}
+     function Lt(tt, pt) {
+       return 506832829 * tt >>> pt
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L36` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L47-L49) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L36)

```diff
-     function fP(PP) {}
+     function Rt(tt, pt) {
+       return tt[pt] + (tt[pt + 1] << 8) + (tt[pt + 2] << 16) + (tt[pt + 3] << 24)
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L38` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L51-L53) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L38)

```diff
-     function sP(PP) {}
+     function At(tt, pt, ht) {
+       return tt[pt] === tt[ht] && tt[pt + 1] === tt[ht + 1] && tt[pt + 2] === tt[ht + 2] && tt[pt + 3] === tt[ht + 3]
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L40` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L55-L61) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L40)

```diff
-     function SP(PP) {}
+     function bt(tt, pt, ht, Lt, Rt) {
+       return ht <= 60 ? (Lt[Rt] = ht - 1 << 2, Rt += 1) : ht < 256 ? (Lt[Rt] = 240, Lt[Rt + 1] = ht - 1, Rt += 2) : (Lt[Rt] = 244, Lt[Rt + 1] = ht - 1 & 255, Lt[Rt + 2] = ht - 1 >>> 8, Rt += 3),
+         function(tt, pt, ht, Lt, Rt) {
+           var At;
+           for (At = 0; At < Rt; At++) ht[Lt + At] = tt[pt + At]
+         }(tt, pt, Lt, Rt, ht), Rt + ht
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L42` → after: `L63-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L63-L65) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L42)

```diff
-     function GP(PP) {}
+     function Ut(tt, pt, ht, Lt) {
+       return Lt < 12 && ht < 2048 ? (tt[pt] = 1 + (Lt - 4 << 2) + (ht >>> 8 << 5), tt[pt + 1] = 255 & ht, pt + 2) : (tt[pt] = 2 + (Lt - 1 << 2), tt[pt + 1] = 255 & ht, tt[pt + 2] = ht >>> 8, pt + 3)
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L44` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L67-L70) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L44)

```diff
-     function lP(PP, JP, RP) {}
+     function Gt(tt, pt, ht, Lt) {
+       for (; Lt >= 68;) pt = Ut(tt, pt, ht, 64), Lt -= 64;
+       return Lt > 64 && (pt = Ut(tt, pt, ht, 60), Lt -= 60), Ut(tt, pt, ht, Lt)
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L46` → after: `L72-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L72-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L72-L106) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L46)

```diff
-     function wP(PP) {}
+     function et(tt, pt, Ut, et, kt) {
+       for (var mt = 1; 1 << mt <= Ut && mt <= 14;) mt += 1;
+       var Tt = 32 - (mt -= 1);
+       "undefined" === typeof ht[mt] && (ht[mt] = new Uint16Array(1 << mt));
+       var Ot, rt = ht[mt];
+       for (Ot = 0; Ot < rt.length; Ot++) rt[Ot] = 0;
+       var ft, Kt, it, qt, ot, It, Qt, Yt, Bt, Dt, Mt = pt + Ut,
+         Ct = pt,
+         jt = pt,
+         lt = !0;
+       if (Ut >= 15)
+         for (ft = Mt - 15, it = Lt(Rt(tt, pt += 1), Tt); lt;) {
+           It = 32, qt = pt;
+           do {
+             if (Kt = it, Qt = It >>> 5, It += 1, qt = (pt = qt) + Qt, pt > ft) {
+               lt = !1;
+ ... (19 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L48` → after: `L108-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L108-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L108-L126) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L48)

```diff
-     function IP(PP) {}
+     function kt(tt) {
+       this.array = tt
+     }
+     kt.prototype.maxCompressedLength = function() {
+       var tt = this.array.length;
+       return 32 + tt + Math.floor(tt / 6)
+     }, kt.prototype.compressToBuffer = function(tt) {
+       var pt, ht = this.array,
+         Lt = ht.length,
+         Rt = 0,
+         At = 0;
+       for (At = function(tt, pt, ht) {
+           do {
+             pt[ht] = 127 & tt, (tt >>>= 7) > 0 && (pt[ht] += 128), ht += 1
+           } while (tt > 0);
+           return ht
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L50-L166` → after: `L128-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L128-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L128-L138) · [Before (L50-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L50-L166)

```diff
-   39746: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => nP,
-       g: () => pP,
-       k: () => bP,
-       n: () => mP,
-       o: () => MP,
-       s: () => XP,
-       w: () => oP,
-       z: () => ZP,
-       B: () => LP,
-       E: () => HP,
-       G: () => WP,
-       H: () => BP,
-       I: () => hP,
-       K: () => qP,
- ... (101 more removed lines; see GitHub link above)
+   44253: (tt, pt) => {
+     var ht = [0, 255, 65535, 16777215, 4294967295];
+ 
+     function Lt(tt, pt, ht, Lt, Rt) {
+       var At;
+       for (At = 0; At < Rt; At++) ht[Lt + At] = tt[pt + At]
+     }
+ 
+     function Rt(tt, pt, ht, Lt) {
+       var Rt;
+       for (Rt = 0; Rt < Lt; Rt++) tt[pt + Rt] = tt[pt - ht + Rt]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L171-L174` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L142) · [Before (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L171-L174)

```diff
-       if (0 === PP) return GP;
-       const JP = new sP.e(AP.Qb);
-       for (let RP = 0; RP < AP.Qb; RP++) JP[RP] = PP >>> 8 * RP & 255;
-       return JP
+       this.array = tt, this.pos = 0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L176-L194` → after: `L144-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L144-L148) · [Before (L176-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L176-L194)

```diff
-     class wP {
-       constructor(PP, JP) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new SP(JP, {
-           ptr: () => PP.gj(),
-           capacity: () => PP.VGP(),
-           reserve: JP => PP.DlP(JP)
-         }), this.net = new SP(JP, {
-           ptr: () => PP.llP(),
-           capacity: () => PP.GlP(),
-           reserve: JP => PP.TlP(JP)
-         }), this.worker = new SP(JP, {
-           ptr: () => PP.ulP(),
-           capacity: () => PP.ElP(),
-           reserve: JP => PP.hlP(JP)
-         }), this.cmd = new SP(JP, {
-           ptr: () => PP.OGP(),
- ... (3 more removed lines; see GitHub link above)
+     At.prototype.readUncompressedLength = function() {
+       for (var tt, pt, ht = 0, Lt = 0; Lt < 32 && this.pos < this.array.length;) {
+         if (tt = this.array[this.pos], this.pos += 1, (pt = 127 & tt) << Lt >>> Lt !== pt) return -1;
+         if (ht |= pt << Lt, tt < 128) return ht;
+         Lt += 7
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L196-L232` → after: `L150-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L150-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L150-L182) · [Before (L196-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L196-L232)

```diff
-       reset(PP, JP, RP) {
-         this.input.consume(PP), this.worker.consume(JP), this.cmd.consume(RP)
-       }
-     }
-     var IP = RP(5162),
-       gP = RP(39415),
-       jP = RP(3833),
-       vP = RP(6837),
-       yP = RP(39770);
-     const zP = 1 << 24,
-       pP = "coreFrame",
-       xP = "fatalStatus",
-       LP = "otherCall",
-       HP = "coreRings",
-       ZP = "netIn",
-       nP = "abi",
- ... (21 more removed lines; see GitHub link above)
+       return -1
+     }, At.prototype.uncompressToBuffer = function(tt) {
+       for (var pt, At, bt, Ut, Gt = this.array, et = Gt.length, kt = this.pos, mt = 0; kt < Gt.length;)
+         if (pt = Gt[kt], kt += 1, 0 === (3 & pt)) {
+           if ((At = 1 + (pt >>> 2)) > 60) {
+             if (kt + 3 >= et) return !1;
+             bt = At - 60, At = 1 + ((At = Gt[kt] + (Gt[kt + 1] << 8) + (Gt[kt + 2] << 16) + (Gt[kt + 3] << 24)) & ht[bt]), kt += bt
+           }
+           if (kt + At > et) return !1;
+           Lt(Gt, kt, tt, mt, At), kt += At, mt += At
+         } else {
+           switch (3 & pt) {
+             case 1:
+               At = 4 + (pt >>> 2 & 7), Ut = Gt[kt] + (pt >>> 5 << 8), kt += 1;
+               break;
+             case 2:
+ ... (17 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L234` → after: `L184-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L184-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L184-L192) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L234)

```diff
-           null === (GP = JP.mesh) || void 0 === GP || GP.take(RP, fP, sP)
+           try {
+             At = new Rt.Blob([tt])
+           } catch (et) {
+             (At = new(Rt.BlobBuilder || Rt.WebKitBlobBuilder || Rt.MozBlobBuilder || Rt.MSBlobBuilder)).append(tt), At = At.getBlob()
+           }
+           var bt = Rt.URL || Rt.webkitURL,
+             Ut = bt.createObjectURL(At),
+             Gt = new Rt[pt](Ut, ht);
+           return bt.revokeObjectURL(Ut), Gt
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L236` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L194) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L236)

```diff
-           PP.crash(oP, lP)
+           return new Rt[pt]("data:application/javascript,".concat(encodeURIComponent(tt)), ht)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L238-L248` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L196-L198) · [Before (L238-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L238-L248)

```diff
-       }))
-     }
-     const cP = 1048576;
- 
-     function FP(PP, JP) {
-       let RP = !1;
-       const AP = () => {
-         RP = !1, JP()
-       };
-       return () => {
-         !RP && PP.cursor >= cP && (RP = !0, queueMicrotask(AP))
+       } catch (et) {
+         if (!Lt) throw Error("Inline worker is not supported");
+         return new Rt[pt](Lt, ht)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L251-L265` → after: `L201-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L201-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L201-L245) · [Before (L251-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L251-L265)

```diff
-     const kP = new Set([xP, LP, hP, oP]);
- 
-     function qP(PP) {
-       return rP.has(PP.site) ? PP.error instanceof WebAssembly.RuntimeError || (0, fP.k)(PP.error) : !kP.has(PP.site) && PP.error instanceof Error
-     }
-     const eP = "events",
-       dP = [],
-       KP = "debugLog",
-       BP = "terrainTextures",
-       QP = "sunShadowTextures",
-       CP = "joinWarm",
-       MP = {
-         Home: 0,
-         Play: 1,
-         Joined: 2
+   },
+   44406: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => At,
+       c: () => Rt,
+       e: () => et,
+       f: () => Ot,
+       i: () => bt,
+       j: () => rt
+     });
+     var Lt = ht(44408);
+     const Rt = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
+       At = [-1, 1, 2, 3, 4, 5, 6, 8],
+       bt = tt => {
+         if (!tt || tt.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
+         const pt = new Lt.b(tt),
+ ... (29 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L267-L282` → after: `L247-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L247-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L247-L301) · [Before (L267-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L267-L282)

```diff
-       UP = new TextDecoder;
- 
-     function tP(PP, JP) {
-       const {
-         site: RP,
-         error: fP,
-         header: sP
-       } = PP, SP = sP ? (0, AP.be)(sP.lastError) : "noFrame", GP = `CORE-${RP===xP?SP:RP}`, lP = null === fP || void 0 === fP ? "" : ` ${(0,gP.j)(fP)}`, wP = {
-         site: RP,
-         wasmBuild: JP.wasm,
-         clientVersion: JP.client
-       };
-       return sP && (wP.status = String(sP.status), wP.lastError = SP, wP.lastErrorCode = String(sP.lastError), wP.lastErrorDetail = String(sP.lastErrorDetail), wP.errorCount = String(sP.errorCount), wP.frameIndex = String(sP.frameIndex), wP.tickIndex = String(sP.tickIndex)), {
-         code: GP,
-         message: `core ${RP}, last error ${SP};${lP}`,
-         details: wP
+       Ut = tt => {
+         const pt = tt.readBits(5);
+         return 31 === pt ? 32 + tt.readBits(6) : pt
+       },
+       Gt = tt => {
+         const pt = tt.readBits(4);
+         return 15 === pt ? {
+           frequencyIndex: pt,
+           sampleRate: tt.readBits(24)
+         } : {
+           frequencyIndex: pt,
+           sampleRate: pt < Rt.length ? Rt[pt] : null
+         }
+       },
+       et = tt => {
+         const pt = 5 === tt.objectType || 29 === tt.objectType,
+ ... (39 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L284` → after: `L303-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L303-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L303-L307) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L284)

```diff
-     }
+   },
+   44408: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Lt
+     });
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L286-L306` → after: `L309-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L309-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L309-L473) · [Before (L286-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L286-L306)

```diff
-       constructor(PP, JP, RP) {
-         let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this.core = PP, this.memory = JP, this.handlers = RP, this.webGpu = AP, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loa … [truncated]
-           ptr: 0,
-           len: 0,
-           net: dP,
-           netOffsets: this.netOffsets,
-           kind: "none"
-         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new wP(PP, JP)
-       }
-       get netKeptFrames() {
-         return this.keptFrames
-       }
-       get netWrittenSinceFrame() {
-         return this.rings.net.cursor - this.netKept
-       }
- ... (5 more removed lines; see GitHub link above)
+       constructor(tt) {
+         this.bytes = tt, this.pos = 0
+       }
+       seekToByte(tt) {
+         this.pos = 8 * tt
+       }
+       readBit() {
+         const tt = Math.floor(this.pos / 8),
+           pt = this.bytes[tt] ?? 0,
+           ht = 7 - (7 & this.pos),
+           Lt = (pt & 1 << ht) >> ht;
+         return this.pos++, Lt
+       }
+       readBits(tt) {
+         if (1 === tt) return this.readBit();
+         let pt = 0;
+ ... (149 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L308` → after: `L475-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L475-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L475-L501) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L308)

```diff
-           return this.core.UGP(PP)
+           const pt = [],
+             ht = [],
+             Lt = [];
+           for (const Rt of Tt(tt)) {
+             const At = tt.subarray(Rt.offset, Rt.offset + Rt.length),
+               bt = rt(At[0]);
+             bt === Gt.SPS ? pt.push(At) : bt === Gt.PPS ? ht.push(At) : bt === Gt.SPS_EXT && Lt.push(At)
+           }
+           if (0 === pt.length) return null;
+           if (0 === ht.length) return null;
+           const At = pt[0],
+             bt = Bt(At);
+           (0, Rt.J)(null !== bt);
+           const Ut = 100 === bt.profileIdc || 110 === bt.profileIdc || 122 === bt.profileIdc || 144 === bt.profileIdc;
+           return {
+             configurationVersion: 1,
+ ... (11 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L310` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L503) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L310)

```diff
-           return this.crash(pP, JP), !1
+           return At.d._error("Error building AVC Decoder Configuration Record:", pt), null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L312-L314` → after: `L505-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L505-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L505-L530) · [Before (L312-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L312-L314)

```diff
-       }
-       renderMid(PP) {
-         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return AP.Jb.Refused;
+       },
+       It = tt => {
+         const pt = [];
+         pt.push(tt.configurationVersion), pt.push(tt.avcProfileIndication), pt.push(tt.profileCompatibility), pt.push(tt.avcLevelIndication), pt.push(252 | 3 & tt.lengthSizeMinusOne), pt.push(224 | 31 & tt.sequenceParameterSets.length);
+         for (const ht of tt.sequenceParameterSets) {
+           const tt = ht.byteLength;
+           pt.push(tt >> 8), pt.push(255 & tt);
+           for (let Lt = 0; Lt < tt; Lt++) pt.push(ht[Lt])
+         }
+         pt.push(tt.pictureParameterSets.length);
+         for (const ht of tt.pictureParameterSets) {
+           const tt = ht.byteLength;
+           pt.push(tt >> 8), pt.push(255 & tt);
+           for (let Lt = 0; Lt < tt; Lt++) pt.push(ht[Lt])
+         }
+         if ((100 === tt.avcProfileIndication || 110 === tt.avcProfileIndication || 122 === tt.avcProfileIndication || 144 === tt.avcProfileIndication) && null !== tt.chromaFormat) {
+ ... (10 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L316` → after: `L532-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L532-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L532-L577) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L316)

```diff
-           return this.core.lx(PP, this.rings.input.cursor)
+           const pt = (0, Rt.sd)(tt);
+           let ht = 0;
+           const Lt = pt.getUint8(ht++),
+             At = pt.getUint8(ht++),
+             bt = pt.getUint8(ht++),
+             Ut = pt.getUint8(ht++),
+             Gt = 3 & pt.getUint8(ht++),
+             et = 31 & pt.getUint8(ht++),
+             kt = [];
+           for (let Rt = 0; Rt < et; Rt++) {
+             const Lt = pt.getUint16(ht, !1);
+             ht += 2, kt.push(tt.subarray(ht, ht + Lt)), ht += Lt
+           }
+           const mt = pt.getUint8(ht++),
+             Tt = [];
+           for (let Rt = 0; Rt < mt; Rt++) {
+ ... (30 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L318` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L579) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L318)

```diff
-           return this.crash(pP, JP), AP.Jb.Refused
+           return At.d._error("Error deserializing AVC Decoder Configuration Record:", pt), null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L320-L322` → after: `L581-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L581-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L581-L648) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L320-L322)

```diff
-       }
-       midRefusal(PP) {
-         if (this.stopped || this.drawsHeld || void 0 === this.core.SlP) return zP;
+       },
+       Yt = {
+         1: {
+           num: 1,
+           den: 1
+         },
+         2: {
+           num: 12,
+           den: 11
+         },
+         3: {
+           num: 10,
+           den: 11
+         },
+         4: {
+           num: 16,
+ ... (52 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L324` → after: `L650-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L650-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L650-L776) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L324)

```diff
-           return this.core.SlP(PP)
+           const pt = ft(tt),
+             ht = new kt.b(pt);
+           ht.skipBits(1), ht.skipBits(2);
+           if (7 !== ht.readBits(5)) return null;
+           const At = ht.readAlignedByte(),
+             bt = ht.readAlignedByte(),
+             Ut = ht.readAlignedByte();
+           (0, Rt.Hc)(ht);
+           let Gt = 1,
+             et = 0,
+             mt = 0,
+             Tt = 0;
+           if (100 === At || 110 === At || 122 === At || 244 === At || 44 === At || 83 === At || 86 === At || 118 === At || 128 === At) {
+             Gt = (0, Rt.Hc)(ht), 3 === Gt && (Tt = ht.readBits(1)), et = (0, Rt.Hc)(ht), mt = (0, Rt.Hc)(ht), ht.skipBits(1);
+             if (ht.readBits(1))
+               for (let tt = 0; tt < (3 !== Gt ? 8 : 12); tt++) {
+ ... (111 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L326` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L778) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L326)

```diff
-           return this.crash(pP, JP), zP
+           return At.d._error("Error parsing AVC SPS:", pt), null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L328-L348` → after: `L780-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L780-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L780-L795) · [Before (L328-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L328-L348)

```diff
-       }
-       get isStopped() {
-         return this.stopped
-       }
-       frame(PP, JP) {
-         var RP;
-         let sP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.stopped) return !1;
-         if (!this.writePendingInput()) return !1;
-         const {
-           input: SP,
-           net: GP,
-           worker: lP,
-           cmd: wP
-         } = this.rings, IP = GP.cursor, gP = JP && !this.drawsHeld;
-         let jP = AP.E.Fatal;
- ... (5 more removed lines; see GitHub link above)
+       },
+       Dt = tt => {
+         const pt = (0, Rt.Hc)(tt);
+         tt.skipBits(4), tt.skipBits(4);
+         for (let ht = 0; ht <= pt; ht++)(0, Rt.Hc)(tt), (0, Rt.Hc)(tt), tt.skipBits(1);
+         tt.skipBits(5), tt.skipBits(5), tt.skipBits(5), tt.skipBits(5)
+       },
+       Mt = (tt, pt) => {
+         if (pt.description) {
+           const ht = 3 & (0, Rt.vd)(pt.description)[21];
+           return Ot(tt, ht + 1)
+         }
+         return Tt(tt)
+       },
+       Ct = tt => tt >> 1 & 63,
+       jt = tt => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L350-L356` → after: `L797-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L797-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L797-L888) · [Before (L350-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L350-L356)

```diff
-           const JP = (gP ? AP.Y.Draws : 0) | (sP ? AP.Y.NetAll : 0) | (TP ? AP.Y.StopForSends : 0);
-           jP = (0, yP.e)((() => {
-             let RP = this.core.frame(PP, zP, GP.cursor, LP, JP, HP);
-             for (; RP === AP.md && TP;) {
-               var fP;
-               if (nP ??= null === (fP = this.gameHost) || void 0 === fP ? void 0 : fP.takeFault(), void 0 === nP && !this.takeSends(TP)) return AP.E.Fatal;
-               RP = this.core.zx()
+           const pt = [],
+             ht = [],
+             Lt = [],
+             bt = [];
+           for (const Rt of Tt(tt)) {
+             const At = tt.subarray(Rt.offset, Rt.offset + Rt.length),
+               Ut = Ct(At[0]);
+             Ut === et.VPS_NUT ? pt.push(At) : Ut === et.SPS_NUT ? ht.push(At) : Ut === et.PPS_NUT ? Lt.push(At) : Ut !== et.PREFIX_SEI_NUT && Ut !== et.SUFFIX_SEI_NUT || bt.push(At)
+           }
+           if (0 === ht.length || 0 === Lt.length) return null;
+           const Ut = (tt => {
+             try {
+               const pt = new kt.b(ft(tt));
+               pt.skipBits(16), pt.readBits(4);
+               const ht = pt.readBits(3),
+                 Lt = pt.readBits(1),
+ ... (76 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L358-L359` → after: `L890-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L890-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L890-L937) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L358-L359)

```diff
-             return RP
-           }))
+           })(ht[0]);
+           if (!Ut) return null;
+           let Gt = 0;
+           if (Lt.length > 0) {
+             const tt = Lt[0],
+               pt = new kt.b(ft(tt));
+             pt.skipBits(16), (0, Rt.Hc)(pt), (0, Rt.Hc)(pt), pt.skipBits(1), pt.skipBits(1), pt.skipBits(3), pt.skipBits(1), pt.skipBits(1), (0, Rt.Hc)(pt), (0, Rt.Hc)(pt), (0, Rt.Jc)(pt), pt.skipBits(1), pt.skipBits(1), pt.readBits(1) && (0, Rt.Hc)(pt), (0, Rt.Jc)(pt), (0, Rt.Jc … [truncated]
+             const ht = pt.readBits(1),
+               At = pt.readBits(1);
+             Gt = ht || At ? ht && !At ? 2 : !ht && At ? 3 : 0 : 0
+           }
+           const mt = [...pt.length ? [{
+             arrayCompleteness: 1,
+             nalUnitType: et.VPS_NUT,
+             nalUnits: pt
+           }] : [], ...ht.length ? [{
+ ... (32 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L362-L399` → after: `L1010-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1010-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L1010-L1021) · [Before (L362-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L362-L399)

```diff
-             error: BP
-           }
-         }
-         nP ??= null === (RP = this.gameHost) || void 0 === RP ? void 0 : RP.takeFault();
-         const hP = this.stopped || null !== DP || void 0 !== nP;
-         this.rings.reset(hP ? SP.cursor : zP, hP ? lP.cursor : LP, hP ? wP.cursor : HP);
-         const iP = null === DP && void 0 === nP,
-           WP = iP && !this.stopped && jP === AP.E.Fatal && 0 === this.core.cv(),
-           mP = iP && !WP ? this.headerView() : null,
-           OP = WP ? {
-             ...null !== (rP = this.lastHeader) && void 0 !== rP ? rP : (0, AP.xe)(new Uint32Array(AP.cb)),
-             status: AP.E.Fatal,
-             lastError: AP.B.CoreBusy,
-             lastErrorDetail: 0
-           } : null === mP ? null : (0, AP.xe)(mP);
-         var rP;
- ... (22 more removed lines; see GitHub link above)
+             num: 1,
+             den: 1
+           };
+         if (tt.readBits(1)) {
+           const pt = tt.readBits(8);
+           if (255 === pt) Gt = {
+             num: tt.readBits(16),
+             den: tt.readBits(16)
+           };
+           else {
+             const tt = Yt[pt];
+             tt && (Gt = tt)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L403-L409` → after: `L1024-L7004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1024-L7004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L1024-L7004) · [Before (L403-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L403-L409)

```diff
-         for (const AP of kP) {
-           if (this.stopped) return !1;
-           try {
-             var eP, KP;
-             null === (eP = (KP = this.handlers).onNetEvent) || void 0 === eP || eP.call(KP, AP)
-           } catch (BP) {
-             return this.crashOn(YP, BP), !1
+         return tt.readBits(1) && tt.readBits(1), tt.readBits(1) && (tt.readBits(3), bt = tt.readBits(1), tt.readBits(1) && (ht = tt.readBits(8), Lt = tt.readBits(8), At = tt.readBits(8))), tt.readBits(1) && ((0, Rt.Hc)(tt), (0, Rt.Hc)(tt)), tt.readBits(1), tt.readBits(1), tt.read … [truncated]
+           pixelAspectRatio: Gt,
+           colourPrimaries: ht,
+           transferCharacteristics: Lt,
+           matrixCoefficients: At,
+           fullRangeFlag: bt,
+           minSpatialSegmentationIdc: Ut
+         }
+       },
+       ut = (tt, pt, ht) => {
+         let Lt = !1,
+           At = !1,
+           bt = !1;
+         pt && (Lt = 1 === tt.readBits(1), At = 1 === tt.readBits(1), (Lt || At) && (bt = 1 === tt.readBits(1), bt && (tt.readBits(8), tt.readBits(5), tt.readBits(1), tt.readBits(5)), tt.readBits(4), tt.readBits(4), bt && tt.readBits(4), tt.readBits(5), tt.readBits(5), tt.readBits … [truncated]
+         for (let Ut = 0; Ut <= ht; Ut++) {
+           let pt = !0;
+ ... (5965 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L412-L421` → after: `L7007-L7021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7007-L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7007-L7021) · [Before (L412-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L412-L421)

```diff
-         return this.handEnvEvents()
-       }
-       handEnvEvents() {
-         for (const sP of this.graceEvents) {
-           if (this.stopped) return !1;
-           try {
-             var PP, JP;
-             null === (PP = (JP = this.handlers).onReconnectGrace) || void 0 === PP || PP.call(JP, sP)
-           } catch (fP) {
-             return this.crashOn(YP, fP), !1
+         const ht = Mt(this, pt);
+         (0, Lt.J)(this.format);
+         const Rt = (0, Lt.vd)(tt);
+         if (Rt.byteLength < ht.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${ht.allocationSize}, Available: ${Rt.byteLength}`);
+         const Ut = Dt(this.format);
+         let Gt;
+         if (this._data instanceof kt) {
+           let tt = this._data.getDataPlanes();
+           if ((0, Lt.Xb)(tt) && (tt = await tt), !Array.isArray(tt) || tt.some((tt => !(tt.data instanceof Uint8Array) || !Number.isInteger(tt.stride) || tt.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a  … [truncated]
+           Gt = tt
+         } else if (this._data instanceof Uint8Array)(0, Lt.J)(this._layout), (0, Lt.J)(this._layout.length === Ut.length), Gt = this._layout.map(((tt, pt) => {
+           const ht = Math.ceil(this.codedHeight / Ut[pt].heightDivisor);
+           return {
+             data: this._data.subarray(tt.offset, tt.offset + tt.stride * ht),
+             stride: tt.stride
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L424-L430` → after: `L7033-L7051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7033-L7051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7033-L7051) · [Before (L424-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L424-L430)

```diff
-         for (const sP of this.envEvents) {
-           if (this.stopped) return !1;
-           try {
-             var RP, AP;
-             null === (RP = (AP = this.handlers).onEnvEvent) || void 0 === RP || RP.call(AP, sP)
-           } catch (fP) {
-             return this.crashOn(iP, fP), !1
+         const et = [],
+           mt = Ut.length;
+         for (let Lt = 0; Lt < mt; Lt++) {
+           const tt = ht.computedLayouts[Lt],
+             pt = Gt[Lt].stride,
+             At = Gt[Lt].data;
+           let bt = tt.sourceTop * pt;
+           bt += tt.sourceLeftBytes;
+           let Ut = tt.destinationOffset;
+           const kt = tt.sourceWidthBytes,
+             mt = {
+               offset: Ut,
+               stride: tt.destinationStride
+             };
+           for (let ht = 0; ht < tt.sourceHeight; ht++) {
+             if (bt + kt > At.byteLength) throw new Error("Source buffer OOB read.");
+ ... (3 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L433` → after: `L7055-L7114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7055-L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7055-L7114) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L433)

```diff
-         return !this.stopped
+         if (void 0 !== pt.format) {
+           const tt = this.format.startsWith("RGB") !== pt.format.startsWith("RGB"),
+             Lt = this.format.includes("X") && pt.format.includes("A");
+           if (tt || Lt)
+             for (let pt = 0; pt < ht.allocationSize; pt += 4) {
+               if (tt) {
+                 const tt = Rt[pt],
+                   ht = Rt[pt + 2];
+                 Rt[pt] = ht, Rt[pt + 2] = tt
+               }
+               Lt && (Rt[pt + 3] = 255)
+             }
+         }
+         return et
+       }
+       toVideoFrame() {
+ ... (44 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L435-L436` → after: `L7116-L7147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7116-L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7116-L7147) · [Before (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L435-L436)

```diff
-       setEventWalker(PP) {
-         this.eventWalker = PP
+       draw(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
+         let et = 0,
+           kt = 0,
+           mt = this.displayWidth,
+           Tt = this.displayHeight,
+           Ot = 0,
+           rt = 0,
+           ft = this.displayWidth,
+           Kt = this.displayHeight;
+         if (void 0 !== At ? (et = pt, kt = ht, mt = Lt, Tt = Rt, Ot = At, rt = bt, void 0 !== Ut ? (ft = Ut, Kt = Gt) : (ft = mt, Kt = Tt)) : (Ot = pt, rt = ht, void 0 !== Lt && (ft = Lt, Kt = Rt)), !("undefined" !== typeof CanvasRenderingContext2D && tt instanceof CanvasRenderin … [truncated]
+         if (!Number.isFinite(et)) throw new TypeError("sx must be a number.");
+         if (!Number.isFinite(kt)) throw new TypeError("sy must be a number.");
+         if (!Number.isFinite(mt) || mt < 0) throw new TypeError("sWidth must be a non-negative number.");
+         if (!Number.isFinite(Tt) || Tt < 0) throw new TypeError("sHeight must be a non-negative number.");
+         if (!Number.isFinite(Ot)) throw new TypeError("dx must be a number.");
+         if (!Number.isFinite(rt)) throw new TypeError("dy must be a number.");
+ ... (16 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L438-L439` → after: `L7149-L7162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7149-L7162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7149-L7162) · [Before (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L438-L439)

```diff
-       writePendingInput() {
-         if (this.stopped) return !1;
+       drawWithFit(tt, pt) {
+         if (!("undefined" !== typeof CanvasRenderingContext2D && tt instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && tt instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D … [truncated]
+         if (!pt || "object" !== typeof pt) throw new TypeError("options must be an object.");
+         if (!["fill", "contain", "cover"].includes(pt.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
+         if (void 0 !== pt.rotation && ![0, 90, 180, 270].includes(pt.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
+         if (void 0 !== pt.flip && "boolean" !== typeof pt.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
+         void 0 !== pt.crop && Qt(pt.crop, "options.");
+         const ht = tt.canvas.width,
+           Lt = tt.canvas.height,
+           Rt = pt.rotation ?? this.rotation,
+           At = pt.flip ?? this.flip,
+           [bt, Ut] = Rt % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
+         let Gt, et, kt, mt, Tt = pt.crop;
+         Tt && (Tt = It(Tt, bt, Ut));
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L441-L464` → after: `L7164-L7172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7164-L7172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7164-L7172) · [Before (L441-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L441-L464)

```diff
-           input: PP
-         } = this.rings;
-         try {
-           const JP = this.unsentUiPrefs;
-           JP && PP.writeRecord(AP.qb.UiPrefs, 0, JP.nametagCutDistance, 0, (0, AP.Be)(JP)) && (this.unsentUiPrefs = null);
-           const RP = this.unsentEnvPrefs;
-           RP && PP.writeRecord(AP.qb.EnvPrefs, (0, AP.de)(RP), RP.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
-           const fP = this.unsentLookPrefs;
-           fP && PP.writeRecord(AP.qb.Sensitivity, 0, fP.mouse, fP.touch, (0, jP.j)(fP.fovPercent)) && (this.unsentLookPrefs = null);
-           let sP = 0;
-           for (const {
-               aux: AP,
-               payload: SP
-             }
-             of this.unsentOptions) {
-             if (!PP.writeOptions(AP, SP)) {
- ... (8 more removed lines; see GitHub link above)
+           sx: Ot,
+           sy: rt,
+           sWidth: ft,
+           sHeight: Kt
+         } = this._unmapSourceRegion(pt.crop?.left ?? 0, pt.crop?.top ?? 0, pt.crop?.width ?? bt, pt.crop?.height ?? Ut, Rt, At);
+         if ("fill" === pt.fit) Gt = 0, et = 0, kt = ht, mt = Lt;
+         else {
+           const [tt, Rt] = pt.crop ? [pt.crop.width, pt.crop.height] : [bt, Ut], At = "contain" === pt.fit ? Math.min(ht / tt, Lt / Rt) : Math.max(ht / tt, Lt / Rt);
+           kt = tt * At, mt = Rt * At, Gt = (ht - kt) / 2, et = (Lt - mt) / 2
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L466` → after: `L7174-L7176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7174-L7176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7174-L7176) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L466)

```diff
-         return !0
+         tt.save();
+         const it = Rt % 180 === 0 ? 1 : kt / mt;
+         tt.translate(ht / 2, Lt / 2), At && tt.scale(-1, 1), tt.rotate(Rt * Math.PI / 180), tt.scale(1 / it, it), tt.translate(-ht / 2, -Lt / 2), tt.drawImage(this.toCanvasImageSource(), Ot, rt, ft, Kt, Gt, et, kt, mt), tt.restore()
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L468-L469` → after: `L7178-L7187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7178-L7187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7178-L7187) · [Before (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L468-L469)

```diff
-       setHoldDraws(PP) {
-         this.drawsHeld = PP
+       _unmapSourceRegion(tt, pt, ht, Lt, Rt, At) {
+         if (At) {
+           tt = (Rt % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - tt - ht
+         }
+         return 90 === Rt ? [tt, pt, ht, Lt] = [pt, this.squarePixelHeight - tt - ht, Lt, ht] : 180 === Rt ? [tt, pt] = [this.squarePixelWidth - tt - ht, this.squarePixelHeight - pt - Lt] : 270 === Rt && ([tt, pt, ht, Lt] = [this.squarePixelWidth - pt - Lt, tt, Lt, ht]), {
+           sx: tt,
+           sy: pt,
+           sWidth: ht,
+           sHeight: Lt
+         }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L471-L473` → after: `L7189-L7217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7189-L7217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7189-L7217) · [Before (L471-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L471-L473)

```diff
-       setUiPrefs(PP) {
-         this.unsentUiPrefs = {
-           ...PP
+       _drawWithFitAndMipmapping(tt, pt, ht) {
+         const Lt = tt.width,
+           Rt = tt.height,
+           [At, bt] = ht.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
+           Ut = ht.crop ? ht.crop.width : At,
+           Gt = ht.crop ? ht.crop.height : bt;
+         let et = 0;
+         2 * Lt < Ut && 2 * Rt < Gt && (et = Math.floor(Math.log2(Math.min(Ut / Lt, Gt / Rt))));
+         const kt = Lt * 2 ** et,
+           mt = Rt * 2 ** et,
+           {
+             canvas: Tt,
+             context: Ot,
+             isNew: rt
+           } = et > 0 ? it(kt, mt) : {
+             canvas: tt,
+ ... (13 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L476-L478` → after: `L7221-L7225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7221-L7225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7221-L7225) · [Before (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L476-L478)

```diff
-       setEnvPrefs(PP) {
-         this.unsentEnvPrefs = {
-           ...PP
+       toCanvasImageSource() {
+         if (this._closed) throw new Error("VideoSample is closed.");
+         if ((0, Lt.J)(null !== this._data), this._data instanceof kt || this._data instanceof Uint8Array) {
+           const tt = this.toVideoFrame();
+           return queueMicrotask((() => tt.close())), tt
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L481-L483` → after: `L7229-L7266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7229-L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7229-L7266) · [Before (L481-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L481-L483)

```diff
-       setLookPrefs(PP) {
-         this.unsentLookPrefs = {
-           ...PP
+       async transform(tt) {
+         if (!tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
+         if (void 0 !== tt.width && (!Number.isInteger(tt.width) || tt.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
+         if (void 0 !== tt.height && (!Number.isInteger(tt.height) || tt.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
+         if (void 0 !== tt.roundDimensionsTo && (!Number.isInteger(tt.roundDimensionsTo) || tt.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
+         if (void 0 !== tt.fit && !["fill", "contain", "cover"].includes(tt.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
+         if (void 0 !== tt.width && void 0 !== tt.height && void 0 === tt.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
+         if (void 0 !== tt.rotate && ![0, 90, 180, 270].includes(tt.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
+         if (void 0 !== tt.flip && "boolean" !== typeof tt.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
+         if (void 0 !== tt.crop && Qt(tt.crop, "options."), void 0 !== tt.alpha && !["keep", "discard"].includes(tt.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
+         const {
+           rotation: pt,
+           flip: ht
+         } = (0, Lt.db)(this.rotation, this.flip, tt.rotate ?? 0, tt.flip ?? !1), [Rt, At] = pt % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
+         let bt = tt.crop;
+         bt && (bt = It(bt, Rt, At));
+ ... (22 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L486-L490` → after: `L7287-L7289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7287-L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7287-L7289) · [Before (L486-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L486-L490)

```diff
-       queueOptions(PP, JP) {
-         return !this.isStopped && (JP.byteLength > AP.bc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
-           aux: PP,
-           payload: JP
-         }), !0))
+       setRotation(tt) {
+         if (![0, 90, 180, 270].includes(tt)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
+         this.rotation = tt
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L492-L493` → after: `L7291-L7293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7291-L7293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7291-L7293) · [Before (L492-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L492-L493)

```diff
-       setChunkCap(PP) {
-         return this.callCore("setChunkCap", null, (JP => JP.olP(PP)))
+       setFlip(tt) {
+         if ("boolean" !== typeof tt) throw new TypeError("newFlip must be a boolean.");
+         this.flip = tt
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L495-L497` → after: `L7295-L7297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7295-L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7295-L7297) · [Before (L495-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L495-L497)

```diff
-       shedMemory(PP) {
-         const JP = this.callCore("shedMemory", null, (JP => JP.QlP(PP)));
-         return 0 === JP ? null : JP
+       setTimestamp(tt) {
+         if (!Number.isFinite(tt)) throw new TypeError("newTimestamp must be a number.");
+         this.timestamp = tt
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L499-L502` → after: `L7299-L7301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7299-L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7299-L7301) · [Before (L499-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L499-L502)

```diff
-       releaseLeftGame() {
-         this.callCore("releaseLeftGame", void 0, (PP => {
-           PP.plP()
-         }))
+       setDuration(tt) {
+         if (!Number.isFinite(tt) || tt < 0) throw new TypeError("newDuration must be a non-negative number.");
+         this.duration = tt
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L504-L506` → after: `L7303-L7307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7303-L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7303-L7307) · [Before (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L504-L506)

```diff
-       addDistanceInUse() {
-         const PP = this.callCore("addDistanceInUse", null, (PP => PP.ZGP()));
-         return 0 === PP ? null : PP
+       setEncodeOptions(tt) {
+         if (!tt || "object" !== typeof tt) throw new TypeError("newEncodeOptions must be an object.");
+         this.encodeOptions = tt
+       } [Symbol.dispose]() {
+         this.close()
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L508-L509` → after: `L7309-L7324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7309-L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7309-L7324) · [Before (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L508-L509)

```diff
-       setChunkAddDistance(PP, JP) {
-         return this.callCore("setChunkAddDistance", !1, (RP => RP.rlP(PP, JP)))
+     }
+     const rt = [],
+       ft = [];
+     let Kt = 0;
+     const it = (tt, pt) => {
+       for (const Lt of ft)
+         if (Lt.canvas.width === tt && Lt.canvas.height === pt) return Lt.age = Kt++, {
+           canvas: Lt.canvas,
+           context: Lt.context,
+           isNew: !1
+         };
+       let ht;
+       if ("undefined" !== typeof OffscreenCanvas) ht = new OffscreenCanvas(tt, pt);
+       else {
+         if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideo … [truncated]
+         ht = document.createElement("canvas"), ht.width = tt, ht.height = pt
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L511-L512` → after: `L7326-L7338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7326-L7338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7326-L7338) · [Before (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L511-L512)

```diff
-       setGameHost(PP) {
-         return this.callCore("setGameHost", !1, (JP => (JP.MGP(PP), this.gameHost = PP, !0)))
+       const Rt = ht.getContext("2d", {
+         alpha: !0,
+         willReadFrequently: !1
+       });
+       if (!Rt) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
+       return ft.length >= 3 && ft.splice((0, Lt.H)(ft, (tt => tt.age)), 1), ft.push({
+         canvas: ht,
+         context: Rt,
+         age: Kt++
+       }), {
+         canvas: ht,
+         context: Rt,
+         isNew: !0
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L514-L515` → after: `L7340-L7353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7340-L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7340-L7353) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L514-L515)

```diff
-       setAntiCheatProbes(PP) {
-         return this.callCore("setAntiCheatProbes", !1, (JP => JP.mlP(PP)))
+     };
+     class qt {
+       constructor(tt) {
+         if (void 0 !== tt) {
+           if (!tt || "object" !== typeof tt) throw new TypeError("init.colorSpace, when provided, must be an object.");
+           const pt = Object.keys(Lt.h);
+           if (null != tt.primaries && !pt.includes(tt.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${pt.join(", ")}.`);
+           const ht = Object.keys(Lt.x);
+           if (null != tt.transfer && !ht.includes(tt.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${ht.join(", ")}.`);
+           const Rt = Object.keys(Lt.p);
+           if (null != tt.matrix && !Rt.includes(tt.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${Rt.join(", ")}.`);
+           if (null != tt.fullRange && "boolean" !== typeof tt.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
+         }
+         this.primaries = tt?.primaries ?? null, this.transfer = tt?.transfer ?? null, this.matrix = tt?.matrix ?? null, this.fullRange = tt?.fullRange ?? null
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L517-L520` → after: `L7355-L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7355-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7355-L7361) · [Before (L517-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L517-L520)

```diff
-       setAmbientOcclusion(PP) {
-         this.callCore("setAmbientOcclusion", void 0, (JP => {
-           JP.WlP(PP)
-         }))
+       toJSON() {
+         return {
+           primaries: this.primaries,
+           transfer: this.transfer,
+           matrix: this.matrix,
+           fullRange: this.fullRange
+         }
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L522-L525` → after: `L7363-L7579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7363-L7579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7363-L7579) · [Before (L522-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L522-L525)

```diff
-       setPoseLod(PP) {
-         this.callCore("setPoseLod", void 0, (JP => {
-           JP.klP(PP)
-         }))
+     }
+     const ot = tt => "undefined" !== typeof VideoFrame && tt instanceof VideoFrame,
+       It = (tt, pt, ht) => {
+         const Rt = Math.min(tt.left, pt),
+           At = Math.min(tt.top, ht),
+           bt = Math.min(tt.width, pt - Rt),
+           Ut = Math.min(tt.height, ht - At);
+         return (0, Lt.J)(bt >= 0), (0, Lt.J)(Ut >= 0), {
+           left: Rt,
+           top: At,
+           width: bt,
+           height: Ut
+         }
+       },
+       Qt = (tt, pt) => {
+         if (!tt || "object" !== typeof tt) throw new TypeError(pt + "crop, when provided, must be an object.");
+ ... (201 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L527-L530` → after: `L7581-L7584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7581-L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7581-L7584) · [Before (L527-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L527-L530)

```diff
-       setDebugLog(PP, JP) {
-         this.callCore(KP, void 0, (RP => {
-           RP.Ix(PP, JP)
-         }))
+     }
+     class dt {
+       get microsecondTimestamp() {
+         return Math.trunc(Lt.u * this.timestamp)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L532-L533` → after: `L7586-L7587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7586-L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7586-L7587) · [Before (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L532-L533)

```diff
-       takeDebugLog(PP) {
-         return this.callCore(KP, [], (JP => JP.gx(PP)))
+       get microsecondDuration() {
+         return Math.trunc(Lt.u * this.duration)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L535-L536` → after: `L7589-L7621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7589-L7621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7589-L7621) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L535-L536)

```diff
-       setTextureLayers(PP) {
-         return this.callCore("setTextureLayers", !1, (JP => JP.BlP(PP)))
+       constructor(tt) {
+         if (this._closed = !1, Ft(tt)) {
+           if (null === tt.format) throw new TypeError("AudioData with null format is not supported.");
+           this._data = tt, this.format = tt.format, this.sampleRate = tt.sampleRate, this.numberOfFrames = tt.numberOfFrames, this.numberOfChannels = tt.numberOfChannels, this.timestamp = tt.timestamp / 1e6, this.duration = tt.numberOfFrames / tt.sampleRate
+         } else if (tt instanceof st) {
+           if (this._data = tt, tt._referenceCount++, this.format = tt.getFormat(), !Xt.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
+           if (this.sampleRate = tt.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
+           if (this.numberOfFrames = tt.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
+           if (this.numberOfChannels = tt.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
+           if (this.timestamp = tt.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
+           this.duration = this.numberOfFrames / this.sampleRate
+         } else {
+           if (!tt || "object" !== typeof tt) throw new TypeError("Invalid AudioDataInit: must be an object.");
+           if (!Xt.has(tt.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
+           if (!Number.isFinite(tt.sampleRate) || tt.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
+           if (!Number.isInteger(tt.numberOfChannels) || 0 === tt.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
+ ... (17 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L538-L544` → after: `L7623-L7639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7623-L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7623-L7639) · [Before (L538-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L538-L544)

```diff
-       setBlockColours(PP) {
-         let {
-           blocks: JP,
-           counts: RP,
-           values: AP
-         } = PP;
-         return this.callCore("setBlockColours", !1, (PP => PP.cSP(JP, RP, AP)))
+       allocationSize(tt) {
+         if (!tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
+         if (!Number.isInteger(tt.planeIndex) || tt.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
+         if (void 0 !== tt.format && !Xt.has(tt.format)) throw new TypeError("Invalid format.");
+         if (void 0 !== tt.frameOffset && (!Number.isInteger(tt.frameOffset) || tt.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
+         if (void 0 !== tt.frameCount && (!Number.isInteger(tt.frameCount) || tt.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const pt = tt.format ?? this.format,
+           ht = tt.frameOffset ?? 0;
+         if (ht >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
+         const Lt = void 0 !== tt.frameCount ? tt.frameCount : this.numberOfFrames - ht;
+         if (Lt > this.numberOfFrames - ht) throw new RangeError("frameCount out of range");
+         const Rt = Wt(pt),
+           At = ut(pt);
+         if (At && tt.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
+         if (!At && 0 !== tt.planeIndex) throw new RangeError("planeIndex out of range");
+ ... (1 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L546-L547` → after: `L7641-L7738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7641-L7738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7641-L7738) · [Before (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L546-L547)

```diff
-       terrainTextureNames() {
-         return this.callCore(BP, [], (PP => PP.VlP()))
+       copyTo(tt, pt) {
+         if (!(0, Lt.xb)(tt)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
+         if (!pt || "object" !== typeof pt) throw new TypeError("options must be an object.");
+         if (!Number.isInteger(pt.planeIndex) || pt.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
+         if (void 0 !== pt.format && !Xt.has(pt.format)) throw new TypeError("Invalid format.");
+         if (void 0 !== pt.frameOffset && (!Number.isInteger(pt.frameOffset) || pt.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
+         if (void 0 !== pt.frameCount && (!Number.isInteger(pt.frameCount) || pt.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const {
+           format: ht,
+           frameCount: Rt,
+           frameOffset: At
+         } = pt;
+         let {
+           planeIndex: bt
+         } = pt, Ut = this.format;
+ ... (82 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L549-L550` → after: `L7740-L7757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7740-L7757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7740-L7757) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L549-L550)

```diff
-       setTerrainTextures(PP, JP, RP, AP) {
-         return this.callCore(BP, !1, (fP => fP.KlP(PP, RP, JP, AP)))
+       clone() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         if (this._data instanceof st) {
+           const tt = new dt(this._data);
+           return tt.setTimestamp(this.timestamp), tt
+         }
+         if (Ft(this._data)) {
+           const tt = new dt(this._data.clone());
+           return tt.setTimestamp(this.timestamp), tt
+         }
+         return new dt({
+           format: this.format,
+           sampleRate: this.sampleRate,
+           numberOfFrames: this.numberOfFrames,
+           numberOfChannels: this.numberOfChannels,
+           timestamp: this.timestamp,
+ ... (2 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L552-L556` → after: `L7759-L7791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7759-L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7759-L7791) · [Before (L552-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L552-L556)

```diff
-       setShaderPack(PP, JP, RP, AP, fP, sP) {
-         return this.callCore("setShaderPack", !1, (SP => {
-           var GP, lP;
-           return null !== (GP = null === (lP = SP.elP) || void 0 === lP ? void 0 : lP.call(SP, PP, JP, RP, AP, fP, sP)) && void 0 !== GP && GP
-         }))
+       trim(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
+         if (!Number.isInteger(tt) || tt < 0) throw new TypeError("startFrame must be a non-negative integer.");
+         if (!Number.isInteger(pt) || pt < 0) throw new TypeError("endFrame must be a non-negative integer.");
+         if (tt > this.numberOfFrames) throw new RangeError("startFrame out of range.");
+         if (pt > this.numberOfFrames) throw new RangeError("endFrame out of range.");
+         if (pt < tt) throw new RangeError("endFrame must not be less than startFrame.");
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const ht = pt - tt,
+           Lt = Wt(this.format);
+         let Rt;
+         if (ut(this.format)) {
+           const pt = ht * Lt;
+           if (Rt = new Uint8Array(pt * this.numberOfChannels), ht > 0)
+             for (let Lt = 0; Lt < this.numberOfChannels; Lt++) this.copyTo(Rt.subarray(Lt * pt, (Lt + 1) * pt), {
+               planeIndex: Lt,
+ ... (17 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L558-L562` → after: `L7793-L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7793-L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7793-L7794) · [Before (L558-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L558-L562)

```diff
-       warmBeforeJoin(PP, JP) {
-         JP !== MP.Joined && (0, IP.f)(this.webGpu) || this.callCore(CP, void 0, (RP => {
-           var AP;
-           null === (AP = RP.QGP) || void 0 === AP || AP.call(RP, PP, JP)
-         }))
+       close() {
+         this._closed || (et?.unregister(this), this._data instanceof st ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Ft(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L564-L568` → after: `L7796-L7805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7796-L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7796-L7805) · [Before (L564-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L564-L568)

```diff
-       firstViewTerrainCodes() {
-         return this.callCore(CP, null, (PP => {
-           var JP, RP;
-           return null !== (JP = null === (RP = PP.CGP) || void 0 === RP ? void 0 : RP.call(PP)) && void 0 !== JP ? JP : null
-         }))
+       toAudioData() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         return this._data instanceof st ? this._createAudioDataFromData() : Ft(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
+           format: this.format,
+           sampleRate: this.sampleRate,
+           numberOfFrames: this.numberOfFrames,
+           numberOfChannels: this.numberOfChannels,
+           timestamp: this.microsecondTimestamp,
+           data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
+         })
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L570-L574` → after: `L7807-L7842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7807-L7842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7807-L7842) · [Before (L570-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L570-L574)

```diff
-       sunShadowWantedTextures() {
-         return this.callCore(QP, null, (PP => {
-           var JP, RP;
-           return null !== (JP = null === (RP = PP.ClP) || void 0 === RP ? void 0 : RP.call(PP)) && void 0 !== JP ? JP : null
-         }))
+       _createAudioDataFromData() {
+         if (ut(this.format)) {
+           const tt = this.allocationSize({
+               planeIndex: 0,
+               format: this.format
+             }),
+             pt = new ArrayBuffer(tt * this.numberOfChannels);
+           for (let ht = 0; ht < this.numberOfChannels; ht++) this.copyTo(new Uint8Array(pt, ht * tt, tt), {
+             planeIndex: ht,
+             format: this.format
+           });
+           return new AudioData({
+             format: this.format,
+             sampleRate: this.sampleRate,
+             numberOfFrames: this.numberOfFrames,
+             numberOfChannels: this.numberOfChannels,
+ ... (20 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L576-L580` → after: `L7844-L7859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7844-L7859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7844-L7859) · [Before (L576-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L576-L580)

```diff
-       setSunShadowTexture(PP, JP, RP, AP, fP) {
-         this.callCore(QP, void 0, (sP => {
-           var SP;
-           null === (SP = sP.dlP) || void 0 === SP || SP.call(sP, PP, JP, RP, AP, fP)
-         }))
+       toAudioBuffer() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const tt = new AudioBuffer({
+             numberOfChannels: this.numberOfChannels,
+             length: this.numberOfFrames,
+             sampleRate: this.sampleRate
+           }),
+           pt = new Float32Array(this.allocationSize({
+             planeIndex: 0,
+             format: "f32-planar"
+           }) / 4);
+         for (let ht = 0; ht < this.numberOfChannels; ht++) this.copyTo(pt, {
+           planeIndex: ht,
+           format: "f32-planar"
+         }), tt.copyToChannel(pt, ht);
+         return tt
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L582-L586` → after: `L7861-L7865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7861-L7865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7861-L7865) · [Before (L582-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L582-L586)

```diff
-       takeSunShadowWarnings() {
-         return this.callCore(QP, [], (PP => {
-           var JP, RP;
-           return null !== (JP = null === (RP = PP.UlP) || void 0 === RP ? void 0 : RP.call(PP)) && void 0 !== JP ? JP : []
-         }))
+       setTimestamp(tt) {
+         if (!Number.isFinite(tt)) throw new TypeError("newTimestamp must be a number.");
+         this.timestamp = tt
+       } [Symbol.dispose]() {
+         this.close()
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L588-L592` → after: `L7867-L7887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7867-L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7867-L7887) · [Before (L588-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L588-L592)

```diff
-       sunShadowsHeld() {
-         return this.callCore(QP, null, (PP => {
-           var JP, RP;
-           return null !== (JP = null === (RP = PP.MlP) || void 0 === RP ? void 0 : RP.call(PP)) && void 0 !== JP ? JP : null
-         }))
+       static * _fromAudioBuffer(tt, pt) {
+         if (!(tt instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
+         const ht = tt.numberOfChannels,
+           Lt = tt.sampleRate,
+           Rt = tt.length,
+           At = Math.floor(24e4 / ht);
+         let bt = 0,
+           Ut = Rt;
+         for (; Ut > 0;) {
+           const Rt = Math.min(At, Ut),
+             Gt = new Float32Array(ht * Rt);
+           for (let pt = 0; pt < ht; pt++) tt.copyFromChannel(Gt.subarray(pt * Rt, (pt + 1) * Rt), pt, bt);
+           yield new dt({
+             format: "f32-planar",
+             sampleRate: Lt,
+             numberOfFrames: Rt,
+ ... (5 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L594-L599` → after: `L7889-L7910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7889-L7910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7889-L7910) · [Before (L594-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L594-L599)

```diff
-       callCore(PP, JP, RP) {
-         if (this.stopped) return JP;
-         try {
-           return RP(this.core)
-         } catch (AP) {
-           return this.crash(PP, AP), JP
+       static fromAudioBuffer(tt, pt) {
+         if (!(tt instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
+         const ht = tt.numberOfChannels,
+           Lt = tt.sampleRate,
+           Rt = tt.length,
+           At = Math.floor(24e4 / ht);
+         let bt = 0,
+           Ut = Rt;
+         const Gt = [];
+         for (; Ut > 0;) {
+           const Rt = Math.min(At, Ut),
+             et = new Float32Array(ht * Rt);
+           for (let pt = 0; pt < ht; pt++) tt.copyFromChannel(et.subarray(pt * Rt, (pt + 1) * Rt), pt, bt);
+           const kt = new dt({
+             format: "f32-planar",
+             sampleRate: Lt,
+ ... (6 more added lines; see GitHub link above)
```
