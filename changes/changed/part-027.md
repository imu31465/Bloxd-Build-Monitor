# Changed — Bundle Modifications Report (Part 027 / 102)

- **Updated at**: `2026-12-18T01:20 JST`
- **Part**: `27 / 102` (**319** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 026](part-026.md) · [Part 028 →](part-028.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/167.js` (awn0ps.888c7eee → kq0h7.48001e13 · continued)

- **File**: `bundles/bloxd.io/chunks/js/167.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9)

#### 14. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L377-L393` → after: `L242-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L242-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L242-L257) · [Before (L377-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L377-L393)

```diff
-             return null === (Uw = this.liveHowl()) || void 0 === Uw || Uw.rate(ww, Pw), Fw
-           },
-           stopsAtOnce: () => this._howl.playing(Pw) && !this._howl._playLock,
-           isAlive: () => {
-             const ww = this._howl._soundById(Pw);
-             return !this._loadFailed && !!ww && !ww._ended
-           },
-           getDurationMs: () => this._howl._soundById(Pw) ? 1e3 * this._howl.duration(Pw) / this._howl.rate(Pw) : 0,
-           getVolume: () => Uw * this._volumeMultiplier.getTotalMultipliedVal(),
-           getRelativeVolume: () => Uw,
-           setRelativeVolume: ww => {
-             if (ww > 1) throw new Error("Volume should be <= 1");
-             Uw = Ew.d.get("soundOnFromAd") ? ww : 0;
-             const Dw = this.liveHowl();
-             return Dw && (0, jw.g)(Dw, Math.min(1, Uw * this._volumeMultiplier.getTotalMultipliedVal()), Pw), Fw
-           },
- ... (1 more removed lines; see GitHub link above)
+             if (void 0 !== EO) return {
+               where: EO.where,
+               line: null !== (uO = EO.line) && void 0 !== uO ? uO : null,
+               text: EO.strings[0]
+             }
+           }
+         return null
+       }
+       const jO = 4,
+         eO = 2,
+         yO = 50;
+ 
+       function iO(OO) {
+         var DO, MO;
+         if (null === OO || void 0 === OO) return null;
+         const TO = (null !== (DO = OO.calls) && void 0 !== DO ? DO : []).flatMap((OO => {
```

#### 15. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L395-L402` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L259-L261) · [Before (L395-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L395-L402)

```diff
-               coneInnerAngle: Uw,
-               coneOuterAngle: Dw = 360,
-               coneOuterGain: uw,
-               distanceModel: jw,
-               maxDistance: pw,
-               panningModel: ow,
-               refDistance: Lw,
-               rolloffFactor: Kw
+               name: DO,
+               strings: MO,
+               where: TO
```

#### 16. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L404-L425` → after: `L263-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L263-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L263-L278) · [Before (L404-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L404-L425)

```diff
-             return this._setPannerAttr({
-               id: Pw,
-               coneInnerAngle: Uw,
-               coneOuterAngle: Dw,
-               coneOuterGain: uw,
-               distanceModel: jw,
-               maxDistance: pw,
-               panningModel: ow,
-               refDistance: Lw,
-               rolloffFactor: Kw
-             }), Fw
-           },
-           setPosition: ww => {
-             var Uw;
-             return null === (Uw = this.liveHowl()) || void 0 === Uw || Uw.pos(ww[2], ww[1], ww[0], Pw), Fw
-           },
- ... (6 more removed lines; see GitHub link above)
+             return "onPlayerJoin" !== (0, SO.j)(TO) || void 0 === MO[0] ? [] : "giveItem" === DO ? [MO[0]] : "applyEffect" === DO ? [`the ${MO[0]} effect`] : []
+           })),
+           HO = (null !== (MO = OO.messages) && void 0 !== MO ? MO : []).filter((OO => {
+             let {
+               where: DO
+             } = OO;
+             return "onPlayerJoin" === (0, SO.j)(DO)
+           })).slice(0, eO).map((OO => {
+             let {
+               text: DO
+             } = OO;
+             return JSON.stringify(DO.length > yO ? `${DO.slice(0,yO-1).trimEnd()}\u2026` : DO)
+           })),
+           IO = [...new Set(TO)].slice(0, jO),
+           uO = [...0 === IO.length ? [] : [`gives ${YO(IO)}`], ...0 === HO.length ? [] : [`says ${YO(HO)}`]];
+         return 0 === uO.length ? null : uO.join(", and ")
```

#### 17. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L427-L428` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L280-L283) · [Before (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L427-L428)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+ 
+       function YO(OO) {
+         var DO;
+         return OO.length <= 1 ? null !== (DO = OO[0]) && void 0 !== DO ? DO : "" : `${OO.slice(0,-1).join(", ")} and ${OO[OO.length-1]}`
```

#### 18. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L430-L431` → after: `L285-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L285-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L285-L288) · [Before (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L430-L431)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       const WO = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+ 
+       function fO(OO) {
+         return new Set(OO.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((OO => "" === OO || WO.has(OO) ? [] : /^(?:minutes?|mins?)$/.test(OO) ? ["min"] : /^(?:seconds?|secs?)$/.test(OO) ? ["sec"] : [OO.length > 3 && OO … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L433-L436` → after: `L290-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L290-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L290-L295) · [Before (L433-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L433-L436)

```diff
-       unloadOnceIdle() {
-         (0, jw.i)(this._howl, (() => {
-           this._unloaded = !0
-         }))
+ 
+       function NO(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const TO = fO(OO),
+           SO = fO(DO);
+         return TO.size >= 2 && TO.size >= MO * SO.size && [...TO].every((OO => SO.has(OO)))
```

#### 20. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L438-L439` → after: `L297-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L297-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L297-L300) · [Before (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L438-L439)

```diff
-       setGlobalVolume(ww) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", ww), this._howl.volume(ww)
+ 
+       function lO(OO) {
+         var DO, MO;
+         return void 0 === OO ? null : null !== (DO = null === (MO = /\bapi\.(\w+)/.exec(OO)) || void 0 === MO ? void 0 : MO[1]) && void 0 !== DO ? DO : null
```

#### 21. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L441-L466` → after: `L302-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L302-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L302-L372) · [Before (L441-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L441-L466)

```diff
-       _setPannerAttr(ww) {
-         let {
-           id: Pw,
-           coneInnerAngle: Uw = 360,
-           coneOuterAngle: Fw = 360,
-           coneOuterGain: Dw = 0,
-           distanceModel: uw = "inverse",
-           maxDistance: jw = 1e3,
-           panningModel: pw = "HRTF",
-           refDistance: ow = Qw.f,
-           rolloffFactor: Lw = 1
-         } = ww;
-         const Kw = this.liveHowl();
-         if (null === Kw) return;
-         Kw.pannerAttr({
-           coneOuterAngle: Fw
- ... (10 more removed lines; see GitHub link above)
+       const dO = .7,
+         qO = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
+         hO = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
+ 
+       function rO(OO, DO, MO, IO, QO) {
+         var LO, zO;
+         if (null === OO || null === DO || null === QO || void 0 === QO || OO.length > TO.x) return null;
+         const EO = (null !== (LO = QO.messages) && void 0 !== LO ? LO : []).filter((OO => !OO.text.includes("\u2026"))),
+           PO = cO(QO.constants),
+           xO = [];
+         for (const TO of OO.matchAll(/\bapi\.(\w+)\s*\(/g)) {
+           const DO = TO[1],
+             MO = Object.hasOwn(HO, DO) ? HO[DO] : void 0,
+             SO = void 0 === MO ? null : kO(OO, TO.index + TO[0].length),
+             IO = null === SO || void 0 === MO ? null : aO(SO[MO], PO);
+           null !== IO && xO.push({
+ ... (55 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L468` → after: `L374-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L374-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L374-L379) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L468)

```diff
-         Kw.pannerAttr(tw, Pw)
+         const eO = (null !== (zO = QO.calls) && void 0 !== zO ? zO : []).filter((OO => "giveItem" === OO.name && (0, SO.j)(OO.where) === KO && void 0 !== OO.strings[0]));
+         return hO.test(null !== MO && void 0 !== MO ? MO : "") && OO.split("\n").some((OO => /\bapi\.giveItem\s*\(/.test(OO) && null !== gO(OO, DO, QO, !0))) && eO.length > 0 ? {
+           kind: "gives",
+           where: KO,
+           items: [...new Set(eO.map((OO => OO.strings[0])))]
+         } : null
```

#### 23. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L470-L476` → after: `L381-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L381-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L381-L393) · [Before (L470-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L470-L476)

```diff
-     }
-     const Mw = new class {
-       constructor() {
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Zw.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, hw.l.subscribe("appManagerUpdated|soundVolume", (ww => {
-           const Pw = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const Uw of Pw) Uw.setGlobalVolume(ww)
-         }))
+ 
+       function cO(OO) {
+         return new Map(OO.flatMap((OO => {
+           var DO;
+           let {
+             name: MO,
+             value: TO
+           } = OO;
+           const SO = null === (DO = /^(["'`])(.*)\1$/.exec(TO)) || void 0 === DO ? void 0 : DO[2];
+           return void 0 === SO ? [] : [
+             [MO, SO]
+           ]
+         })))
```

#### 24. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L478-L483` → after: `L395-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L395-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L395-L415) · [Before (L478-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L478-L483)

```diff
-       play(ww, Pw) {
-         var Uw;
-         let uw, jw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Uw = (0, ew.f)()) || void 0 === Uw ? void 0 : Uw.nC,
-           pw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qw.b,
-           ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Qw.f,
-           Kw = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+     },
+     9448: (OO, DO, MO) => {
+       MO.d(DO, {
+         c: () => SO,
+         g: () => TO,
+         j: () => HO,
+         k: () => IO,
+         l: () => uO
+       });
+       const TO = /\b(?:on[A-Z]\w*|tick)\b/g,
+         SO = /tick|loop|update/i;
+ 
+       function HO(OO) {
+         return OO.split(" > ")[0].trim()
+       }
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L485-L518` → after: `L417-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L417-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L417-L460) · [Before (L485-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L485-L518)

```diff
-         (0, ew.f)() ? uw = !!Array.isArray(jw) || (0, Lw.b)(jw) !== (null === (hw = (0, ew.f)()) || void 0 === hw ? void 0 : hw.nC): uw = !1;
-         const Ew = (0, Fw.i)(ww),
-           gw = this.loadSound(uw ? this.spatialSounds : this.stereoSounds, ww);
-         if (!uw) {
-           const ww = gw.play(Kw);
-           return ww.setRelativeVolume(Pw), ww
-         }
-         const Ww = (0, ew.f)(),
-           nw = Array.isArray(jw) ? jw : Ww.vY.pH(jw),
-           sw = Ww.vY.pH(Ww.nC);
-         if (!nw || tw().sqrDist(nw, sw) > pw * pw) return Hw;
-         let Aw;
-         if (!Kw) {
-           if (!this.spatialVoices.admit({
-               group: lw.has(Ew) ? null : (0, Zw.j)(ww),
-               loudness: (0, Zw.g)(Pw, tw().rK(nw, sw), ow),
- ... (18 more removed lines; see GitHub link above)
+         const MO = OO.trim(),
+           TO = null === (DO = /^\((.*)\)$/.exec(MO)) || void 0 === DO ? void 0 : DO[1];
+         if (void 0 === TO) return MO;
+         let SO = 0;
+         for (const HO of TO)
+           if (SO += "(" === HO ? 1 : ")" === HO ? -1 : 0, SO < 0) return MO;
+         return TO.trim()
+       }
+     },
+     9437: (OO, DO, MO) => {
+       MO.d(DO, {
+         e: () => AO,
+         i: () => RO
+       });
+       var TO = MO(9408),
+         SO = MO(7812);
+ ... (28 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L520-L522` → after: `L462-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L462-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L462-L480) · [Before (L520-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L520-L522)

```diff
-         return Aw = gw.play(Kw), Aw.setRelativeVolume(Pw), Aw.setPannerAttr({
-           refDistance: ow
-         }), Aw.setPosition([nw[0], nw[1] + Dw.h.FQ * Dw.h.playerEyeToHeightRatio, nw[2]]), !Kw && (0, aw.h)() && (0, aw.f)(Ew, ww, nw[0] - sw[0], nw[2] - sw[2]), Aw
+         const HO = (1 === MO ? OO.slice(DO, SO) : OO.slice(SO + 1, DO + 1)).trim();
+         return "" === HO || HO.includes("\u2026") || 0 !== TO ? null : HO
+       }
+       const EO = {
+           bigger: "bigger = lasts longer",
+           smaller: "smaller = ends sooner"
+         },
+         PO = {
+           bigger: "bigger = waits longer",
+           smaller: "smaller = waits less"
+         },
+         xO = {
+           bigger: "bigger = happens more often",
+           smaller: "smaller = happens less often"
+         },
+         XO = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
+ ... (3 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L524-L527` → after: `L482-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L482-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L482-L491) · [Before (L524-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L524-L527)

```diff
-       preload(ww) {
-         const Pw = (0, Fw.l)(ww) ? [ww] : (0, Fw.v)(ww);
-         if (0 === Pw.length) throw new Error(`Invalid sound name ${ww} (no sound has it or starts with it)`);
-         for (const Uw of Pw) this.loadSound(this.stereoSounds, Uw)
+ 
+       function wO(OO) {
+         const DO = pO(OO);
+         return /^(?:cost|price)$/.test(DO.at(-1)) ? {
+           bigger: "bigger = costs more",
+           smaller: "smaller = costs less"
+         } : /^(?:need|needed|required)$/.test(DO[0]) || /^(?:needed|required)$/.test(DO.at(-1)) ? {
+           bigger: "bigger = players need more",
+           smaller: "smaller = players need less"
+         } : null
```

#### 28. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L529-L542` → after: `L493-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L493-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L493-L518) · [Before (L529-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L529-L542)

```diff
-       preloadAtIdle(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nw.e;
-         const Uw = ww.filter((ww => !this.idlePreloads.has(ww)));
-         for (const Dw of Uw) this.idlePreloads.add(Dw);
-         const Fw = this.idlePreloadGeneration;
-         (0, Ww.d)(Uw, {
-           ...Pw,
-           bP: () => Fw !== this.idlePreloadGeneration,
-           fetchFile: ww => {
-             this.idlePreloads.delete(ww);
-             try {
-               return this.preload(ww), Promise.resolve()
-             } catch (Pw) {
-               return Promise.reject(Pw)
+       const CO = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
+       const ZO = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
+         KO = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;
+ 
+       function UO(OO, DO, MO) {
+         let TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+           IO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         if (DO.length > QO) return null;
+         if (TO) return {
+           hint: `a bigger ${OO} makes \`${DO}\` true later, so it lasts longer`,
+           ...EO
+         };
+         const uO = `a bigger ${OO} makes \`${DO}\` true ${MO?"more":"less"} often`,
+           kO = function(OO, DO, MO, TO) {
+ ... (10 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L545-L553` → after: `L531-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L531-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L531-L534) · [Before (L545-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L545-L553)

```diff
-         })
-       }
-       loadSound(ww, Pw) {
-         const Uw = ww[Pw];
-         if (Uw) return Uw;
-         const Dw = this.makeSound(ww, Pw);
-         for (const jw of null !== (uw = (0, Fw.o)(Pw)) && void 0 !== uw ? uw : []) {
-           var uw;
-           ww[jw] || this.makeSound(ww, jw)
+         } : {
+           hint: `${uO}: ${kO.bigger}${kO.example}`,
+           bigger: kO.bigger,
+           smaller: kO.smaller
```

#### 30. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L557-L560` → after: `L537-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L537-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L537-L569) · [Before (L557-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L557-L560)

```diff
-       makeSound(ww, Pw) {
-         (0, nw.g)(Pw);
-         const Uw = new qw(Pw, Ew.d.get("soundVolume"));
-         return ww[Pw] = Uw, Uw
+ 
+       function sO(OO, DO) {
+         const MO = (0, TO.g)(OO);
+         if (function(OO, DO) {
+             const MO = new RegExp(`^\\s*${(0,TO.g)(OO)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
+             return [...DO.matchAll(/\bsetTimeout\s*\(/g)].some((OO => {
+               const TO = function(OO, DO) {
+                 let MO = 0,
+                   TO = null,
+                   SO = -1;
+                 for (let HO = DO; HO < OO.length; HO++) {
+                   const DO = OO[HO];
+                   if (null !== TO) "\\" === DO ? HO++ : DO === TO && (TO = null);
+                   else if ('"' === DO || "'" === DO || "`" === DO) TO = DO;
+                   else if ("([{".includes(DO)) MO++;
+                   else if (")]}".includes(DO)) {
+ ... (17 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L562-L563` → after: `L571-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L571-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L571-L597) · [Before (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L562-L563)

```diff
-       freeSoundsAfterGame() {
-         (0, sw.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+ 
+       function AO(OO, DO) {
+         var MO;
+         return null !== (MO = function(OO, DO, MO) {
+           const HO = `${(0,TO.g)(OO)}(?![\\w$])`,
+             QO = OO => (0, SO.d)(OO, new RegExp(HO), SO.l).length > 0;
+           for (const TO of (0, SO.d)(DO, new RegExp(HO, "g"), SO.l)) {
+             const HO = DO.slice(0, TO.index),
+               EO = DO.slice(TO.index + OO.length),
+               PO = (0, SO.d)(HO, IO, (0, SO.k)("<>=!"))[0];
+             if (void 0 !== PO && kO.test(EO)) {
+               const TO = PO[1],
+                 SO = zO(DO, HO.length - PO[0].length - 1, -1);
+               if (null !== SO && !QO(SO)) {
+                 const DO = TO.startsWith(">") && gO(OO) && LO.test(SO);
+                 return UO(OO, `${SO} ${TO} ${OO}`, TO.startsWith("<"), DO, SO, MO, CO.test(EO))
+ ... (11 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L565-L567` → after: `L599-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L599-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L599-L602) · [Before (L565-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L565-L567)

```diff
-       freeSounds() {
-         for (const ww of [this.stereoSounds, this.spatialSounds])
-           for (const [Pw, Uw] of Object.entries(ww)) !gw.b.has((0, Fw.i)(Pw)) && Uw.loaded() && (Uw.unloadOnceIdle(), delete ww[Pw])
+ 
+       function RO(OO, DO) {
+         var MO, TO;
+         return null !== (MO = null === (TO = AO(OO, DO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === TO ? void 0 : TO.hint) && void 0 !== MO ? MO : null
```

#### 33. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L569-L691` → after: `L604-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L604-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/167.js#L604-L1193) · [Before (L569-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/167.js#L569-L691)

```diff
-     }
-   },
-   38773: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => uw
-     });
-     var Fw = Uw(166);
-     const Dw = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":5 … [truncated]
- 
-     function uw(ww) {
-       return (0, Fw.e)(Dw, ww)
-     }
-   },
-   42122: (ww, Pw, Uw) => {
-     function Fw(ww, Pw) {
-       var Uw, Fw, Dw, uw, jw, pw, ow, Lw;
- ... (107 more removed lines; see GitHub link above)
+     },
+     9432: (OO, DO, MO) => {
+         MO.d(DO, {
+           A: () => PO,
+           C: () => xO,
+           D: () => BO,
+           F: () => pO,
+           c: () => EO,
+           g: () => QO,
+           j: () => cO,
+           l: () => dO,
+           p: () => kO,
+           q: () => yO,
+           r: () => YO,
+           u: () => KO,
+           v: () => bO,
+ ... (574 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/168.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/168.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf)

#### 1. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/168.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/168.js#L4)

```diff
-   42278: (ww, Pw, Uw) => {
+   9430: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/168.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/168.js#L6-L7)

```diff
-       d: () => aw,
-       e: () => sw
+       d: () => TO
```

#### 3. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L325-L872` → after: `L9-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L9-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/168.js#L9-L47) · [Before (L325-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/168.js#L325-L872)

```diff
-         kind: "specialAction",
-         action: "SpecialAction2"
-       },
-       rw = ww => {
-         let Pw = null;
-         const Uw = new Ow.b,
-           Fw = () => {
-             Pw && (((ww, Pw, Uw) => {
-               switch (Uw.kind) {
-                 case "reload":
-                   return void Pw.specialActionUp("SpecialAction1");
-                 case "specialAction":
-                   return void Pw.specialActionUp(Uw.action);
-                 case "customButton":
-                   return void Cw.gameBridge.send("pressCustomButton", {
-                     id: Uw.id,
- ... (532 more removed lines; see GitHub link above)
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+       musicVolumeLevel: .6,
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L875-L933` → after: `L50-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L50-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/168.js#L50-L178) · [Before (L875-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/168.js#L875-L933)

```diff
-       JP = () => {
-         const ww = hP(TP()),
-           Pw = (() => {
-             let ww = null,
-               Pw = !1,
-               Uw = !1;
-             return ow.c.register({
-               name: "wheel",
-               isActive: () => null !== Mw(),
-               peek: () => {
-                 const ww = Mw();
-                 return ww && mw(ww) ? null : {
-                   over: "gameplay",
-                   stick: (0, Lw.k)().swapSticks ? "right" : "left"
-                 }
-               },
- ... (43 more removed lines; see GitHub link above)
+       canCustomiseChar: !0,
+       defaultBlock: "Block of Gold",
+       cantChangeError: "You cannot modify this block",
+       cantBreakError: null,
+       cantBuildError: null,
+       touchscreenActionButton: null,
+       strictFluidBuckets: !0,
+       strictLavaBuckets: !1,
+       preserveProtectedFluidSources: !1,
+       fillBrokenBlocksWithWater: !1,
+       fluidFlow: !1,
+       canUseZoomKey: !0,
+       canAltAction: !0,
+       canSeeNametagsThroughWalls: !0,
+       showBasicMovementControls: !0,
+       survivalOnboarding: null,
+ ... (113 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L936` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/168.js#L181) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/168.js#L936)

```diff
-   43668: (ww, Pw, Uw) => {
+   9426: (OO, DO, MO) => {
```

#### 6. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1204-L1205` → after: `L187-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/168.js#L187-L189) · [Before (L1204-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/168.js#L1204-L1205)

```diff
-       k: () => Fw,
-       o: () => pw
+       m: () => aO,
+       q: () => TO,
+       s: () => uO
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/169.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/169.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2)

#### 1. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L2)

```diff
- export const ids = [169];
+ export const ids = [169, 278];
```

#### 2. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L4)

```diff
-   9767: (ww, Pw, Uw) => {
+   42084: (OO, DO, MO) => {
```

#### 3. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L9-L11` → after: `L9-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L9-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L9-L90) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L9-L11)

```diff
-     var Fw = Uw(127);
-     const Dw = "AW-16469618203",
-       uw = !(0, Fw.isMobileApp)();
+     MO(38915);
+     var TO = MO(63),
+       SO = MO(1926),
+       HO = MO(2601),
+       IO = MO(2654),
+       uO = MO(13),
+       kO = MO(4238),
+       aO = MO(42088),
+       QO = MO(42095),
+       LO = MO(38897),
+       gO = MO(38906),
+       zO = MO(38926),
+       EO = MO(38917);
+     var PO = MO(1386);
+     const xO = (0, TO.memo)((function() {
+       var OO;
+ ... (66 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L14-L15` → after: `L93-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L93-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L93-L112) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L14-L15)

```diff
-       uw && window.gtag("config", Dw)
-     }
+       return HO.gameBridge.lookup("cameraZoom", null)
+     }
+     const pO = [{
+         current: null
+       }, {
+         current: null
+       }, {
+         current: null
+       }, {
+         current: null
+       }],
+       wO = {
+         current: null
+       },
+       CO = {
+         current: null
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L17-L20` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L114-L115) · [Before (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L17-L20)

```diff
-     function pw() {
-       uw && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${Dw}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
+     function sO(OO) {
+       KO = OO, pO[0].current || wO.current || CO.current ? jO(AO()) : ZO = OO
```

#### 6. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L33` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L119) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L33)

```diff
-       return Fw
+       return UO ? 0 : KO
```

#### 7. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L37-L40` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L123) · [Before (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L37-L40)

```diff
-       if (Fw === ww) return !1;
-       Fw = ww;
-       for (const Pw of Dw) Pw();
-       return !0
+       return ((0, aO.f)(OO) - (0, aO.f)(0)) * window.innerHeight / 100
```

#### 8. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L44-L68` → after: `L127-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L127-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L127-L132) · [Before (L44-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L44-L68)

```diff
-       Dw.push(ww)
-     }
-   },
-   41749: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => pw,
-       h: () => jw,
-       j: () => ow
-     });
-     var Fw = Uw(41758);
-     let Dw = 0;
-     const uw = new Set;
- 
-     function jw(ww) {
-       Dw++;
-       const Pw = (0, Fw.g)(),
- ... (9 more removed lines; see GitHub link above)
+       var DO;
+       if (null === (DO = CO.current) || void 0 === DO || DO.call(CO, RO(OO)), pO[0].current) {
+         const DO = `${(0,aO.f)(OO)}vh`;
+         pO[0].current.style.transform = `translateX(calc(0px - ${DO}))`, pO[1].current.style.transform = `translateX(calc(0px + ${DO}))`, pO[2].current.style.transform = `translateY(calc(0px - ${DO}))`, pO[3].current.style.transform = `translateY(calc(0px + ${DO}))`
+       }
+       wO.current && (wO.current.style.filter = `blur(${Math.round(OO/10)}px)`)
```

#### 9. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L72-L75` → after: `L136-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L136-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L136-L171) · [Before (L72-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L72-L75)

```diff
-       return new Promise((Pw => {
-         let Uw = !1;
-         const Fw = () => {
-             Uw || (Uw = !0, clearTimeout(jw), uw.delete(Fw), setTimeout(Pw, 0))
+       let {
+         custom: DO,
+         touch: MO,
+         watched: HO
+       } = OO;
+       const IO = (0, SO.g)("aimingOverlay", "none"),
+         uO = "1.2vh",
+         kO = "0.3vh";
+       (0, TO.useEffect)((() => {
+         ZO && !UO && jO(ZO)
+       }), []);
+       const aO = (0, TO.useRef)(null !== DO),
+         QO = (0, TO.useRef)(!1);
+       return (0, TO.useLayoutEffect)((() => {
+         var OO;
+         (UO = HO, DO) ? null === (OO = CO.current) || void 0 === OO || OO.call(CO, RO(AO())): (aO.current || HO || QO.current) && jO(AO());
+ ... (20 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L77-L79` → after: `L173-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L173-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L173-L217) · [Before (L77-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L77-L79)

```diff
-           jw = setTimeout(Fw, ww);
-         0 !== Dw ? uw.add(Fw) : Fw()
-       }))
+           children: [DO && (0, PO.jsx)(gO.e, {
+             settings: DO,
+             touch: MO,
+             spreadRef: CO
+           }), !DO && (0, PO.jsxs)(PO.Fragment, {
+             children: [(0, PO.jsx)("div", {
+               className: "GunCrosshair",
+               style: {
+                 width: uO,
+                 height: kO,
+                 top: "49.85vh",
+                 left: "calc(50vw - 0.6vh)"
+               },
+               ref: pO[0]
+             }), (0, PO.jsx)("div", {
+               className: "GunCrosshair",
+ ... (29 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L82-L91` → after: `L220-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L220-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L220-L222) · [Before (L82-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L82-L91)

```diff
-   41730: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => jw,
-       g: () => uw
-     });
-     const Fw = 2;
- 
-     function Dw(ww) {
-       var Pw;
-       return !0 !== (null === ww || void 0 === ww ? void 0 : ww.saveData) && !/2g$/.test(null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.effectiveType) && void 0 !== Pw ? Pw : "")
+   42088: (OO, DO, MO) => {
+     function TO(OO, DO, MO, TO) {
+       return !(MO && !OO.aimable) && (!DO || OO.gun && "head" !== TO)
```

#### 12. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L94-L95` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L225-L226) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L94-L95)

```diff
-     function uw() {
-       return Dw(navigator.connection)
+     function SO(OO) {
+       return Math.max(.1 * OO, 1)
```

#### 13. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L98-L101` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L229-L230) · [Before (L98-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L98-L101)

```diff
-     function jw(ww) {
-       return function(ww, Pw, Uw) {
-         return void 0 !== ww && Dw(ww) && "cellular" !== ww.type && (Uw || void 0 !== Pw && Pw > 0 && Pw <= Fw)
-       }(navigator.connection, navigator.hardwareConcurrency, ww)
+     function HO(OO, DO) {
+       return !OO && DO
```

#### 14. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L104-L111` → after: `L238-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L238-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L238-L241) · [Before (L104-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L104-L111)

```diff
-   41725: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       loadCharacterCustomisationUI: () => kP,
-       loadCharacterPreview: () => xP,
-       loadGameAheadOfCode: () => iP,
-       matchmakeAndPlay: () => yP,
-       matchmakeForAhead: () => jP,
-       setUpGame: () => GP
+   42095: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => uO,
+       f: () => IO
```

#### 15. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L113-L156` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L243) · [Before (L113-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L113-L156)

```diff
-     var Fw = Uw(1573),
-       Dw = Uw(776),
-       uw = Uw(18),
-       jw = Uw(7241),
-       pw = Uw(41730),
-       ow = Uw(1037),
-       Lw = Uw(6478),
-       Kw = Uw(5724),
-       tw = Uw(5742),
-       ew = Uw(5685),
-       Qw = Uw(5758);
-     var hw = Uw(127),
-       Ew = Uw(36),
-       Zw = Uw(5749);
-     const gw = "shaderPackListingCheckedAt",
-       Ww = 36e5;
- ... (28 more removed lines; see GitHub link above)
+     let TO = null;
```

#### 16. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L158-L166` → after: `L245-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L245-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L245-L252) · [Before (L158-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L158-L166)

```diff
-         timeout: {
-           ok: "retry_ok:timeout",
-           failed: "retry_failed:timeout",
-           unreadable: "retry_skipped_flag_unreadable:timeout"
-         },
-         network: {
-           ok: "retry_ok:network",
-           failed: "retry_failed:network",
-           unreadable: "retry_skipped_flag_unreadable:network"
+         crosshairAccuracy: [],
+         turnDamageIndicators: [],
+         turnSoundCues: []
+       },
+       HO = {
+         crosshairAccuracy: OO => {
+           const DO = SO.crosshairAccuracy.at(-1);
+           DO ? DO.hook(OO) : TO = OO
```

#### 17. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L168-L171` → after: `L254-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L254-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L254-L256) · [Before (L168-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L168-L171)

```diff
-         matchmake: {
-           ok: "retry_ok:matchmake",
-           failed: "retry_failed:matchmake",
-           unreadable: "retry_skipped_flag_unreadable:matchmake"
+         turnDamageIndicators: OO => {
+           var DO;
+           null === (DO = SO.turnDamageIndicators.at(-1)) || void 0 === DO || DO.hook(OO)
```

#### 18. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L173-L176` → after: `L258-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L258-L260) · [Before (L173-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L173-L176)

```diff
-         place_gone: {
-           ok: "retry_ok:place_gone",
-           failed: "retry_failed:place_gone",
-           unreadable: "retry_skipped_flag_unreadable:place_gone"
+         turnSoundCues: OO => {
+           var DO;
+           null === (DO = SO.turnSoundCues.at(-1)) || void 0 === DO || DO.hook(OO)
```

#### 19. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L178-L179` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L262) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L178-L179)

```diff
-       },
-       Xw = new Set([...kw.e, "seat_timeout"]);
+       };
```

#### 20. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L182-L240` → after: `L265-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L265-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L265-L275) · [Before (L182-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L182-L240)

```diff
-       if (!ww.isError() || Pw.direct || Pw.review) return null;
-       const {
-         code: Uw,
-         debugResult: Fw
-       } = ww.asError(), {
-         bP: uw,
-         gameRefused: jw,
-         rematch: pw,
-         gameServerUnreachable: ow,
-         joinFailure: Lw,
-         error: Kw
-       } = Fw;
-       return !0 === uw || !0 === jw || !0 === pw ? null : Uw === Dw.n.REQUEST_TO_MATCHMAKING ? (0, rw.d)(Kw) && !Pw.updateRejoin && !0 !== Fw.serverWaitEnded ? "matchmake" : null : Uw !== Dw.n.CONNECT_TO_GAME_SERVER || void 0 === Lw ? null : "refused" === Lw.at ? Lw.code === Ow.e … [truncated]
-     }
-     const bw = {
-       readFlag: () => (0, Vw.f)(Tw.b, {
- ... (43 more removed lines; see GitHub link above)
+       const MO = {
+           hook: DO
+         },
+         IO = SO[OO];
+       if (IO.push(MO), "crosshairAccuracy" === OO && null !== TO) {
+         const OO = TO;
+         TO = null, HO.crosshairAccuracy(OO)
+       }
+       return () => {
+         const OO = IO.indexOf(MO); - 1 !== OO && IO.splice(OO, 1)
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L244-L247` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L279) · [Before (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L244-L247)

```diff
-       return Fw.e.errorWithCode("Left the game while it loaded", Dw.n.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         bP: !0
-       })
+       return HO
```

#### 22. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L249-L256` → after: `L281-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L281-L284) · [Before (L249-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L249-L256)

```diff
- 
-     function FP(ww, Pw, Uw, Fw, Dw) {
-       const uw = DP(ww);
-       !(0, nw.C)(uw) && (0, vw.j)() && Yw.e.getLobbyKnownPlayers(Uw, Pw, uw).then((ww => {
-         !0 !== (null === Fw || void 0 === Fw ? void 0 : Fw.aborted) && (0, vw.k)(ww.knownPlayers, Dw)
-       })).catch((ww => {
-         console.warn("Couldn't read the lobby's friends and network players", ww), !0 !== (null === Fw || void 0 === Fw ? void 0 : Fw.aborted) && (0, vw.k)([], Dw)
-       }))
+   },
+   12702: (OO, DO, MO) => {
+     function TO(OO, DO) {
+       return 0 === OO.length ? 0 : OO[Math.min(OO.length - 1, Math.floor(DO * OO.length))]
```

#### 23. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L260-L311` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L288) · [Before (L260-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L260-L311)

```diff
-       return ww instanceof sw.f ? ww.getLobbyName() : ww
-     }
-     setTimeout((() => {
-       window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
-     }), 3e3);
-     const uP = 1e4;
- 
-     function jP(ww, Pw, Uw, uw) {
-       let jw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         pw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : jw,
-         ow = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-         Lw = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       (0, Mw.j)();
-       const Kw = performance.now();
-       return (0, yw.h)(async function(ww, Pw, Uw, uw) {
-         let jw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
- ... (36 more removed lines; see GitHub link above)
+       return OO.toFixed(1)
```

#### 24. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L315-L318` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L302) · [Before (L315-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L315-L318)

```diff
-       const Pw = Sw.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(ww);
-       return Pw.isError() ? Fw.e.errorWithCode(Pw.asError().message, Dw.n.CONNECT_TO_GAME_SERVER, {
-         severity: "medium"
-       }) : Fw.e.value(Pw.getValue())
+       return OO === (0, TO.f)().pW ? (0, TO.f)().wW : OO
```

#### 25. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L320-L321` → after: `L304-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L304-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L304-L350) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L320-L321)

```diff
-     window.leaveGame = () => {
-       (0, zw.o)("/")
+   },
+   38521: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       soundManager: () => jO,
+       soundVolumes: () => sO
+     });
+     var TO = MO(13260),
+       SO = MO(861),
+       HO = MO(7799),
+       IO = MO(13258),
+       uO = MO(38528),
+       kO = MO(38587),
+       aO = MO(38531),
+       QO = MO(398),
+       LO = MO.n(QO),
+       gO = MO(3320),
+ ... (31 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L323-L464` → after: `L352-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L352-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L352-L358) · [Before (L323-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L323-L464)

```diff
-     var oP = Uw(2654),
-       LP = Uw(459),
-       KP = Uw(41767),
-       tP = Uw(2368),
-       eP = Uw(2162),
-       QP = Uw(2597),
-       hP = Uw(1401);
- 
-     function EP() {
-       return !1 !== oP.b.get("canCustomiseChar")
-     }
-     let ZP = !1;
-     var gP = Uw(7245),
-       WP = Uw(1577),
-       nP = Uw(978),
-       sP = Uw(41769),
- ... (126 more removed lines; see GitHub link above)
+     class RO {
+       constructor(OO, DO) {
+         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new kO.f, this._volumeMultiplier.setMultiplierType("globalVolume", DO), this._howl = (0, uO.countDecodesAs)(new HO.Howl({
+           src: [...(0, TO.x)(OO).src],
+           pool: 15
+         }), "sound"), this._howl.once("loaderror", (() => {
+           this._loadFailed = !0
```

#### 27. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L466-L604` → after: `L360-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L360-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L360-L423) · [Before (L466-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L466-L604)

```diff
-       }(), ew.shaderPackPage.prefetchHint() && (0, pw.g)() && (0, Lw.c)((() => {
-         (0, jw.d)() || (0, Kw.e)() || (0, Qw.shaderPackPresetTestUndecided)() || (0, Qw.shaderPackPresetTestLeftHere)() || (0, ow.c)() || ((0, tw.e)(!0), ew.shaderPackPage.loadAhead().finally((() => {
-           (0, tw.e)(!1)
-         })))
-       }));
-     const CP = function(ww) {
-       const Pw = function(ww) {
-         return async function(Pw, Uw, uw, jw, pw, ow, Lw) {
-           let {
-             retrying: Kw,
-             state: tw
-           } = Pw;
-           const ew = Kw ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
-           let Qw, hw = performance.now();
-           ow.addEventListener("abort", (() => {
-             (0, vw.e)()
- ... (123 more removed lines; see GitHub link above)
+       }
+       play() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const DO = this._howl.play(IO.e);
+         OO && this._howl.loop(!0, DO);
+         let MO = 1;
+         (0, IO.h)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), DO);
+         const TO = {
+           stop: () => {
+             var OO;
+             return null === (OO = this.liveHowl()) || void 0 === OO || OO.stop(DO), TO
+           },
+           fade: (OO, MO, SO) => {
+             var HO;
+             return null === (HO = this.liveHowl()) || void 0 === HO || HO.fade(OO, MO, SO, DO), TO
+           },
+ ... (48 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L624-L704` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L426) · [Before (L624-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L624-L704)

```diff
-         return wP((ww => Pw({
-           retrying: ww,
-           state: ow
-         }, ...Uw)), {
-           direct: !(0, nw.C)(uw),
-           quickPlay: (0, nw.C)(Dw),
-           updateRejoin: pw,
-           review: (0, zw.m)(),
-           matchmadeAgain: () => ow.matchmadeAgain
-         }, jw)
-       }
-     }((async function(ww, Pw) {
-       let {
-         place: Uw,
-         userContext: uw,
-         direct: jw,
- ... (65 more removed lines; see GitHub link above)
+         return TO
```

#### 29. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L706-L707` → after: `L428-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L428-L429) · [Before (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L706-L707)

```diff
-       aliasFailurePending() {
-         return null !== this.aliasFailedAt
+       liveHowl() {
+         return this._unloaded ? null : this._howl
```

#### 30. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L709-L710` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L431-L432) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L709-L710)

```diff
-       hasAutoRetry() {
-         return this.autoRetriesLeft > 0
+       loaded() {
+         return "loaded" === this._howl.state()
```

#### 31. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L712-L717` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L434-L437) · [Before (L712-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L712-L717)

```diff
-       takeAutoRetry() {
-         return !(this.autoRetriesLeft <= 0) && (this.autoRetriesLeft--, !0)
-       }
-       async waitToRetry(ww) {
-         const Pw = 1e3 + 2e3 * this.deps.random();
-         return await this.deps.sleep(Pw, ww).then((() => !0), (() => !1))
+       unloadOnceIdle() {
+         (0, IO.k)(this._howl, (() => {
+           this._unloaded = !0
+         }))
```

#### 32. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L719-L720` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L439-L440) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L719-L720)

```diff
-       afterAutoRetryJoined(ww) {
-         this.deps.enabled && this.deps.Wt("game_server_route", "cf_retry_joined", ww)
+       setGlobalVolume(OO) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", OO), this._howl.volume(OO)
```

#### 33. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L722-L726` → after: `L442-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L442-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L442-L452) · [Before (L722-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L722-L726)

```diff
-       afterAutoRetryFailed(ww) {
-         if (!this.deps.enabled) return;
-         if (null === ww) return void this.deps.Wt("game_server_route", "cf_retry_failed:matchmake", 0);
-         const {
-           joinFailure: Pw
+       _setPannerAttr(OO) {
+         let {
+           id: DO,
+           coneInnerAngle: MO = 360,
+           coneOuterAngle: TO = 360,
+           coneOuterGain: SO = 0,
+           distanceModel: HO = "inverse",
+           maxDistance: IO = 1e3,
+           panningModel: uO = "HRTF",
+           refDistance: kO = zO.h,
+           rolloffFactor: aO = 1
```

#### 34. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L728-L743` → after: `L454-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L454-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L454-L469) · [Before (L728-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L728-L743)

```diff
-         void 0 === Pw ? this.deps.Wt("game_server_route", "cf_retry_failed:other", 0) : "refused" === Pw.at ? this.deps.Wt("game_server_route", "cf_retry_failed:refused", Pw.code) : this.deps.Wt("game_server_route", `cf_retry_failed:${Pw.at}`, Pw.code)
-       }
-       afterMatchmade(ww) {
-         if (!this.deps.enabled || null === this.aliasFailedAt) return;
-         const Pw = (0, Fw.m)(new URL(ww).hostname);
-         this.deps.Wt("game_server_route", Pw ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
-       }
-       async checkStalledJoin(ww, Pw, Uw) {
-         const Fw = new URL(ww).hostname;
-         if (!this.deps.enabled || !this.checksJoinsTo(Fw) || !await this.deps.seatLegs.whenSlow(Pw)) return null;
-         const Dw = this.deps.seatLegs.answered,
-           uw = await this.check(Fw);
-         return Uw() ? this.settle(uw) ? "blocked" : "reported" : "blocked" !== uw.outcome || Pw.aborted || this.deps.seatLegs.answered !== Dw ? null : (this.settle(uw), "blocked")
-       }
-       afterAliasJoinLeft(ww) {
-         this.deps.enabled && this.deps.Wt("game_server_route", "cf_join_left", ww)
+         const QO = this.liveHowl();
+         if (null === QO) return;
+         QO.pannerAttr({
+           coneOuterAngle: TO
+         }, DO);
+         const LO = {
+           coneInnerAngle: MO,
+           coneOuterAngle: TO,
+           coneOuterGain: SO,
+           distanceModel: HO,
+           maxDistance: IO,
+           panningModel: uO,
+           refDistance: kO,
+           rolloffFactor: aO
+         };
+         QO.pannerAttr(LO, DO)
```

#### 35. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L745-L754` → after: `L471-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L471-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L471-L476) · [Before (L745-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L745-L754)

```diff
-       afterJoined(ww) {
-         if (!this.deps.enabled) return;
-         this.aliasFailedAt = null;
-         const Pw = new URL(ww).hostname,
-           Uw = (0, Fw.m)(Pw);
-         if (Uw) this.deps.Wt("game_server_route", "cf_join", 0);
-         else if (!(0, Fw.n)(Pw) || this.deps.random() >= .01) return;
-         const Dw = Uw ? (0, Fw.i)(Pw) : Pw;
-         this.deps.delay(2e4).then((async () => {
-           await this.reportRtt(Dw, "direct", "direct_failed"), await this.reportRtt((0, Fw.h)(Dw), "cf", "cf_failed")
+     }
+     const jO = new class {
+       constructor() {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new xO.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, EO.k.subscribe("appManagerUpdated|soundVolume", (OO => {
+           const DO = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const MO of DO) MO.setGlobalVolume(OO)
```

#### 36. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L757` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L479) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L757)

```diff
-       async afterAliasJoinFailed(ww, Pw, Uw) {
+       play(OO, DO) {
```

#### 37. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L759-L766` → after: `L481-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L481-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L481-L523) · [Before (L759-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L759-L766)

```diff
-         let {
-           gameServerUnreachable: Dw,
-           joinFailure: uw
-         } = Pw;
-         return void 0 === uw ? null : "refused" === uw.at ? (this.deps.Wt("game_server_route", "cf_join_refused", uw.code), null) : (this.deps.Wt("game_server_route", `cf_join_failed:${uw.at}`, uw.code), null !== Uw && this.deps.Wt("game_server_route", "cf_failed_since_route", Uw … [truncated]
-           route: "direct",
-           until: this.deps.now() + 36e5
-         }), null))
+         let HO, IO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (MO = (0, gO.f)()) || void 0 === MO ? void 0 : MO.wW,
+           uO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zO.e,
+           kO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : zO.h,
+           QO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var EO;
+         (0, gO.f)() ? HO = !!Array.isArray(IO) || (0, aO.e)(IO) !== (null === (EO = (0, gO.f)()) || void 0 === EO ? void 0 : EO.wW): HO = !1;
+         const PO = (0, TO.o)(OO),
+           XO = this.loadSound(HO ? this.spatialSounds : this.stereoSounds, OO);
+         if (!HO) {
+           const OO = XO.play(QO);
+           return OO.setRelativeVolume(DO), OO
+         }
+         const pO = (0, gO.f)(),
+           wO = Array.isArray(IO) ? IO : pO.pU.gC(IO),
+           CO = pO.pU.gC(pO.wW);
+         if (!wO || LO().sqrDist(wO, CO) > uO * uO) return AO;
+ ... (27 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L768-L769` → after: `L525-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L525-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L525-L528) · [Before (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L768-L769)

```diff
-       checksJoinsTo(ww) {
-         return (0, Fw.n)(ww) && "direct" !== this.heldRoute()
+       preload(OO) {
+         const DO = (0, TO.u)(OO) ? [OO] : (0, TO.B)(OO);
+         if (0 === DO.length) throw new Error(`Invalid sound name ${OO} (no sound has it or starts with it)`);
+         for (const MO of DO) this.loadSound(this.stereoSounds, MO)
```

#### 39. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L771-L779` → after: `L530-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L530-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L530-L546) · [Before (L771-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L771-L779)

```diff
-       settle(ww) {
-         let {
-           outcome: Pw,
-           cfMs: Uw
-         } = ww;
-         return this.deps.Wt("game_server_route", Pw, Uw), "blocked" === Pw && (this.store({
-           route: "cloudflare",
-           until: this.deps.now() + 1728e5
-         }), !0)
+       preloadAtIdle(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wO.b;
+         const MO = OO.filter((OO => !this.idlePreloads.has(OO)));
+         for (const SO of MO) this.idlePreloads.add(SO);
+         const TO = this.idlePreloadGeneration;
+         (0, pO.e)(MO, {
+           ...DO,
+           WO: () => TO !== this.idlePreloadGeneration,
+           fetchFile: OO => {
+             this.idlePreloads.delete(OO);
+             try {
+               return this.preload(OO), Promise.resolve()
+             } catch (DO) {
+               return Promise.reject(DO)
+             }
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L781-L799` → after: `L548-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L548-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L548-L554) · [Before (L781-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L781-L799)

```diff
-       async check(ww) {
-         const Pw = this.probeHost((0, Fw.h)(ww));
-         if ("none" !== (await this.probeHost(ww)).answer) return {
-           outcome: "direct_reachable",
-           cfMs: 0
-         };
-         const {
-           answer: Uw,
-           ms: Dw
-         } = await Pw;
-         return "ours" !== Uw && "ipv6Refused" !== Uw ? {
-           outcome: "cf_unreachable",
-           cfMs: 0
-         } : "none" !== (await this.probeHost(ww)).answer ? {
-           outcome: "direct_reachable",
-           cfMs: Dw
- ... (3 more removed lines; see GitHub link above)
+       loadSound(OO, DO) {
+         const MO = OO[DO];
+         if (MO) return MO;
+         const SO = this.makeSound(OO, DO);
+         for (const IO of null !== (HO = (0, TO.v)(DO)) && void 0 !== HO ? HO : []) {
+           var HO;
+           OO[IO] || this.makeSound(OO, IO)
```

#### 41. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L802-L820` → after: `L558-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L558-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L558-L561) · [Before (L802-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L802-L820)

```diff
-       async reportRtt(ww, Pw, Uw) {
-         const Fw = "ours" === (await this.probeHost(ww)).answer ? await this.probeHost(ww) : null;
-         "ours" === (null === Fw || void 0 === Fw ? void 0 : Fw.answer) ? this.deps.Wt("game_server_rtt", Pw, Fw.ms): this.deps.Wt("game_server_rtt", Uw, 0)
-       }
-       probeHost(ww) {
-         return this.deps.probe(`https://${ww}/version`, 8e3)
-       }
-       stored() {
-         return function(ww) {
-           if ("object" !== typeof ww || null === ww) return null;
-           const {
-             route: Pw,
-             until: Uw
-           } = ww;
-           return "cloudflare" !== Pw && "direct" !== Pw || "number" !== typeof Uw ? null : {
-             route: Pw,
- ... (3 more removed lines; see GitHub link above)
+       makeSound(OO, DO) {
+         (0, wO.e)(DO);
+         const MO = new RO(DO, PO.e.get("soundVolume"));
+         return OO[DO] = MO, MO
```

#### 42. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L822-L824` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L563-L564) · [Before (L822-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L822-L824)

```diff
-       heldRoute() {
-         const ww = this.stored();
-         return null !== ww && ww.until > this.deps.now() ? ww.route : null
+       freeSoundsAfterGame() {
+         (0, CO.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 43. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L826-L827` → after: `L566-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L566-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L566-L568) · [Before (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L826-L827)

```diff
-       store(ww) {
-         this.deps.storage.setItem(tw, ww)
+       freeSounds() {
+         for (const OO of [this.stereoSounds, this.spatialSounds])
+           for (const [DO, MO] of Object.entries(OO)) !XO.c.has((0, TO.o)(DO)) && MO.loaded() && (MO.unloadOnceIdle(), delete OO[DO])
```

#### 44. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L829-L856` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L570) · [Before (L829-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L829-L856)

```diff
-     }({
-       storage: Dw.h,
-       probe: async function(ww, Pw) {
-         const Uw = performance.now(),
-           Fw = await (0, jw.n)(ww, {
-             cache: "no-store"
-           }, Pw, (async ww => {
-             const Pw = Math.round(performance.now() - Uw);
-             return {
-               answer: await ew(ww),
-               ms: Pw
-             }
-           }));
-         return null !== Fw && void 0 !== Fw ? Fw : {
-           answer: "none",
-           ms: 0
- ... (12 more removed lines; see GitHub link above)
+     }
```

#### 45. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L858` → after: `L572-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L572-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L572-L576) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L858)

```diff
-   41747: (ww, Pw, Uw) => {
+   42206: (OO, DO, MO) => {
+     function TO(OO, DO) {
+       var MO, TO, SO, HO, IO, uO, kO, aO;
+       return OO.name === DO.name && ((null === (MO = OO.attributes) || void 0 === MO || null === (TO = MO.customAttributes) || void 0 === TO ? void 0 : TO.stackKey) === (null === (SO = DO.attributes) || void 0 === SO || null === (HO = SO.customAttributes) || void 0 === HO ? void  … [truncated]
+     }
```

#### 46. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L860-L879` → after: `L578-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L578-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L578-L583) · [Before (L860-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L860-L879)

```diff
-       d: () => ew,
-       g: () => Kw,
-       k: () => Qw,
-       n: () => tw
-     });
-     var Fw = Uw(472),
-       Dw = Uw(1153),
-       uw = Uw(1240),
-       jw = Uw(36);
-     const pw = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       ow = "playSessionGameNameWithVariation",
-       Lw = "wasMatchmakePlayer";
- ... (4 more removed lines; see GitHub link above)
+       b: () => TO
+     })
+   },
+   42369: (OO, DO, MO) => {
+     function TO(OO) {
+       return OO.includes("Leaf Bed")
```

#### 47. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L882-L883` → after: `L586-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L586-L587) · [Before (L882-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L882-L883)

```diff
-     function tw() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw.k).setItem(Lw, !0)
+     function SO(OO) {
+       return / Bed(?: Head)?(?:\||$)/.test(OO) && !TO(OO)
```

#### 48. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L886-L888` → after: `L590-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L590-L591) · [Before (L886-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L886-L888)

```diff
-     function ew() {
-       let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw.k;
-       return (0, uw.c)(ww, pw)
+     function HO(OO) {
+       return OO.includes(" Strongbed")
```

#### 49. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L892-L911` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L595) · [Before (L892-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L892-L911)

```diff
-       let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jw.k;
-       const Uw = (0, uw.c)(Pw, pw),
-         Kw = function(ww) {
-           const Pw = ww.getItem(ow);
-           return "string" !== typeof Pw ? null : Pw
-         }(Pw),
-         tw = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw.k).getItem(Lw)
-         }(Pw);
-       let ew;
-       return ew = null !== Uw && null !== Kw && (0, uw.d)(Pw, pw) && function(ww, Pw, Uw) {
-           const Dw = (0, Fw.Wb)(ww),
-             uw = (0, Fw.Wb)(Pw),
-             jw = (0, Fw.Tb)(ww),
-             pw = (0, Fw.Tb)(Pw);
-           return !(Dw !== uw || !Uw) || Dw === uw && jw === pw
- ... (4 more removed lines; see GitHub link above)
+       return TO(OO) || SO(OO) || HO(OO)
```

#### 50. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L917-L999` → after: `L600-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L600-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L600-L602) · [Before (L917-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L917-L999)

```diff
-       e: () => Hw
-     });
-     var Fw = Uw(810),
-       Dw = Uw(166),
-       uw = Uw(1060),
-       jw = Uw(802),
-       pw = Uw(3994),
-       ow = Uw(472),
-       Lw = Uw(812),
-       Kw = Uw(2464),
-       tw = Uw(1651),
-       ew = Uw(6957),
-       Qw = Uw(127),
-       hw = Uw(868),
-       Ew = Uw(2360),
-       Zw = Uw(833),
- ... (67 more removed lines; see GitHub link above)
+       e: () => HO,
+       i: () => SO
+     })
```

#### 51. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1001` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L604) · [Before (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L1001)

```diff
-   41769: (ww, Pw, Uw) => {
+   42365: (OO, DO, MO) => {
```

#### 52. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1005` → after: `L608-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L608-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L608-L610) · [Before (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L1005)

```diff
-     var Fw = Uw(1647);
+     var TO = MO(42369),
+       SO = MO(9579);
+     let HO = null;
```

#### 53. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1007-L1020` → after: `L612-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L612-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L612-L643) · [Before (L1007-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L1007-L1020)

```diff
-     function Dw(ww) {
-       const Pw = Math.round(performance.now());
-       if ("finish" === ww.step) {
-         const {
-           tookMs: Uw,
-           ...Dw
-         } = ww;
-         (0, Fw.logClientMeasurement)("wasm_load_ahead", {
-           ms: Pw,
-           took: Math.round(Uw)
-         }, Dw)
-       } else(0, Fw.logClientMeasurement)("wasm_load_ahead", {
-         ms: Pw
-       }, ww)
+     function IO() {
+       if (null !== HO) return HO;
+       const OO = [],
+         DO = [],
+         MO = [],
+         IO = [];
+       for (const HO of Object.keys(SO.m))(0, TO.d)(HO) ? OO.push(HO) : (0, TO.i)(HO) && DO.push(HO), (0, TO.e)(HO) && MO.push(HO), (HO.includes(" Bed Head") || HO.includes(" Strongbed Head")) && IO.push(HO);
+       return HO = {
+         leafBeds: OO,
+         woolBeds: DO,
+         strongBeds: MO,
+         beds: [...OO, ...DO, ...MO],
+         bedHeads: IO
+       }, HO
+     }
+     const uO = {
+ ... (16 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1025` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L648) · [Before (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L1025)

```diff
-       d: () => ow,
+       e: () => IO,
```

#### 55. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1029` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L653-L654) · [Before (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L1029)

```diff
-       n: () => pw
+       q: () => TO,
+       s: () => uO
```

#### 56. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1031-L1059` → after: `L656-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L656-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/169.js#L656-L677) · [Before (L1031-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/169.js#L1031-L1059)

```diff
-     const Fw = "cf-";
- 
-     function Dw(ww) {
-       return `${Fw}${ww}`
-     }
- 
-     function uw(ww) {
-       return ww.slice(Fw.length)
-     }
- 
-     function jw(ww) {
-       return ww.startsWith(Dw("game-server-"))
-     }
- 
-     function pw(ww) {
-       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(ww)
- ... (13 more removed lines; see GitHub link above)
+     let TO = function(OO) {
+         return OO[OO.DEFAULT = 0] = "DEFAULT", OO[OO.BOAT = 1] = "BOAT", OO[OO.GLIDER = 2] = "GLIDER", OO[OO.BALLOON = 3] = "BALLOON", OO[OO.SLEEPING = 4] = "SLEEPING", OO[OO.RIDING_MOB = 5] = "RIDING_MOB", OO[OO.CAR = 6] = "CAR", OO[OO.HOVERCRAFT = 7] = "HOVERCRAFT", OO
+       }({}),
+       SO = function(OO) {
+         return OO[OO.WOOD = 0] = "WOOD", OO[OO.OBSIDIAN = 1] = "OBSIDIAN", OO[OO.SPEED = 2] = "SPEED", OO
+       }({}),
+       HO = function(OO) {
+         return OO[OO.WOOD = 0] = "WOOD", OO[OO.IRON = 1] = "IRON", OO[OO.GOLD = 2] = "GOLD", OO[OO.DIAMOND = 3] = "DIAMOND", OO
+       }({}),
+       IO = function(OO) {
+         return OO[OO.YELLOW = 0] = "YELLOW", OO[OO.WHITE = 1] = "WHITE", OO[OO.RED = 2] = "RED", OO[OO.PURPLE = 3] = "PURPLE", OO[OO.PINK = 4] = "PINK", OO[OO.ORANGE = 5] = "ORANGE", OO[OO.MAGENTA = 6] = "MAGENTA", OO[OO.LIME = 7] = "LIME", OO[OO.LIGHT_GRAY = 8] = "LIGHT_GRAY", O … [truncated]
+       }({}),
+       uO = function(OO) {
+         return OO[OO.ROTATION_1 = 0] = "ROTATION_1", OO[OO.ROTATION_2 = 1] = "ROTATION_2", OO[OO.ROTATION_3 = 2] = "ROTATION_3", OO[OO.ROTATION_4 = 3] = "ROTATION_4", OO
+       }({}),
+       kO = function(OO) {
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/170.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/170.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251)

#### 1. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L4)

```diff
-   9423: (ww, Pw, Uw) => {
+   42363: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L7-L8` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L7) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L7-L8)

```diff
-       g: () => Dw,
-       k: () => uw
+       g: () => CO
```

#### 3. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L10-L13` → after: `L9-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L9-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L9-L39) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L10-L13)

```diff
-     var Fw = Uw(1161);
-     class Dw extends Error {
-       constructor(ww) {
-         super("The game server didn't answer in time"), this.leg = ww, this.name = "SeatRequestTimedOut"
+     var TO = MO(3944),
+       SO = MO(1926),
+       HO = MO(63),
+       IO = MO(9426),
+       uO = MO(3913),
+       kO = MO(1609),
+       aO = MO(2601),
+       QO = MO(2558),
+       LO = MO(1940),
+       gO = MO(1489),
+       zO = MO(42365),
+       EO = MO(1348),
+       PO = MO.n(EO),
+       xO = MO(1770),
+       XO = MO(1844),
+       pO = MO(1579),
+ ... (15 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L16` → after: `L141-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L141-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L141-L173) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L16)

```diff
-     const uw = new class {
+     const KO = (0, HO.memo)((function(OO) {
+       let {
+         children: DO,
+         restedEffect: MO,
+         ha: TO,
+         setChosenRestedEffect: SO
+       } = OO;
+       return MO === TO ? (0, wO.jsx)(LO.m, {
+         onClick: OO => {
+           OO.stopPropagation()
+         },
+         children: DO
+       }) : (0, wO.jsx)(LO.i, {
+         onClick: OO => {
+           SO(MO), OO.stopPropagation()
+         },
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L18` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L175) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L18)

```diff
-         this.count = 0, this.answers = 0, this.waiting = new Set
+         this.fullTiltSinceMs = null
```

#### 6. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L20-L21` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L177-L183) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L20-L21)

```diff
-       get answered() {
-         return this.answers
+       update(OO, DO, MO) {
+         const TO = (0, QO.k)(OO, DO.lookDeadzone);
+         if (Math.hypot(TO.x, TO.y) < .9 || Math.abs(TO.x) < Math.abs(TO.y)) return this.fullTiltSinceMs = null, 1;
+         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = MO);
+         const SO = (HO = DO.lookSensitivityX, Math.min(1, 100 / HO));
+         var HO;
+         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (MO - this.fullTiltSinceMs - 250 * SO) / (200 * SO)))
```

#### 7. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L23-L24` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L185-L186) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L23-L24)

```diff
-       answer() {
-         this.answers++
+       reset() {
+         this.fullTiltSinceMs = null
```

#### 8. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L26-L28` → after: `L188-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L188-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L188-L293) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L26-L28)

```diff
-       add() {
-         this.count++;
-         for (const ww of this.waiting) ww()
+     }
+     const gO = (OO, DO, MO, TO, SO) => {
+         let HO = 1;
+         return "boost" === MO.lookCurve ? HO = OO.update(DO, MO, SO) : OO.reset(),
+           function(OO, DO) {
+             let {
+               yawBoost: MO = 1,
+               aiming: TO = !1
+             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+             const SO = (0, QO.g)((0, QO.k)(OO, DO.lookDeadzone), DO.lookCurve),
+               HO = 220 * Math.PI / 180,
+               IO = TO ? DO.aimLookSensitivity / 100 : 1,
+               uO = DO.lookSensitivityX / 100 * IO,
+               kO = DO.lookSensitivityY / 100 * IO;
+             return {
+               yawRadPerSec: SO.x * HO * uO * MO * (DO.invertLookX ? -1 : 1),
+ ... (90 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L30-L31` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L295-L296) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L30-L31)

```diff
-       remove() {
-         this.count--
+       update(OO, DO) {
+         return OO ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= DO, DO - this.lostAtMs >= 250)
```

#### 10. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L33-L41` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L298-L299) · [Before (L33-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L33-L41)

```diff
-       whenSlow(ww) {
-         return this.count > 0 || ww.aborted ? Promise.resolve(!ww.aborted) : new Promise((Pw => {
-           const Uw = () => {
-             this.waiting.delete(Uw), Pw(!ww.aborted)
-           };
-           this.waiting.add(Uw), ww.addEventListener("abort", Uw, {
-             once: !0
-           })
-         }))
+       reset() {
+         this.lostAtMs = null
```

#### 11. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L43` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L301) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L43)

```diff
-     };
+     }
```

#### 12. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L45-L48` → after: `L303-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L303-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L303-L308) · [Before (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L45-L48)

```diff
-       constructor(ww) {
-         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new Fw.e(45e3, ww), this.slow = new Fw.e(8e3, (() => {
-           this.countedSlow = !0, uw.add()
-         }))
+       constructor(OO, DO) {
+         this.press = OO, this.release = DO, this.downAtMs = null, this.token = null, this.latched = !1
+       }
+       update(OO, DO, MO, TO) {
+         if (OO && null === this.downAtMs) return this.downAtMs = MO, this.latched = TO, void(this.token = this.press(TO));
+         null !== this.downAtMs && (this.latched ? OO && this.end() : !DO && MO - this.downAtMs >= 40 && this.end())
```

#### 13. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L50-L51` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L310-L311) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L50-L51)

```diff
-       restart() {
-         uw.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+       isLatched() {
+         return null !== this.downAtMs && this.latched
```

#### 14. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L53-L54` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L313-L314) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L53-L54)

```diff
-       stop() {
-         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+       unlatch() {
+         this.latched = !1
```

#### 15. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L56-L57` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L316-L317) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L56-L57)

```diff
-       answered() {
-         this.stop(), uw.answer()
+       cancel() {
+         null !== this.downAtMs && this.end()
```

#### 16. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L59-L60` → after: `L319-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L319-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L319-L321) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L59-L60)

```diff
-       socketOpened() {
-         this.slow.stop(), this.uncountSlow(), uw.answer()
+       end() {
+         const OO = this.token;
+         this.downAtMs = null, this.token = null, this.latched = !1, this.release(OO)
```

#### 17. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L62-L63` → after: `L323-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L323-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L323-L435) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L62-L63)

```diff
-       uncountSlow() {
-         this.countedSlow && (this.countedSlow = !1, uw.remove())
+     }
+     const tO = {
+         kind: "specialAction",
+         action: "SpecialAction2"
+       },
+       oO = OO => {
+         let DO = null;
+         const MO = new BO.d,
+           TO = () => {
+             DO && (((OO, DO, MO) => {
+               switch (MO.kind) {
+                 case "reload":
+                   return void DO.specialActionUp("SpecialAction1");
+                 case "specialAction":
+                   return void DO.specialActionUp(MO.action);
+                 case "customButton":
+ ... (97 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L67` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L915) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L67)

```diff
-   41112: (ww, Pw, Uw) => {
+   43856: (OO, DO, MO) => {
```

#### 19. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L71` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L919) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L71)

```diff
-       g: () => uw
+       i: () => SO
```

#### 20. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L73-L74` → after: `L921-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L921-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L921-L925) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L73-L74)

```diff
-     const Fw = 1024,
-       Dw = 1024 * Fw;
+     let TO = null;
+ 
+     function SO(OO) {
+       TO = OO
+     }
```

#### 21. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L77` → after: `L928-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L928-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L928-L933) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L77)

```diff
-       return (ww / Dw).toFixed(1)
+       TO === OO && (TO = null)
+     }
+ 
+     function IO() {
+       var OO;
+       null === (OO = TO) || void 0 === OO || OO()
```

#### 22. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L80` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L936) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L80)

```diff
-   41367: (ww, Pw, Uw) => {
+   43789: (OO, DO, MO) => {
```

#### 23. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L82-L84` → after: `L938-L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L938-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L938-L953) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L82-L84)

```diff
-       b: () => uw,
-       c: () => ow,
-       e: () => pw,
+       B: () => NO,
+       C: () => jO,
+       F: () => AO,
+       J: () => UO,
+       K: () => yO,
+       N: () => CO,
+       O: () => ZO,
+       R: () => xO,
+       V: () => RO,
+       Z: () => YO,
+       _: () => EO,
+       ab: () => dO,
+       bb: () => pO,
+       cb: () => XO,
+       d: () => SO,
+       eb: () => wO,
```

#### 24. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L87` → after: `L957-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L957-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L957-L962) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L87)

```diff
-       i: () => Kw
+       h: () => iO,
+       l: () => zO,
+       n: () => PO,
+       r: () => eO,
+       v: () => lO,
+       x: () => sO
```

#### 25. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L89-L99` → after: `L964-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L964-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L964-L995) · [Before (L89-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L89-L99)

```diff
-     var Fw = Uw(958);
-     const Dw = 32 * Uw(41112).f,
-       uw = 6144,
-       jw = 4608,
-       pw = 512,
-       ow = function() {
-         const ww = ew(Fw.h.maxChunkHorizAddDistance + 1, Fw.h.maxChunkVertAddDistance + 1);
-         let Pw = ww;
-         for (; tw(Pw) < ww;) Pw++;
-         return Pw
-       }();
+     var TO = MO(3881);
+     const SO = {
+       Chat: 49,
+       UiRequestResponded: 91,
+       CodeCollab: 89,
+       SetCustomLobbyBlock: 60,
+       UpdateBook: 56,
+       UpdateBoard: 33,
+       UpdateMyCosmetic: 45,
+       PlayEmote: 90,
+       ReqDiscordReportKey: 9,
+       UserReport: 11,
+       LobbyReport: 12,
+       CustomGameReport: 13,
+       IgnoreUser: 34,
+       ShopMenuChanged: 26,
+ ... (16 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L101-L102` → after: `L997-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L997-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L997-L998) · [Before (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L101-L102)

```diff
-     function Lw(ww) {
-       return Math.floor(Dw * ww / uw)
+     function HO(OO, DO) {
+       return !ArrayBuffer.isView(OO) || OO instanceof DataView ? Array.isArray(OO) ? OO.map((OO => DO(OO))) : OO : Array.from(OO, (OO => DO(OO)))
```

#### 27. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L106-L113` → after: `L1002-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1002-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L1002-L1005) · [Before (L106-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L106-L113)

```diff
-       const Pw = tw(ww);
-       let Uw = Fw.h.maxChunkHorizAddDistance,
-         Dw = Fw.h.maxChunkVertAddDistance;
-       if (ew(Uw + 1, Dw + 1) <= Pw) return null;
-       for (; ew(Uw + 1, Dw + 1) > Pw && (Uw > 0 || Dw > 0);) Uw > Dw ? Uw-- : Dw--;
-       return {
-         horizontal: Uw,
-         vertical: Dw
+       if ("string" !== typeof OO) return OO;
+       for (let DO = 0; DO < OO.length; DO++) {
+         const MO = OO.charCodeAt(DO);
+         if (MO >= 55296 && MO <= 57343) return kO.decode(uO.encode(OO))
```

#### 28. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L118` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L1018) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L118)

```diff
-       return ww - Math.floor(ww / 6)
+       return null === OO || "object" !== typeof OO ? OO : [IO(OO.policy), IO(OO.Ku)]
```

#### 29. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L121-L127` → after: `L1021-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1021-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L1021-L1087) · [Before (L121-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L121-L127)

```diff
-     function ew(ww, Pw) {
-       const Uw = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && Pw >= 2 && ww >= 2.5,
-         Fw = Math.max(ww, Pw);
-       let Dw = 0;
-       for (let uw = -Fw; uw <= Fw; uw++)
-         for (let jw = -Fw; jw <= Fw; jw++)
-           for (let pw = -Fw; pw <= Fw; pw++) Qw(ww, Pw, uw, Uw && 1 === Math.abs(jw) ? 0 : jw, pw) && Dw++;
+     function gO(OO) {
+       return null === OO || "object" !== typeof OO ? OO : [HO(OO.WM, aO), HO(OO.AI, aO)]
+     }
+ 
+     function zO(OO) {
+       return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.xu), IO(DO.Xu)];
+       var DO
+     }
+ 
+     function EO(OO) {
+       return null === (DO = OO) || "object" !== typeof DO ? DO : [DO.id, DO.accepted];
+       var DO
+     }
+ 
+     function PO(OO) {
+       return null === (DO = OO) || "object" !== typeof DO ? DO : [DO.sT, IO(DO.AT), DO.RT, IO(DO.yT), DO.fT, DO.NT, DO.sQ, IO(DO.AQ), IO(DO.RQ)];
+ ... (51 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L131-L133` → after: `L1091-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1091-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L1091-L1093) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L131-L133)

```diff
-     function Qw(ww, Pw, Uw, Fw, Dw) {
-       const uw = Uw * Uw + Dw * Dw;
-       return ww === Pw ? uw + Fw * Fw <= ww * ww : ww > Pw ? Math.abs(Fw) <= Pw && uw + Fw * Fw <= ww * ww : uw <= ww * ww && uw + Fw * Fw <= Pw * Pw
+     function jO(OO) {
+       return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.YI), IO(DO.WI)];
+       var DO
```

#### 31. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L155` → after: `L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L1097) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L155)

```diff
-       return "footprint" !== ww && "gcPressure" !== ww
+       return IO(OO)
```

#### 32. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L159` → after: `L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L1101) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L159)

```diff
-       return ew(ww) ? "wasm memory was refused" : "gcPressure" === ww ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+       return gO(OO)
```

#### 33. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L168-L169` → after: `L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L1105) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L168-L169)

```diff
-       const Pw = gw + (0, Dw.g)(ww) + ww * Ww;
-       return Math.ceil((2 * Zw + Pw) / uw) * uw
+       return gO(OO)
```

#### 34. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L182` → after: `L1109-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1109-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L1109-L1110) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L182)

```diff
-       return ww >= Dw.b ? sw : aw
+       return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.ha)];
+       var DO
```

#### 35. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L186-L187` → after: `L1113-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1113-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L1113-L1117) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L186-L187)

```diff
-     function dw(ww, Pw, Uw) {
-       return ww + Pw + lw > Uw
+     function WO(OO) {
+       return (QO ??= (0, TO.g)().map((OO => OO.name)), QO).map((DO => {
+         return "string" === typeof(MO = OO[DO]) ? IO(MO) : HO(MO, aO);
+         var MO
+       }))
```

#### 36. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L189-L411` → after: `L1119-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1119-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L1119-L1126) · [Before (L189-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L189-L411)

```diff
-     const Hw = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? ww => {
-         requestIdleCallback(ww)
-       } : null
-     };
-     class qw {
-       constructor(ww, Pw, Uw) {
-         let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hw;
-         this.memory = ww, this.readPeakStoredChunks = Pw, this.onError = Uw, this.clock = Fw, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
-           reserves: 0,
-           allocations: 0
-         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
-       }
-       setShed(ww, Pw, Uw) {
-         this.shedding = {
- ... (207 more removed lines; see GitHub link above)
+ 
+     function fO(OO) {
+       return IO(OO)
+     }
+ 
+     function NO(OO) {
+       return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.gQ), IO(DO.zQ)];
+       var DO
```

#### 37. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L415-L416` → after: `L1130-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1130-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/170.js#L1130-L1131) · [Before (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/170.js#L415-L416)

```diff
-       const Pw = (ww, Pw) => `${ww}/${(0,Fw.g)(Pw)}`;
-       return `memory ${(0,Fw.g)(ww.memoryBytes)} live ${(0,Fw.g)(ww.liveBytes)} peak ${(0,Fw.g)(ww.peakLiveBytes)} unused ${(0,Fw.g)(ww.unusedBytes)} ceiling ${(0,Fw.g)(ww.ceilingBytes)} MiB; grows upFront ${Pw(ww.grows.upFront,ww.grownBytes.upFront)} ahead ${Pw(ww.grows.ahead,ww … [truncated]
+       return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.rI), DO.accepted, DO.cI];
+       var DO
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/171.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/171.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d)

#### 1. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L4-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L4-L104) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L4)

```diff
-   42643: (ww, Pw, Uw) => {
+   10192: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO,
+       h: () => uO
+     });
+     var TO = MO(96);
+     const SO = "AW-16469618203",
+       HO = !(0, TO.isMobileApp)();
+ 
+     function IO() {
+       HO && window.gtag("config", SO)
+     }
+ 
+     function uO() {
+       HO && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${SO}/ipUBCJKWoJUZEJvcqa09`
+ ... (85 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L6` → after: `L106-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L106-L111) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L6)

```diff
-       getShaderKitDownloads: () => Kw
+       loadCharacterCustomisationUI: () => ND,
+       loadCharacterPreview: () => lD,
+       loadGameAheadOfCode: () => fD,
+       matchmakeAndPlay: () => rD,
+       matchmakeForAhead: () => ID,
+       setUpGame: () => dD
```

#### 3. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L8-L9` → after: `L113-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L113-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L113-L180) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L8-L9)

```diff
-     var Fw = Uw(9435);
-     const Dw = "low high ultra".split(" ");
+     var TO = MO(1538),
+       SO = MO(662),
+       HO = MO(13),
+       IO = MO(7233),
+       uO = MO(41787),
+       kO = MO(957),
+       aO = MO(2143),
+       QO = MO(5667),
+       LO = MO(5684),
+       gO = MO(5637),
+       zO = MO(5691),
+       EO = MO(5711);
+     var PO = MO(96),
+       xO = MO(27),
+       XO = MO(5689);
+     const pO = "shaderPackListingCheckedAt",
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L12-L13` → after: `L183-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L183-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L183-L343) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L12-L13)

```diff
-       var Uw, Fw;
-       const Dw = null !== (Uw = null === (Fw = /^\/\/ ?(.*)$/m.exec(Pw)) || void 0 === Fw ? void 0 : Fw[1]) && void 0 !== Uw ? Uw : "";
+       if (!OO.isError() || DO.direct || DO.review) return null;
+       const {
+         code: MO,
+         debugResult: TO
+       } = OO.asError(), {
+         WO: HO,
+         gameRefused: IO,
+         rematch: uO,
+         gameServerUnreachable: kO,
+         joinFailure: aO,
+         error: QO
+       } = TO;
+       return !0 === HO || !0 === IO || !0 === uO ? null : MO === SO.l.REQUEST_TO_MATCHMAKING ? (0, vO.f)(QO) && !DO.updateRejoin && !0 !== TO.serverWaitEnded ? "matchmake" : null : MO !== SO.l.CONNECT_TO_GAME_SERVER || void 0 === aO ? null : "refused" === aO.at ? aO.code === mO.d … [truncated]
+     }
+     const nO = {
+       readFlag: () => (0, oO.l)(FO.b, {
+ ... (145 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L15-L20` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L345-L346) · [Before (L15-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L15-L20)

```diff
-         name: ww,
-         fileName: ww,
-         detail: /^[^.]*\.?/.exec(Dw)[0],
-         blob: () => new Blob([Pw], {
-           type: "text/plain"
-         })
+         joinStarted: IO.c,
+         language: XD.d.get().getCurrentLanguageCode()
```

#### 6. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L25-L26` → after: `L363-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L363-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L363-L366) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L25-L26)

```diff
-       const Pw = Dw.indexOf(ww.fileName.replace(/^preset_|\.zip$/g, ""));
-       return -1 === Pw ? Dw.length : Pw
+       KD || (0, wD.e)({
+         step: "skip",
+         reason: OO
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L30` → after: `L393-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L393-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L393-L397) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L30)

```diff
-       return ww.name.localeCompare(Pw.name)
+       (WD ??= (0, oO.l)(FO.v).then((OO => !0 === OO), (() => !1)), WD).then((async MO => {
+         if (!MO || !DO()) return;
+         const TO = await (0, ZD.loadWasmPlay)();
+         DO() && TO.loadGameAheadOfCode(OO, DO)
+       })).catch((() => {}))
```

#### 8. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L33-L41` → after: `L400-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L400-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L400-L421) · [Before (L33-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L33-L41)

```diff
-     function ow(ww) {
-       const Pw = new Map,
-         Uw = [];
-       for (const [Fw, jw] of ww) {
-         var Dw;
-         const ww = Fw.indexOf("/");
-         if (-1 === ww) {
-           Fw.endsWith(".wgsl") && Uw.push(uw(Fw, jw));
-           continue
+     function ND() {
+       return Promise.all([MO.e(270), MO.e(307)]).then((() => MO(55430)))
+     }
+ 
+     function lD() {
+       return MO.e(270).then((() => MO(55434)))
+     }
+     async function dD() {
+       return await async function() {
+         if ((0, xD.h)()) {
+           if ((0, uO.h)()) try {
+             await (0, xD.v)("wasm loads ahead");
+             const OO = await (0, ZD.importClientLoad)();
+             KD = !0, await Promise.race([OO.startLoadAheadOfJoin(UD()), sD()]), await (0, xD.v)("wasm previews");
+             const {
+               pagePreviews: DO
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L43-L65` → after: `L423-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L423-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L423-L542) · [Before (L43-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L43-L65)

```diff
-         const pw = Fw.slice(0, ww),
-           ow = null !== (Dw = Pw.get(pw)) && void 0 !== Dw ? Dw : new Map;
-         ow.set(Fw.slice(ww + 1), jw), Pw.set(pw, ow)
-       }
-       const ow = [...Pw].map((ww => {
-           let [Pw, Uw] = ww;
-           return function(ww, Pw) {
-             var Uw;
-             const Dw = Pw.get("pack.json");
-             return {
-               name: Dw && null !== (Uw = JSON.parse(Dw).name) && void 0 !== Uw ? Uw : ww,
-               fileName: `${ww}.zip`,
-               detail: [...Pw.keys()].join(", "),
-               blob: () => {
-                 const Uw = (0, Fw.e)([...Pw].map((Pw => {
-                   let [Uw, Fw] = Pw;
- ... (7 more removed lines; see GitHub link above)
+       }(), (0, ZD.loadWasmPreviews)()
+     }
+     PD || (PD = !0, document.addEventListener("keydown", (OO => {
+       ! function(OO, DO) {
+         var MO, TO, SO;
+         if (!HO.e.get("isKeydownEnabled") || OO.repeat || (0, LD.b)(OO)) return;
+         if ("Escape" !== OO.key && (0, LD.d)(OO.target)) return;
+         const IO = OO.code;
+         "Escape" === OO.key ? (0, gD.j)(OO) : null !== (MO = zD.w.OpenSettings) && void 0 !== MO && MO.includes(IO) ? (0, gD.P)(OO) : null !== (TO = zD.w.OpenCharacterCustomization) && void 0 !== TO && TO.includes(IO) ? (0, QD.e)() || (0, gD.R)(OO, aD.s.CUSTOMISATION, DO()) : nul … [truncated]
+           showDebugOverlay: !HO.e.get("showDebugOverlay")
+         })
+       }(OO, ED)
+     }))), (0, uO.h)() ? (0, CD.d)((() => {
+       (0, aO.f)(jD)
+     })) : RD("save_data");
+     const qD = HO.e.get("router");
+ ... (104 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L69-L76` → after: `L577-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L577-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L577-L633) · [Before (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L69-L76)

```diff
-           }(Pw, Uw)
-         })),
-         Lw = ww => /^preset_/.test(ww.fileName),
-         Kw = ww => Number(/^default\.zip$/.test(ww.fileName));
-       return {
-         packs: ow.filter((ww => !Lw(ww))).sort(((ww, Pw) => Kw(Pw) - Kw(ww) || pw(ww, Pw))),
-         presets: ow.filter(Lw).sort(((ww, Pw) => jw(ww) - jw(Pw) || pw(ww, Pw))),
-         apiFiles: Uw
+           }(zO.endpoint, wO, kO);
+           let fO = null !== sO && void 0 !== sO ? sO : eO.blockedAt,
+             NO = eO.result;
+           const lO = () => null === fO ? null : performance.now() - fO,
+             JO = NO.isError() && !0 === NO.asError().debugResult.rematch,
+             mO = JO && !QO;
+           let FO = null;
+           if (!NO.isError() || pO || kO.aborted || JO || null !== eO.blockedAt || eO.failureChecked || (FO = await dO.d.afterJoinFailed(zO.endpoint, NO.asError().debugResult, lO())), NO.isError() && !pO && ("reroute" === FO || !kO.aborted && (mO || null !== eO.blockedAt))) {
+             if (JO || (fO ??= performance.now(), AO.k.kL("gameServerRouteSwitched")), kO.aborted) return DD(fO), MD();
+             console.log("Matchmaking again"), LO.matchmadeAgain = !0;
+             const OO = await XO();
+             if (OO.isError()) return OO.asError().forward();
+             if (kO.aborted) return DD(fO), MD();
+             NO = await wO(kO), FO = null, !NO.isError() || kO.aborted || JO && !UO() || (FO = await dO.d.afterJoinFailed(zO.endpoint, NO.asError().debugResult, lO()))
+           }
+           if (NO.isError() && "retry" === FO && !kO.aborted && dO.d.takeAutoRetry()) {
+ ... (41 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L78-L79` → after: `L635-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L635-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L635-L662) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L78-L79)

```diff
-     }
-     const Lw = Uw(42646);
+     }((async function(OO, DO) {
+       let {
+         place: MO,
+         userContext: HO,
+         direct: IO,
+         matchedAt: uO,
+         rematch: kO
+       } = OO;
+       const aO = IO ? 1 / 0 : uO;
+       let QO;
+       try {
+         QO = await (0, ZD.loadWasmPlay)()
+       } catch (LO) {
+         return console.error("The wasm client did not load:", LO), (0, WO.o)({
+           websocketUrl: null
+         }), TO.d.errorWithCode(String(LO), SO.l.CONNECT_TO_GAME_SERVER, {
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L82` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L665) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L82)

```diff
-       return ow(new Map(Lw.keys().filter((ww => ww.startsWith("./"))).sort().map((ww => [ww.slice(2), Lw(ww)]))))
+       return (0, ZD.loadWasmPlay)().catch((() => {})), hD(...arguments)
```

#### 13. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L85` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L668) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L85)

```diff
-   9435: (ww, Pw, Uw) => {
+   9463: (OO, DO, MO) => {
```

#### 14. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L87` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L670-L671) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L87)

```diff
-       e: () => uw
+       b: () => QO,
+       d: () => zO
```

#### 15. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L89-L95` → after: `L673-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L673-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L673-L875) · [Before (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L89-L95)

```diff
-     const Fw = Array.from({
-       length: 256
-     }, ((ww, Pw) => {
-       let Uw = Pw;
-       for (let Fw = 0; Fw < 8; Fw++) Uw = 1 & Uw ? 3988292384 ^ Uw >>> 1 : Uw >>> 1;
-       return Uw >>> 0
-     }));
+     var TO = MO(9481),
+       SO = MO(27),
+       HO = MO(761),
+       IO = MO(1520),
+       uO = MO(2476),
+       kO = MO(9472),
+       aO = MO(2420);
+     const QO = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
+       LO = "gameServerRoute";
+     async function gO(OO) {
+       if (!OO.ok) {
+         const DO = await OO.text().catch((() => ""));
+         return 403 === OO.status && DO === TO.e ? "ipv6Refused" : "other"
+       }
+       const DO = await OO.json().catch((() => null));
+       return "object" === typeof DO && null !== DO && Number.isFinite(DO.version) ? "ours" : "other"
+ ... (187 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L97-L100` → after: `L877-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L877-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L877-L888) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L97-L100)

```diff
-     function Dw(ww) {
-       let Pw = 4294967295;
-       for (const Uw of ww) Pw = Fw[255 & (Pw ^ Uw)] ^ Pw >>> 8;
-       return (4294967295 ^ Pw) >>> 0
+     function QO() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i;
+       (0, HO.h)(OO, uO)
+     }
+ 
+     function LO() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i).setItem(aO, !0)
+     }
+ 
+     function gO() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i;
+       return (0, HO.c)(OO, uO)
```

#### 17. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L104-L105` → after: `L892-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L892-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L892-L951) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L104-L105)

```diff
-       let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-       const Uw = new TextEncoder,
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IO.i;
+       const MO = (0, HO.c)(DO, uO),
+         QO = function(OO) {
+           const DO = OO.getItem(kO);
+           return "string" !== typeof DO ? null : DO
+         }(DO),
+         LO = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i).getItem(aO)
+         }(DO);
+       let gO;
+       return gO = null !== MO && null !== QO && (0, HO.g)(DO, uO) && function(OO, DO, MO) {
+           const SO = (0, TO.Xb)(OO),
+             HO = (0, TO.Xb)(DO),
+             IO = (0, TO.Rb)(OO),
+             uO = (0, TO.Rb)(DO);
+           return !(SO !== HO || !MO) || SO === HO && IO === uO
+ ... (44 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L107-L108` → after: `L953-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L953-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L953-L990) · [Before (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L107-L108)

```diff
-           time: (uw = Pw).getHours() << 11 | uw.getMinutes() << 5 | Math.floor(uw.getSeconds() / 2),
-           date: Math.max(1980, uw.getFullYear()) - 1980 << 9 | uw.getMonth() + 1 << 5 | uw.getDate()
+           cookies: (0, PO.getAllCookiesForGameNameWithVariation)(DO),
+           isMobile: (0, zO.isMobile)(),
+           isUsingCustomGameTexturePack: null !== jO && RO(jO),
+           generalCookies: {
+             joinDiscord: !!pO.g.getItem("DiscordPressed"),
+             newGo: gO.b,
+             ...(0, CO.f)(OO.getMetricsCookies()),
+             trafficCode: AO,
+             compliance: zO.compliance
+           },
+           browserInfo: {
+             ua: window.navigator.userAgent,
+             name: (0, zO.getBrowserName)(),
+             version: (0, zO.getBrowserVersion)(),
+             platform: navigator.platform,
+             platformType: (0, zO.getPlatformType)(),
+ ... (22 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L110-L121` → after: `L992-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L992-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L992-L997) · [Before (L110-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L110-L121)

```diff
-       var uw;
-       const jw = [],
-         pw = [];
-       let ow = 0;
-       for (const Qw of ww) {
-         const ww = Uw.encode(Qw.name),
-           Pw = Uw.encode(Qw.text),
-           uw = Dw(Pw),
-           Lw = new DataView(new ArrayBuffer(30));
-         Lw.setUint32(0, 67324752, !0), Lw.setUint16(4, 20, !0), Lw.setUint16(6, 2048, !0), Lw.setUint16(8, 0, !0), Lw.setUint16(10, Fw.time, !0), Lw.setUint16(12, Fw.date, !0), Lw.setUint32(14, uw, !0), Lw.setUint32(18, Pw.length, !0), Lw.setUint32(22, Pw.length, !0), Lw.setUint1 … [truncated]
-         const Kw = new DataView(new ArrayBuffer(46));
-         Kw.setUint32(0, 33639248, !0), Kw.setUint16(4, 20, !0), Kw.setUint16(6, 20, !0), Kw.setUint16(8, 2048, !0), Kw.setUint16(10, 0, !0), Kw.setUint16(12, Fw.time, !0), Kw.setUint16(14, Fw.date, !0), Kw.setUint32(16, uw, !0), Kw.setUint32(20, Pw.length, !0), Kw.setUint32(24, P … [truncated]
+       return null !== jO && (0, kO.Pc)(jO) ? (iO.lobbyName = (0, TO.i)(jO, (0, TO.t)(DO), MO), {
+         roomName: `classic_${aO.e}`,
+         joinOptions: iO
+       }) : {
+         roomName: DO,
+         joinOptions: iO
```

#### 20. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L132-L181` → after: `L1001-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L1001-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L1001-L1031) · [Before (L132-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L132-L181)

```diff
-   42646: (ww, Pw, Uw) => {
-     var Fw = {
-       "./bloxd-api.wgsl": 7725,
-       "./clouds/clouds.wgsl": 42652,
-       "./clouds/pack.json": 42658,
-       "./clouds/pack.wgsl": 42666,
-       "./crack/pack.json": 42669,
-       "./crack/pack.wgsl": 42673,
-       "./default/pack.json": 42676,
-       "./default/pack.wgsl": 7732,
-       "./dissolve/pack.json": 42683,
-       "./dissolve/pack.wgsl": 42688,
-       "./invert/pack.json": 42693,
-       "./invert/pack.wgsl": 42702,
-       "./preset_high/clouds.wgsl": 42706,
-       "./preset_high/common.wgsl": 42709,
- ... (34 more removed lines; see GitHub link above)
+   41826: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => SO
+     });
+     var TO = MO(1627);
+ 
+     function SO(OO) {
+       const DO = Math.round(performance.now());
+       if ("finish" === OO.step) {
+         const {
+           tookMs: MO,
+           ...SO
+         } = OO;
+         (0, TO.logClientMeasurement)("wasm_load_ahead", {
+           ms: DO,
+           took: Math.round(MO)
+ ... (15 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L184-L185` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L1034) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L184-L185)

```diff
-       var Pw = uw(ww);
-       return Uw(Pw)
+       return `${TO}${OO}`
```

#### 22. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L189-L193` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L1038) · [Before (L189-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L189-L193)

```diff
-       if (!Uw.o(Fw, ww)) {
-         var Pw = new Error("Cannot find module '" + ww + "'");
-         throw Pw.code = "MODULE_NOT_FOUND", Pw
-       }
-       return Fw[ww]
+       return OO.slice(TO.length)
```

#### 23. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L195-L326` → after: `L1040-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L1040-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L1040-L1048) · [Before (L195-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L195-L326)

```diff
-     Dw.keys = function() {
-       return Object.keys(Fw)
-     }, Dw.resolve = uw, ww.exports = Dw, Dw.id = 42646
-   },
-   42652: ww => {
-     ww.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
-   },
-   42658: ww => {
-     ww.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
-   },
-   42666: ww => {
-     ww.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
-   },
-   42669: ww => {
-     ww.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
-   },
- ... (116 more removed lines; see GitHub link above)
+ 
+     function IO(OO) {
+       return OO.startsWith(SO("game-server-"))
+     }
+ 
+     function uO(OO) {
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(OO)
+     }
+     const kO = "ipv6_unsupported"
```

#### 24. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L328-L329` → after: `L1050-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L1050-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/171.js#L1050-L1059) · [Before (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/171.js#L328-L329)

```diff
-   42864: ww => {
-     ww.exports = "// Water ripples, reflects the sky, glints in the sun and darkens with depth.\n\n// Replace the default colour with our own depth-based colour and alpha.\nconst DEFAULT_TINT = vec3f(0.5, 0.5, 0.8);  // RGB tint of untextured water.\nconst TEXTURE_TINT = vec3f(0. … [truncated]
+   41815: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => SO
+     });
+     var TO = MO(111);
+ 
+     function SO(OO) {
+       var DO, MO;
+       return null !== (DO = null === (MO = (0, TO.k)(OO)) || void 0 === MO ? void 0 : MO.defaultListedVariation) && void 0 !== DO ? DO : OO
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/172.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/172.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413)

#### 1. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L4)

```diff
-   41584: (ww, Pw, Uw) => {
+   9472: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L6-L295` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L6-L8) · [Before (L6-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L6-L295)

```diff
-       e: () => sw
-     });
-     var Fw = Uw(1597),
-       Dw = Uw(1383),
-       uw = Uw(1390),
-       jw = Uw.n(uw),
-       pw = Uw(76),
-       ow = Uw(1998),
-       Lw = Uw(5028),
-       Kw = Uw(1527),
-       tw = Uw(4118),
-       ew = Uw(1951),
-       Qw = Uw(4950),
-       hw = Uw(4665),
-       Ew = Uw(5074),
-       Zw = Uw(1455),
- ... (274 more removed lines; see GitHub link above)
+       e: () => IO,
+       g: () => SO,
+       k: () => HO
```

#### 3. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L297-L701` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L10-L14) · [Before (L297-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L297-L701)

```diff
-     var Fw = Uw(1597),
-       Dw = Uw(459),
-       uw = Uw(5190),
-       jw = Uw(5130),
-       pw = Uw(5201),
-       ow = Uw(6469),
-       Lw = Uw(1527),
-       Kw = Uw(36),
-       tw = Uw(2360),
-       ew = Uw(1825),
-       Qw = Uw(1943),
-       hw = Uw(1390),
-       Ew = Uw.n(hw),
-       Zw = Uw(2289),
-       gw = Uw(76),
-       Ww = Uw(97),
- ... (389 more removed lines; see GitHub link above)
+     var TO = MO(1093);
+     class SO extends Error {
+       constructor(OO) {
+         super("The game server didn't answer in time"), this.leg = OO, this.name = "SeatRequestTimedOut"
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L703-L771` → after: `L16-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L16-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L16-L36) · [Before (L703-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L703-L771)

```diff
- 
-     function vP(ww) {
-       var Pw, Uw, jw, pw, Kw, hw, nw, Sw;
-       let {
-         gameNameWithVariation: iw,
-         knownCustomGame: kw = null
-       } = ww;
-       const {
-         t: xw
-       } = (0, Lw.F)();
-       (0, LP.f)();
-       const vw = (0, LP.k)(),
-         {
-           userContext: Ow,
-           isUserContextUpdating: Tw
-         } = (0, Aw.b)(),
- ... (53 more removed lines; see GitHub link above)
+     const HO = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+       add() {
+         this.count++;
+         for (const OO of this.waiting) OO()
+       }
+       remove() {
+         this.count--
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L773-L824` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L38-L39) · [Before (L773-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L773-L824)

```diff
-         return document.addEventListener("pointerdown", ww, !0), document.addEventListener("keydown", Pw, !0), () => {
-           document.removeEventListener("pointerdown", ww, !0), document.removeEventListener("keydown", Pw, !0)
-         }
-       }), []), (0, lw.c)("Enter", (ww => {
-         const Pw = ww.target instanceof Element ? ww.target : null;
-         if (ww.defaultPrevented || null !== Pw && void 0 !== Pw && Pw.closest("input, textarea, select")) return;
-         const Uw = null === Pw || void 0 === Pw ? void 0 : Pw.closest("a, button");
-         Uw && Uw !== LU.current || (ww.preventDefault(), sU())
-       })), (0, dw.e)((() => {
-         (0, fw.b)() ? (0, rw.navigateBackOr)(rw.navigateToHomePage) : (0, rw.navigateToHomePage)()
-       }));
-       const KU = XP.length > 0 || NP.length > 0,
-         tU = XP[0],
-         eU = ZP.asksLeader || !VP.useRejoinLastLobbyButton || 0 === XP.length,
-         QU = xP && null === VP.ownerSocialPreviewWithoutLocation,
-         hU = Ow.getPlayerName() === (null === YP || void 0 === YP || null === (Pw = YP.owner) || void 0 === Pw ? void 0 : Pw.name),
- ... (36 more removed lines; see GitHub link above)
+           this.waiting.add(MO), OO.addEventListener("abort", MO, {
+             once: !0
```

#### 6. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1442-L1533` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L42) · [Before (L1442-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1442-L1533)

```diff
-       }), [Qw, Pw, gw, ew]);
-       (0, Fw.useEffect)((() => {
-         Hw()
-       }), [Hw]);
-       const qw = ww => {
-         lw || (dw(!0), uw.e.setGameApproval(Qw, Pw, ww).then((() => {
-           null === tw || void 0 === tw || tw(), gw.current && Hw()
-         })).catch((ww => {
-           console.error("Failed to set game approval", ww)
-         })).finally((() => {
-           gw.current && dw(!1)
-         })))
-       };
-       return (0, hw.jsxs)("div", {
-         className: "ApprovalInfoPopupBody",
-         children: [(0, hw.jsx)(Ww.c, {
- ... (76 more removed lines; see GitHub link above)
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1535-L1594` → after: `L44-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L44-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L44-L63) · [Before (L1535-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1535-L1594)

```diff
- 
-     function jw() {
-       const {
-         t: ww,
-         selectedLanguage: Pw
-       } = (0, Dw.F)();
-       return {
-         statusText: Pw => ww(uw[Pw]),
-         rowText: Uw => {
-           const uw = (ww, Uw) => (0, Fw.fb)((0, Dw.r)(Pw.code, ww), 0, Uw),
-             jw = (Pw, Uw) => null === Uw ? Pw : ww("studio:approvalWithMinDays", {
-               value: Pw,
-               days: Uw
-             });
-           switch (Uw.kind) {
-             case "ownerAccountAge": {
- ... (44 more removed lines; see GitHub link above)
+     class IO {
+       constructor(OO) {
+         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new TO.c(45e3, OO), this.slow = new TO.c(8e3, (() => {
+           this.countedSlow = !0, HO.add()
+         }))
+       }
+       restart() {
+         HO.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+       }
+       stop() {
+         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+       }
+       answered() {
+         this.stop(), HO.answer()
+       }
+       socketOpened() {
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1602` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L67) · [Before (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1602)

```diff
-   38843: (ww, Pw, Uw) => {
+   41160: (OO, DO, MO) => {
```

#### 9. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1604` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L69-L71) · [Before (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1604)

```diff
-       d: () => uw
+       c: () => TO,
+       d: () => SO,
+       f: () => HO
```

#### 10. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1606-L1607` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L73-L74) · [Before (L1606-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1606-L1607)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(6345);
+     const TO = 1024,
+       SO = 1024 * TO;
```

#### 11. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1609-L1618` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L76-L77) · [Before (L1609-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1609-L1618)

```diff
-     function uw() {
-       const [ww, Pw] = (0, Fw.useState)(!1);
-       return (0, Fw.useLayoutEffect)((() => {
-         let ww = !0;
-         return (0, Dw.c)().then((() => {
-           ww && Pw(!0)
-         })), () => {
-           ww = !1
-         }
-       }), []), ww
+     function HO(OO) {
+       return (OO / SO).toFixed(1)
```

#### 12. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1621` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L80) · [Before (L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1621)

```diff
-   38053: (ww, Pw, Uw) => {
+   41434: (OO, DO, MO) => {
```

#### 13. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1624-L1628` → after: `L84-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L84-L87) · [Before (L1624-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1624-L1628)

```diff
-       f: () => gw,
-       j: () => Zw,
-       l: () => nw,
-       o: () => Ww,
-       p: () => sw
+       h: () => uO,
+       k: () => IO,
+       n: () => aO,
+       q: () => QO
```

#### 14. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1630-L1730` → after: `L89-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L89-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L89-L99) · [Before (L1630-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1630-L1730)

```diff
-     var Fw = Uw(810),
-       Dw = Uw(448),
-       uw = Uw(425),
-       jw = Uw(38056),
-       pw = Uw(472);
-     const ow = {
-       skyblock: [jw.c]
-     };
-     var Lw = Uw(797),
-       Kw = Uw(157),
-       tw = Uw(5130),
-       ew = Uw(36),
-       Qw = Uw(2360),
-       hw = Uw(3111);
-     const Ew = {
-       listedVariations: null,
- ... (85 more removed lines; see GitHub link above)
+     var TO = MO(861);
+     const SO = 32 * MO(41160).d,
+       HO = 6144,
+       IO = 4608,
+       uO = 512,
+       kO = function() {
+         const OO = gO(TO.g.maxChunkHorizAddDistance + 1, TO.g.maxChunkVertAddDistance + 1);
+         let DO = OO;
+         for (; LO(DO) < OO;) DO++;
+         return DO
+       }();
```

#### 15. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1733-L1740` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L102) · [Before (L1733-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1733-L1740)

```diff
-       var Pw, Uw, Fw;
-       return null !== (Pw = null !== (Uw = (0, uw.j)() ? function(ww) {
-         for (const [Pw, Uw] of Object.entries(ow)) {
-           const Fw = [Pw, ...Uw.map((ww => (0, pw.Vb)(Pw, ww)))];
-           if (Fw.includes(ww)) return Fw
-         }
-         return null
-       }(ww) : null) && void 0 !== Uw ? Uw : null === (Fw = Kw.b[ww]) || void 0 === Fw ? void 0 : Fw.listedVariations) && void 0 !== Pw ? Pw : null
+       return Math.floor(SO * OO / HO)
```

#### 16. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1746-L1748` → after: `L107-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L107-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L107-L114) · [Before (L1746-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1746-L1748)

```diff
-       if (!Fw || 0 === Fw.length || Fw.includes(ww)) return ww;
-       const Dw = ew.h.getItem((0, hw.p)(ww));
-       return Dw && Fw.includes(Dw) ? Dw : null !== (Pw = null === (Uw = Kw.b[ww]) || void 0 === Uw ? void 0 : Uw.defaultListedVariation) && void 0 !== Pw ? Pw : Fw[0]
+       let MO = TO.g.maxChunkHorizAddDistance,
+         SO = TO.g.maxChunkVertAddDistance;
+       if (gO(MO + 1, SO + 1) <= DO) return null;
+       for (; gO(MO + 1, SO + 1) > DO && (MO > 0 || SO > 0);) MO > SO ? MO-- : SO--;
+       return {
+         horizontal: MO,
+         vertical: SO
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1770-L1801` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L117-L118) · [Before (L1770-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1770-L1801)

```diff
-     function Zw(ww, Pw) {
-       const Uw = !0 === Pw.debugResult.gameRefused,
-         uw = Uw || Pw.code === Fw.n.REQUEST_TO_MATCHMAKING ? (0, Qw.l)(Pw.message) : null;
-       if (null !== uw) return aw(ww, ww((0, Qw.p)(uw)), ww(Qw.m[uw])), !0;
-       if (Uw) return async function(ww) {
-         const {
-           gameNameWithVariation: Pw,
-           lobbyName: Uw,
-           shownLobbyName: Fw
-         } = ow.gameBridge.latest("connectedGame"), Dw = "classic" === Pw && (0, pw.E)(Uw) ? Fw : await (0, Lw.j)(ww, Pw, Uw);
-         return "" !== Dw ? ww("general:cantJoinGame", {
-           game: Dw
-         }) : ww("general:cantJoinThisGame")
-       }(ww).then((Uw => {
-         aw(ww, Uw, Pw.message)
-       })), !0;
- ... (16 more removed lines; see GitHub link above)
+     function LO(OO) {
+       return OO - Math.floor(OO / 6)
```

#### 18. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1805-L1826` → after: `L122-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L122-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L122-L128) · [Before (L1805-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1805-L1826)

```diff
-       !0 !== (null === Pw || void 0 === Pw ? void 0 : Pw.takenDown) ? aw(ww, ww("general:cantJoinThisGame"), Dw.e.customGameTakenDown.text) : nw(ww, "lock", ww("studio:gameTakenDownTitle", {
-         game: Pw.name
-       }), ww("studio:viewInStudio"), Pw.schematicId)
-     }
- 
-     function Ww() {
-       return (0, uw.s)(ow.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function nw(ww, Pw, Uw, Fw, Dw) {
-       !0 === await tw.NotificationProvider.showPromptPopup({
-         icon: Pw,
-         title: Uw,
-         confirmText: Fw,
-         cancelText: ww("general:cancel")
-       }).getResult() && (0, hw.navigatePreserveSearch)((0, Ew.p)((0, jw.d)(Dw), "manage"))
-     }
- ... (6 more removed lines; see GitHub link above)
+       const MO = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && DO >= 2 && OO >= 2.5,
+         TO = Math.max(OO, DO);
+       let SO = 0;
+       for (let HO = -TO; HO <= TO; HO++)
+         for (let IO = -TO; IO <= TO; IO++)
+           for (let uO = -TO; uO <= TO; uO++) zO(OO, DO, HO, MO && 1 === Math.abs(IO) ? 0 : IO, uO) && SO++;
+       return SO
```

#### 19. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1829-L1836` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L131-L133) · [Before (L1829-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1829-L1836)

```diff
-     function aw(ww, Pw, Uw) {
-       tw.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: Pw,
-         subtitle: Uw,
-         confirmText: ww("general:ok"),
-         cancelText: ""
-       })
+     function zO(OO, DO, MO, TO, SO) {
+       const HO = MO * MO + SO * SO;
+       return OO === DO ? HO + TO * TO <= OO * OO : OO > DO ? Math.abs(TO) <= DO && HO + TO * TO <= OO * OO : HO <= OO * OO && HO + TO * TO <= DO * DO
```

#### 20. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1839` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L136) · [Before (L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1839)

```diff
-   12439: (ww, Pw, Uw) => {
+   41446: (OO, DO, MO) => {
```

#### 21. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1841` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L138) · [Before (L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1841)

```diff
-       b: () => uw,
+       c: () => RO,
```

#### 22. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1843` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L140) · [Before (L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1843)

```diff
-       h: () => jw,
+       g: () => wO,
```

#### 23. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1849-L1850` → after: `L144-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L144-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L144-L152) · [Before (L1849-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1849-L1850)

```diff
-     var Fw = Uw(958),
-       Dw = Uw(7080);
+     var TO = MO(41160),
+       SO = MO(41434);
+     const HO = 64 * TO.c,
+       IO = 40 * TO.d,
+       uO = 36 * TO.d,
+       kO = 20 * TO.d,
+       aO = 2 * TO.d,
+       QO = 5 * TO.d,
+       LO = 3 * TO.d;
```

#### 24. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1853` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L155) · [Before (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1853)

```diff
-       return jw(ww) === Fw.e.gameOrPluginOnPlayerAuthRejected.code
+       return "footprint" !== OO && "gcPressure" !== OO
```

#### 25. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1857` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L159) · [Before (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1857)

```diff
-       return "object" === typeof ww && null !== ww ? ww.code : void 0
+       return gO(OO) ? "wasm memory was refused" : "gcPressure" === OO ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
```

#### 26. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1859` → after: `L161-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L161-L165) · [Before (L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1859)

```diff
-     const pw = new Set([Fw.e.failedConnectionArgs.code, Fw.e.failedConnectionArgs2.code, Fw.e.failedConnectionArgs4.code, Fw.e.failedConnectionArgs5.code]);
+     const EO = 2 * TO.d,
+       PO = 4 * TO.d,
+       xO = 35 * TO.d + EO + PO,
+       XO = 6.5 * TO.d,
+       pO = 132.5 * TO.c;
```

#### 27. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1862-L1867` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L168-L169) · [Before (L1862-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1862-L1867)

```diff
-       return "refused" === (null === ww || void 0 === ww ? void 0 : ww.at) && pw.has(ww.code)
-     }
-     let Lw = 0;
- 
-     function Kw() {
-       return Lw++, 1 === Lw ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+       const DO = XO + (0, SO.n)(OO) + OO * pO;
+       return Math.ceil((2 * xO + DO) / HO) * HO
```

#### 28. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1871-L1872` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L182) · [Before (L1871-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1871-L1872)

```diff
-       var Pw;
-       return null !== (Pw = Object.keys(Dw.d).find((Pw => Dw.d[Pw] === ww))) && void 0 !== Pw ? Pw : null
+       return OO >= SO.d ? CO : ZO
```

#### 29. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1875-L1876` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L186-L187) · [Before (L1875-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1875-L1876)

```diff
-     function ew(ww) {
-       return "notWhitelisted" === ww ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     function sO(OO, DO, MO) {
+       return OO + DO + UO > MO
```

#### 30. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1879-L1882` → after: `L190-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L190-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/172.js#L190-L416) · [Before (L1879-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/172.js#L1879-L1882)

```diff
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+       now: () => performance.now(),
+       requestIdle: "function" === typeof requestIdleCallback ? OO => {
+         requestIdleCallback(OO)
+       } : null
+     };
+     class RO {
+       constructor(OO, DO, MO) {
+         let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : AO;
+         this.memory = OO, this.readPeakStoredChunks = DO, this.onError = MO, this.clock = TO, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
+           reserves: 0,
+           allocations: 0
+         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
+       }
+       setShed(OO, DO, MO) {
+         this.shedding = {
+           shed: OO,
+ ... (211 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/173.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/173.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e)

#### 1. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L11` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L4-L6) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L4-L11)

```diff
-   38212: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => ow,
-       i: () => ew,
-       l: () => Kw,
-       p: () => pw,
-       q: () => tw,
-       u: () => jw
+   42729: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       getShaderKitDownloads: () => QO
```

#### 2. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L13-L35` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L8-L9) · [Before (L13-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L13-L35)

```diff
-     var Fw = Uw(2360);
-     let Dw = !1;
-     const uw = [];
- 
-     function jw(ww) {
-       if (ww !== Dw) {
-         Dw = ww;
-         for (const ww of uw) ww()
-       }
-     }
- 
-     function pw(ww) {
-       uw.push(ww)
-     }
- 
-     function ow() {
- ... (7 more removed lines; see GitHub link above)
+     var TO = MO(9489);
+     const SO = "low high ultra".split(" ");
```

#### 3. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L37-L115` → after: `L11-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L11-L19) · [Before (L37-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L37-L115)

```diff
-     function tw(ww) {
-       Lw.push(ww)
-     }
- 
-     function ew() {
-       let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
-       return Dw || (0, Fw.isTextEntry)(ww)
-     }
-   },
-   12105: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => jw,
-       h: () => uw
-     });
-     var Fw = Uw(2605);
-     const Dw = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
- ... (63 more removed lines; see GitHub link above)
+     function HO(OO, DO) {
+       var MO, TO;
+       const SO = null !== (MO = null === (TO = /^\/\/ ?(.*)$/m.exec(DO)) || void 0 === TO ? void 0 : TO[1]) && void 0 !== MO ? MO : "";
+       return {
+         name: OO,
+         fileName: OO,
+         detail: /^[^.]*\.?/.exec(SO)[0],
+         blob: () => new Blob([DO], {
+           type: "text/plain"
```

#### 4. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L127` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L25-L26) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L127)

```diff
-       return ww < 15 ? "<15" : ww < 30 ? "15-30" : ww < 50 ? "30-50" : "50+"
+       const DO = SO.indexOf(OO.fileName.replace(/^preset_|\.zip$/g, ""));
+       return -1 === DO ? SO.length : DO
```

#### 5. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L130-L131` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L29-L30) · [Before (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L130-L131)

```diff
-     function uw(ww) {
-       return Math.round(10 * ww) / 10
+     function uO(OO, DO) {
+       return OO.name.localeCompare(DO.name)
```

#### 6. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L141-L149` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L34-L36) · [Before (L141-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L141-L149)

```diff
-       if ("error" === ww.type) {
-         const {
-           error: Pw,
-           filename: Uw
-         } = ww;
-         return Pw instanceof Error && (Uw.startsWith(window.location.origin) || Uw.startsWith("wasm://"))
-       }
-       const Pw = ww.reason;
-       if (Pw instanceof Error) {
+       const DO = new Map,
+         MO = [];
+       for (const [TO, IO] of OO) {
```

#### 7. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L151-L232` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L38-L41) · [Before (L151-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L151-L232)

```diff
-         const ww = `${Pw.name}: ${Pw.message}`;
-         return !(0, Fw.o)(null !== (Uw = Pw.stack) && void 0 !== Uw ? Uw : "") && !(0, Fw.j)(ww) && !(0, Fw.k)(ww)
-       }
-       return "string" === typeof Pw && !(0, Fw.j)(Pw)
-     }
-   },
-   42460: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => zw
-     });
-     var Fw = Uw(18),
-       Dw = Uw(2654),
-       uw = Uw(41767),
-       jw = Uw(25),
-       pw = Uw(2162),
-       ow = Uw(42462),
- ... (66 more removed lines; see GitHub link above)
+         const OO = TO.indexOf("/");
+         if (-1 === OO) {
+           TO.endsWith(".wgsl") && MO.push(HO(TO, IO));
+           continue
```

#### 8. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L234-L356` → after: `L43-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L43-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L43-L67) · [Before (L234-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L234-L356)

```diff
-         return !1
-       }
-       listen(ww, Pw) {
-         this.doc = Pw, this.typingTarget = Pw.activeElement, this.typing = this.source.isTyping(Pw.activeElement), this.pointerLocked = null !== Pw.pointerLockElement;
-         const Uw = {
-           capture: !0,
-           passive: !0
-         };
-         ww.addEventListener("keydown", (ww => {
-           this.updateTyping(Hw(ww)), ww.isComposing || this.typing || this.keyDown(ww.code, ww.altKey || ww.ctrlKey || ww.metaKey)
-         }), Uw), ww.addEventListener("keyup", (ww => {
-           this.typing || ("MetaLeft" === ww.code || "MetaRight" === ww.code ? this.releaseAll() : this.keyUp((0, Ww.i)(ww.code)))
-         }), Uw);
-         const Fw = ww => {
-           if ("pointerdown" === ww.type ? this.pointersDown.set(ww.pointerId, this.source.now()) : "pointerup" === ww.type && this.pointersDown.delete(ww.pointerId), "mouse" === ww.pointerType && ww.isTrusted) {
-             const Pw = ("pointerdown" === ww.type || 0 !== this.gameButtons) && this.source.isOnGame(Hw(ww));
- ... (107 more removed lines; see GitHub link above)
+         const uO = TO.slice(0, OO),
+           kO = null !== (SO = DO.get(uO)) && void 0 !== SO ? SO : new Map;
+         kO.set(TO.slice(OO + 1), IO), DO.set(uO, kO)
+       }
+       const kO = [...DO].map((OO => {
+           let [DO, MO] = OO;
+           return function(OO, DO) {
+             var MO;
+             const SO = DO.get("pack.json");
+             return {
+               name: SO && null !== (MO = JSON.parse(SO).name) && void 0 !== MO ? MO : OO,
+               fileName: `${OO}.zip`,
+               detail: [...DO.keys()].join(", "),
+               blob: () => {
+                 const MO = (0, TO.e)([...DO].map((DO => {
+                   let [MO, TO] = DO;
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L358-L374` → after: `L69-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L69-L76) · [Before (L358-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L358-L374)

```diff
-           }
-           return {
-             bound: Uw,
-             actionBits: Fw
-           }
-         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
-       }
-       updateTyping(ww) {
-         this.typingTarget = ww, this.setTyping(this.source.isTyping(ww))
-       }
-       setTyping(ww) {
-         ww && !this.typing ? (this.typing = !0, this.releaseAll()) : !ww && this.typing && this.playStateChanged(), this.typing = ww
-       }
-       emit(ww, Pw, Uw, Fw, Dw, uw) {
-         const jw = Ww.e[ww];
-         this.lastRecordMs = Math.max(this.lastRecordMs, uw);
- ... (1 more removed lines; see GitHub link above)
+           }(DO, MO)
+         })),
+         aO = OO => /^preset_/.test(OO.fileName),
+         QO = OO => Number(/^default\.zip$/.test(OO.fileName));
+       return {
+         packs: kO.filter((OO => !aO(OO))).sort(((OO, DO) => QO(DO) - QO(OO) || uO(OO, DO))),
+         presets: kO.filter(aO).sort(((OO, DO) => IO(OO) - IO(DO) || uO(OO, DO))),
+         apiFiles: MO
```

#### 10. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L377-L390` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L79) · [Before (L377-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L377-L390)

```diff
- 
-     function Hw(ww) {
-       var Pw;
-       return null !== (Pw = ww.composedPath()[0]) && void 0 !== Pw ? Pw : ww.target
-     }
- 
-     function qw(ww, Pw) {
-       return ww.push(Pw), () => {
-         const Uw = ww.indexOf(Pw); - 1 !== Uw && ww.splice(Uw, 1)
-       }
-     }
-     const Mw = "replayInput",
-       mw = new Set([...Ew.I, ...Ew.l].filter((ww => "replayViewerOpen" !== ww && "toggleFreeCam" !== ww)));
-     let fw = null;
+     const aO = MO(42738);
```

#### 11. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L393-L418` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L82) · [Before (L393-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L393-L418)

```diff
-       var ww;
-       return (null !== (ww = Dw.b.get("customButtons")) && void 0 !== ww ? ww : []).filter(Kw.h).map((ww => ww.keycode))
-     }
- 
-     function zw() {
-       return null === fw && "0" !== String(Zw.h.getItem(Mw)) && (fw = new dw({
-         isInPlay: () => "inGame" === Fw.d.get("gameState") && !(0, pw.q)() && !(0, uw.b)() && ! function() {
-           var ww, Pw;
-           return !0 === (null === (ww = (0, Qw.e)()) || void 0 === ww || null === (Pw = ww.client) || void 0 === Pw ? void 0 : Pw.isReplayMode()) || (0, hw.c)()
-         }(),
-         isTyping: Lw.i,
-         getBindings: () => ({
-           ...Ew.A,
-           customButtons: Bw(),
-           pageKeys: (0, ow.c)()
-         }),
- ... (10 more removed lines; see GitHub link above)
+       return kO(new Map(aO.keys().filter((OO => OO.startsWith("./"))).sort().map((OO => [OO.slice(2), aO(OO)]))))
```

#### 12. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L421` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L85) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L421)

```diff
-   41848: (ww, Pw, Uw) => {
+   9489: (OO, DO, MO) => {
```

#### 13. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L423-L428` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L87) · [Before (L423-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L423-L428)

```diff
-       c: () => jw,
-       d: () => Ew,
-       g: () => Dw,
-       i: () => pw,
-       l: () => Lw,
-       p: () => ew
+       e: () => HO
```

#### 14. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L430-L450` → after: `L89-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L89-L95) · [Before (L430-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L430-L450)

```diff
-     var Fw = Uw(41853);
-     const Dw = "data-camera-fade",
-       uw = "data-catches-game-presses",
-       jw = "data-camera-fade-layer";
- 
-     function pw(ww) {
-       return ww instanceof Element && ww.hasAttribute(uw)
-     }
-     let ow = null;
- 
-     function Lw(ww) {
-       ow = ww
-     }
- 
-     function Kw() {
-       const ww = document.createElement("div"),
- ... (5 more removed lines; see GitHub link above)
+     const TO = Array.from({
+       length: 256
+     }, ((OO, DO) => {
+       let MO = DO;
+       for (let TO = 0; TO < 8; TO++) MO = 1 & MO ? 3988292384 ^ MO >>> 1 : MO >>> 1;
+       return MO >>> 0
+     }));
```

#### 15. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L453-L454` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L98-L100) · [Before (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L453-L454)

```diff
-       const Pw = Kw();
-       return Pw.style[ww] = "0", Pw.style.height = 100 * Fw.c + "%", Pw.style.background = "#000000", Pw.style.pointerEvents = "auto", ew(Pw), Pw
+       let DO = 4294967295;
+       for (const MO of OO) DO = TO[255 & (DO ^ MO)] ^ DO >>> 8;
+       return (4294967295 ^ DO) >>> 0
```

#### 16. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L458-L465` → after: `L104-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L104-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L104-L129) · [Before (L458-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L458-L465)

```diff
-       ww.setAttribute(uw, "");
-       const Pw = ["touchstart", "touchmove", "touchend", "touchcancel"];
-       ww.addEventListener("mousedown", hw), ww.addEventListener("contextmenu", Qw);
-       for (const Uw of Pw) ww.addEventListener(Uw, Qw);
-       return () => {
-         ww.removeAttribute(uw), ww.removeEventListener("mousedown", hw), ww.removeEventListener("contextmenu", Qw);
-         for (const Uw of Pw) ww.removeEventListener(Uw, Qw)
-       }
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
+       const MO = new TextEncoder,
+         TO = {
+           time: (HO = DO).getHours() << 11 | HO.getMinutes() << 5 | Math.floor(HO.getSeconds() / 2),
+           date: Math.max(1980, HO.getFullYear()) - 1980 << 9 | HO.getMonth() + 1 << 5 | HO.getDate()
+         };
+       var HO;
+       const IO = [],
+         uO = [];
+       let kO = 0;
+       for (const zO of OO) {
+         const OO = MO.encode(zO.name),
+           DO = MO.encode(zO.text),
+           HO = SO(DO),
+           aO = new DataView(new ArrayBuffer(30));
+         aO.setUint32(0, 67324752, !0), aO.setUint16(4, 20, !0), aO.setUint16(6, 2048, !0), aO.setUint16(8, 0, !0), aO.setUint16(10, TO.time, !0), aO.setUint16(12, TO.date, !0), aO.setUint32(14, HO, !0), aO.setUint32(18, DO.length, !0), aO.setUint32(22, DO.length, !0), aO.setUint1 … [truncated]
+ ... (10 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L469` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L184-L185) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L469)

```diff
-       ww.preventDefault(), ww.stopPropagation()
+       var DO = HO(OO);
+       return MO(DO)
```

#### 18. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L473-L534` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L189-L191) · [Before (L473-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L473-L534)

```diff
-       Qw(ww);
-       const Pw = document.activeElement;
-       Pw instanceof HTMLElement && Pw !== document.body && Pw.blur()
-     }
-     class Ew {
-       constructor(ww) {
-         this.getContainer = ww, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
-       }
-       setFade(ww, Pw) {
-         var Uw;
-         if (!this.elements && Pw <= 0) return;
-         const {
-           fade: Fw
-         } = this.getElements(), Dw = null !== (Uw = ow) && void 0 !== Uw ? Uw : this.getContainer();
-         Fw.parentElement !== Dw && Dw.appendChild(Fw);
-         const uw = this.markHost(Pw > 0 ? ow : null, Pw >= 1);
- ... (46 more removed lines; see GitHub link above)
+       if (!MO.o(TO, OO)) {
+         var DO = new Error("Cannot find module '" + OO + "'");
+         throw DO.code = "MODULE_NOT_FOUND", DO
```

#### 19. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L538-L544` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L199-L200) · [Before (L538-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L538-L544)

```diff
-   41853: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => Fw,
-       e: () => Dw
-     });
-     const Fw = .12,
-       Dw = 1 - 2 * Fw
+   42745: OO => {
+     OO.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L546-L573` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L202-L203) · [Before (L546-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L546-L573)

```diff
-   42462: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => jw,
-       c: () => pw,
-       e: () => ow
-     });
-     const Fw = new Map,
-       Dw = [];
- 
-     function uw() {
-       for (const ww of Dw) ww()
-     }
- 
-     function jw(ww) {
-       var Pw;
-       return Fw.set(ww, (null !== (Pw = Fw.get(ww)) && void 0 !== Pw ? Pw : 0) + 1), uw(), () => {
- ... (12 more removed lines; see GitHub link above)
+   42750: OO => {
+     OO.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
```

#### 21. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L575-L616` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L205-L206) · [Before (L575-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L575-L616)

```diff
-   42466: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => ew,
-       g: () => pw,
-       k: () => tw,
-       m: () => Lw,
-       q: () => jw,
-       r: () => Kw,
-       u: () => ow
-     });
-     let Fw = null,
-       Dw = null,
-       uw = null;
- 
-     function jw(ww) {
-       Fw = ww
- ... (26 more removed lines; see GitHub link above)
+   42754: OO => {
+     OO.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L618-L638` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L208-L209) · [Before (L618-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L618-L638)

```diff
-   9457: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => Fw,
-       i: () => uw,
-       j: () => Dw,
-       k: () => jw,
-       l: () => ow,
-       p: () => pw
-     });
-     const Fw = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
-       Dw = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
-       uw = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
-       jw = 3;
- 
-     function pw(ww) {
-       return void 0 === ww ? -1 : Dw.indexOf(ww)
- ... (5 more removed lines; see GitHub link above)
+   42759: OO => {
+     OO.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
```

#### 23. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L640-L669` → after: `L211-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L211-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/173.js#L211-L329) · [Before (L640-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/173.js#L640-L669)

```diff
-   9469: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => Fw,
-       i: () => uw,
-       k: () => pw,
-       m: () => Lw
-     });
-     const Fw = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ww => `Key${ww}`)), ...Array.from({
-         length: 10
-       }, ((ww, Pw) => `Digit${Pw}`)), ...Array.from({
-         length: 12
-       }, ((ww, Pw) => `F${Pw+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
-         length: 10
-       }, ((ww, Pw) => `Numpad${Pw}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
-       Dw = new Map(Fw.map(((ww, Pw) => [ww, Pw])));
- 
- ... (14 more removed lines; see GitHub link above)
+   42761: OO => {
+     OO.exports = "// Blocks randomly crack along edges in textures, mostly near the camera.\n\nconst MIN_DARKEN = 0.2;     // The least a block's cracks darken; 0 is none.\nconst MAX_DARKEN = 0.8;     // The most a block's cracks darken; 1 is black.\nconst MIN_THRESHOLD = 0.01; / … [truncated]
+   },
+   42765: OO => {
+     OO.exports = '{ "apiVersion": 5, "name": "Default", "author": "Bloxd" }\n'
+   },
+   42769: OO => {
+     OO.exports = '{ "apiVersion": 5, "name": "Dissolve", "author": "Bloxd" }\n'
+   },
+   42777: OO => {
+     OO.exports = "// Blocks glow, then vanish, one by one. In strict games they only glow.\n\nconst CYCLE_SECONDS = 20.0;                // Repeating cycle duration.\nconst GLOW_SECONDS = 1.5;                  // Duration of glow effect.\nconst GLOW_COLOUR = vec3f(1.0, 0.45, 0.1) … [truncated]
+   },
+   42786: OO => {
+     OO.exports = '{ "apiVersion": 5, "name": "Invert", "author": "Bloxd" }\n'
+   },
+   42790: OO => {
+ ... (103 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/174.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/174.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045)

#### 1. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L4)

```diff
-   9504: (ww, Pw, Uw) => {
+   13087: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L6-L7)

```diff
-       d: () => pw,
-       h: () => ow
+       b: () => CO
```

#### 3. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L9-L12` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L8-L24) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L9-L12)

```diff
-     var Fw = Uw(5028),
-       Dw = Uw(4109),
-       uw = Uw(5183),
-       jw = Uw(1428);
+     var TO = MO(1564),
+       SO = MO(1339),
+       HO = MO(1348),
+       IO = MO.n(HO),
+       uO = MO(63),
+       kO = MO(1989),
+       aO = MO(4925),
+       QO = MO(1489),
+       LO = MO(3994),
+       gO = MO(1951),
+       zO = MO(4848),
+       EO = MO(4557),
+       PO = MO(4987),
+       xO = MO(1410),
+       XO = MO(1386);
+     const pO = 15e3,
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L16` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L29-L31) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L16)

```diff
-         item: Pw
+         eventName: MO,
+         inPlace: HO = !1,
+         children: CO
```

#### 5. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L18-L38` → after: `L33-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L33-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L33-L75) · [Before (L18-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L18-L38)

```diff
-       if ("giftVoucher" === Pw.kind) {
-         const ww = (0, Fw.b)(Pw.pack);
-         return null === ww ? null : (0, jw.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: ww,
-           alt: "",
-           draggable: !1
-         })
-       }
-       const Uw = function(ww) {
-         switch (ww.kind) {
-           case "xpBoost":
-             return {
-               kind: "xpBoost", multiplier: ww.multiplier
-             };
-           case "gameGold":
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: KO
+       } = (0, QO.E)(), UO = SO.e[MO], [sO, AO] = (0, uO.useState)((() => Date.now() >= UO.endsAt.getTime())), [RO, jO] = (0, uO.useState)("overall"), eO = function(OO, DO) {
+         const {
+           userContext: MO,
+           isUserContextUpdating: TO
+         } = (0, xO.d)(), SO = `${OO}:${DO}`, [HO, IO] = (0, uO.useState)({
+           requestKey: SO,
+           leaderboard: {
+             status: "loading"
+           }
+         });
+         return (0, uO.useEffect)((() => {
+           if (TO) return;
+           let HO, uO = !1;
+           const aO = async () => {
+ ... (27 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L40-L42` → after: `L77-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L77-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L77-L241) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L40-L42)

```diff
-       }(Pw);
-       return null === Uw ? null : (0, jw.jsx)(uw.e, {
-         reward: Uw
+       }(MO, RO), yO = function(OO) {
+         const DO = (0, uO.useRef)(null),
+           MO = (0, uO.useRef)(0),
+           TO = (0, uO.useRef)(),
+           [SO, HO] = (0, uO.useState)({});
+         return (0, uO.useEffect)((() => {
+           const SO = null === OO || void 0 === OO ? void 0 : OO.entries;
+           if (!SO) return;
+           const IO = new Map(SO.map((OO => [OO.player.name, OO.value]))),
+             uO = DO.current;
+           if (DO.current = IO, null === uO) return;
+           const kO = {};
+           for (const [OO, DO] of IO) {
+             const TO = uO.get(OO);
+             void 0 !== TO && DO > TO && (kO[OO] = {
+               amount: DO - TO,
+ ... (149 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L46-L66` → after: `L245-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L245-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L245-L290) · [Before (L46-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L46-L66)

```diff
-     function ow(ww, Pw) {
-       switch (ww.kind) {
-         case "giftVoucher":
-           return {
-             title: (0, Dw.l)(ww.pack), detail: Pw("metaInventory:voucherDetail")
-           };
-         case "xpBoost":
-           return {
-             title: Pw("metaInventory:xpBoostTitle", {
-               multiplier: ww.multiplier
-             }), detail: Pw("metaInventory:xpBoostDetail", {
-               minutes: ww.minutes
-             })
-           };
-         case "gameGold":
-           return {
- ... (5 more removed lines; see GitHub link above)
+     function ZO(OO) {
+       let {
+         event: DO,
+         progress: MO
+       } = OO;
+       const {
+         t: TO
+       } = (0, QO.E)(), SO = null !== MO && DO.prizeGoals.some(((OO, DO) => MO[DO] >= OO.target));
+       let HO = 1 === DO.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return SO && (HO = "gameEvents:prizeEarned"), (0, XO.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, XO.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: TO(HO)
+         }), (0, XO.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+ ... (30 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L69` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L293) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L69)

```diff
-   9487: (ww, Pw, Uw) => {
+   13079: (OO, DO, MO) => {
```

#### 9. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L73-L82` → after: `L297-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L297-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L297-L448) · [Before (L73-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L73-L82)

```diff
-     Uw(9491);
-     var Fw = Uw(76),
-       Dw = Uw(2030),
-       uw = Uw(821),
-       jw = Uw(2629),
-       pw = Uw(9498),
-       ow = Uw(1527),
-       Lw = Uw(2191),
-       Kw = Uw(1853),
-       tw = Uw(1951),
+     var TO = MO(1564),
+       SO = MO(383),
+       HO = MO(5102),
+       IO = MO(5038),
+       uO = MO(5121),
+       kO = MO(6510),
+       aO = MO(1489),
+       QO = MO(27),
+       LO = MO(2341),
+       gO = MO(1812),
+       zO = MO(1940),
+       EO = MO(1348),
+       PO = MO.n(EO),
+       xO = MO(2236),
+       XO = MO(63),
+       pO = MO(80),
+ ... (136 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L84-L97` → after: `L450-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L450-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L450-L495) · [Before (L84-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L84-L97)

```diff
-       Qw = Uw(1943),
-       hw = Uw(6524),
-       Ew = Uw(7016),
-       Zw = Uw(1455),
-       gw = Uw(6628),
-       Ww = Uw(1591),
-       nw = Uw(2180),
-       sw = Uw(1813),
-       aw = Uw(4109),
-       Aw = Uw(5353),
-       lw = Uw(2289),
-       dw = Uw(9504),
-       Hw = Uw(5315),
-       qw = Uw(1428);
+       oO = MO(2005),
+       vO = MO(2107),
+       VO = MO(1366),
+       bO = MO(1804),
+       GO = MO(3036),
+       nO = MO(4848),
+       OD = MO(702),
+       DD = MO(685),
+       MD = MO(390),
+       TD = MO(1309),
+       SD = MO(2028),
+       HD = MO(1158),
+       ID = MO(1155),
+       uD = MO(13),
+       kD = MO(4432),
+       aD = MO(111),
+ ... (30 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L101-L102` → after: `L499-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L499-L500) · [Before (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L101-L102)

```diff
-         item: Pw,
-         close: Uw
+         schematicId: DO,
+         gameName: MO
```

#### 12. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L108-L121` → after: `L504-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L504-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L504-L521) · [Before (L108-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L108-L121)

```diff
-       } = (0, Zw.b)(), {
-         friends: jw
-       } = (0, nw.l)(), pw = (0, Fw.useMemo)((() => (0, nw.f)(jw).slice(0, 5)), [jw]), [tw, ew] = (0, Fw.useState)(""), [hw, Ew] = (0, Fw.useState)(null), [gw, sw] = (0, Fw.useState)(null), Mw = (0, Fw.useRef)(null), mw = async ww => {
-         const Fw = ww.trim();
-         if ("" === Fw || null !== hw) return;
-         Ew(Fw), sw(null);
-         const jw = await (0, Hw.f)(uw, Pw.id, Fw);
-         if (Ew(null), "gifted" === jw) return Lw.d.showMessage({
-           translationKey: "metaInventory:gifted",
-           params: {
-             name: Fw
-           }
-         }), void Uw();
-         sw(Dw(`metaInventory:giftError_${jw}`))
+       } = (0, KO.d)(), HO = (0, zD.b)(), [IO, uO] = (0, XO.useState)(null), [kO, aO] = (0, XO.useState)(null), [QO, LO] = (0, XO.useState)(!1), gO = (0, XO.useCallback)((() => {
+         aO(null), JO.d.getFeaturedGames(TO).then((OO => {
+           HO.current && uO(OO.slots)
+         })).catch((OO => {
+           console.error("Failed to get featured games", OO), HO.current && aO("Failed to load featured games")
+         }))
+       }), [TO, HO]);
+       (0, XO.useEffect)((() => {
+         gO()
+       }), [gO]);
+       const EO = (OO, DO) => {
+         QO || (LO(!0), JO.d.setFeaturedGame(TO, OO, DO).then((() => {
+           HO.current && gO()
+         })).catch((OO => {
+           console.error("Failed to set featured game", OO), HO.current && aO("Failed to update the featured slot")
+         })).finally((() => {
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L124-L126` → after: `L524-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L524-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L524-L535) · [Before (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L124-L126)

```diff
-         className: "PromptGenericPopup MetaInventoryGiftPopup",
-         children: [(0, qw.jsxs)("div", {
-           className: "MetaInventoryGiftPopupHead",
+         className: "FeaturedGamesPopupBody",
+         children: [(0, iO.jsx)(ED.b, {
+           role: "heading",
+           "aria-level": 1,
+           children: "Featured Games"
+         }), !IO && !kO && (0, iO.jsx)("div", {
+           className: "FeaturedGamesPopupLoader",
+           children: (0, iO.jsx)(hO.c, {})
+         }), kO && (0, iO.jsx)("div", {
+           className: "FeaturedGamesPopupError",
+           children: kO
+         }), IO && (0, iO.jsxs)(iO.Fragment, {
```

#### 14. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L128-L141` → after: `L537-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L537-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L537-L601) · [Before (L128-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L128-L141)

```diff
-             className: "MetaInventoryItemArt",
-             children: (0, qw.jsx)(dw.d, {
-               item: Pw
-             })
-           }), (0, qw.jsxs)("div", {
-             children: [(0, qw.jsx)("div", {
-               className: "PromptGenericPopupTitle SmallTextBold",
-               children: Dw("metaInventory:giftTitle", {
-                 name: (0, aw.l)(Pw.pack)
-               })
-             }), (0, qw.jsx)("div", {
-               className: "MetaInventoryItemDetail",
-               children: Dw("metaInventory:giftFree")
-             })]
+             className: "FeaturedGamesPopupSlots",
+             children: IO.map((OO => {
+               const MO = OO.schematicId === DO,
+                 TO = null === OO.schematicId,
+                 {
+                   categoryGroup: HO
+                 } = SO.$[OO.slotId];
+               return (0, iO.jsxs)("div", {
+                 className: "FeaturedGamesPopupSlot",
+                 children: [(0, iO.jsx)(PD, {
+                   preview: OO.preview,
+                   isBroken: !TO
+                 }), (0, iO.jsxs)("div", {
+                   className: "FeaturedGamesPopupSlotText",
+                   children: [(0, iO.jsxs)("div", {
+                     className: "FeaturedGamesPopupSlotLabel",
+ ... (49 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L187` → after: `L606-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L606-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L606-L611) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L187)

```diff
-     var mw = Uw(5127);
+     var XD = MO(7296),
+       pD = MO(6562),
+       wD = MO(7046),
+       CD = MO(2136);
+     const ZD = 8,
+       KD = 12;
```

#### 16. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L189-L196` → after: `L613-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L613-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L613-L635) · [Before (L189-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L189-L196)

```diff
-     function fw(ww, Pw, Uw) {
-       if (null === ww.expiresAt) return Pw("metaInventory:noExpiry");
-       if (ww.expiresAt <= Uw) return Pw("metaInventory:expired");
-       const Fw = (0, mw.b)(Math.ceil((ww.expiresAt - Uw) / 6e4));
-       return "blockPass" === ww.source ? Pw("metaInventory:expiresWithSeason", {
-         time: Fw
-       }) : Pw("metaInventory:expiresIn", {
-         time: Fw
+     function UD(OO) {
+       let {
+         customLobbies: DO,
+         favouriteLobbies: MO,
+         toggleLikeLobby: TO,
+         showReport: SO
+       } = OO;
+       const [HO, IO] = (0, XO.useState)(ZD);
+       return (0, XO.useEffect)((() => {
+         if (HO >= DO.length) return;
+         let OO = !0;
+         return (0, CD.d)().then((() => {
+           OO && IO(HO + KD)
+         })), () => {
+           OO = !1
+         }
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L199-L200` → after: `L638-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L638-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L638-L658) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L199-L200)

```diff
-     var Bw = Uw(9506),
-       zw = Uw(9514);
+     var sD = MO(7050),
+       AD = MO(7069),
+       RD = MO(7027),
+       jD = MO(2139),
+       eD = MO(7233),
+       yD = MO(3064),
+       iD = MO(2153);
+     var YD = MO(12886);
+     var WD = MO(13100);
+     const fD = (0, QD.e)() ? (0, XO.lazy)((() => Promise.all([MO.e(275), MO.e(320), MO.e(273), MO.e(324), MO.e(304)]).then((() => MO(44226))))) : null;
+ 
+     function ND() {
+       const {
+         gameNameWithVariation: OO
+       } = (0, tO.z)();
+       if ((0, XO.useEffect)(jD.t, []), OO && (0, OD.s)(OO)) return (0, iO.jsx)(lD, {
+ ... (5 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L204-L206` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L662) · [Before (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L204-L206)

```diff
-         item: Pw,
-         busy: Uw,
-         onAct: Fw
+         urlId: DO
```

#### 19. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L210-L229` → after: `L666-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L666-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L666-L701) · [Before (L210-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L210-L229)

```diff
-       } = (0, ow.F)(), uw = () => {
-         Fw(Pw)
-       };
-       switch (Pw.kind) {
-         case "xpBoost":
-           return (0, qw.jsx)(Qw.n, {
-             className: "MetaInventoryItemAction",
-             disabled: Uw,
-             onClick: uw,
-             children: Dw("metaInventory:use")
-           });
-         case "giftVoucher":
-         case "gameGold":
-           return (0, qw.jsx)(Qw.g, {
-             className: "MetaInventoryItemAction",
-             disabled: Uw,
- ... (4 more removed lines; see GitHub link above)
+       } = (0, aO.E)(), {
+         userContext: TO,
+         isUserContextUpdating: SO
+       } = (0, KO.d)(), HO = (0, XO.useMemo)((() => (0, FO.f)(DO)), [DO]);
+       (0, XO.useMemo)((() => {
+         if (null === HO) return;
+         const OO = BO.userContextManager.peekCurrentUserContext();
+         (null !== OO ? JO.d.getGame(OO, HO.schematicId) : BO.userContextManager.getCurrentUserContext().then((OO => JO.d.getGame(OO, HO.schematicId)))).catch((OO => {
+           null === (0, JO.j)(OO) && console.error(`Failed to get the custom game ${HO.schematicId}`, OO), (0, FO.d)(DO)
+         }))
+       }), [HO, DO]);
+       const [IO, uO] = (0, XO.useState)(null), kO = (0, mO.e)();
+       (0, XO.useEffect)((() => {
+         if (null !== HO || SO) return;
+         let OO = !0;
+         return JO.d.getGameByUrlId(TO, DO).then((TO => {
+ ... (20 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L235-L238` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L707-L708) · [Before (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L235-L238)

```diff
-         stack: Pw,
-         busy: Uw,
-         newIds: Dw,
-         onAct: uw
+         gameNameWithVariation: NO,
+         knownCustomGame: lO = null
```

#### 21. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L242-L283` → after: `L712-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L712-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L712-L768) · [Before (L242-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L242-L283)

```diff
-       } = (0, ow.F)(), [pw, Lw] = (0, Fw.useState)(!1), [Kw] = Pw.items, tw = Pw.items.some((ww => Dw.has(ww.id))), {
-         title: ew,
-         detail: hw
-       } = (0, dw.h)(Kw, jw), Ew = () => {
-         Lw((ww => !ww))
-       };
-       return (0, qw.jsxs)("div", {
-         className: "MetaInventoryItem",
-         onClick: Ew,
-         children: [tw && (0, qw.jsx)("span", {
-           className: "MetaInventoryItemNew",
-           children: jw("metaInventory:new")
-         }), (0, qw.jsxs)("div", {
-           className: "MetaInventoryItemArt",
-           children: [(0, qw.jsx)(dw.d, {
-             item: Kw
- ... (26 more removed lines; see GitHub link above)
+       } = (0, aO.E)();
+       (0, kD.f)();
+       const hO = (0, kD.j)(),
+         {
+           userContext: BO,
+           isUserContextUpdating: mO
+         } = (0, KO.d)(),
+         FO = (0, RD.f)(),
+         VO = (0, oO.useNavigatePreserveSearch)(),
+         OD = (0, tO.z)(),
+         QD = (0, XO.useMemo)((() => NO ? {
+           gameNameWithVariation: NO
+         } : OD), [NO, OD]),
+         zD = (0, HD.n)(QD),
+         ED = (0, XO.useMemo)((() => {
+           const OO = (0, WD.x)(zD.gameNameWithVariation);
+ ... (41 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L286-L288` → after: `L811-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L811-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L811-L824) · [Before (L286-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L286-L288)

```diff
-             item: Kw,
-             busy: Uw,
-             onAct: uw
+             className: "GameInformationButton",
+             padDefaultFocus: LM,
+             disabled: PD.requested,
+             onClick: () => {
+               wM()
+             },
+             children: (0, iO.jsxs)("div", {
+               className: "GameInformationButtonInner",
+               children: [LM && !PD.requested && (0, iO.jsxs)(iO.Fragment, {
+                 children: [(0, iO.jsx)(rO.b, {
+                   name: "play"
+                 }), " "]
+               }), (0, yD.d)(dO, PD, "homePage:quickPlay")]
+             })
```

#### 23. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L290` → after: `L826-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L826-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L826-L1309) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L290)

```diff
-         })]
+         });
+       (0, XO.useEffect)((() => {
+         if (!lD || mO) return;
+         let OO = !0;
+         const DO = (0, DD.w)(ED.gameNameWithVariation);
+         return JO.d.getGame(BO, DO).then((DO => {
+           OO && (DO.takenDown ? BD({
+             ownGame: DO
+           }) : uM(DO))
+         })).catch((DO => {
+           const MO = null !== (0, JO.j)(DO);
+           MO || console.error("Failed to get Custom Game information", DO), OO && (MO ? BD({
+             ownGame: null
+           }) : (0, oO.navigateToHomePage)())
+         })), JO.d.getFavouriteGames(BO).then((MO => {
+           OO && FD((OO => ({
+ ... (468 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L296` → after: `L1315-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1315-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L1315-L1317) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L296)

```diff
-         boost: Pw
+         variation: DO,
+         isSelected: MO,
+         children: SO
```

#### 25. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L298-L306` → after: `L1319-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1319-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L1319-L1346) · [Before (L298-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L298-L306)

```diff
-       const {
-         t: Uw
-       } = (0, ow.F)();
-       return (0, qw.jsx)("span", {
-         className: "MetaInventorySectionNote",
-         children: Uw("metaInventory:running", {
-           multiplier: Pw.multiplier,
-           minutes: Math.max(1, Math.ceil(Pw.endsInMs / 6e4))
-         })
+       const aO = aD.c[DO],
+         LO = (0, IO.l)(DO, (0, IO.m)(aO)),
+         gO = (0, HO.h)(LO),
+         zO = (0, uO.e)([(0, IO.i)(DO, (0, IO.d)(aO))]);
+       return (0, iO.jsxs)(TO.b, {
+         as: oO.LinkPreserveSearch,
+         level: 3,
+         surface: "raised",
+         to: (0, WO.A)(DO),
+         replace: !0,
+         className: PO()("GameInformationVariation", kO.i, {
+           SelectedGameInformationVariation: MO
+         }),
+         onClick: OO => {
+           if (!(0, VO.e)(OO)) return;
+           const MO = (0, wO.o)(DO);
+ ... (12 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L312-L317` → after: `L1369-L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1369-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L1369-L1370) · [Before (L312-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L312-L317)

```diff
-         title: Pw,
-         stacks: Uw,
-         busy: Fw,
-         newIds: Dw,
-         onAct: uw,
-         note: jw
+         info: DO,
+         className: MO
```

#### 27. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L319-L331` → after: `L1372-L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1372-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L1372-L1407) · [Before (L319-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L319-L331)

```diff
-       return 0 === Uw.length ? null : (0, qw.jsxs)("section", {
-         className: "MetaInventorySection",
-         children: [(0, qw.jsxs)("h2", {
-           className: "MetaInventorySectionTitle SmallTextBold",
-           children: [Pw, jw]
-         }), (0, qw.jsx)("div", {
-           className: "MetaInventoryGrid",
-           children: Uw.map((ww => (0, qw.jsx)(iw, {
-             stack: ww,
-             busy: Fw,
-             newIds: Dw,
-             onAct: uw
-           }, ww.key)))
+       const {
+         statusText: TO,
+         rowText: SO
+       } = (0, zO.d)();
+       return (0, EO.jsxs)("div", {
+         className: gO()("GameApprovalInfoDetails", MO),
+         children: [(0, EO.jsxs)("div", {
+           className: gO()("GameApprovalInfoSummary", DO.overallPassed ? "Passed" : "Failed"),
+           children: [(0, EO.jsx)(QO.b, {
+             name: DO.overallPassed ? "circle-check" : "circle-xmark"
+           }), (0, EO.jsx)("span", {
+             children: TO(DO.status)
+           })]
+         }), DO.rows.length > 0 && (0, EO.jsx)("div", {
+           className: "GameApprovalInfoRows",
+           children: DO.rows.map((OO => {
+ ... (20 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L336` → after: `L1415-L1431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1415-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L1415-L1431) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L336)

```diff
-     function Gw() {
+     function wO(OO) {
+       XO.NotificationProvider.showCustomPopup({
+         body: () => (0, EO.jsx)(CO, {
+           ...OO
+         }),
+         middleScreenPopupClassName: "ApprovalInfoPopup",
+         onClose: () => {},
+         unlockPointerKey: "approvalInfoPopup"
+       })
+     }
+ 
+     function CO(OO) {
+       let {
+         schematicId: DO,
+         canOverride: MO,
+         onApprovalChanged: LO
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L339-L342` → after: `L1434-L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1434-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L1434-L1442) · [Before (L339-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L339-L342)

```diff
-       } = (0, ow.F)(), Pw = (0, ew.useNavigatePreserveSearch)(), Uw = (0, Dw.t)(), {
-         userContext: Ww,
-         isUserContextUpdating: nw
-       } = (0, Zw.b)(), aw = (0, Hw.B)(Ww), Aw = (0, Hw.o)(), [lw, dw] = (0, Fw.useState)(!1);
+       } = (0, xO.E)(), {
+         userContext: zO
+       } = (0, uO.d)(), XO = (0, IO.b)(), [wO, CO] = (0, TO.useState)(null), [ZO, KO] = (0, TO.useState)(null), [UO, sO] = (0, TO.useState)(!1), AO = (0, TO.useCallback)((() => {
+         KO(null), HO.d.getGameApprovalInfo(zO, DO).then((OO => {
+           XO.current && CO(OO)
+         })).catch((OO => {
+           console.error("Failed to get game approval info", OO), XO.current && KO(gO("studio:approvalLoadFailed"))
+         }))
+       }), [zO, DO, XO, gO]);
```

#### 30. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L344-L352` → after: `L1444-L1453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1444-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L1444-L1453) · [Before (L344-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L344-L352)

```diff
-         jw.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), (0, Bw.e)()
-       }), [Uw.key]);
-       const mw = () => {
-         const ww = (0, ew.getPreviousLocation)();
-         null === ww || ww.startsWith("/play") ? Pw((0, uw.j)({
-           name: Ww.getPlayerName()
-         })) : Pw(-1)
+         AO()
+       }), [AO]);
+       const RO = OO => {
+         UO || (sO(!0), HO.d.setGameApproval(zO, DO, OO).then((() => {
+           null === LO || void 0 === LO || LO(), XO.current && AO()
+         })).catch((OO => {
+           console.error("Failed to set game approval", OO)
+         })).finally((() => {
+           XO.current && sO(!1)
+         })))
```

#### 31. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L410-L466` → after: `L1456-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1456-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L1456-L1512) · [Before (L410-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L410-L466)

```diff
-         className: "MetaInventoryPage",
-         children: [(0, qw.jsx)("div", {
-           className: "MetaInventoryPageBackground",
-           children: (0, qw.jsx)("div", {
-             className: "MetaInventoryPageBackgroundTexture",
-             style: {
-               backgroundImage: `url(${pw})`
-             }
-           })
-         }), (0, qw.jsx)("div", {
-           className: "MetaInventoryPageHeader",
-           children: (0, qw.jsx)(hw.b, {
-             onClick: mw,
-             children: ww("general:back")
-           })
-         }), (0, qw.jsxs)("div", {
- ... (41 more removed lines; see GitHub link above)
+         className: "ApprovalInfoPopupBody",
+         children: [(0, EO.jsx)(pO.b, {
+           role: "heading",
+           "aria-level": 1,
+           children: gO("studio:approvalTitle")
+         }), !wO && !ZO && (0, EO.jsx)("div", {
+           className: "ApprovalInfoPopupLoader",
+           children: (0, EO.jsx)(kO.c, {})
+         }), ZO && (0, EO.jsx)("div", {
+           className: "ApprovalInfoPopupError",
+           children: ZO
+         }), wO && (0, EO.jsxs)(EO.Fragment, {
+           children: [(0, EO.jsx)(PO, {
+             info: wO
+           }), MO && (0, EO.jsxs)("div", {
+             className: "ApprovalInfoPopupActions",
+ ... (41 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L486` → after: `L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L1520) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L486)

```diff
-   9506: (ww, Pw, Uw) => {
+   9492: (OO, DO, MO) => {
```

#### 33. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L488-L489` → after: `L1522-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1522-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L1522-L1523) · [Before (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L488-L489)

```diff
-       e: () => Kw,
-       h: () => Lw
+       c: () => uO,
+       d: () => IO
```

#### 34. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L491-L496` → after: `L1525-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1525-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L1525-L1534) · [Before (L491-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L491-L496)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(459),
-       uw = Uw(1392),
-       jw = Uw(1409),
-       pw = Uw(1813),
-       ow = Uw(5315);
+     var TO = MO(390),
+       SO = MO(1489);
+     const HO = {
+       manuallyApproved: "studio:approvalStatusManuallyApproved",
+       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
+       manuallyDenied: "studio:approvalStatusManuallyDenied",
+       autoApproved: "studio:approvalStatusAutoApproved",
+       notApproved: "studio:approvalStatusNotApproved",
+       notIndexed: "studio:approvalStatusNotIndexed"
+     };
```

#### 35. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L499-L512` → after: `L1537-L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1537-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L1537-L1599) · [Before (L499-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L499-L512)

```diff
-       const ww = (0, uw.i)();
-       if (function() {
-           const [ww, Pw] = (0, Fw.useState)((() => pw.NotificationProvider.hasPopup()));
-           return (0, Fw.useEffect)((() => {
-             const ww = () => {
-               Pw(pw.NotificationProvider.hasPopup())
-             };
-             return ww(), pw.NotificationProvider.subscribePopupChanges(ww)
-           }), []), ww
-         }()) return "other";
-       if (0 === ww.length) return null;
-       if ((0, jw.k)(ww)) return "hub";
-       const Pw = (0, jw.p)(ww);
-       return Pw === Dw.p.SETTINGS ? "settings" : Pw === Dw.p.SEASON_PASS && (0, ow.F)() ? "blockPass" : "other"
+       const {
+         t: OO,
+         selectedLanguage: DO
+       } = (0, SO.E)();
+       return {
+         statusText: DO => OO(HO[DO]),
+         rowText: MO => {
+           const HO = (OO, MO) => (0, TO.ib)((0, SO.q)(DO.code, OO), 0, MO),
+             IO = (DO, MO) => null === MO ? DO : OO("studio:approvalWithMinDays", {
+               value: DO,
+               days: MO
+             });
+           switch (MO.kind) {
+             case "ownerAccountAge": {
+               const DO = MO.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+               return {
+ ... (47 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L516-L518` → after: `L1610-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1610-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L1610-L1618) · [Before (L516-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L516-L518)

```diff
-       uw.b.close({
-         gameState: "landingPage"
-       })
+       const [OO, DO] = (0, TO.useState)(!1);
+       return (0, TO.useLayoutEffect)((() => {
+         let OO = !0;
+         return (0, SO.d)().then((() => {
+           OO && DO(!0)
+         })), () => {
+           OO = !1
+         }
+       }), []), OO
```

#### 37. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L521-L529` → after: `L1621-L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1621-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L1621-L1680) · [Before (L521-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L521-L529)

```diff
-   9514: (ww, Pw, Uw) => {
-     function Fw(ww) {
-       switch (ww.kind) {
-         case "giftVoucher":
-           return `voucher:${ww.pack}`;
-         case "xpBoost":
-           return `boost:${ww.multiplier}:${ww.minutes}`;
-         case "gameGold":
-           return `gold:${ww.currency}:${ww.amount}`
+   13100: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => PO,
+       h: () => XO,
+       l: () => xO,
+       p: () => wO,
+       t: () => pO,
+       x: () => CO
+     });
+     var TO = MO(685),
+       SO = MO(372),
+       HO = MO(355),
+       IO = MO(13104),
+       uO = MO(390);
+     const kO = {
+       skyblock: [IO.b]
+ ... (44 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L533-L538` → after: `L1684-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1684-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L1684-L1701) · [Before (L533-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L533-L538)

```diff
-     function Dw(ww) {
-       const Pw = new Map;
-       for (const Dw of ww) {
-         var Uw;
-         const ww = Fw(Dw);
-         Pw.set(ww, [...null !== (Uw = Pw.get(ww)) && void 0 !== Uw ? Uw : [], Dw])
+     function XO(OO, DO) {
+       const MO = QO.g[OO.schematicId];
+       return {
+         listedVariations: [],
+         backgroundImage: (0, LO.f)(OO, "large"),
+         badges: [],
+         category: OO.gameCategory,
+         title: void 0 !== (null === MO || void 0 === MO ? void 0 : MO.title) ? DO(MO.title) : OO.name,
+         variationTitle: null,
+         description: void 0 !== (null === MO || void 0 === MO ? void 0 : MO.description) ? DO(MO.description) : OO.description,
+         ownerSocialPreviewWithoutLocation: "owner" in OO ? OO.owner : null,
+         ccu: OO.ccu,
+         favourites: OO.favourites,
+         isFavourite: null,
+         useRejoinLastLobbyButton: "persistWorld" in OO ? OO.persistWorld : null,
+         showWorldsInsteadOfCustomLobbies: !1,
+ ... (2 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L540-L547` → after: `L1703-L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1703-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L1703-L1737) · [Before (L540-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L540-L547)

```diff
-       return [...Pw.entries()].map((ww => {
-         let [Pw, Uw] = ww;
-         return {
-           key: Pw,
-           items: [...Uw].sort(((ww, Pw) => {
-             var Uw, Fw;
-             return (null !== (Uw = ww.expiresAt) && void 0 !== Uw ? Uw : 1 / 0) - (null !== (Fw = Pw.expiresAt) && void 0 !== Fw ? Fw : 1 / 0) || ww.createdAt - Pw.createdAt
-           }))
+     }
+ 
+     function pO(OO, DO, MO, HO) {
+       var IO;
+       const uO = OO => {
+           const MO = (0, TO.w)(OO),
+             SO = DO.find((DO => "custom" === DO.type ? DO.schematicId === MO : DO.gameNameWithVariation === OO));
+           return SO ? [...SO.recentLobbies] : []
+         },
+         kO = (0, zO.getRecentGameNameWithVariationLobbiesKey)(OO),
+         aO = null !== (IO = gO.g.getItem(kO)) && void 0 !== IO ? IO : [],
+         QO = [...uO(OO), ...aO],
+         LO = [];
+       for (const TO of QO)(0, SO.H)(TO) && !LO.includes(TO) && LO.push(TO);
+       let EO = QO;
+       if (MO) {
+ ... (19 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L549` → after: `L1739-L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1739-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L1739-L1740) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L549)

```diff
-       }))
+         return null
+       }(OO) : null) && void 0 !== MO ? MO : null === (TO = QO.c[OO]) || void 0 === TO ? void 0 : TO.listedVariations) && void 0 !== DO ? DO : null
```

#### 41. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L552-L553` → after: `L1753-L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1753-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L1753-L1837) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L552-L553)

```diff
-       b: () => Dw
-     })
+       d: () => xO,
+       g: () => XO
+     });
+     var TO = MO(662),
+       SO = MO(861),
+       HO = MO(685),
+       IO = MO(1309),
+       uO = MO(372),
+       kO = MO(2601),
+       aO = MO(3073),
+       QO = MO(1989),
+       LO = MO(1804),
+       gO = MO(1415),
+       zO = MO(12880),
+       EO = MO(2005),
+       PO = MO(2028);
+ ... (69 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L555-L557` → after: `L1839-L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1839-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/174.js#L1839-L1891) · [Before (L555-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/174.js#L555-L557)

```diff
-   9491: () => {},
-   9498: ww => {
-     ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
+   12880: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => HO,
+       f: () => kO,
+       g: () => IO,
+       j: () => QO,
+       l: () => LO,
+       p: () => zO,
+       r: () => gO
+     });
+     var TO = MO(861),
+       SO = MO(7078);
+ 
+     function HO(OO) {
+       return IO(OO) === TO.d.gameOrPluginOnPlayerAuthRejected.code
+     }
+ ... (37 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/175.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/175.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9)

#### 1. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L4)

```diff
-   9504: (ww, Pw, Uw) => {
+   38667: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L7` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L8-L11) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L7)

```diff
-       h: () => ow
+       e: () => QO,
+       h: () => uO,
+       i: () => LO,
+       j: () => IO
```

#### 3. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L9-L12` → after: `L13-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L13-L15) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L9-L12)

```diff
-     var Fw = Uw(5028),
-       Dw = Uw(4109),
-       uw = Uw(5183),
-       jw = Uw(1428);
+     var TO = MO(2341);
+     let SO = !1;
+     const HO = [];
```

#### 4. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L15-L25` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L18-L20) · [Before (L15-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L15-L25)

```diff
-       let {
-         item: Pw
-       } = ww;
-       if ("giftVoucher" === Pw.kind) {
-         const ww = (0, Fw.b)(Pw.pack);
-         return null === ww ? null : (0, jw.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: ww,
-           alt: "",
-           draggable: !1
-         })
+       if (OO !== SO) {
+         SO = OO;
+         for (const OO of HO) OO()
```

#### 5. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L71-L78` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L25) · [Before (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L71-L78)

```diff
-       switch (ww.kind) {
-         case "giftVoucher":
-           return `voucher:${ww.pack}`;
-         case "xpBoost":
-           return `boost:${ww.multiplier}:${ww.minutes}`;
-         case "gameGold":
-           return `gold:${ww.currency}:${ww.amount}`
-       }
+       HO.push(OO)
```

#### 6. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L81-L97` → after: `L28-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L28-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L28-L34) · [Before (L81-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L81-L97)

```diff
-     function Dw(ww) {
-       const Pw = new Map;
-       for (const Dw of ww) {
-         var Uw;
-         const ww = Fw(Dw);
-         Pw.set(ww, [...null !== (Uw = Pw.get(ww)) && void 0 !== Uw ? Uw : [], Dw])
-       }
-       return [...Pw.entries()].map((ww => {
-         let [Pw, Uw] = ww;
-         return {
-           key: Pw,
-           items: [...Uw].sort(((ww, Pw) => {
-             var Uw, Fw;
-             return (null !== (Uw = ww.expiresAt) && void 0 !== Uw ? Uw : 1 / 0) - (null !== (Fw = Pw.expiresAt) && void 0 !== Fw ? Fw : 1 / 0) || ww.createdAt - Pw.createdAt
-           }))
-         }
- ... (1 more removed lines; see GitHub link above)
+     function kO() {
+       return SO
+     }
+     const aO = [];
+ 
+     function QO() {
+       for (const OO of aO) OO()
```

#### 7. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L119-L131` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L38-L39) · [Before (L119-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L119-L131)

```diff
-       var Pw;
-       let {
-         onRenamed: Uw,
-         passEscape: Qw = !1,
-         autoFocus: hw = !1
-       } = ww;
-       const {
-         t: Ew
-       } = (0, uw.F)(), {
-         userContext: Zw
-       } = (0, ow.b)(), [gw, Ww] = (0, Fw.useState)(null !== (Pw = Zw.getPlayerName()) && void 0 !== Pw ? Pw : ""), [nw, sw] = (0, Fw.useState)(null), [aw, Aw] = (0, Fw.useState)(!1), lw = (0, Fw.useRef)(null), dw = (0, Fw.useRef)(Uw);
-       dw.current = Uw;
-       const Hw = (0, Fw.useRef)(!0);
+       aO.push(OO)
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L133-L195` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L41-L43) · [Before (L133-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L133-L195)

```diff
-       function qw(ww) {
-         ww !== gw && ((0, Dw.l)(ww) ? (ww = (0, Dw.p)(ww), sw(Ew("homePage:nameCharacters"))) : sw(null), lw.current && (lw.current.value = ww), Ww(ww))
-       }
-       return (0, Fw.useEffect)((() => (Hw.current = !0, () => {
-         Hw.current = !1
-       })), []), (0, Fw.useEffect)((() => {
-         var ww;
-         Ww(null !== (ww = Zw.getPlayerName()) && void 0 !== ww ? ww : "")
-       }), [Zw]), (0, Fw.useEffect)((() => {
-         var ww;
-         hw && (null === (ww = lw.current) || void 0 === ww || ww.focus())
-       }), []), (0, ew.jsxs)(ew.Fragment, {
-         children: [(0, ew.jsxs)("div", {
-           className: "EnterAccNameDivWrapper",
-           "data-pad-initial-area": !0,
-           children: [(0, ew.jsxs)("div", {
- ... (47 more removed lines; see GitHub link above)
+     function gO() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
+       return SO || (0, TO.isTextEntry)(OO)
```

#### 9. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L198` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L46) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L198)

```diff
-   38325: (ww, Pw, Uw) => {
+   12580: (OO, DO, MO) => {
```

#### 10. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L201` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L49) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L201)

```diff
-       f: () => Kw
+       i: () => HO
```

#### 11. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L203-L237` → after: `L51-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L51-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L51-L54) · [Before (L203-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L203-L237)

```diff
-     var Fw = Uw(1527),
-       Dw = Uw(127),
-       uw = Uw(7225),
-       jw = Uw(1455),
-       pw = Uw(1943),
-       ow = Uw(1853),
-       Lw = Uw(1428);
- 
-     function Kw(ww) {
-       return Dw.featureFlags.useLogin && (null !== ww.loggedInInfo || ww.isLoggedIn())
-     }
- 
-     function tw(ww) {
-       let {
-         className: Pw
-       } = ww;
- ... (19 more removed lines; see GitHub link above)
+     var TO = MO(2576);
+     const SO = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       HO = OO => "string" === typeof OO.icon && "" !== OO.icon && "string" === typeof OO.keycode && SO.test(OO.keycode),
+       IO = OO => "Space" === OO ? "_" : TO.d[OO]
```

#### 12. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L239-L241` → after: `L56-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L56-L60) · [Before (L239-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L239-L241)

```diff
-   41627: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       default: () => DU
+   41819: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => HO,
+       h: () => IO,
+       i: () => uO
```

#### 13. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L243-L274` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L62-L63) · [Before (L243-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L243-L274)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(2030),
-       uw = Uw(821),
-       jw = Uw(472),
-       pw = Uw(2140),
-       ow = Uw(1591),
-       Lw = Uw(2050),
-       Kw = Uw(1998),
-       tw = Uw(5465);
-     const ew = {
-       retries: 2,
-       minTimeout: 2e3
-     };
-     var Qw = Uw(1448),
-       hw = Uw(2138),
-       Ew = Uw(1455),
- ... (16 more removed lines; see GitHub link above)
+     let TO = !1;
+     const SO = [];
```

#### 14. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L276-L298` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L65-L66) · [Before (L276-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L276-L298)

```diff
-     function Yw(ww) {
-       let {
-         status: Pw,
-         shownName: Uw,
-         onRetry: Fw
-       } = ww;
-       const {
-         t: Dw
-       } = (0, gw.F)();
-       return (0, zw.jsxs)("div", {
-         className: "PlayerProfileCentredMessage PlayerProfileError",
-         children: [(0, zw.jsx)(fw.b, {
-           name: "face-dizzy"
-         }), (0, zw.jsx)("div", {
-           className: "PlayerProfileErrorText",
-           children: "notFound" === Pw ? Dw("socialBar:playerNotFound", {
- ... (7 more removed lines; see GitHub link above)
+     function HO() {
+       return TO
```

#### 15. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L303-L325` → after: `L70-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L70-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L70-L73) · [Before (L303-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L303-L325)

```diff
-       let {
-         icon: Pw,
-         label: Uw,
-         value: Fw,
-         tone: Dw
-       } = ww;
-       return (0, zw.jsxs)(Sw.d, {
-         level: 3,
-         className: `PlayerProfileStat PlayerProfileStat--${Dw}`,
-         children: [(0, zw.jsx)(fw.b, {
-           name: Pw,
-           className: "PlayerProfileStatIcon"
-         }), (0, zw.jsxs)("div", {
-           className: "PlayerProfileStatText",
-           children: [(0, zw.jsx)("div", {
-             className: "PlayerProfileStatLabel SmallTextLight",
- ... (7 more removed lines; see GitHub link above)
+       if (TO === OO) return !1;
+       TO = OO;
+       for (const DO of SO) DO();
+       return !0
```

#### 16. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L330-L342` → after: `L77-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L77-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L77-L115) · [Before (L330-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L330-L342)

```diff
-       var Pw;
-       let {
-         profile: Uw
-       } = ww;
-       const {
-         t: Fw,
-         selectedLanguage: Dw
-       } = (0, gw.F)();
-       let uw = Fw("homePage:profileUnknown");
-       if (Uw.lastOnline) {
-         const ww = (0, gw.r)(Dw.code, "homePage:profileTimeAgo");
-         uw = Fw("homePage:profileTimeAgo", {
-           time: (0, jw.fb)(ww, Uw.lastOnline, Date.now())
+       SO.push(OO)
+     }
+   },
+   42568: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => TO
+     });
+     class TO {
+       constructor(OO) {
+         this.events = OO, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
+       }
+       addSample(OO, DO) {
+         if (null === OO) return this.recent.length = 0, void this.endEpisode(DO);
+         if (this.sampleSum += OO, this.sampleCount++, this.recent.push(OO), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, OO), this.episode.sum += OO, this.episode.count++), this.recent.length < 5) ret … [truncated]
+         const MO = function(OO) {
+           let DO = 0;
+ ... (23 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L345-L375` → after: `L118-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L118-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L118-L123) · [Before (L345-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L345-L375)

```diff
-       let pw = Fw("homePage:profileUnknown");
-       Uw.accountCreatedAt && (pw = new Date(Uw.accountCreatedAt).toLocaleDateString(void 0, {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       }));
-       const ow = null !== (Pw = Uw.matchesPlayed) && void 0 !== Pw ? Pw : 0;
-       return (0, zw.jsxs)("div", {
-         className: "PlayerProfileStats",
-         children: [!0 !== Uw.timePlayedHidden && (0, zw.jsx)(iw, {
-           tone: "indigo",
-           icon: "hourglass",
-           label: Fw("homePage:profileTimePlayed"),
-           value: (0, kw.b)(Uw.totalPlayMinutes)
-         }), (0, zw.jsx)(iw, {
-           tone: "teal",
- ... (15 more removed lines; see GitHub link above)
+       getTags() {
+         return null === this.minWindowAvg ? null : {
+           fps_min_bucket: SO(this.minWindowAvg),
+           fps_avg_bucket: SO(this.sampleSum / this.sampleCount)
+         }
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L380-L407` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L127) · [Before (L380-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L380-L407)

```diff
-       let {
-         releasedGames: Pw
-       } = ww;
-       const {
-         t: Uw
-       } = (0, gw.F)();
-       return (0, zw.jsxs)("div", {
-         className: "PlayerProfileGames",
-         children: [(0, zw.jsx)("div", {
-           className: "PlayerProfileSectionTitle SmallTextBold",
-           children: Uw("homePage:profileReleasedGames")
-         }), 0 === Pw.length && (0, zw.jsx)("div", {
-           className: "PlayerProfileNoGames",
-           children: Uw("homePage:profileNoReleasedGames")
-         }), Pw.length > 0 && (0, zw.jsx)("div", {
-           className: "PlayerProfileGamesGrid",
- ... (12 more removed lines; see GitHub link above)
+       return OO < 15 ? "<15" : OO < 30 ? "15-30" : OO < 50 ? "30-50" : "50+"
```

#### 19. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L417-L430` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L130-L131) · [Before (L417-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L417-L430)

```diff
-     function rw(ww, Pw, Uw) {
-       const Fw = [];
-       for (let Dw = Uw - (0, yw.q)(Uw); Dw + yw.d > Pw; Dw -= yw.d) {
-         const uw = [];
-         for (let Fw = Dw; Fw < Dw + yw.d; Fw++) uw.push(Fw < Pw || Fw > Uw ? null : {
-           day: Fw,
-           played: ww.has(Fw)
-         });
-         Fw.push({
-           start: Dw,
-           days: uw
-         })
-       }
-       return Fw
+     function HO(OO) {
+       return Math.round(10 * OO) / 10
```

#### 20. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L432-L436` → after: `L133-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L133-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L133-L138) · [Before (L432-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L432-L436)

```diff
-     const Iw = {
-       anyone: "homePage:profileVisibilityAnyone",
-       friends: "homePage:profileVisibilityFriends",
-       self: "homePage:profileVisibilitySelf"
-     };
+   },
+   42541: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => SO
+     });
+     var TO = MO(1665);
```

#### 21. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L439-L457` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L141) · [Before (L439-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L439-L457)

```diff
-       return ww instanceof HTMLElement && void 0 !== ww.dataset.day ? {
-         element: ww,
-         day: Number(ww.dataset.day)
-       } : null
-     }
-     const Nw = (0, Fw.memo)((function(ww) {
-         var Pw, Uw, Dw, uw;
-         let {
-           playDays: pw,
-           hidden: ow,
-           extraPlayedDay: Lw,
-           visibility: Kw,
-           onVisibilityChange: tw,
-           userContext: ew,
-           ownStreak: Qw,
-           streakSaveWaitMs: hw,
- ... (3 more removed lines; see GitHub link above)
+       if ("error" === OO.type) {
```

#### 22. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L459-L468` → after: `L143-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L143-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L143-L250) · [Before (L459-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L459-L468)

```diff
-           t: Ww,
-           selectedLanguage: nw
-         } = (0, gw.F)(), [sw, aw] = (0, Fw.useState)("last12Months"), [Aw, lw] = (0, Fw.useState)(null), [dw, Hw] = (0, Fw.useState)(null), {
-           played: qw,
-           lastDay: Mw
-         } = (0, Fw.useMemo)((() => {
-           const ww = new Set((0, yw.n)(pw));
-           return null !== Lw && ww.add(Lw), {
-             played: ww,
-             lastDay: Math.max((0, yw.m)(), ...ww)
+           error: DO,
+           filename: MO
+         } = OO;
+         return DO instanceof Error && (MO.startsWith(window.location.origin) || MO.startsWith("wasm://"))
+       }
+       const DO = OO.reason;
+       if (DO instanceof Error) {
+         var MO;
+         const OO = `${DO.name}: ${DO.message}`;
+         return !(0, TO.n)(null !== (MO = DO.stack) && void 0 !== MO ? MO : "") && !(0, TO.j)(OO) && !(0, TO.m)(OO)
+       }
+       return "string" === typeof DO && !(0, TO.j)(DO)
+     }
+   },
+   42545: (OO, DO, MO) => {
+     MO.d(DO, {
+ ... (92 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L470-L493` → after: `L252-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L252-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L252-L268) · [Before (L470-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L470-L493)

```diff
-         }), [pw, Lw]), fw = (0, Fw.useMemo)((() => new Set(null === Qw || void 0 === Qw ? void 0 : Qw.savedPlayDays)), [null === Qw || void 0 === Qw ? void 0 : Qw.savedPlayDays]), Bw = (0, Fw.useMemo)((() => new Set(null === Qw || void 0 === Qw ? void 0 : Qw.frozenPlayDays)), [nu … [truncated]
-           if (!kw) return null;
-           const ww = function(ww, Pw) {
-             let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-             for (let Fw = Pw - 1; Fw >= Pw - Uw; Fw--)
-               if (!ww.has(Fw)) return ww.has(Fw - 1) ? Fw : null;
-             return null
-           }(new Set((0, yw.n)(pw)), Mw);
-           return null !== ww && null !== Ew && ww >= Ew.first && ww <= Ew.last ? null : ww
-         }), [kw, pw, Mw, Ew]), Gw = null !== xw || null !== iw, [vw, Cw] = (0, Fw.useState)(0), Nw = (0, Fw.useMemo)((() => {
-           var ww;
-           const Pw = null === Ew ? null : null !== (ww = Ew.endedAt) && void 0 !== ww ? ww : Date.now(),
-             Uw = Math.max(Date.now() + hw, null === Pw ? 0 : Pw + 3e5);
-           return Uw > Date.now() ? Uw : null
-         }), [hw, Ew, pw, vw]);
-         (0, Fw.useEffect)((() => {
- ... (8 more removed lines; see GitHub link above)
+         };
+         OO.addEventListener("pointerdown", TO, MO), OO.addEventListener("pointermove", TO, MO), OO.addEventListener("pointerup", TO, MO), OO.addEventListener("pointercancel", (OO => {
+           this.pointersDown.delete(OO.pointerId)
+         }), MO), OO.addEventListener("focusin", (OO => {
+           this.updateTyping(AO(OO))
+         }), MO), OO.addEventListener("focusout", (OO => {
+           this.updateTyping(OO.relatedTarget)
+         }), MO), OO.addEventListener("blur", (DO => {
+           DO.target === OO && this.releaseAll()
+         }), MO), DO.addEventListener("visibilitychange", (() => {
+           DO.hidden && this.releaseAll()
+         })), DO.addEventListener("pointerlockchange", (() => {
+           const OO = null !== DO.pointerLockElement;
+           if (OO !== this.pointerLocked) {
+             this.pointerLocked = OO;
+             const DO = this.source.now();
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L495-L703` → after: `L270-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L270-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L270-L276) · [Before (L495-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L495-L703)

```diff
-         }), [Nw, Gw, Zw]);
-         const bw = (0, Fw.useCallback)(((ww, Pw) => {
-             Hw(null === ww ? null : {
-               refusal: ww,
-               day: Pw
-             })
-           }), []),
-           [wP, PP] = (0, Fw.useState)(null),
-           UP = null === dw || null === xw || dw.day !== xw && "dayChanged" !== dw.refusal || "inGame" === dw.refusal && null === Nw ? null : dw.refusal,
-           FP = (0, yw.r)(Mw),
-           {
-             weeks: DP,
-             daysPlayed: uP,
-             streak: jP
-           } = (0, Fw.useMemo)((() => {
-             const {
- ... (193 more removed lines; see GitHub link above)
+         }))
+       }
+       keyDown(OO, DO) {
+         const MO = (0, pO.f)(OO);
+         if (0 === this.held[MO]) {
+           const OO = this.source.now();
+           this.press(MO, DO, OO) && this.updateActionBits(OO)
```

#### 25. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L705-L719` → after: `L278-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L278-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L278-L374) · [Before (L705-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L705-L719)

```diff
-       },
-       wP = (Object.keys(bw), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);
- 
-     function PP(ww) {
-       if ("string" !== typeof ww) return null;
-       const Pw = ww.indexOf(":"),
-         Uw = ww.slice(0, Pw),
-         Fw = ww.slice(Pw + 1);
-       return Pw <= 0 || ! function(ww) {
-         return "string" === typeof ww && Object.prototype.hasOwnProperty.call(bw, ww)
-       }(Uw) || ! function(ww) {
-         return "string" === typeof ww && wP.test(ww)
-       }(Fw) ? null : {
-         family: Uw,
-         month: Fw
+       }
+       keyUp(OO) {
+         const DO = this.source.now();
+         this.release(OO, DO) && this.updateActionBits(DO)
+       }
+       setMouseButtons(OO, DO, MO) {
+         const TO = OO ^ this.mouseButtons;
+         if (0 === TO) return;
+         const SO = TO & OO;
+         this.gameButtons = this.gameButtons & ~SO & OO | (MO ? SO : 0), this.mouseButtons = OO, this.mouseShortcut = DO;
+         for (const [HO, IO] of UO) 0 !== (TO & HO) && (0 === (OO & HO) ? this.keyUp((0, pO.f)(IO)) : !this.typing && this.source.isInPlay() && this.keyDown(IO, DO))
+       }
+       reconcile() {
+         const OO = this.playStateChangedAtMs,
+           DO = this.typingTarget;
+         if (this.updateTyping(function(OO) {
+ ... (81 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L724` → after: `L379-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L379-L380) · [Before (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L724)

```diff
-       return null !== PP(ww)
+       var DO;
+       return null !== (DO = OO.composedPath()[0]) && void 0 !== DO ? DO : OO.target
```

#### 27. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L727-L728` → after: `L383-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L383-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L383-L386) · [Before (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L727-L728)

```diff
-     function FP(ww) {
-       return bw[PP(ww).family]
+     function RO(OO, DO) {
+       return OO.push(DO), () => {
+         const MO = OO.indexOf(DO); - 1 !== MO && OO.splice(MO, 1)
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L731-L733` → after: `L392-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L392-L394) · [Before (L731-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L731-L733)

```diff
-     function DP(ww) {
-       const [Pw, Uw] = ww.split("-").map(Number);
-       return Date.UTC(Pw, Uw - 1, 1)
+     function iO() {
+       var OO;
+       return (null !== (OO = SO.c.get("customButtons")) && void 0 !== OO ? OO : []).filter(QO.i).map((OO => OO.keycode))
```

#### 29. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L744-L759` → after: `L398-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L398-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L398-L418) · [Before (L744-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L744-L759)

```diff
-       const {
-         t: ww,
-         selectedLanguage: Pw
-       } = (0, gw.F)(), Uw = (0, Fw.useMemo)((() => new Intl.DateTimeFormat(Pw.code, {
-         month: "short",
-         year: "numeric",
-         timeZone: "UTC"
-       })), [Pw.code]);
-       return Pw => {
-         const {
-           month: Fw
-         } = PP(Pw);
-         return ww(FP(Pw).nameKey, {
-           month: Uw.format(DP(Fw))
-         })
-       }
+       return null === yO && "0" !== String(xO.g.getItem(jO)) && (yO = new sO({
+         isInPlay: () => "inGame" === TO.e.get("gameState") && !(0, uO.v)() && !(0, HO.e)() && ! function() {
+           var OO, DO;
+           return !0 === (null === (OO = (0, zO.e)()) || void 0 === OO || null === (DO = OO.client) || void 0 === DO ? void 0 : DO.isReplayMode()) || (0, EO.b)()
+         }(),
+         isTyping: aO.d,
+         getBindings: () => ({
+           ...PO.w,
+           customButtons: iO(),
+           pageKeys: (0, kO.h)()
+         }),
+         ignoredActions: eO,
+         onBindingsChanged: OO => {
+           IO.k.subscribe("customBindingsChanged", OO), SO.c.subscribe("customButtons", OO), SO.c.subscribeReset(OO), (0, kO.i)(OO)
+         },
+         onPlayStateChanged: OO => {
+ ... (5 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L763-L797` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L436) · [Before (L763-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L763-L797)

```diff
-       var Pw;
-       let {
-         profileTags: Uw
-       } = ww;
-       const {
-         t: Fw
-       } = (0, gw.F)(), Dw = oP(), uw = null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.tags.filter(UP)) && void 0 !== Pw ? Pw : [];
-       return Uw && 0 !== uw.length ? (0, zw.jsxs)("div", {
-         className: "PlayerProfileTags",
-         children: [(0, zw.jsx)("div", {
-           className: "PlayerProfileTagsTitle SmallTextBold",
-           children: Fw("homePage:profileTagsTitle")
-         }), (0, zw.jsx)("div", {
-           className: "PlayerProfileTagsList",
-           children: uw.map((ww => {
-             const Pw = Dw(ww);
- ... (19 more removed lines; see GitHub link above)
+       return OO instanceof Element && OO.hasAttribute(HO)
```

#### 31. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L799-L810` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L438) · [Before (L799-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L799-L810)

```diff
-     const KP = {
-       sun: {
-         team: "homePage:profileTagDetailTeamSun",
-         won: "homePage:profileTagDetailTeamSunWon",
-         lost: "homePage:profileTagDetailTeamSunLost"
-       },
-       moon: {
-         team: "homePage:profileTagDetailTeamMoon",
-         won: "homePage:profileTagDetailTeamMoonWon",
-         lost: "homePage:profileTagDetailTeamMoonLost"
-       }
-     };
+     let kO = null;
```

#### 32. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L813-L856` → after: `L441-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L441-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L441-L449) · [Before (L813-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L813-L856)

```diff
-       let {
-         tag: Pw,
-         holders: Uw,
-         detail: Fw
-       } = ww;
-       const {
-         t: Dw
-       } = (0, gw.F)(), uw = oP(), {
-         rarity: jw,
-         descriptionKey: pw
-       } = FP(Pw), ow = function(ww) {
-         const {
-           t: Pw
-         } = (0, gw.F)();
-         if (!ww) return null;
-         const Uw = [];
- ... (28 more removed lines; see GitHub link above)
+       kO = OO
+     }
+ 
+     function QO() {
+       const OO = document.createElement("div"),
+         {
+           style: DO
+         } = OO;
+       return DO.position = "absolute", DO.left = "0", DO.right = "0", DO.pointerEvents = "none", OO
```

#### 33. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L880-L905` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L453-L454) · [Before (L880-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L880-L905)

```diff
-       let {
-         labelKey: Pw,
-         values: Uw,
-         valueLabelKeys: Fw,
-         value: Dw,
-         onChange: uw,
-         className: jw
-       } = ww;
-       const {
-         t: pw
-       } = (0, gw.F)();
-       return (0, zw.jsxs)("div", {
-         className: void 0 === jw ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${jw}`,
-         children: [(0, zw.jsx)("div", {
-           className: "PlayerProfilePrivacySectionLabel SmallTextBold",
-           children: pw(Pw)
- ... (10 more removed lines; see GitHub link above)
+       const DO = QO();
+       return DO.style[OO] = "0", DO.style.height = 100 * TO.c + "%", DO.style.background = "#000000", DO.style.pointerEvents = "auto", gO(DO), DO
```

#### 34. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L909-L944` → after: `L458-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L458-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L458-L465) · [Before (L909-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L909-L944)

```diff
-       let {
-         privacy: Pw,
-         setPrivacy: Uw
-       } = ww;
-       const {
-         t: Fw
-       } = (0, gw.F)();
-       return (0, zw.jsxs)(zw.Fragment, {
-         children: [(0, zw.jsxs)("div", {
-           className: "PlayerProfilePrivacyHeading",
-           children: [(0, zw.jsx)("div", {
-             className: "PlayerProfilePrivacySectionLabel SmallTextBold",
-             children: Fw("friendsFeed:privacyTitle")
-           }), (0, zw.jsx)("div", {
-             className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
-             children: Fw("friendsFeed:privacySubtitle")
- ... (20 more removed lines; see GitHub link above)
+       OO.setAttribute(HO, "");
+       const DO = ["touchstart", "touchmove", "touchend", "touchcancel"];
+       OO.addEventListener("mousedown", EO), OO.addEventListener("contextmenu", zO);
+       for (const MO of DO) OO.addEventListener(MO, zO);
+       return () => {
+         OO.removeAttribute(HO), OO.removeEventListener("mousedown", EO), OO.removeEventListener("contextmenu", zO);
+         for (const MO of DO) OO.removeEventListener(MO, zO)
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L948-L979` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L469) · [Before (L948-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L948-L979)

```diff
-       var Pw;
-       let {
-         privacy: Uw,
-         setVisibility: Fw,
-         setFeedPrivacy: Dw
-       } = ww;
-       const {
-         t: uw
-       } = (0, gw.F)(), jw = (0, EP.e)(Uw), pw = null === jw || void 0 === jw ? void 0 : jw.profile, ow = null !== (Pw = null === jw || void 0 === jw ? void 0 : jw.feed) && void 0 !== Pw ? Pw : null;
-       return (0, zw.jsxs)("div", {
-         className: "PromptGenericPopup PlayerProfilePrivacyPopup",
-         children: [(0, zw.jsx)(gP.c, {
-           children: uw("homePage:profilePrivacy")
-         }), (0, zw.jsxs)("div", {
-           className: "PlayerProfilePrivacySections",
-           children: [QP.map((ww => {
- ... (16 more removed lines; see GitHub link above)
+       OO.preventDefault(), OO.stopPropagation()
```

#### 36. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L983-L1003` → after: `L473-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L473-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L473-L481) · [Before (L983-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L983-L1003)

```diff
-       let {
-         privacy: Pw,
-         setVisibility: Uw,
-         feedPrivacy: Dw,
-         setFeedPrivacy: uw
-       } = ww;
-       const {
-         t: jw
-       } = (0, gw.F)(), pw = (0, Fw.useMemo)((() => new EP.c), []);
-       (0, Fw.useEffect)((() => {
-         pw.set({
-           profile: Pw,
-           feed: Dw
-         })
-       }), [pw, Pw, Dw]);
-       const ow = (0, Fw.useRef)(Uw);
- ... (5 more removed lines; see GitHub link above)
+       zO(OO);
+       const DO = document.activeElement;
+       DO instanceof HTMLElement && DO !== document.body && DO.blur()
+     }
+     class PO {
+       constructor(OO) {
+         this.getContainer = OO, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
+       }
+       setFade(OO, DO) {
```

#### 37. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1005-L1044` → after: `L483-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L483-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L483-L535) · [Before (L1005-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L1005-L1044)

```diff
-         null === (ww = Kw.current) || void 0 === ww || ww.tearDownNotification()
-       }), []), (0, zw.jsxs)(Sw.d, {
-         as: "button",
-         level: 3,
-         surface: "control",
-         type: "button",
-         className: "PlayerProfilePrivacyRow",
-         onClick: () => {
-           var ww;
-           null === (ww = Kw.current) || void 0 === ww || ww.tearDownNotification(), Kw.current = uP.NotificationProvider.showCustomPopup({
-             body: (0, zw.jsx)(lP, {
-               privacy: pw,
-               setVisibility: (ww, Pw) => {
-                 ow.current(ww, Pw)
-               },
-               setFeedPrivacy: (ww, Pw) => {
- ... (24 more removed lines; see GitHub link above)
+         if (!this.elements && DO <= 0) return;
+         const {
+           fade: TO
+         } = this.getElements(), SO = null !== (MO = kO) && void 0 !== MO ? MO : this.getContainer();
+         TO.parentElement !== SO && SO.appendChild(TO);
+         const HO = this.markHost(DO > 0 ? kO : null, DO >= 1);
+         (OO !== this.colour || DO !== this.alpha || HO) && (OO !== this.colour && (TO.style.background = OO), TO.style.opacity = String(DO), TO.style.display = DO > 0 ? "" : "none", this.fadeKeeperHosts(DO), this.colour = OO, this.alpha = DO)
+       }
+       fadeKeeperHosts(OO) {
+         var DO;
+         const MO = null === (DO = this.markedHost) || void 0 === DO ? void 0 : DO.parentElement;
+         if (MO)
+           for (const TO of MO.querySelectorAll("[data-camera-keeper-host]")) TO.style.setProperty("--camera-fade-alpha", String(OO))
+       }
+       setLetterbox(OO, DO) {
+         if (OO === this.letterbox) return;
+ ... (37 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1046-L1052` → after: `L537-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L537-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L537-L553) · [Before (L1046-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L1046-L1052)

```diff
-     Uw(9491);
-     var HP = Uw(6628),
-       qP = Uw(9504),
-       MP = Uw(9514),
-       mP = Uw(7560),
-       fP = Uw(5315);
-     const BP = 6;
+   },
+   41927: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => TO,
+       d: () => SO
+     });
+     const TO = .12,
+       SO = 1 - 2 * TO
+   },
+   42550: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO,
+       h: () => uO,
+       i: () => kO
+     });
+     const TO = new Map,
+ ... (1 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1055-L1101` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L556) · [Before (L1055-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L1055-L1101)

```diff
-       const {
-         t: ww
-       } = (0, gw.F)(), {
-         userContext: Pw
-       } = (0, Ew.b)(), Uw = (0, fP.B)(Pw);
-       if (null === Uw || 0 === Uw.items.length) return null;
-       const Fw = (0, MP.b)(Uw.items),
-         Dw = function(ww) {
-           return ww.items.filter((ww => ww.isNew)).length
-         }(Uw) > 0;
-       return (0, zw.jsxs)("section", {
-         className: "MetaInventoryProfileRow",
-         children: [(0, zw.jsxs)("h2", {
-           className: "MetaInventoryProfileRowTitle SmallTextBold",
-           children: [(0, zw.jsx)(HP.d, {}), ww("metaInventory:title")]
-         }), (0, zw.jsxs)(Aw.LinkPreserveSearch, {
- ... (31 more removed lines; see GitHub link above)
+       for (const OO of SO) OO()
```

#### 40. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1115-L1147` → after: `L560-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L560-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L560-L564) · [Before (L1115-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L1115-L1147)

```diff
-       let {
-         profile: Pw,
-         isEditing: Uw,
-         onEdit: Fw,
-         onClose: Dw,
-         onRenamed: uw
-       } = ww;
-       const {
-         t: jw
-       } = (0, gw.F)();
-       return Uw ? (0, zw.jsxs)("div", {
-         className: "PlayerProfileNameEditor",
-         children: [(0, zw.jsx)(cP.b, {
-           onRenamed: uw,
-           passEscape: !0,
-           autoFocus: !0
- ... (17 more removed lines; see GitHub link above)
+       var DO;
+       return TO.set(OO, (null !== (DO = TO.get(OO)) && void 0 !== DO ? DO : 0) + 1), HO(), () => {
+         const DO = TO.get(OO) - 1;
+         0 === DO ? TO.delete(OO) : TO.set(OO, DO), HO()
+       }
```

#### 41. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1152-L1175` → after: `L567-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L567-L568) · [Before (L1152-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L1152-L1175)

```diff
-     function rP(ww) {
-       let {
-         previewRef: Pw,
-         onClosed: Uw
-       } = ww;
-       const {
-         t: Dw
-       } = (0, gw.F)(), {
-         userContext: uw
-       } = (0, Ew.b)(), jw = (0, xP.f)(), pw = (0, Fw.useRef)(!1);
-       return (0, Fw.useEffect)((() => {
-         var ww;
-         !jw && pw.current && (pw.current = !1, null !== (ww = Pw.current) && void 0 !== ww && ww.isReady() && Pw.current.setAllCosmetics(uw.getPlayerCosmetics()), (0, VP.f)().then((ww => {
-           ww && Uw()
-         })))
-       }), [jw]), (0, zw.jsxs)(Bw.g, {
- ... (8 more removed lines; see GitHub link above)
+     function uO() {
+       return [...TO.keys()]
```

#### 42. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1182-L1608` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L572) · [Before (L1182-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L1182-L1608)

```diff
-       let {
-         mode: Pw
-       } = ww;
-       const {
-         t: Uw
-       } = (0, gw.F)(), [Dw, uw] = (0, Fw.useState)(!1);
-       return "prominent" === Pw ? (0, zw.jsxs)(Sw.d, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "PlayerProfileLogin PlayerProfileLoginProminent",
-         children: [(0, zw.jsxs)("div", {
-           className: "PlayerProfileLoginHeadline",
-           children: [(0, zw.jsx)(fw.b, {
-             name: "triangle-exclamation",
-             className: "PlayerProfileLoginHeadlineIcon"
- ... (411 more removed lines; see GitHub link above)
+       SO.push(OO)
```

#### 43. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1611` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L575) · [Before (L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L1611)

```diff
-   38372: (ww, Pw, Uw) => {
+   42557: (OO, DO, MO) => {
```

#### 44. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1613` → after: `L577-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L577-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L577-L585) · [Before (L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L1613)

```diff
-       d: () => gw
+       b: () => PO,
+       c: () => xO,
+       f: () => XO,
+       j: () => QO,
+       l: () => EO,
+       p: () => gO,
+       s: () => aO,
+       u: () => zO,
+       x: () => LO
```

#### 45. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1615-L1625` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L587) · [Before (L1615-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L1615-L1625)

```diff
-     var Fw = Uw(1390),
-       Dw = Uw.n(Fw),
-       uw = Uw(7082),
-       jw = Uw(1527),
-       pw = Uw(1853),
-       ow = Uw(1943),
-       Lw = Uw(1998),
-       Kw = Uw(1813),
-       tw = Uw(4470),
-       ew = Uw(1597),
-       Qw = Uw(1428);
+     var TO = MO(41160);
```

#### 46. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1627-L1651` → after: `L589-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L589-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L589-L590) · [Before (L1627-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L1627-L1651)

```diff
-       youtube: {
-         icon: "youtube",
-         color: "#FF0033",
-         name: "YouTube"
-       },
-       tiktok: {
-         icon: "tiktok",
-         color: "#0F0F0F",
-         name: "TikTok"
-       },
-       instagram: {
-         icon: "instagram",
-         color: "#E1306C",
-         name: "Instagram"
-       },
-       twitter: {
- ... (9 more removed lines; see GitHub link above)
+       memoryBytes: () => 0,
+       busy: () => !1
```

#### 47. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1655-L1669` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L598) · [Before (L1655-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L1655-L1669)

```diff
-       let {
-         platform: Pw
-       } = ww;
-       const Uw = "youtube" === Pw;
-       return (0, Qw.jsxs)("span", {
-         className: Dw()("PlayerProfileSocialLinkIcon", {
-           PlayerProfileSocialLinkIconYoutube: Uw
-         }),
-         children: [Uw && (0, Qw.jsx)(tw.b, {
-           variant: "white"
-         }), !Uw && (0, Qw.jsx)(pw.b, {
-           name: hw[Pw].icon,
-           kit: "brands"
-         })]
-       })
+       HO = OO
```

#### 48. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1672-L1790` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L601-L602) · [Before (L1672-L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L1672-L1790)

```diff
-     function Zw(ww) {
-       let {
-         platform: Pw,
-         link: Uw,
-         editable: Fw,
-         userContext: Dw,
-         onLinksUpdated: tw
-       } = ww;
-       const {
-         t: Zw
-       } = (0, jw.F)(), gw = hw[Pw];
-       if (!Uw && !Fw) return null;
- 
-       function Ww() {
-         var ww;
-         if (!Dw || !tw) return;
- ... (103 more removed lines; see GitHub link above)
+     function QO() {
+       return HO
```

#### 49. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1794-L1815` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L606) · [Before (L1794-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L1794-L1815)

```diff
-       let {
-         socialLinks: Pw,
-         editable: Uw = !1,
-         userContext: Fw,
-         onLinksUpdated: Dw
-       } = ww;
-       if (!Uw && 0 === Pw.length) return null;
-       const jw = new Map(Pw.map((ww => [ww.platform, ww]))),
-         pw = Uw ? uw.p : Pw.map((ww => ww.platform));
-       return (0, Qw.jsx)("div", {
-         className: "PlayerProfileSocialLinks",
-         children: (0, Qw.jsx)("div", {
-           className: "PlayerProfileSocialLinksList",
-           children: pw.map((ww => (0, Qw.jsx)(Zw, {
-             platform: ww,
-             link: jw.get(ww),
- ... (6 more removed lines; see GitHub link above)
+       IO = OO, kO = null === OO ? SO : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SO
```

#### 50. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1829` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L610) · [Before (L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L1829)

```diff
-       return Uw.e(178).then((() => Uw(43605)))
+       return IO
```

#### 51. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1833-L1834` → after: `L613-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L613-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L613-L614) · [Before (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L1833-L1834)

```diff
-     function ow(ww, Pw, Uw) {
-       return Dw.e.setFriendsFeedPrivacy(ww, Pw, Uw)
+     function zO(OO) {
+       uO = OO
```

#### 52. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1837-L1895` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L617-L618) · [Before (L1837-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L1837-L1895)

```diff
-     function Lw(ww, Pw) {
-       var Uw;
-       const [Lw, Kw] = (0, Fw.useState)(null), [tw, ew] = (0, Fw.useState)(null), Qw = (0, Fw.useRef)({
-         userContext: ww,
-         target: Pw
-       });
-       Qw.current = {
-         userContext: ww,
-         target: Pw
-       };
-       const hw = (0, Fw.useRef)(0),
-         Ew = (0, Fw.useCallback)(((ww, Pw) => {
-           const Uw = () => Qw.current.userContext === ww && Qw.current.target === Pw;
-           if (!Uw()) return Promise.resolve(!1);
-           const Fw = ++hw.current;
-           return ew(null), Dw.e.getFriendsFeed(ww, Pw === pw ? null : Pw).then((Dw => {
- ... (43 more removed lines; see GitHub link above)
+     function EO() {
+       return uO
```

#### 53. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1905-L1909` → after: `L621-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L621-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L621-L623) · [Before (L1905-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L1905-L1909)

```diff
-     function uw(ww, Pw, Uw) {
-       const Fw = {
-         ...ww
-       };
-       return Fw[Pw] = Uw, Fw
+     function PO() {
+       var OO, DO;
+       return !0 === (null === (OO = IO) || void 0 === OO || null === (DO = OO.currentViewer) || void 0 === DO ? void 0 : DO.inPlayback)
```

#### 54. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1912-L1973` → after: `L626-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L626-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L626-L630) · [Before (L1912-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L1912-L1973)

```diff
-     function jw(ww, Pw, Uw, jw, pw) {
-       const [ow, Lw] = (0, Fw.useState)(null), [Kw, tw] = (0, Fw.useState)(Pw);
-       Kw !== Pw && (tw(Pw), Lw(null));
-       const ew = (0, Fw.useRef)({}),
-         Qw = (0, Fw.useRef)(0),
-         hw = (0, Fw.useRef)(null),
-         Ew = (0, Fw.useRef)({}),
-         Zw = (0, Fw.useRef)(!0);
-       (0, Fw.useEffect)((() => (Zw.current = !0, () => {
-         Zw.current = !1
-       })), []);
-       const gw = (0, Fw.useCallback)(((ww, Pw, Uw) => {
-           Lw((Fw => {
-             const Dw = (null === Fw || void 0 === Fw ? void 0 : Fw.userContext) === ww ? Fw.bySection : {};
-             return {
-               userContext: ww,
- ... (46 more removed lines; see GitHub link above)
+     function xO(OO, DO, MO) {
+       let SO = "off";
+       return !0 === (null === OO || void 0 === OO ? void 0 : OO.recording) ? SO = "rec" : DO ? SO = "busy" : !0 === (null === OO || void 0 === OO ? void 0 : OO.clipping) && (SO = "clip"), "off" === SO && 0 === MO ? null : {
+         recState: SO,
+         recorderMiB: Math.round(MO / TO.d)
```

#### 55. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1977` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L639) · [Before (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L1977)

```diff
-   38956: (ww, Pw, Uw) => {
+   41160: (OO, DO, MO) => {
```

#### 56. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1982-L2031` → after: `L645-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L645-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L645-L646) · [Before (L1982-L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L1982-L2031)

```diff
-     var Fw = Uw(2629),
-       Dw = Uw(1998);
-     const uw = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
-       }
-       save(ww, Pw) {
-         ww !== this.userContext && this.sendHeld(), this.userContext = ww;
-         for (const [Fw, Dw] of Pw) this.pending.set(Fw, Dw);
-         if (null !== this.timer) return;
-         const Uw = this.lastSentAt + 1100 - Date.now();
-         Uw <= 0 ? this.send(ww) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), Uw), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
- ... (34 more removed lines; see GitHub link above)
+     const TO = 1024,
+       SO = 1024 * TO;
```

#### 57. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L2033-L2040` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L648-L649) · [Before (L2033-L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L2033-L2040)

```diff
-     function pw(ww, Pw) {
-       for (const [Uw, Fw] of Pw) ww.setPlayerCosmetics(Uw, Fw);
-       if (null === Fw.gameBridge.latest("connectedGame").websocketUrl) uw.save(ww, Pw);
-       else
-         for (const [Uw, Dw] of Pw) Fw.gameBridge.send("updateMyCosmetic", {
-           jw: Uw,
-           pw: Dw
-         })
+     function HO(OO) {
+       return (OO / SO).toFixed(1)
```

#### 58. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L2043` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L652) · [Before (L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L2043)

```diff
-   38339: (ww, Pw, Uw) => {
+   9499: (OO, DO, MO) => {
```

#### 59. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L2046-L2048` → after: `L655-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L655-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L655-L659) · [Before (L2046-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L2046-L2048)

```diff
-       i: () => Lw,
-       m: () => Ew,
-       p: () => hw
+       g: () => HO,
+       h: () => SO,
+       k: () => IO,
+       o: () => kO,
+       r: () => uO
```

#### 60. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L2050-L2060` → after: `L661-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L661-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L661-L664) · [Before (L2050-L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L2050-L2060)

```diff
-     var Fw = Uw(776),
-       Dw = Uw(1591),
-       uw = Uw(1538),
-       jw = Uw(1462),
-       pw = Uw(2355);
-     const ow = {
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
-     };
+     const TO = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
+       SO = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
+       HO = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
+       IO = 3;
```

#### 61. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L2063` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L667) · [Before (L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L2063)

```diff
-       return ow[ww]
+       return void 0 === OO ? -1 : SO.indexOf(OO)
```

#### 62. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L2066-L2076` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L670-L671) · [Before (L2066-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L2066-L2076)

```diff
-     function Kw(ww) {
-       return (0, pw.d)(ww) ? "outdated" : ww instanceof Fw.d ? 429 === ww.httpCode ? "busy" : "server" : "offline"
-     }
- 
-     function tw(ww, Pw, Uw) {
-       return (0, jw.postJsonWithMetricsCookiesAndJsonResponse)(`${uw.clientSideServerUrls.indexUrl}${Pw}`, Uw, {
-         retries: 3
-       }, ww.getMetricsCookies()).catch((ww => (console.error("Bad response from the server when trying to change name:", Pw, ww), {
-         outcome: "failed",
-         failure: Kw(ww)
-       })))
+     function kO(OO, DO) {
+       return uO(DO) > uO(OO) ? DO : OO
```

#### 63. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L2080` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L691-L692) · [Before (L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L2080)

```diff
-       return "outcome" in ww && "failed" === ww.outcome
+       var DO;
+       return null !== (DO = SO.get(OO)) && void 0 !== DO ? DO : 0
```

#### 64. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L2084-L2105` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L697) · [Before (L2084-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L2084-L2105)

```diff
-       return console.error("Error when trying to get with new name from DB", ww), {
-         outcome: "refused",
-         message: ww
-       }
-     }
-     async function hw(ww) {
-       const Pw = await tw(ww, "/index/name/random", {});
-       return ew(Pw) ? Pw : "err" in Pw ? Qw(Pw.err) : (ww.setPlayerName(Pw.name), {
-         outcome: "changed",
-         name: Pw.name
-       })
-     }
-     async function Ew(ww, Pw) {
-       const Uw = await tw(ww, "/index/name/update", {
-         name: Pw
-       });
- ... (6 more removed lines; see GitHub link above)
+       return /^Key[A-Z]$/.test(OO) ? "letter" : /^(Digit|Numpad)\d$/.test(OO) ? "digit" : IO.has(OO) ? "symbol" : null
```

#### 65. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L2108-L2125` → after: `L701-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/175.js#L701-L702) · [Before (L2108-L2125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/175.js#L2108-L2125)

```diff
-     function Zw(ww, Pw) {
-       let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const Fw = 1 === Pw ? 1 : 10 ** (Pw - 1),
-         uw = String(Fw + Math.floor(Uw() * (10 ** Pw - Fw)));
-       return `${ww.slice(0,Dw.h-Pw)}${uw}`
-     }
-     const gw = [1, 2, 3, 4];
-     async function Ww(ww, Pw) {
-       const Uw = await Ew(ww, Pw);
-       if ("taken" !== Uw.outcome) return Uw;
-       for (const Fw of gw) {
-         const Uw = Zw(Pw, Fw),
-           Dw = await Ew(ww, Uw);
-         if ("taken" !== Dw.outcome) return Dw
-       }
-       return {
- ... (2 more removed lines; see GitHub link above)
+     function aO(OO) {
+       return 1 << kO.indexOf(OO)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/176.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/176.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c)

#### 1. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/176.js#L4)

```diff
-   38228: (ww, Pw, Uw) => {
+   55871: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/176.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/176.js#L6)

```diff
-       MetaInventoryTutorial: () => fw
+       onCreatorPurchaseGameMessage: () => WD
```

#### 3. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L8-L48` → after: `L8-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/176.js#L8-L37) · [Before (L8-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/176.js#L8-L48)

```diff
-     Uw(9491);
-     var Fw = Uw(76),
-       Dw = Uw(97),
-       uw = Uw(2030),
-       jw = Uw(18),
-       pw = Uw(12073),
-       ow = Uw(1527),
-       Lw = Uw(1943),
-       Kw = Uw(1825),
-       tw = Uw(38232),
-       ew = Uw(1455),
-       Qw = Uw(6628),
-       hw = Uw(9506),
-       Ew = Uw(7560),
-       Zw = Uw(5315),
-       gw = Uw(1401),
- ... (25 more removed lines; see GitHub link above)
+     var TO = MO(2601),
+       SO = MO(3372),
+       HO = MO(1804),
+       IO = MO(1960),
+       uO = MO(4792),
+       kO = MO(3204),
+       aO = MO(5517),
+       QO = (MO(4616), MO(1489)),
+       LO = MO(4571),
+       gO = MO(4203),
+       zO = MO(63),
+       EO = MO(1348),
+       PO = MO.n(EO),
+       xO = MO(1940);
+     class XO {
+       constructor(OO, DO) {
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L53-L110` → after: `L41-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L41-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/176.js#L41-L47) · [Before (L53-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/176.js#L53-L110)

```diff
-     function fw() {
-       var ww;
-       const {
-         t: Pw
-       } = (0, ow.F)(), {
-         userContext: Uw
-       } = (0, ew.b)(), fw = (0, Zw.B)(Uw), {
-         pathname: Bw
-       } = (0, uw.t)(), {
-         gameState: zw
-       } = (0, jw.p)(["gameState"]), Yw = (0, hw.h)(), [Sw, iw] = (0, Fw.useState)(null), [kw, xw] = (0, Fw.useState)(!1), Gw = (0, Fw.useRef)(null), [vw, Cw] = (0, Fw.useState)(Mw), yw = null !== (ww = null === fw || void 0 === fw ? void 0 : fw.items[fw.items.length - 1]) && void … [truncated]
-       (0, Fw.useEffect)((() => {
-         if (iw(null), xw(!1), !Rw) return;
-         let ww = 0;
-         const Pw = () => {
-           const Pw = function(ww) {
- ... (42 more removed lines; see GitHub link above)
+     function pO(OO) {
+       const [DO, MO] = (0, zO.useState)(!1);
+       return (0, zO.useEffect)((() => {
+         OO.open();
+         const DO = setTimeout((() => {
+           MO(!0)
+         }), OO.delayMs);
```

#### 5. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L112` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/176.js#L49) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/176.js#L112)

```diff
-           clearInterval(Uw)
+           clearTimeout(DO)
```

#### 6. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L114-L138` → after: `L51-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L51-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/176.js#L51-L91) · [Before (L114-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/176.js#L114-L138)

```diff
-       }), [Rw, Yw, Bw]);
-       const Ow = Rw && null !== yw && (null !== Sw || null === Sw && kw && null === Yw),
-         Tw = null === Sw || "row" === Sw.step,
-         Jw = Tw ? () => {
-           (0, Zw.k)(Uw, !0)
-         } : () => {
-           Mw = !0, Cw(!0)
-         },
-         Vw = null !== Sw && "blockPassExit" === Sw.step;
-       (0, pw.s)("popup", Gw, Jw, Ow && !Vw);
-       const rw = !gw.b && Vw ? Sw.element : null;
-       if ((0, Fw.useEffect)((() => {
-           null === rw || void 0 === rw || rw.scrollIntoView({
-             block: "nearest",
-             inline: "nearest"
-           })
- ... (9 more removed lines; see GitHub link above)
+       }), [OO]), {
+         ready: DO,
+         wrapperProps: {
+           "data-pad-arming": DO ? void 0 : "",
+           onPointerDownCapture: () => {
+             OO.pressStarted()
+           },
+           onKeyDownCapture: DO => {
+             if ("Enter" === DO.key || " " === DO.key) return DO.repeat || !OO.isReady() ? (DO.preventDefault(), void DO.stopPropagation()) : void OO.pressStarted()
+           }
+         }
+       }
+     }
+     var wO = MO(1386);
+     const CO = 3e3;
+ 
+ ... (25 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L140-L146` → after: `L93-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/176.js#L93-L96) · [Before (L140-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/176.js#L140-L146)

```diff
-           className: "TutorialStepButtons",
-           children: (0, Ww.jsx)(Lw.k, {
-             className: "TutorialStepButton",
-             padDefaultFocus: !0,
-             onClick: Jw,
-             children: Pw(Tw ? "tutorial:done" : "metaInventory:later")
-           })
+           className: "CreatorPurchaseBuyBar",
+           style: {
+             animationDuration: `${CO}ms`
+           }
```

#### 8. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L166-L194` → after: `L100-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L100-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/176.js#L100-L109) · [Before (L166-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/176.js#L166-L194)

```diff
-   },
-   9506: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => Kw,
-       h: () => Lw
-     });
-     var Fw = Uw(76),
-       Dw = Uw(459),
-       uw = Uw(1392),
-       jw = Uw(1409),
-       pw = Uw(1813),
-       ow = Uw(5315);
- 
-     function Lw() {
-       const ww = (0, uw.i)();
-       if (function() {
- ... (13 more removed lines; see GitHub link above)
+     var KO = MO(4648),
+       UO = MO(4762),
+       sO = MO(4937),
+       AO = MO(4970),
+       RO = MO(2918),
+       jO = MO(9552),
+       eO = MO(1602),
+       yO = MO(1844),
+       iO = MO(2743),
+       YO = MO(1951);
```

#### 9. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L196-L198` → after: `L111-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L111-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/176.js#L111-L121) · [Before (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/176.js#L196-L198)

```diff
-     function Kw() {
-       uw.b.close({
-         gameState: "landingPage"
+     function WO(OO) {
+       let {
+         title: DO,
+         aside: MO
+       } = OO;
+       return (0, wO.jsxs)(eO.b, {
+         className: "CreatorPurchaseHeader",
+         children: [(0, wO.jsx)("span", {
+           className: "CreatorPurchaseTitle",
+           children: DO
+         }), MO]
```

#### 10. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L222-L225` → after: `L126-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L126-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/176.js#L126-L139) · [Before (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/176.js#L222-L225)

```diff
-       const [Pw, Uw] = (0, uw.useState)((() => (0, ew.m)(ww)));
-       return (0, uw.useEffect)((() => (Uw((0, ew.m)(ww)), (0, ew.L)((() => {
-         Uw((0, ew.m)(ww))
-       })))), [ww]), Pw
+       let {
+         kind: DO
+       } = OO;
+       const {
+         t: MO
+       } = (0, QO.E)();
+       return (0, wO.jsxs)("div", {
+         className: "CreatorPurchaseTestNotice",
+         children: [(0, wO.jsx)("div", {
+           children: MO("creatorPurchase:testFree")
+         }), "membership" === DO && (0, wO.jsx)("div", {
+           children: MO("creatorPurchase:testMembershipEnds")
+         })]
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L228-L229` → after: `L142-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L142-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/176.js#L142-L155) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/176.js#L228-L229)

```diff
-     function Ew(ww, Pw) {
-       "function" === typeof ww ? ww(Pw) : ww && (ww.current = Pw)
+     function NO(OO) {
+       let {
+         icon: DO,
+         className: MO
+       } = OO;
+       return (0, wO.jsxs)("div", {
+         className: MO,
+         children: [(0, jO.h)(DO) && (0, wO.jsx)(yO.b, {
+           name: DO
+         }), !(0, jO.h)(DO) && (0, wO.jsx)(iO.e, {
+           itemName: DO,
+           amount: 0
+         })]
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L234-L236` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/176.js#L160-L161) · [Before (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/176.js#L234-L236)

```diff
-         tutorial: Pw,
-         step: Uw,
-         enabled: Fw = !0
+         prompt: DO,
+         price: MO
```

#### 13. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L238-L239` → after: `L163-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L163-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/176.js#L163-L179) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/176.js#L238-L239)

```diff
-       const Dw = hw(Pw);
-       return Fw && Dw === Uw
+       return (0, wO.jsxs)("div", {
+         className: PO()("PremiumCurrencyPurchaseCard", {
+           CreatorPurchaseCardPriced: Boolean(MO)
+         }),
+         children: [(0, wO.jsx)(NO, {
+           icon: DO.icon,
+           className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
+         }), (0, wO.jsxs)("div", {
+           className: "PremiumCurrencyPurchaseCardText",
+           children: [(0, wO.jsx)("b", {
+             children: DO.name
+           }), "" !== DO.description && (0, wO.jsx)("span", {
+             className: "CreatorPurchaseDescription",
+             children: DO.description
+           })]
+         }), MO]
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L242-L245` → after: `L182-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L182-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/176.js#L182-L196) · [Before (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/176.js#L242-L245)

```diff
-     function gw(ww, Pw) {
-       const Uw = (0, ew.p)(ww),
-         Fw = Uw.indexOf(Pw);
-       return !Uw.slice(Fw + 1).some((Pw => (0, ew.x)(ww, Pw)))
+     function dO(OO) {
+       let {
+         hint: DO,
+         label: MO
+       } = OO;
+       return (0, wO.jsxs)(wO.Fragment, {
+         children: [(0, wO.jsx)("div", {
+           className: "CreatorPurchaseHint",
+           children: DO
+         }), (0, wO.jsx)(xO.m, {
+           loading: !0,
+           className: "CreatorPurchaseWait",
+           children: MO
+         })]
+       })
```

#### 15. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L248` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/176.js#L199) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/176.js#L248)

```diff
-     function Ww(ww, Pw, Uw, Fw) {
+     function qO(OO) {
```

#### 16. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L250-L253` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/176.js#L201-L202) · [Before (L250-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/176.js#L250-L253)

```diff
-         tutorial: Dw,
-         step: uw,
-         waitForClick: jw = !1,
-         onPrevious: pw
+         messageKey: DO,
+         onRetry: MO
```
