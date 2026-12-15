# Changed — Bundle Modifications Report (Part 013 / 077)

- **Updated at**: `2026-12-16T01:21 JST`
- **Part**: `13 / 77` (**296** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (bgtm8b.a4ed267c → f5x29.8b65fa83 · continued)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 1. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L4-L27) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L5)

```diff
-   41718: (OO, yO, EO) => {
+   42173: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => xD
+     });
+     var kD = FD(11944),
+       sD = FD(2772),
+       UD = FD(1855);
+ 
+     function xD(DD) {
+       (0, sD.e)("shotDamageToShow", DD);
+       const JD = (0, kD.l)(DD);
+       (0, UD.f)("yourAttackHit", JD), (0, UD.f)("localGunHitmarker", DD), (0, UD.f)("damagedByOtherPlayer", JD)
+     }
+   },
+   42128: (DD, JD, FD) => {
+     FD.d(JD, {
+ ... (8 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7` → after: `L29-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L29-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L29-L99) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L7)

```diff
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+       const DD = (0, dD.useNavigatePreserveSearch)(),
+         {
+           gameNameWithVariation: JD,
+           review: FD
+         } = (0, UD.l)("connectedGame");
+       return () => {
+         FD ? (0, dD.navigateToHomePage)() : (0, xD.ab)((() => {
+           (0, sD.m)("inGameReplay"), DD((0, kD.c)(JD))
+         }), "video_start")
+       }
+     }
+   },
+   44844: (DD, JD, FD) => {
+     function kD(DD) {
+       return "CubeBlock" === DD || "SlabBlock" === DD || "StairsBlock" === DD
+     }
+ ... (55 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L11` → after: `L103-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L103-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L103-L110) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L11)

```diff
-       return OO instanceof Uint8Array && (!kO() || !Buffer.isBuffer(OO))
+       var JD;
+       const FD = null === (JD = (0, qD.f)(DD, "hud").wire) || void 0 === JD ? void 0 : JD[0],
+         {
+           wire: kD,
+           lobbyAt: sD
+         } = (0, qD.f)(DD, "roundEnd"),
+         UD = (0, nD.f)(sD) > 0;
+       return "ended" === FD && "roundEnd" === kD[0] && "spectated" !== kD[1] && UD ? kD : null
```

#### 4. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15` → after: `L114-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L114-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L114-L134) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L15)

```diff
-       return OO instanceof ArrayBuffer
+       let {
+         result: JD
+       } = DD;
+       const {
+         t: FD
+       } = (0, BD.I)(), kD = JD[3];
+       return (0, cD.jsxs)("div", {
+         className: uD()("BedwarsResultHeading", {
+           Won: "win" === JD[1]
+         }),
+         children: [(0, cD.jsx)("div", {
+           className: "BedwarsResultHeadingTitle FullyFancyText",
+           children: bD(FD, JD)
+         }), "" !== kD && (0, cD.jsx)("div", {
+           className: "BedwarsResultHeadingWinner SmallTextBold",
+           style: (0, ID.m)(kD),
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L19` → after: `L138-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L138-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L138-L150) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L19)

```diff
-       return !!kO() && Buffer.isBuffer(OO)
+       let {
+         team: JD,
+         gone: FD = !1
+       } = DD;
+       return (0, cD.jsx)("span", {
+         className: uD()("BedwarsBedIcon", {
+           Gone: FD
+         }),
+         children: (0, cD.jsx)(fD.c, {
+           itemName: (0, ID.f)(JD),
+           amount: 0
+         })
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L21-L37` → after: `L152-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L152-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L152-L210) · [Before (L21-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L21-L37)

```diff
-     var dO = EO(41723).e,
-       BO = EO(41728).c,
-       HO = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     yO.e = function(OO) {
-       if (!LO(OO) && !zO(OO) && !nO(OO)) throw new TypeError(HO);
-       var yO = !1,
-         EO = !1;
-       LO(OO) ? yO = !0 : zO(OO) && (EO = !0, OO = new Uint8Array(OO));
-       var kO, dO, QO, hO = new BO(OO),
-         VO = hO.maxCompressedLength();
-       if (yO ? (kO = new Uint8Array(VO), QO = hO.compressToBuffer(kO)) : EO ? (kO = new ArrayBuffer(VO), dO = new Uint8Array(kO), QO = hO.compressToBuffer(dO)) : (kO = Buffer.alloc(VO), QO = hO.compressToBuffer(kO)), !kO.slice) {
-         var tO = new Uint8Array(Array.prototype.slice.call(kO, 0, QO));
-         if (yO) return tO;
-         if (EO) return tO.buffer;
-         throw new Error("Not implemented")
-       }
- ... (1 more removed lines; see GitHub link above)
+ 
+     function KD(DD) {
+       var JD;
+       let {
+         store: FD,
+         titleKey: kD
+       } = DD;
+       const {
+         t: sD
+       } = (0, BD.I)(), xD = (0, qD.f)(FD, "leaderboard"), dD = (0, qD.f)(FD, "spectators"), zD = (0, SD.n)(), [, jD = "", yD = "", rD = "", , fD = []] = null !== (JD = (0, qD.f)(FD, "hud").wire) && void 0 !== JD ? JD : [], nD = fD.filter((DD => DD[3] > 0)), ZD = (0, ID.C)(nD, rD) … [truncated]
+       return (0, cD.jsx)(LD.j, {
+         titleId: "bedwarsBoardTitle",
+         title: sD(`${CD}${kD}`),
+         className: uD()("BedwarsBoard", {
+           BedwarsBoardCols3: YD(fD.length)
+         }),
+ ... (43 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L43-L44` → after: `L213-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L213-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L213-L288) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L43-L44)

```diff
-     function kO(OO, yO) {
-       return 506832829 * OO >>> yO
+     function ED(DD) {
+       let {
+         team: [JD, FD, kD, , sD],
+         mine: UD,
+         rows: xD
+       } = DD;
+       const {
+         t: dD
+       } = (0, BD.I)(), pD = (0, SD.n)(), zD = (0, SD.i)(), jD = (0, yD.l)("lobbyLeaderboardRows"), tD = (0, yD.l)("players"), eD = [{
+         key: "name",
+         header: (0, cD.jsxs)("span", {
+           className: "MatchBoardTeam",
+           children: [(0, cD.jsxs)("span", {
+             className: "BedwarsBoardTeamName",
+             children: [(0, cD.jsx)(mD, {
+               team: JD,
+ ... (60 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L48` → after: `L292-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L292-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L292-L297) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L48)

```diff
-       return OO[yO] + (OO[yO + 1] << 8) + (OO[yO + 2] << 16) + (OO[yO + 3] << 24)
+       var FD;
+       if ((null === DD || void 0 === DD ? void 0 : DD.name) !== JD) return JD;
+       const kD = null === (FD = DD.cosmetics) || void 0 === FD ? void 0 : FD.nameColour;
+       return (0, cD.jsx)(rD.d, {
+         text: (0, zD.s)(DD.ranks, JD, kD === jD.e ? void 0 : kD)
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L51-L52` → after: `L300-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L300-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L300-L423) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L51-L52)

```diff
-     function zO(OO, yO, EO) {
-       return OO[yO] === OO[EO] && OO[yO + 1] === OO[EO + 1] && OO[yO + 2] === OO[EO + 2] && OO[yO + 3] === OO[EO + 3]
+     function ND(DD) {
+       var JD, FD;
+       const kD = null === DD || void 0 === DD || null === (JD = DD.values) || void 0 === JD ? void 0 : JD.rank,
+         sD = null === DD || void 0 === DD || null === (FD = DD.values) || void 0 === FD ? void 0 : FD.mmrDisplay;
+       return void 0 === kD || void 0 === sD ? null : (0, cD.jsxs)(cD.Fragment, {
+         children: [(0, cD.jsx)(rD.d, {
+           text: kD
+         }), " \xb7 ", (0, cD.jsx)(rD.d, {
+           text: sD
+         })]
+       })
+     }
+     var aD = FD(66339);
+     const RD = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];
+ 
+     function HD(DD) {
+ ... (108 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L55-L60` → after: `L429-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L429-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L429-L618) · [Before (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L55-L60)

```diff
-     function nO(OO, yO, EO, kO, LO) {
-       return EO <= 60 ? (kO[LO] = EO - 1 << 2, LO += 1) : EO < 256 ? (kO[LO] = 240, kO[LO + 1] = EO - 1, LO += 2) : (kO[LO] = 244, kO[LO + 1] = EO - 1 & 255, kO[LO + 2] = EO - 1 >>> 8, LO += 3),
-         function(OO, yO, EO, kO, LO) {
-           var zO;
-           for (zO = 0; zO < LO; zO++) EO[kO + zO] = OO[yO + zO]
-         }(OO, yO, kO, LO, EO), LO + EO
+     function lD(DD) {
+       let {
+         store: JD,
+         votes: FD,
+         mode: kD
+       } = DD;
+       const sD = (0, qD.f)(JD, "lobby");
+       if ("lobby" !== sD.wire[0]) return null;
+       const UD = sD.wire;
+       return (0, cD.jsx)(gD.b, {
+         status: (0, cD.jsx)(OD, {
+           wire: UD,
+           startsAt: sD.startsAt
+         }),
+         cards: UD[7].length > 0 && (0, cD.jsx)(PD.e, {
+           maps: UD[7],
+ ... (174 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L63-L64` → after: `L621-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L621-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L621-L665) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L63-L64)

```diff
-     function dO(OO, yO, EO, kO) {
-       return kO < 12 && EO < 2048 ? (OO[yO] = 1 + (kO - 4 << 2) + (EO >>> 8 << 5), OO[yO + 1] = 255 & EO, yO + 2) : (OO[yO] = 2 + (kO - 1 << 2), OO[yO + 1] = 255 & EO, OO[yO + 2] = EO >>> 8, yO + 3)
+     function pJ(DD) {
+       let {
+         team: JD,
+         mine: FD,
+         flashing: kD
+       } = DD;
+       const {
+         t: sD
+       } = (0, BD.I)(), {
+         isTouchScreen: UD
+       } = (0, wD.p)(["isTouchScreen"]), [xD, dD, pD, zD, jD] = JD, tD = "gone" !== dD;
+       return (0, cD.jsxs)("div", {
+         className: uD()("BedwarsTeamChip", {
+           Mine: FD,
+           Out: jD,
+           NoBed: !tD && !jD,
+ ... (29 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L67-L69` → after: `L668-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L668-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L668-L697) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L67-L69)

```diff
-     function BO(OO, yO, EO, kO) {
-       for (; kO >= 68;) yO = dO(OO, yO, EO, 64), kO -= 64;
-       return kO > 64 && (yO = dO(OO, yO, EO, 60), kO -= 60), dO(OO, yO, EO, kO)
+     function zJ(DD) {
+       let {
+         phase: JD,
+         endsAt: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, BD.I)(), sD = (0, nD.f)(FD), UD = (0, ID.u)(JD);
+       return (0, cD.jsxs)(AD.e, {
+         level: 3,
+         surface: "hud",
+         className: uD()("BedwarsPhaseChip SmallTextBold", {
+           Red: "bedsGone" === JD,
+           Pulse: sD <= 10
+         }),
+         children: [null !== UD && (0, cD.jsx)("span", {
+ ... (14 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L72-L98` → after: `L700-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L700-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L700-L723) · [Before (L72-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L72-L98)

```diff
-     function HO(OO, yO, dO, HO, QO) {
-       for (var hO = 1; 1 << hO <= dO && hO <= 14;) hO += 1;
-       var VO = 32 - (hO -= 1);
-       "undefined" === typeof EO[hO] && (EO[hO] = new Uint16Array(1 << hO));
-       var tO, gO = EO[hO];
-       for (tO = 0; tO < gO.length; tO++) gO[tO] = 0;
-       var wO, bO, DO, UO, RO, KO, cO, FO, fO, GO, ZO = yO + dO,
-         vO = yO,
-         JO = yO,
-         pO = !0;
-       if (dO >= 15)
-         for (wO = ZO - 15, DO = kO(LO(OO, yO += 1), VO); pO;) {
-           KO = 32, UO = yO;
-           do {
-             if (bO = DO, cO = KO >>> 5, KO += 1, UO = (yO = UO) + cO, yO > wO) {
-               pO = !1;
- ... (11 more removed lines; see GitHub link above)
+     function jJ(DD) {
+       let {
+         matchEvent: JD,
+         endsAt: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, BD.I)(), sD = (0, nD.f)(FD), [UD, xD, , dD, pD] = JD, zD = kD(`${ID.d}matchEvent_${UD}`), jD = "running" === xD;
+       return (0, cD.jsxs)(AD.e, {
+         level: 3,
+         surface: "hud",
+         className: uD()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
+           Pulse: !jD && sD <= 10
+         }),
+         style: {
+           "--event": pD
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L100-L105` → after: `L725-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L725-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L725-L744) · [Before (L100-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L100-L105)

```diff
-             gO[kO(LO(OO, yO - 1), VO)] = yO - 1 - vO, RO = vO + gO[GO = kO(LO(OO, yO), VO)], gO[GO] = yO - vO
-           } while (zO(OO, yO, RO));
-           if (!pO) break;
-           DO = kO(LO(OO, yO += 1), VO)
-         }
-       return JO < ZO && (QO = nO(OO, JO, ZO - JO, HO, QO)), QO
+           })
+         }), !jD && (0, cD.jsx)("span", {
+           children: kD(`${ID.d}matchEventIn`, {
+             name: zD
+           })
+         }), jD && (0, cD.jsxs)(cD.Fragment, {
+           children: [(0, cD.jsx)("span", {
+             className: "BedwarsEventName",
+             children: zD
+           }), (0, cD.jsx)(hD.e, {
+             name: "shield-halved",
+             className: "BedwarsEventSafeIcon"
+           }), (0, cD.jsx)("span", {
+             className: "BedwarsEventSafe",
+             children: kD(`${ID.d}bedsSafe`)
+           })]
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L109` → after: `L748-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L748-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L748-L768) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L109)

```diff
-       this.array = OO
+       let {
+         endsAt: JD
+       } = DD;
+       const {
+         t: FD
+       } = (0, BD.I)(), kD = (0, nD.f)(JD);
+       return (0, cD.jsxs)(AD.e, {
+         level: 3,
+         surface: "hud",
+         className: uD()("BedwarsPhaseChip Red SmallTextBold", {
+           Pulse: 0 !== JD && kD <= 10
+         }),
+         children: [(0, cD.jsx)(hD.e, {
+           name: "triangle-exclamation",
+           className: "BedwarsPhaseIcon"
+         }), (0, cD.jsx)("span", {
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L111-L129` → after: `L770-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L770-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L770-L1228) · [Before (L111-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L111-L129)

```diff
-     QO.prototype.maxCompressedLength = function() {
-       var OO = this.array.length;
-       return 32 + OO + Math.floor(OO / 6)
-     }, QO.prototype.compressToBuffer = function(OO) {
-       var yO, EO = this.array,
-         kO = EO.length,
-         LO = 0,
-         zO = 0;
-       for (zO = function(OO, yO, EO) {
-           do {
-             yO[EO] = 127 & OO, (OO >>>= 7) > 0 && (yO[EO] += 128), EO += 1
-           } while (OO > 0);
-           return EO
-         }(kO, OO, zO); LO < kO;) zO = HO(EO, LO, yO = Math.min(kO - LO, 65536), OO, zO), LO += yO;
-       return zO
-     }, yO.c = QO
- ... (3 more removed lines; see GitHub link above)
+     const eJ = {
+       id: 0,
+       at: 0,
+       accent: {
+         tone: "Red"
+       },
+       iconItem: (0, ID.f)("Red"),
+       title: "\xa0",
+       sub: ""
+     };
+ 
+     function yJ(DD) {
+       let {
+         toast: JD,
+         sizer: FD = !1
+       } = DD;
+ ... (443 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L131` → after: `L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1230) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L131)

```diff
-     function kO(OO, yO, EO, kO, LO) {
+     function EJ(DD) {
```

#### 18. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L133` → after: `L1232-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1232-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1232-L1305) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L133)

```diff
-       for (zO = 0; zO < LO; zO++) EO[kO + zO] = OO[yO + zO]
+       let {
+         store: FD,
+         state: kD,
+         noTierLossKey: sD
+       } = DD;
+       const {
+         t: UD
+       } = (0, BD.I)(), xD = (0, SD.n)(), dD = (0, IJ.d)((0, qD.f)(FD, "death"), kD.alive), pD = (0, qD.f)(FD, "hud").wire, zD = TD(FD);
+       (0, mJ.f)(kD.showing);
+       const [, jD = "other", tD = "", eD = "", yD = "", hD = "", rD = []] = null !== dD && void 0 !== dD ? dD : [], GD = "player" === jD && "" !== tD, LD = null === pD || void 0 === pD || null === (JD = pD[5].find((DD => {
+         let [JD] = DD;
+         return JD === pD[3]
+       }))) || void 0 === JD ? void 0 : JD[1], nD = GD && (0, cD.jsxs)(cD.Fragment, {
+         children: [hD && (0, cD.jsxs)(cD.Fragment, {
+           children: [(0, cD.jsx)("span", {
+             className: "BedwarsDeathItem",
+ ... (58 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L136` → after: `L1308-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1308-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1308-L1422) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L136)

```diff
-     function LO(OO, yO, EO, kO) {
+     function YJ(DD) {
+       let {
+         loss: [JD, FD, kD]
+       } = DD;
+       const {
+         t: sD
+       } = (0, BD.I)();
+       return (0, cD.jsxs)(AD.e, {
+         as: "span",
+         level: 2,
+         surface: "card",
+         className: "BedwarsDeathChip SmallTextBold",
+         children: ["" !== kD && (0, cD.jsx)("span", {
+           className: "BedwarsDeathItem",
+           children: (0, cD.jsx)(fD.c, {
+             itemName: `${kD} ${JD}`,
+ ... (99 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L138` → after: `L1424-L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1424-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1424-L1631) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L138)

```diff
-       for (LO = 0; LO < kO; LO++) OO[yO + LO] = OO[yO - EO + LO]
+       let {
+         store: FD
+       } = DD;
+       const sD = (0, qD.f)(FD, "roundEnd"),
+         [UD, , , xD = ""] = null !== (JD = (0, qD.f)(FD, "hud").wire) && void 0 !== JD ? JD : [],
+         dD = (0, yD.l)("localPlayerAlive"),
+         uD = (0, nD.f)(sD.lobbyAt),
+         pD = (0, SD.k)(),
+         [zD, jD] = (0, kD.useState)(0),
+         {
+           isUiHidden: tD
+         } = (0, wD.p)(["isUiHidden"]),
+         eD = !1 === (0, RJ.g)(),
+         hD = "roundEnd" === sD.wire[0] && "ended" === UD && dD && uD > 0 && !pD && zD !== sD.lobbyAt && !tD && eD;
+       return (0, mJ.l)(hD), (0, cD.jsx)(oJ.d, {
+         showing: hD,
+ ... (192 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L142` → after: `L1635-L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1635-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1635-L1643) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L142)

```diff
-       this.array = OO, this.pos = 0
+       return (0, cD.jsxs)(cD.Fragment, {
+         children: [(0, cD.jsx)(TJ, {
+           ...DD
+         }), (0, cD.jsx)(XJ, {
+           ...DD
+         }), (0, cD.jsx)(lD, {
+           ...DD
+         })]
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L144-L148` → after: `L1645-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1645-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1645-L1663) · [Before (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L144-L148)

```diff
-     zO.prototype.readUncompressedLength = function() {
-       for (var OO, yO, EO = 0, kO = 0; kO < 32 && this.pos < this.array.length;) {
-         if (OO = this.array[this.pos], this.pos += 1, (yO = 127 & OO) << kO >>> kO !== yO) return -1;
-         if (EO |= yO << kO, OO < 128) return EO;
-         kO += 7
+     const WJ = "BedwarsUi";
+     class AJ {
+       constructor(DD) {
+         this.mode = DD, this.store = new oD, this.votes = null, this.unregisterUi = null
+       }
+       open(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         document.body.classList.add(WJ);
+         const FD = (0, xD.f)(DD);
+         this.votes = FD, this.unregisterUi = (0, UD.M)((0, kD.createElement)(kD.Fragment, null, (0, kD.createElement)(wJ, {
+           store: this.store,
+           votes: FD,
+           mode: this.mode
+         }), JD), {
+           content: (0, kD.createElement)(KD, {
+             store: this.store,
+ ... (3 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L150-L182` → after: `L1665-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1665-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1665-L1670) · [Before (L150-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L150-L182)

```diff
-       return -1
-     }, zO.prototype.uncompressToBuffer = function(OO) {
-       for (var yO, zO, nO, dO, BO = this.array, HO = BO.length, QO = this.pos, hO = 0; QO < BO.length;)
-         if (yO = BO[QO], QO += 1, 0 === (3 & yO)) {
-           if ((zO = 1 + (yO >>> 2)) > 60) {
-             if (QO + 3 >= HO) return !1;
-             nO = zO - 60, zO = 1 + ((zO = BO[QO] + (BO[QO + 1] << 8) + (BO[QO + 2] << 16) + (BO[QO + 3] << 24)) & EO[nO]), QO += nO
-           }
-           if (QO + zO > HO) return !1;
-           kO(BO, QO, OO, hO, zO), QO += zO, hO += zO
-         } else {
-           switch (3 & yO) {
-             case 1:
-               zO = 4 + (yO >>> 2 & 7), dO = BO[QO] + (yO >>> 5 << 8), QO += 1;
-               break;
-             case 2:
- ... (17 more removed lines; see GitHub link above)
+       close() {
+         var DD, JD;
+         document.body.classList.remove(WJ), null === (DD = this.unregisterUi) || void 0 === DD || DD.call(this), this.unregisterUi = null, null === (JD = this.votes) || void 0 === JD || JD.dispose(), this.votes = null
+       }
+       mj(DD, JD) {
+         if (this.store.mj(DD, JD) && DD === sD) {
```

#### 24. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L184-L194` → after: `L1672-L1673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1672-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1672-L1673) · [Before (L184-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L184-L194)

```diff
-           try {
-             zO = new LO.Blob([OO])
-           } catch (HO) {
-             (zO = new(LO.BlobBuilder || LO.WebKitBlobBuilder || LO.MozBlobBuilder || LO.MSBlobBuilder)).append(OO), zO = zO.getBlob()
-           }
-           var nO = LO.URL || LO.webkitURL,
-             dO = nO.createObjectURL(zO),
-             BO = new LO[yO](dO, EO);
-           return nO.revokeObjectURL(dO), BO
-         } catch (HO) {
-           return new LO[yO]("data:application/javascript,".concat(encodeURIComponent(OO)), EO)
+           const DD = this.store.get("lobby").wire;
+           null === (FD = this.votes) || void 0 === FD || FD.onCards("lobby" === DD[0] ? DD[7] : [])
```

#### 25. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L202` → after: `L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1678) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L202)

```diff
-   41864: (OO, yO, EO) => {
+   38779: (DD, JD, FD) => {
```

#### 26. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L209` → after: `L1688-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1688-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1688-L1693) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L209)

```diff
-       o: () => gO
+       o: () => hD,
+       p: () => rD,
+       s: () => LD,
+       t: () => eD,
+       u: () => tD,
+       y: () => uD
```

#### 27. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L211-L7307` → after: `L1695-L1702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1695-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1695-L1702) · [Before (L211-L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L211-L7307)

```diff
-     var kO = EO(41871);
-     const LO = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
-       zO = [-1, 1, 2, 3, 4, 5, 6, 8],
-       nO = OO => {
-         if (!OO || OO.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
-         const yO = new kO.e(OO),
-           EO = dO(yO),
-           {
-             frequencyIndex: LO,
-             sampleRate: nO
-           } = BO(yO),
-           HO = yO.readBits(4);
-         let QO = null;
-         HO >= 1 && HO <= 7 && (QO = zO[HO]);
-         let hO = EO,
-           VO = !1,
- ... (7081 more removed lines; see GitHub link above)
+     var kD = FD(424);
+     const sD = "bedwarsHud:",
+       UD = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
+ 
+     function xD(DD) {
+       if ("" !== DD) return {
+         "--team": (0, kD.W)(DD),
+         "--teamText": (0, kD._)(DD)
```

#### 28. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7310-L7361` → after: `L1705-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1705-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1705-L1749) · [Before (L7310-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L7310-L7361)

```diff
-     const gO = [],
-       wO = [];
-     let bO = 0;
-     const DO = (OO, yO) => {
-       for (const kO of wO)
-         if (kO.canvas.width === OO && kO.canvas.height === yO) return kO.age = bO++, {
-           canvas: kO.canvas,
-           context: kO.context,
-           isNew: !1
-         };
-       let EO;
-       if ("undefined" !== typeof OffscreenCanvas) EO = new OffscreenCanvas(OO, yO);
-       else {
-         if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideo … [truncated]
-         EO = document.createElement("canvas"), EO.width = OO, EO.height = yO
-       }
- ... (36 more removed lines; see GitHub link above)
+ 
+     function dD(DD) {
+       return `${(0,kD.U)(DD)} Bed`
+     }
+ 
+     function uD(DD) {
+       const JD = /^_?(\w+) Bed$/.exec(DD);
+       return JD ? (0, kD.K)(JD[1]) : null
+     }
+ 
+     function pD(DD, JD) {
+       return DD(`${sD}team_${JD}`)
+     }
+ 
+     function zD(DD, JD) {
+       return [...DD.filter((DD => {
+ ... (29 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7364-L7406` → after: `L1752-L1765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1752-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1752-L1765) · [Before (L7364-L7406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L7364-L7406)

```diff
-     const RO = OO => "undefined" !== typeof VideoFrame && OO instanceof VideoFrame,
-       KO = (OO, yO, EO) => {
-         const LO = Math.min(OO.left, yO),
-           zO = Math.min(OO.top, EO),
-           nO = Math.min(OO.width, yO - LO),
-           dO = Math.min(OO.height, EO - zO);
-         return (0, kO.N)(nO >= 0), (0, kO.N)(dO >= 0), {
-           left: LO,
-           top: zO,
-           width: nO,
-           height: dO
-         }
-       },
-       cO = (OO, yO) => {
-         if (!OO || "object" !== typeof OO) throw new TypeError(yO + "crop, when provided, must be an object.");
-         if (!Number.isInteger(OO.left) || OO.left < 0) throw new TypeError(yO + "crop.left must be a non-negative integer.");
- ... (27 more removed lines; see GitHub link above)
+ 
+     function eD(DD) {
+       return "slowerRespawns" === DD ? "hourglass" : "shield-halved"
+     }
+     const yD = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);
+ 
+     function hD(DD, JD, FD) {
+       return yD.has(JD) ? DD(`${sD}upgrade_${JD}`, {
+         level: (0, kD.O)(FD)
+       }) : DD("alarm" === JD && FD >= 2 ? `${sD}upgrade_recallAlarm` : `${sD}upgrade_${JD}`)
+     }
+ 
+     function rD(DD) {
+       return DD.chest ? null : UD.map((JD => {
```

#### 30. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7408-L7520` → after: `L1767-L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1767-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1767-L1769) · [Before (L7408-L7520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L7408-L7520)

```diff
-         for (const nO of kO) {
-           const OO = Math.ceil(yO / nO.widthDivisor),
-             kO = Math.ceil(EO / nO.heightDivisor),
-             dO = OO * nO.sampleBytes,
-             BO = dO * kO;
-           LO.push({
-             offset: zO,
-             stride: dO
-           }), zO += BO
-         }
-         return LO
-       },
-       GO = OO => {
-         const yO = (OO, yO, EO, kO, LO) => {
-           const zO = [{
-             sampleBytes: OO,
- ... (97 more removed lines; see GitHub link above)
+         for (const sD of DD.player) {
+           var kD;
+           if ((null === sD || void 0 === sD ? void 0 : sD.name) === JD) FD += null !== (kD = sD.amount) && void 0 !== kD ? kD : 1
```

#### 31. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7524-L7580` → after: `L1772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1772) · [Before (L7524-L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L7524-L7580)

```diff
-       },
-       JO = (OO, yO) => {
-         if (null === OO) return !0;
-         const EO = GO(OO);
-         for (let kO = 0; kO < EO.length; kO++) {
-           const OO = EO[kO],
-             LO = OO.widthDivisor,
-             zO = OO.heightDivisor;
-           if ((yO.x || 0) % LO !== 0) return !1;
-           if ((yO.y || 0) % zO !== 0) return !1
-         }
-         return !0
-       },
-       pO = (OO, yO, EO) => {
-         const kO = GO(yO),
-           LO = kO.length;
- ... (41 more removed lines; see GitHub link above)
+       })).join(",")
```

#### 32. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7582-L7913` → after: `L1774-L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1774-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1774-L1795) · [Before (L7582-L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L7582-L7913)

```diff
-     class sO {
-       get microsecondTimestamp() {
-         return Math.trunc(kO.B * this.timestamp)
-       }
-       get microsecondDuration() {
-         return Math.trunc(kO.B * this.duration)
-       }
-       constructor(OO) {
-         if (this._closed = !1, uO(OO)) {
-           if (null === OO.format) throw new TypeError("AudioData with null format is not supported.");
-           this._data = OO, this.format = OO.format, this.sampleRate = OO.sampleRate, this.numberOfFrames = OO.numberOfFrames, this.numberOfChannels = OO.numberOfChannels, this.timestamp = OO.timestamp / 1e6, this.duration = OO.numberOfFrames / OO.sampleRate
-         } else if (OO instanceof jO) {
-           if (this._data = OO, OO._referenceCount++, this.format = OO.getFormat(), !mO.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
-           if (this.sampleRate = OO.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
-           if (this.numberOfFrames = OO.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
-           if (this.numberOfChannels = OO.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
- ... (316 more removed lines; see GitHub link above)
+ 
+     function GD(DD) {
+       return DD.split(",").map(Number)
+     }
+ 
+     function BD(DD, JD) {
+       const FD = null === JD ? void 0 : GD(JD);
+       return Object.fromEntries(UD.map(((JD, kD) => {
+         var sD;
+         const UD = DD[JD],
+           xD = null !== (sD = null === UD || void 0 === UD ? void 0 : UD.amount) && void 0 !== sD ? sD : 0,
+           dD = null === UD || void 0 === UD ? void 0 : UD.inventoryAmount;
+         return [JD, FD && void 0 !== dD ? Math.max(0, xD + FD[kD] - dD) : xD]
+       })))
+     }
+ 
+ ... (6 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8071` → after: `L1798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1798) · [Before (L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L8071)

```diff
-   41895: (OO, yO, EO) => {
+   66312: (DD, JD, FD) => {
```

#### 34. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8073-L8076` → after: `L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1800) · [Before (L8073-L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L8073-L8076)

```diff
-       e: () => nO,
-       h: () => HO,
-       k: () => zO,
-       n: () => BO
+       c: () => dD
```

#### 35. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8078-L8116` → after: `L1802-L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1802-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1802-L1816) · [Before (L8078-L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L8078-L8116)

```diff
-     const kO = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
-       LO = /^WEBVTT(.|\n)*?\n{2}/,
-       zO = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
-     class nO {
-       constructor(OO) {
-         this.preambleText = null, this.preambleEmitted = !1, this.options = OO
-       }
-       parse(OO) {
-         let yO;
-         if (OO = OO.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), kO.lastIndex = 0, !this.preambleText) {
-           if (!LO.test(OO)) throw new Error("WebVTT preamble incorrect.");
-           yO = kO.exec(OO);
-           const EO = OO.slice(0, yO?.index ?? OO.length).trimEnd();
-           if (!EO) throw new Error("No WebVTT preamble provided.");
-           this.preambleText = EO, yO && (OO = OO.slice(yO.index), kO.lastIndex = 0)
-         }
- ... (23 more removed lines; see GitHub link above)
+     var kD = FD(424),
+       sD = FD(42404),
+       UD = FD(44844);
+     const xD = ["Leaf Bed", "_Leaf Bed Head", ...kD.Vc.flatMap((DD => [`${DD} Bed`, `_${DD} Bed Head`, `${DD} Strongbed`, `_${DD} Strongbed Head`]))];
+ 
+     function dD() {
+       let DD;
+       return {
+         onCreate(JD) {
+           DD = JD
+         },
+         altVetoBlocks: xD,
+         onPlayerAttemptAltAction(JD, FD, kD, xD, dD, uD) {
+           var pD;
+           if ((0, sD.c)(DD.getMetaInfo(dD).rootName) && !DD.isEntityInteractable(uD) && (0, UD.f)(null === (pD = DD.dN(JD)) || void 0 === pD ? void 0 : pD.typeObj.type)) return "preventAction"
```

#### 36. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8134-L8203` → after: `L1821-L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1821-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1821-L1823) · [Before (L8134-L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L8134-L8203)

```diff
-   41906: (OO, yO, EO) => {
-     var kO;
-     EO.d(yO, {
-       d: () => HO,
-       e: () => QO,
-       h: () => VO,
-       k: () => nO
-     });
-     var LO = EO(41914),
-       zO = EO(41848);
-     "undefined" !== typeof(kO || (kO = EO.t(LO, 2))) && (kO || (kO = EO.t(LO, 2)));
-     class nO extends zO.o {
-       constructor() {
-         super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
-       }
-       _setMonotonicity(OO) {
- ... (54 more removed lines; see GitHub link above)
+   42404: (DD, JD, FD) => {
+     function kD(DD) {
+       return DD.includes("Leaf Bed")
```

#### 37. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8205-L8214` → after: `L1825-L1827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1825-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1825-L1827) · [Before (L8205-L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L8205-L8214)

```diff
-     class QO extends nO {
-       _start() {}
-       _write(OO, yO) {
-         this._dispatchWrite(yO, yO + OO.byteLength)
-       }
-       async _flush() {}
-       async _finalize() {
-         this._emit("finalized")
-       }
-       async _close() {}
+ 
+     function sD(DD) {
+       return / Bed(?: Head)?(?:\||$)/.test(DD) && !kD(DD)
```

#### 38. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8216-L8233` → after: `L1829-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1829-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1829-L1831) · [Before (L8216-L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L8216-L8233)

```diff
-     class hO extends nO {
-       constructor(OO, yO) {
-         super(), this._baseTarget = OO, this._offset = yO
-       }
-       _start() {}
-       _write(OO, yO) {
-         this._baseTarget._write(OO, this._offset + yO), this._dispatchWrite(yO, yO + OO.byteLength)
-       }
-       _flush() {
-         return this._baseTarget._flush()
-       }
-       async _finalize() {
-         this._emit("finalized")
-       }
-       async _close() {}
-       _setMonotonicity(OO) {
- ... (2 more removed lines; see GitHub link above)
+ 
+     function UD(DD) {
+       return DD.includes(" Strongbed")
```

#### 39. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8235-L8239` → after: `L1833-L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1833-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1833-L1835) · [Before (L8235-L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L8235-L8239)

```diff
-     class VO {
-       constructor(OO, yO) {
-         if (this.rootPath = OO, this.getTarget = yO, "string" !== typeof OO) throw new TypeError("rootPath must be a string.");
-         if ("function" !== typeof yO) throw new TypeError("getTarget must be a function.")
-       }
+ 
+     function xD(DD) {
+       return kD(DD) || sD(DD) || UD(DD)
```

#### 40. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8244-L8304` → after: `L1838-L1842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1838-L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/288.js#L1838-L1842) · [Before (L8244-L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/288.js#L8244-L8304)

```diff
-       c: () => kO
-     });
-     const kO = "Mediabunny v1.61.3"
-   },
-   41898: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => LO
-     });
-     var kO = EO(41848);
-     class LO {
-       constructor(OO, yO) {
-         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, OO._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
-         this.target = OO, OO._setMonotonicity(yO), OO._writerAcquired = !0
-       }
-       start() {
-         (0, kO.N)(!this.started), this.target._start(), this.started = !0
- ... (45 more removed lines; see GitHub link above)
+       c: () => xD,
+       g: () => kD,
+       i: () => UD,
+       j: () => sD
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 1. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/289.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/289.js#L4-L6)

```diff
-   44477: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       default: () => zO
+   41208: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => qD,
+       h: () => ID,
+       j: () => CD
```

#### 2. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L8-L9` → after: `L10-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L10-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/289.js#L10-L26) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/289.js#L8-L9)

```diff
-     var kO = EO(40432),
-       LO = EO.n(kO);
+     var kD = FD(41196),
+       sD = FD(6220),
+       UD = FD(41215),
+       xD = FD(6234);
+     const dD = new(FD(41221).b)(new URL(FD.p + FD.u(44), FD.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var uD = FD(1104),
+       pD = FD(105);
+     const zD = 3e4,
+       jD = 1e4;
+     let tD = null,
+       eD = !1,
+       yD = 0;
+     const hD = new Map;
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L12` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/289.js#L29) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/289.js#L12)

```diff
-       return LO()('/*! For license information please see replayMoments.worker.5538f848.worker.js.LICENSE.txt */\n(()=>{var OO={13:(OO,yO,EO)=>{var kO=EO(16),LO=EO(29);OO.exports={Protocol:kO.Service,assemble:kO.assembleProtocol},LO.copyOwnProperties(kO,OO.exports)},16:(OO,yO,EO) … [truncated]
+       return !eD && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, pD.isWebKit)()
```

#### 4. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L14-L17` → after: `L31-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L31-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/289.js#L31-L71) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/289.js#L14-L17)

```diff
-   },
-   40432: OO => {
-     OO.exports = function(OO, yO, EO, kO) {
-       var LO = self || window;
+ 
+     function BD(DD) {
+       var JD;
+       eD || console.warn(`[loading-character] pictures are taken on the page, as their worker ${DD}`), eD = !0, null === (JD = tD) || void 0 === JD || JD.then((DD => {
+         DD.terminate()
+       }), (() => {})), tD = null;
+       for (const FD of hD.values()) FD("failed");
+       hD.clear()
+     }
+ 
+     function LD() {
+       return tD ??= (async () => {
+         const DD = await async function() {
+           return await dD.ready(), dD.start()
+         }(), JD = new Promise(((JD, FD) => {
+           DD.onmessage = FD => {
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L21-L24` → after: `L567-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L567-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/289.js#L567-L578) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/289.js#L21-L24)

```diff
-           try {
-             zO = new LO.Blob([OO])
-           } catch (HO) {
-             (zO = new(LO.BlobBuilder || LO.WebKitBlobBuilder || LO.MozBlobBuilder || LO.MSBlobBuilder)).append(OO), zO = zO.getBlob()
+           const JD = await fetch(DD, {
+             signal: FD.signal
+           });
+           if (!JD.ok) return !1;
+           const kD = null === (xD = JD.body) || void 0 === xD ? void 0 : xD.getReader();
+           if (!kD) return !1;
+           for (;;) {
+             const {
+               done: DD
+             } = await kD.read();
+             if (DD) return !0;
+             sD()
```

#### 6. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L26-L31` → after: `L580-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L580-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/289.js#L580-L583) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/289.js#L26-L31)

```diff
-           var nO = LO.URL || LO.webkitURL,
-             dO = nO.createObjectURL(zO),
-             BO = new LO[yO](dO, EO);
-           return nO.revokeObjectURL(dO), BO
-         } catch (HO) {
-           return new LO[yO]("data:application/javascript,".concat(encodeURIComponent(OO)), EO)
+         } catch {
+           return !1
+         } finally {
+           clearTimeout(kD), JD.removeEventListener("abort", UD)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L4-L7)

```diff
-   65016: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       loadGlbAsset: () => vy,
-       loadGlbTree: () => Zy
+   41807: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => UD
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9-L42` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L8-L9) · [Before (L9-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L9-L42)

```diff
-     var kO = EO(42268),
-       LO = EO(741),
-       zO = EO(1365);
- 
-     function nO(OO) {
-       return (0, LO.isThroughDiscordProxy)() ? `https://${zO.e.discordDomain}/${OO.href}` : OO.href
-     }
-     const dO = {
-       scriptUrl: nO(new EO.U(EO(65024))),
-       wasmBinaryUrl: nO(new EO.U(EO(65029)))
-     };
-     var BO = EO(3174),
-       HO = EO(40432),
-       QO = EO.n(HO);
- 
-     function hO() {
- ... (18 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(5516);
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L44-L78` → after: `L11-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L11-L26) · [Before (L44-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L44-L78)

```diff
-     function GO() {
-       if (!DO) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
-       const {
-         scriptUrl: OO,
-         wasmBinaryUrl: yO
-       } = DO;
-       return UO ??= (0, BO.z)(yO), UO.catch((() => {
-         UO = null
-       })), FO.workersStarted++, Promise.all([UO, (0, gO.l)()]).then((yO => {
-         let [EO] = yO;
-         return new Promise(((yO, kO) => {
-           const LO = new hO;
-           LO.onerror = OO => {
-             LO.onmessage = null, LO.onerror = null, LO.terminate(), kO(new Error("Draco: the decode worker failed to start" + (OO.message ? `: ${OO.message}` : " (its script did not load)")))
-           }, LO.onmessage = OO => {
-             let {
- ... (19 more removed lines; see GitHub link above)
+     function UD(DD, JD, FD) {
+       const UD = (0, kD.useRef)(null),
+         {
+           width: xD,
+           height: dD
+         } = (0, sD.e)(DD);
+       (0, kD.useEffect)((() => {
+         const FD = JD(DD.current);
+         return UD.current = FD, () => {
+           FD.close(), UD.current = null
+         }
+       }), [DD, JD]), (0, kD.useEffect)((() => {
+         xD <= 0 || dD <= 0 || UD.current.resize(xD, dD)
+       }), [xD, dD]), (0, kD.useEffect)((() => {
+         UD.current.show(FD)
+       }), [FD])
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L82-L133` → after: `L39-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L39-L44) · [Before (L82-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L82-L133)

```diff
-       OO.busy = !0, OO.releaseTimer && (clearTimeout(OO.releaseTimer), OO.releaseTimer = null);
-       OO.worker.then((EO => {
-         const kO = cO++;
-         EO.onmessage = LO => {
-           let {
-             data: zO
-           } = LO;
-           if (("decoded" === zO.id || "decodeError" === zO.id) && zO.seq === kO) {
-             if (EO.onmessage = null, EO.onerror = null, "decoded" === zO.id) return FO.decodes++, yO.resolve({
-               indices: zO.indices,
-               attributes: zO.attributes,
-               totalVertices: zO.totalVertices
-             }), void(() => {
-               const yO = KO.shift();
-               yO ? vO(OO, yO) : (OO.busy = !1, OO.releaseTimer = setTimeout((() => {
-                 const yO = RO.indexOf(OO); - 1 !== yO && RO.splice(yO, 1), OO.worker.then((OO => {
- ... (36 more removed lines; see GitHub link above)
+       let [FD, kD, sD] = DD;
+       return [0, .5, 1].map((DD => ({
+         timeFraction: DD,
+         rotation: {
+           oJ: "catmull-rom-spline",
+           point: [FD, kD, sD + (.5 === DD ? JD : 0)]
```

#### 5. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L135-L136` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L46) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L135-L136)

```diff
-         KO.push(OO)
-       }
+       })))
```

#### 6. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L140-L299` → after: `L50-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L50-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L50-L59) · [Before (L140-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L140-L299)

```diff
-       return new Promise(((kO, LO) => {
-         JO({
-           data: new Int8Array(OO.buffer, OO.byteOffset, OO.byteLength).slice(),
-           attributeIds: yO,
-           expected: EO,
-           resolve: kO,
-           reject: LO
-         })
-       }))
-     }
-     var mO = EO(43755),
-       jO = EO(43767),
-       sO = EO(38462),
-       oO = EO(38456);
-     const iO = {
-       index: -1,
- ... (144 more removed lines; see GitHub link above)
+       return {
+         MJ: 3200,
+         loop: !0,
+         aJ: {
+           Root: {
+             timeline: [0, .5, 1].map((DD => ({
+               timeFraction: DD,
+               position: {
+                 oJ: "catmull-rom-spline",
+                 point: [0, .5 === DD ? .18 : 0, 0]
```

#### 7. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L301-L317` → after: `L61-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L61-L68) · [Before (L301-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L301-L317)

```diff
-             })),
-             JO = (null !== (hO = OO.textures) && void 0 !== hO ? hO : []).map(((yO, EO) => {
-               var kO, LO;
-               const zO = void 0 === yO.sampler ? iO : {
-                 index: yO.sampler,
-                 ...null === (kO = OO.samplers) || void 0 === kO ? void 0 : kO[yO.sampler]
-               };
-               return {
-                 index: EO,
-                 sampler: {
-                   index: zO.index,
-                   magFilter: zO.magFilter,
-                   minFilter: zO.minFilter,
-                   wrapS: zO.wrapS,
-                   wrapT: zO.wrapT
-                 },
- ... (1 more removed lines; see GitHub link above)
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((DD => ({
+               timeFraction: DD,
+               rotation: {
+                 oJ: "catmull-rom-spline",
+                 point: [0, .25 === DD ? .12 : .75 === DD ? -.12 : 0, 0]
```

#### 8. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L319-L334` → after: `L70-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L70-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L70-L76) · [Before (L319-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L319-L334)

```diff
-             })),
-             pO = (null !== (VO = OO.images) && void 0 !== VO ? VO : []).map(((OO, yO) => ({
-               index: yO,
-               name: OO.name,
-               mimeType: OO.mimeType,
-               bufferView: UO(OO.bufferView)
-             }))),
-             mO = null !== (tO = (0, sO.y)(OO)) && void 0 !== tO ? tO : 0;
-           return {
-             json: OO,
-             rootNodes: null !== (gO = null === (wO = OO.scenes) || void 0 === wO || null === (bO = wO[mO]) || void 0 === bO ? void 0 : bO.nodes) && void 0 !== gO ? gO : [],
-             nodes: fO,
-             meshes: FO,
-             materials: vO,
-             textures: JO,
-             images: pO
+             })))
+           },
+           ArmLeftMesh: {
+             timeline: UD(DD, FD)
+           },
+           ArmRightMesh: {
+             timeline: UD(JD, -FD)
```

#### 9. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L336-L359` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L78) · [Before (L336-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L336-L359)

```diff
-         }(EO, kO)
-       } catch (zO) {
-         throw zO instanceof sO.j ? zO : new sO.j(`reading the GLB failed: ${zO instanceof Error?zO.message:String(zO)}`)
-       }
-     }
-     async function TO(OO, yO) {
-       var EO, kO;
-       const LO = OO.draco;
-       if (!LO) throw new sO.j("not a Draco primitive");
-       let zO;
-       try {
-         zO = await yO(LO.bufferView.bytes, LO.attributeIds, LO.expected)
-       } catch (HO) {
-         throw new sO.j(`Draco decoding failed: ${HO instanceof Error?HO.message:String(HO)}`)
-       }
-       const {
- ... (8 more removed lines; see GitHub link above)
+         }
```

#### 10. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L499-L503` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L101) · [Before (L499-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L499-L503)

```diff
-       return null !== (yO = SO[null !== OO && void 0 !== OO ? OO : 10497]) && void 0 !== yO ? yO : 1
-     }
- 
-     function Oy(OO) {
-       return 9728 === OO.minFilter || 9729 === OO.minFilter
+       return null !== (JD = kD.get(DD)) && void 0 !== JD ? JD : null
```

#### 11. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L507-L512` → after: `L113-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L113-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L113-L116) · [Before (L507-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L507-L512)

```diff
-       var yO, EO, kO;
-       const LO = Float64Array.from(null !== (yO = OO.scale) && void 0 !== yO ? yO : [1, 1, 1]);
-       return OO.hasCamera && (LO[0] = -1), {
-         translation: Float64Array.from(null !== (EO = OO.translation) && void 0 !== EO ? EO : [0, 0, 0]),
-         rotation: Float64Array.from(null !== (kO = OO.rotation) && void 0 !== kO ? kO : [0, 0, 0, 1]),
-         scale: LO
+       var JD;
+       return {
+         ...sD.c.store,
+         yaw: sD.c.store.yaw + (null !== (JD = kD.d[DD].previewYaw) && void 0 !== JD ? JD : 0)
```

#### 12. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L517-L523` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L121-L123) · [Before (L517-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L517-L523)

```diff
-       let {
-         translation: EO,
-         rotation: kO,
-         scale: LO
-       } = OO;
-       const zO = new Float32Array(16);
-       return (0, mO.d)(LO, 0, kO, 0, EO, 0, zO), yO && (0, mO.m)(zO, yO, 0, zO), zO
+       DD instanceof Promise ? DD.then(JD).catch((DD => {
+         console.error("Couldn't open the preview", DD)
+       })) : JD(DD)
```

#### 13. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L526-L552` → after: `L126-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L126-L128) · [Before (L526-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L526-L552)

```diff
-       constructor(OO, yO, EO, kO) {
-         this.model = OO, this.decode = yO, this.fileInfo = EO, this.uniqueRootUrl = kO, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
-         const LO = new Set,
-           zO = (yO, EO) => {
-             const kO = OO.nodes[yO];
-             if (this.parents.has(kO)) throw new sO.j(`/nodes/${yO}: Invalid recursive node hierarchy`);
-             this.parents.set(kO, EO);
-             const nO = null === kO.mesh ? [] : OO.meshes[kO.mesh].primitives,
-               dO = nO.map((OO => {
-                 const yO = nO.length > 1;
-                 return {
-                   name: yO ? `${PO(kO)}_primitive${OO.index}` : PO(kO),
-                   node: kO,
-                   primitive: OO,
-                   part: yO,
-                   geometry: null
- ... (11 more removed lines; see GitHub link above)
+       constructor(DD) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, xD(DD, (DD => {
+           this.closed ? DD.close() : (this.opened = DD, null !== this.size && DD.resize(this.size.width, this.size.height), null !== this.view && DD.show(this.view))
```

#### 14. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L555-L563` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L131-L133) · [Before (L555-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L555-L563)

```diff
-       decodeGeometries() {
-         const OO = new Map;
-         return Promise.all(this.primitives.map((async yO => {
-           const {
-             primitive: EO
-           } = yO, kO = EO.draco;
-           let LO = kO ? OO.get(kO.bufferView.index) : Promise.resolve(IO(EO));
-           LO || (LO = TO(EO, this.decode).then((OO => XO(EO, OO))), OO.set(kO.bufferView.index, LO)), yO.geometry = await LO
-         })))
+       show(DD) {
+         var JD;
+         this.view = DD, null === (JD = this.opened) || void 0 === JD || JD.show(DD)
```

#### 15. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L565` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L135) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L565)

```diff
-       parentOf(OO) {
+       resize(DD, JD) {
```

#### 16. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L567` → after: `L137-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L137-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L137-L140) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L567)

```diff
-         return null !== (yO = this.parents.get(OO)) && void 0 !== yO ? yO : null
+         this.size = {
+           width: DD,
+           height: JD
+         }, null === (FD = this.opened) || void 0 === FD || FD.resize(DD, JD)
```

#### 17. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L569-L577` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L142-L144) · [Before (L569-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L569-L577)

```diff
-       meshesUnder(OO) {
-         const yO = this.model.nodes.filter((OO => this.uses.has(OO)));
-         for (const kO of yO) {
-           const yO = this.uses.get(kO),
-             EO = yO.find((yO => yO.name === OO));
-           if (EO) return 1 === yO.length ? this.subtree(kO) : this.own.get(kO).includes(EO) ? [EO] : []
-         }
-         const EO = yO.find((yO => 1 !== this.uses.get(yO).length && PO(yO) === OO));
-         return EO ? this.subtree(EO) : null
+       close() {
+         var DD;
+         this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
```

#### 18. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L579-L580` → after: `L146-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L146-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L146-L156) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L579-L580)

```diff
-       subtree(OO) {
-         return [...this.own.get(OO), ...OO.children.flatMap((OO => this.subtree(this.model.nodes[OO])))]
+     }
+     class uD {
+       constructor(DD) {
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(DD).then((DD => DD.ready)), xD(DD, (DD => {
+           if (this.closed) DD.close();
+           else {
+             this.opened = DD, null !== this.size && DD.resize(...this.size);
+             for (const [JD, FD] of this.cosmetics) DD.setCosmetic(JD, FD);
+             null !== this.armour && DD.setArmour(this.armour), this.still && DD.setStill(!0), this.parked && DD.setParked(!0)
+           }
+         }))
```

#### 19. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L582-L588` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L158-L159) · [Before (L582-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L582-L588)

```diff
-       worldMatrix(OO, yO, EO) {
-         let kO = Ey(yy(yO ? rO : {}), null);
-         const LO = [];
-         for (let nO = OO.part ? OO.node : this.parentOf(OO.node); nO; nO = this.parentOf(nO)) LO.unshift(nO);
-         for (const nO of LO) kO = Ey(yy(nO), kO);
-         const zO = yy(OO.part ? {} : OO.node);
-         return void 0 !== EO && zO.scale.fill(EO), Ey(zO, kO)
+       get dev() {
+         return this.opened.dev
```

#### 20. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L590-L595` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L161-L163) · [Before (L590-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L590-L595)

```diff
-       floats(OO) {
-         const {
-           vertexAttributes: yO,
-           vertexCount: EO
-         } = OO.geometry;
-         return new Map(yO.map((OO => [OO.kind, (0, jO.j)(OO, EO)])))
+       isReady() {
+         var DD, JD;
+         return null !== (DD = null === (JD = this.opened) || void 0 === JD ? void 0 : JD.isReady()) && void 0 !== DD && DD
```

#### 21. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L597-L603` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L165-L167) · [Before (L597-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L597-L603)

```diff
-       imageUrl(OO) {
-         return function(OO, yO, EO) {
-           let {
-             name: kO
-           } = yO;
-           return `data:${OO}${kO}#image${EO}`
-         }(this.uniqueRootUrl, this.fileInfo, OO)
+       setCosmetic(DD, JD) {
+         var FD;
+         this.cosmetics.set(DD, JD), null === (FD = this.opened) || void 0 === FD || FD.setCosmetic(DD, JD)
```

#### 22. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L605` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L169) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L605)

```diff
-       textureDesc(OO, yO) {
+       setNametag(DD) {
```

#### 23. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L607-L651` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L171) · [Before (L607-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L607-L651)

```diff
-         let {
-           texture: kO,
-           transform: LO
-         } = OO;
-         const {
-           sampler: zO,
-           image: nO
-         } = this.model.textures[kO], {
-           bufferView: dO,
-           mimeType: BO,
-           name: HO
-         } = this.model.images[nO], QO = LO && {
-           ...LO.offset ? {
-             uOffset: LO.offset[0],
-             vOffset: LO.offset[1]
-           } : {},
- ... (29 more removed lines; see GitHub link above)
+         null === (JD = this.opened) || void 0 === JD || JD.setNametag(DD)
```

#### 24. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L653-L694` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L173-L175) · [Before (L653-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L653-L694)

```diff
-     }
-     async function Ly(OO, yO, EO, kO, LO, zO) {
-       let nO = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-       const dO = function(OO, yO, EO) {
-           return "string" !== typeof yO ? {
-             url: "",
-             rootUrl: OO,
-             name: EO()
-           } : yO ? yO.startsWith("data:") ? {
-             url: yO,
-             rootUrl: OO,
-             name: ""
-           } : OO ? {
-             url: OO + yO,
-             rootUrl: OO,
-             name: yO
- ... (26 more removed lines; see GitHub link above)
+       playEmote(DD) {
+         var JD;
+         null === (JD = this.opened) || void 0 === JD || JD.playEmote(DD)
```

#### 25. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L696-L715` → after: `L177-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L177-L179) · [Before (L696-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L696-L715)

```diff
-     }
-     var zy = EO(43801),
-       ny = EO(43730),
-       dy = EO(44070);
- 
-     function By(OO) {
-       if (null === OO || void 0 === OO || !OO.min || !OO.max) return null;
-       const [yO, EO, kO] = OO.min, [LO, zO, nO] = OO.max, {
-         BoundingInfo: dO,
-         mG: BO
-       } = (0, zy.c)();
-       return new dO(new BO(yO, EO, kO), new BO(LO, zO, nO))
-     }
- 
-     function Hy(OO) {
-       (0, ny.d)(OO) || (OO.geometry && OO.geometry.useBoundingInfoFromGeometry ? OO._updateBoundingInfo() : OO.refreshBoundingInfo(!0, !0))
- ... (4 more removed lines; see GitHub link above)
+       setArmour(DD) {
+         var JD;
+         this.armour = DD, null === (JD = this.opened) || void 0 === JD || JD.setArmour(DD)
```

#### 26. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L717-L719` → after: `L181-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L181-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L181-L183) · [Before (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L717-L719)

```diff
-       viewBytes(OO) {
-         let yO = this.viewData.get(OO.index);
-         return yO || (yO = this.bufferData.then((() => OO.bytes)), this.viewData.set(OO.index, yO)), yO
+       setParked(DD) {
+         var JD;
+         this.parked = DD, null === (JD = this.opened) || void 0 === JD || JD.setParked(DD)
```

#### 27. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L721-L723` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L185-L187) · [Before (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L721-L723)

```diff
-       viewBuffer(OO) {
-         let yO = this.viewBuffers.get(OO.index);
-         return yO || (yO = this.viewBytes(OO).then((OO => new((0, zy.c)().Hh)(this.TO.IU(), OO, !1))), this.viewBuffers.set(OO.index, yO)), yO
+       setStill(DD) {
+         var JD;
+         this.still = DD, null === (JD = this.opened) || void 0 === JD || JD.setStill(DD)
```

#### 28. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L725-L735` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L189-L191) · [Before (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L725-L735)

```diff
-       vertexBuffer(OO, yO) {
-         const {
-           kind: EO,
-           data: kO
-         } = yO, LO = `${OO.index}:${EO}`;
-         let zO = this.vertexBuffers.get(LO);
-         if (!zO) {
-           const nO = OO.bufferView;
-           zO = nO ? this.viewBuffer(nO).then((OO => this.layoutVertexBuffer(OO, yO))) : Promise.resolve(kO).then((OO => new((0, zy.c)().VertexBuffer)(this.TO.IU(), OO, EO, !1))), this.vertexBuffers.set(LO, zO)
-         }
-         return zO
+       setOrbit(DD) {
+         var JD;
+         null === (JD = this.opened) || void 0 === JD || JD.setOrbit(DD)
```

#### 29. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L737-L747` → after: `L193-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L193-L195) · [Before (L737-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L737-L747)

```diff
-       layoutVertexBuffer(OO, yO) {
-         let {
-           kind: EO,
-           offset: kO,
-           stride: LO,
-           components: zO,
-           glType: nO,
-           isNormalized: dO
-         } = yO;
-         const BO = this.TO.IU();
-         return new((0, zy.c)().VertexBuffer)(BO, OO, EO, !1, void 0, LO, void 0, kO, zO, nO, dO, !0, void 0, !0)
+       resetCamera() {
+         var DD;
+         null === (DD = this.opened) || void 0 === DD || DD.resetCamera()
```

#### 30. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L749-L794` → after: `L197-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L197-L199) · [Before (L749-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L749-L794)

```diff
-       load(OO, yO, EO) {
-         const kO = (0, ny.d)(EO),
-           LO = OO => {
-             kO || (EO._delayInfo = EO._delayInfo || [], -1 === EO._delayInfo.indexOf(OO) && EO._delayInfo.push(OO))
-           },
-           zO = yO.draco;
-         if (zO) {
-           for (const OO in zO.attributeIds) LO(OO);
-           let nO = this.dracoGeometry.get(zO.bufferView.index);
-           return nO || (nO = this.viewBytes(zO.bufferView).then((async () => {
-             let LO;
-             try {
-               LO = await TO(yO, this.decode)
-             } catch (BO) {
-               throw new sO.j(`${OO}: ${BO instanceof Error?BO.message:String(BO)}`)
-             }
- ... (30 more removed lines; see GitHub link above)
+       setZoom(DD) {
+         var JD;
+         null === (JD = this.opened) || void 0 === JD || JD.setZoom(DD)
```

#### 31. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L796-L815` → after: `L201-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L201-L203) · [Before (L796-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L796-L815)

```diff
-     }
-     var hy, Vy = EO(43666),
-       ty = EO(42652),
-       gy = EO(43987),
-       wy = EO(43589),
-       by = EO(43641),
-       Dy = EO(3154),
-       Uy = EO(43620);
- 
-     function Ry(OO, yO) {
-       OO.metadata = OO.metadata || {};
-       const EO = OO._internalMetadata = OO._internalMetadata || {},
-         kO = EO.Kx = EO.Kx || {};
-       (kO.pointers = kO.pointers || []).push(yO)
-     }
- 
- ... (4 more removed lines; see GitHub link above)
+       async untilDrawn(DD) {
+         var JD;
+         await this.ready, await (null === (JD = this.opened) || void 0 === JD ? void 0 : JD.untilDrawn(DD))
```

#### 32. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L817-L835` → after: `L205-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L205-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L205-L209) · [Before (L817-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L817-L835)

```diff
-     }
- 
-     function cy(OO, yO) {
-       yO.position = OO.translation ? ty.m.FromArray(OO.translation) : ty.m.Zero(), yO.rotationQuaternion = OO.rotation ? ty.f.FromArray(OO.rotation) : ty.f.Identity(), yO.ih = OO.scale ? ty.m.FromArray(OO.scale) : ty.m.One()
-     }
-     class Fy {
-       constructor(OO, yO) {
-         if (this.TO = OO, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, yO) {
-           const yO = OO.IU(),
-             EO = OO.T_.add((() => {
-               this.dispose()
-             })),
-             kO = yO.aEO.add((() => {
-               for (const OO of [...this.geometries, ...this.meshes, ...this.textures]) OO._rebuild()
-             }));
-           this.release = () => {
- ... (3 more removed lines; see GitHub link above)
+       drawWaitState() {
+         var DD, JD, FD;
+         return null === this.opened ? {
+           opened: "false"
+         } : null !== (DD = null === (JD = (FD = this.opened).drawWaitState) || void 0 === JD ? void 0 : JD.call(FD)) && void 0 !== DD ? DD : {}
```

#### 33. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L837-L838` → after: `L211-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L211-L213) · [Before (L837-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L837-L838)

```diff
-       getNodes() {
-         return [...this.meshes, ...this.transformNodes]
+       cantDraw() {
+         var DD, JD, FD;
+         return null !== (DD = null === (JD = this.opened) || void 0 === JD || null === (FD = JD.cantDraw) || void 0 === FD ? void 0 : FD.call(JD)) && void 0 !== DD && DD
```

#### 34. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L840-L848` → after: `L215-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L215-L217) · [Before (L840-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L840-L848)

```diff
-       addAllToScene() {
-         if (this.release) {
-           this.release(), this.release = null;
-           for (const OO of this.meshes) this.TO.rEO(OO);
-           for (const OO of this.materials) this.TO.addMaterial(OO);
-           for (const OO of this.geometries) this.TO.addGeometry(OO);
-           for (const OO of this.transformNodes) this.TO.addTransformNode(OO);
-           for (const OO of this.textures) this.TO.addTexture(OO)
-         }
+       resize() {
+         for (var DD, JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
+         this.size = FD, null === (DD = this.opened) || void 0 === DD || DD.resize(...FD)
```

#### 35. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L850` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L219) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L850)

```diff
-       dispose() {
+       close() {
```

#### 36. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L852-L856` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L221) · [Before (L852-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L852-L856)

```diff
-         for (const yO of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
-           for (const OO of yO.slice()) OO.dispose();
-           yO.length = 0
-         }
-         null === (OO = this.release) || void 0 === OO || OO.call(this), this.release = null
+         this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
```

#### 37. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L859-L861` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L224-L226) · [Before (L859-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L859-L861)

```diff
-     class fy {
-       constructor(OO, yO, EO, kO, LO, zO, nO) {
-         this.asset = OO, this.TO = yO, this.tree = EO, this.geometryData = LO, this.materials = zO, this.lite = nO, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = kO ? EO : null
+     const pD = new class {
+       constructor() {
+         this.host = null, this.makeDefault = null
```

#### 38. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L863-L872` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L228-L229) · [Before (L863-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L863-L872)

```diff
-       create(OO) {
-         if (this.lite) return OO();
-         const yO = this.TO;
-         yO._blockEntityCollection = !!this.container;
-         try {
-           const yO = OO();
-           return this.container && (yO._parentContainer = this.container), yO
-         } finally {
-           yO._blockEntityCollection = !1
-         }
+       setHost(DD) {
+         this.host = DD
```

#### 39. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L874-L875` → after: `L231-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L231-L232) · [Before (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L874-L875)

```diff
-       node(OO, yO) {
-         return this.create((() => this.lite ? yO ? (0, gy.c)(this.lite, OO) : (0, gy.k)(this.lite, OO) : yO ? new((0, zy.c)().Mesh)(OO, this.TO) : new((0, zy.c)().TransformNode)(OO, this.TO)))
+       setDefaultHost(DD) {
+         this.makeDefault = DD
```

#### 40. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L877-L903` → after: `L234-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L234-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L234-L237) · [Before (L877-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L877-L903)

```diff
-       async load() {
-         var OO;
-         this.asset.model.json.nodes && this.createRoot();
-         const yO = this.lite ? null : this.TO,
-           EO = null !== (OO = null === yO || void 0 === yO ? void 0 : yO.blockMaterialDirtyMechanism) && void 0 !== OO && OO;
-         let kO;
-         yO && (yO.blockMaterialDirtyMechanism = !0);
-         try {
-           kO = this.loadScene()
-         } finally {
-           null === yO || void 0 === yO || yO._forceBlockMaterialDirtyMechanism(EO)
-         }
-         await kO;
-         const {
-           root: LO,
-           tree: zO
- ... (11 more removed lines; see GitHub link above)
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
```

#### 41. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L906-L908` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L241-L242) · [Before (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L906-L908)

```diff
-       createRoot() {
-         const OO = this.node("__root__", !0);
-         this.root = OO, OO.JF(!1), this.TO.useRightHandedSystem || cy(rO, OO)
+       openMob(DD) {
+         return new dD(this.current().openMob(DD))
```

#### 42. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L910-L915` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L244-L245) · [Before (L910-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L910-L915)

```diff
-       loadScene() {
-         const OO = [];
-         for (const yO of this.asset.model.rootNodes) OO.push(this.loadNode(this.asset.model.nodes[yO], (OO => {
-           OO.parent = this.root
-         })));
-         return OO.push(Promise.resolve()), Promise.all(OO).then((() => {}))
+       openPet(DD) {
+         return new dD(this.current().openPet(DD))
```

#### 43. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L917-L947` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L247-L248) · [Before (L917-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L917-L947)

```diff
-       loadNode(OO, yO) {
-         const EO = `/nodes/${OO.index}`,
-           kO = [],
-           LO = LO => {
-             if (Ry(LO, EO), cy(OO, LO), OO.hasCamera && !this.TO.useRightHandedSystem) {
-               const {
-                 ih: OO
-               } = LO;
-               OO.set(-1, OO.y, OO.z)
-             }
-             for (const yO of OO.children) kO.push(this.loadNode(this.asset.model.nodes[yO], (OO => {
-               OO.parent = LO
-             })));
-             (EO => {
-               Ky(EO, OO.extras), yO(EO)
-             })(LO)
- ... (15 more removed lines; see GitHub link above)
+       openMobLineup(DD) {
+         return new dD(this.current().openMobLineup(DD))
```

#### 44. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L949-L967` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L250-L251) · [Before (L949-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L949-L967)

```diff
-       loadMesh(OO, yO, EO, kO) {
-         const LO = [],
-           zO = PO(yO);
-         if (1 === EO.primitives.length) {
-           const kO = EO.primitives[0];
-           LO.push(this.loadPrimitive(`${OO}/primitives/${kO.index}`, zO, kO, (OO => {
-             this.nodeObjects.set(yO.index, OO), this.nodePrimitives.set(yO.index, [OO])
-           })))
-         } else {
-           const kO = this.node(zO, !1);
-           this.nodeObjects.set(yO.index, kO);
-           const nO = [];
-           this.nodePrimitives.set(yO.index, nO);
-           for (const yO of EO.primitives) LO.push(this.loadPrimitive(`${OO}/primitives/${yO.index}`, `${zO}_primitive${yO.index}`, yO, (OO => {
-             OO.parent = kO, nO.push(OO)
-           })))
- ... (3 more removed lines; see GitHub link above)
+       client() {
+         return this.current().client
```

#### 45. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L969-L985` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L253-L254) · [Before (L969-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L969-L985)

```diff
-       loadPrimitive(OO, yO, EO, kO) {
-         const LO = [],
-           zO = this.node(yO, !0);
-         if (zO.sideOrientation = this.TO.useRightHandedSystem ? wy.b.CounterClockWiseSideOrientation : wy.b.ClockWiseSideOrientation, LO.push(this.geometryData.load(OO, EO, zO).then((OO => {
-             if ((0, ny.d)(zO)) {
-               var yO, EO;
-               const kO = OO;
-               zO.replaceModel(kO, Int32Array.of(0, null !== (yO = null === (EO = kO.indexData) || void 0 === EO ? void 0 : EO.length) && void 0 !== yO ? yO : kO.vertexCount, 0, kO.vertexCount))
-             } else this.create((() => (OO.applyToMesh(zO), OO)))
-           }))), this.materials) {
-           const OO = 0 === EO.mode ? wy.b.PointListDrawMode : wy.b.TriangleFillMode,
-             yO = null === EO.material ? null : this.asset.model.materials[EO.material];
-           LO.push(this.loadMaterial(yO, OO, (OO => {
-             zO.material = OO
-           })))
-         }
- ... (1 more removed lines; see GitHub link above)
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
```

#### 46. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L987-L991` → after: `L256-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L256-L257) · [Before (L987-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L987-L991)

```diff
-       loadMaterial(OO, yO, EO) {
-         var kO;
-         const LO = `${null!==(kO=null===OO||void 0===OO?void 0:OO.index)&&void 0!==kO?kO:"default"}:${yO}`;
-         let zO = this.materialData.get(LO);
-         return zO || (zO = this.createMaterial(OO, yO), this.materialData.set(LO, zO)), EO(zO.material), zO.promise
+       openCharacter(DD, JD) {
+         return new uD(this.current().openCharacter(DD, JD))
```

#### 47. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1033-L1044` → after: `L260-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L260-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L260-L270) · [Before (L1033-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L1033-L1044)

```diff
-     async function Zy(OO, yO, EO, LO, zO) {
-       try {
-         return await async function(OO, yO, EO, LO, zO, nO) {
-           var dO;
-           let BO;
-           const HO = null === (dO = (0, Dy.h)()) || void 0 === dO ? void 0 : dO.uh,
-             QO = null !== HO && void 0 !== HO && HO.QJ && yO === HO.p_() ? HO : null,
-             hO = zO && !QO;
-           return await Ly(OO, yO, EO, LO, kO.b, (OO => (BO = new Fy(yO, hO), new fy(OO, yO, BO, hO, new Qy(yO, LO), nO, QO).load())), !zO), BO
-         }(OO, yO, EO, pO, LO, zO)
-       } finally {
-         Gy()
+   },
+   38865: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => kD.e,
+       g: () => xD,
+       j: () => kD.i
+     });
+     var kD = FD(38869);
+     class sD {
+       constructor(DD) {
+         this.load = DD, this.loaded = null, this.loading = null
```

#### 48. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1046-L1051` → after: `L272-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L272-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L272-L275) · [Before (L1046-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L1046-L1051)

```diff
-     }
-     async function vy(OO, yO, EO, LO) {
-       try {
-         return await Ly(OO, yO, EO, pO, kO.b, (OO => LO(OO, new Qy(yO, pO))))
-       } finally {
-         Gy()
+       run(DD) {
+         return null !== this.loaded ? DD(this.loaded) : (this.loading ??= this.load().then((DD => (this.loaded = DD, DD)), (DD => {
+           throw this.loading = null, DD
+         })), this.loading.then(DD))
```

#### 49. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1054-L1079` → after: `L278-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L278-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L278-L292) · [Before (L1054-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L1054-L1079)

```diff
-     hy = dO, DO || (DO = {
-       scriptUrl: new URL(hy.scriptUrl, location.href).href,
-       wasmBinaryUrl: new URL(hy.wasmBinaryUrl, location.href).href
-     })
-   },
-   40432: OO => {
-     OO.exports = function(OO, yO, EO, kO) {
-       var LO = self || window;
-       try {
-         try {
-           var zO;
-           try {
-             zO = new LO.Blob([OO])
-           } catch (HO) {
-             (zO = new(LO.BlobBuilder || LO.WebKitBlobBuilder || LO.MozBlobBuilder || LO.MSBlobBuilder)).append(OO), zO = zO.getBlob()
-           }
- ... (10 more removed lines; see GitHub link above)
+     class UD {
+       constructor() {
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new sD((() => Promise.all([FD.e(134), FD.e(100), FD.e(101), FD.e(104), FD.e(103), FD.e(105), FD.e(102), FD.e(359), FD.e(334), FD.e(333), FD.e(107), FD.e(247), FD.e(132), FD.e(319), FD.e(257), FD.e(164), FD.e(3 … [truncated]
+       }
+       openMob(DD) {
+         return this.mobScene.run((JD => JD.openMobPreview(DD)))
+       }
+       openPet(DD) {
+         return this.mobScene.run((JD => JD.openPetPreview(DD)))
+       }
+       openMobLineup(DD) {
+         return this.mobScene.run((JD => JD.openMobLineupPreview(DD)))
+       }
+       openCharacter(DD, JD) {
+         return this.characterScene.run((FD => FD.openCharacterPreview(DD, JD)))
```

#### 50. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1083-L1087` → after: `L301-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L301-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/290.js#L301-L356) · [Before (L1083-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/290.js#L1083-L1087)

```diff
-   65029: (OO, yO, EO) => {
-     OO.exports = EO.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
-   },
-   65024: (OO, yO, EO) => {
-     OO.exports = EO.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
+   68869: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       FrontlineMvpLineup: () => zD
+     });
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(38865),
+       dD = FD(41772),
+       uD = FD(41807),
+       pD = FD(1349);
+     const zD = (0, kD.memo)((function(DD) {
+       let {
+         players: JD,
+         className: FD
+       } = DD;
+ ... (40 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/291.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/291.js#L4)

```diff
-   65031: (OO, yO, EO) => {
+   68876: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/291.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/291.js#L6)

```diff
-       default: () => zO
+       MobPreview: () => jD
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L8-L9` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/291.js#L8-L14) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/291.js#L8-L9)

```diff
-     var kO = EO(40432),
-       LO = EO.n(kO);
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(41807),
+       dD = FD(38865),
+       uD = FD(41772),
+       pD = FD(1349);
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L11-L12` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/291.js#L16-L17) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/291.js#L11-L12)

```diff
-     function zO() {
-       return LO()('/*! For license information please see bgtm8b.procGen.worker.9f54cfd8.worker.js.LICENSE.txt */\n(()=>{var OO={58:OO=>{const yO="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,EO=()=>yO.now(),kO=OO=>OO===1/0||(OO= … [truncated]
+     function zD(DD) {
+       return dD.j.openMob(DD)
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L15-L24` → after: `L38-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L38-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/291.js#L38-L110) · [Before (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/291.js#L15-L24)

```diff
-   40432: OO => {
-     OO.exports = function(OO, yO, EO, kO) {
-       var LO = self || window;
-       try {
-         try {
-           var zO;
-           try {
-             zO = new LO.Blob([OO])
-           } catch (HO) {
-             (zO = new(LO.BlobBuilder || LO.WebKitBlobBuilder || LO.MozBlobBuilder || LO.MSBlobBuilder)).append(OO), zO = zO.getBlob()
+   41807: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => UD
+     });
+     var kD = FD(66),
+       sD = FD(5516);
+ 
+     function UD(DD, JD, FD) {
+       const UD = (0, kD.useRef)(null),
+         {
+           width: xD,
+           height: dD
+         } = (0, sD.e)(DD);
+       (0, kD.useEffect)((() => {
+         const FD = JD(DD.current);
+         return UD.current = FD, () => {
+ ... (57 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L9` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L4-L12) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L4-L9)

```diff
-   40525: (OO, yO, EO) => {
-     function kO(OO, yO, EO) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(OO, yO).getContext("2d", EO);
-       const kO = document.createElement("canvas");
-       return kO.width = OO, kO.height = yO, kO.getContext("2d", EO)
-     }
+   41723: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => sJ
+     });
+     var kD = FD(66);
+     const sD = "newPlayerDeal",
+       UD = 36e5,
+       xD = [4, 12, 20, 20, 30];
+     const dD = 12 * UD;
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L11-L12` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L14-L15) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L11-L12)

```diff
-     function LO(OO, yO) {
-       return OO.getContext("2d", yO)
+     function uD(DD) {
+       return DD - dD
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L29-L32` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L19-L20) · [Before (L29-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L29-L32)

```diff
-       const dO = OO + kO,
-         BO = yO + zO,
-         HO = EO + kO;
-       return dO < 0 || dO >= LO || HO < 0 || HO >= LO || BO < 0 || BO >= nO ? -1 : (dO * LO + HO) * nO + BO
+       const kD = uD(FD);
+       return JD >= kD && JD < FD && (null === DD.lastShownAt || DD.lastShownAt < kD)
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L49-L181` → after: `L23-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L23-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L23-L31) · [Before (L49-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L49-L181)

```diff
-     function kO(OO) {}
- 
-     function LO(OO) {}
- 
-     function zO(OO) {}
- 
-     function nO(OO) {}
- 
-     function dO(OO) {}
- 
-     function BO(OO, yO, EO) {}
- 
-     function HO(OO) {}
- 
-     function QO(OO) {}
-   },
- ... (117 more removed lines; see GitHub link above)
+     function zD(DD, JD) {
+       const {
+         arrival: FD,
+         now: kD,
+         endsAt: sD,
+         playedOnDevice: dD
+       } = JD;
+       return !(kD >= sD || !dD) && (!(!pD(DD, kD, sD) && 0 !== DD.shownCount && null !== DD.lastShownAt) || "open" === FD && kD - DD.lastShownAt >= (uD = DD.shownCount, xD[Math.min(Math.max(uD, 1), xD.length) - 1] * UD));
+       var uD
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L183` → after: `L33-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L33-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L33-L61) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L183)

```diff
-     const dO = new zO.b(0);
+     var jD = FD(414),
+       tD = FD(1902),
+       eD = FD(18),
+       yD = FD(2088),
+       hD = FD(2227),
+       rD = FD(4527),
+       GD = FD(4532),
+       BD = FD(2736),
+       LD = FD(1455),
+       SD = FD(1393);
+     var fD = FD(1748),
+       nD = FD(27),
+       qD = FD(1186),
+       ID = FD(4388),
+       cD = FD(1755),
+       CD = FD(4396),
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L186-L213` → after: `L64-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L64-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L64-L129) · [Before (L186-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L186-L213)

```diff
-       if (0 === OO) return dO;
-       const yO = new zO.b(kO.fc);
-       for (let EO = 0; EO < kO.fc; EO++) yO[EO] = OO >>> 8 * EO & 255;
-       return yO
-     }
-     class HO {
-       constructor(OO, yO) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new nO(yO, {
-           ptr: () => OO.sV(),
-           capacity: () => OO.ROO(),
-           reserve: yO => OO.rOO(yO)
-         }), this.net = new nO(yO, {
-           ptr: () => OO.jOO(),
-           capacity: () => OO.mOO(),
-           reserve: yO => OO.WOO(yO)
-         }), this.worker = new nO(yO, {
- ... (12 more removed lines; see GitHub link above)
+       let {
+         shownView: JD,
+         close: FD,
+         shownAt: sD
+       } = DD;
+       const {
+         t: UD
+       } = (0, mD.I)(), xD = (0, TD.Q)(), {
+         purchaseUnderWay: dD,
+         notice: uD,
+         needsLogin: pD,
+         buyPack: zD
+       } = (0, aD.i)("popup", (() => {
+         FD(!1)
+       })), jD = null === xD;
+       (0, kD.useEffect)((() => {
+ ... (50 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L240-L253` → after: `L132-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L132-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L132-L139) · [Before (L240-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L240-L253)

```diff
-     function lO(OO, yO) {
-       OO.forEachWorkerOut(((EO, LO, zO) => {
-         if ((0, kO.ve)(EO)) try {
-           var nO;
-           null === (nO = yO.worldgen) || void 0 === nO || nO.take(EO, zO)
-         } catch (BO) {
-           OO.crash(GO, BO)
-         } else try {
-           var dO;
-           null === (dO = yO.mesh) || void 0 === dO || dO.take(EO, LO, zO)
-         } catch (BO) {
-           OO.crash(iO, BO)
-         }
-       }))
+     function oD(DD) {
+       let {
+         arm: JD,
+         children: FD
+       } = DD;
+       return (0, kD.useEffect)((() => {
+         (0, TD.I)(!0)
+       }), []), (0, TD.T)(JD, "popup"), FD
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L257-L260` → after: `L142-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L142-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L142-L145) · [Before (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L257-L260)

```diff
-     function uO(OO, yO) {
-       let EO = !1;
-       const kO = () => {
-         EO = !1, yO()
+     function gD(DD) {
+       let JD = null;
+       const FD = {
+         current: 1 / 0
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L262-L264` → after: `L147-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L147-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L147-L167) · [Before (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L262-L264)

```diff
-       return () => {
-         !EO && OO.cursor >= TO && (EO = !0, queueMicrotask(kO))
-       }
+       let kD = () => {};
+       fD.NotificationProvider.showCustomPopup({
+         body: sD => (kD = sD, (0, RD.jsx)(oD, {
+           arm: DD.arm,
+           children: (0, RD.jsx)(HD, {
+             shownView: DD,
+             close: DD => {
+               JD ??= DD, sD()
+             },
+             shownAt: FD
+           })
+         })),
+         middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
+         middleScreenPopupClassName: "NewPlayerDealPopupPanel",
+         dismiss: () => {
+           (0, ND.k)(FD.current, performance.now()) || kD()
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L266` → after: `L169-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L169-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L169-L172) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L266)

```diff
-     const qO = new Set([DO, UO, GO, iO]);
+     const vD = 2500,
+       PD = 6e4;
+     const lD = 500,
+       OD = 6e4;
```

#### 11. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L269` → after: `L175-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L175-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L175-L181) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L269)

```diff
-       return sO.has(OO.site) ? OO.error instanceof WebAssembly.RuntimeError || (0, LO.k)(OO.error) : !qO.has(OO.site) && OO.error instanceof Error
+       const JD = Date.now() + OD;
+       return new Promise((FD => {
+         const kD = () => {
+           DD() ? (0, CD.g)() || fD.NotificationProvider.hasPopup() || (0, cD.i)() || (0, TD.s)() || (0, yD.x)() ? Date.now() > JD ? FD(!1) : setTimeout(kD, lD) : FD(!0) : FD(!1)
+         };
+         kD()
+       }))
```

#### 12. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L271-L283` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L183-L185) · [Before (L271-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L271-L283)

```diff
-     const NO = "events",
-       IO = [],
-       YO = "debugLog",
-       XO = "terrainTextures",
-       aO = "setShaderPack",
-       CO = "sunShadowTextures",
-       PO = "joinWarm",
-       rO = {
-         Home: 0,
-         Play: 1,
-         Joined: 2
-       },
-       WO = new TextDecoder;
+     const XD = "newPlayerDealPointerDeferred_";
+     let wD = !1,
+       WD = null;
```

#### 13. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L286-L299` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L188-L189) · [Before (L286-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L286-L299)

```diff
-       const {
-         site: EO,
-         error: LO,
-         header: zO
-       } = OO, nO = zO ? (0, kO.oe)(zO.lastError) : "noFrame", dO = `CORE-${EO===DO?nO:EO}`, BO = null === LO || void 0 === LO ? "" : ` ${(0,hO.f)(LO)}`, HO = {
-         site: EO,
-         wasmBuild: yO.wasm,
-         clientVersion: yO.client
-       };
-       return zO && (HO.status = String(zO.status), HO.lastError = nO, HO.lastErrorCode = String(zO.lastError), HO.lastErrorDetail = String(zO.lastErrorDetail), HO.errorCount = String(zO.errorCount), HO.frameIndex = String(zO.frameIndex), HO.tickIndex = String(zO.tickIndex)), {
-         code: dO,
-         message: `core ${EO}, last error ${nO};${BO}`,
-         details: HO
-       }
+       var FD;
+       return (null === (FD = WD) || void 0 === FD ? void 0 : FD.accountId) === JD && WD.shownCount === DD.shownCount
```

#### 14. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L301-L476` → after: `L191-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L191-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L191-L211) · [Before (L301-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L301-L476)

```diff
-     class eO {
-       constructor(OO, yO, EO) {
-         let kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this.core = OO, this.memory = yO, this.handlers = EO, this.webGpu = kO, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new … [truncated]
-           ptr: 0,
-           len: 0,
-           net: IO,
-           netOffsets: this.netOffsets,
-           kind: "none"
-         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new HO(OO, yO)
-       }
-       get netKeptFrames() {
-         return this.keptFrames
-       }
-       get netWrittenSinceFrame() {
-         return this.rings.net.cursor - this.netKept
- ... (160 more removed lines; see GitHub link above)
+ 
+     function DJ(DD, JD, FD) {
+       return !!AD(JD, FD) && (WD = null, (0, TD.x)(FD), gD(DD), !0)
+     }
+     async function JJ(DD, JD, FD, kD) {
+       if (wD) return !1;
+       let sD;
+       wD = !0;
+       try {
+         sD = await async function(DD) {
+           const {
+             newPlayerDeal: JD,
+             counted: FD
+           } = await (0, SD.postJsonWithMetricsCookiesAndJsonResponse)(`${LD.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
+             shownCount: DD
+           }, {
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L478-L490` → after: `L213-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L213-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L213-L217) · [Before (L478-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L478-L490)

```diff
-           zO > 0 && this.unsentOptions.splice(0, zO)
-         } catch (yO) {
-           return this.crash(RO, yO), !1
-         }
-         return !0
-       }
-       setHoldDraws(OO) {
-         this.drawsHeld = OO
-       }
-       setUiPrefs(OO) {
-         this.unsentUiPrefs = {
-           ...OO
-         }
+         }(JD.shownCount)
+       } catch (UD) {
+         return console.error("New player deal: counting a showing of its popup failed", UD), !1
+       } finally {
+         wD = !1
```

#### 16. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L492-L494` → after: `L219-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L219-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L219-L257) · [Before (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L492-L494)

```diff
-       setEnvPrefs(OO) {
-         this.unsentEnvPrefs = {
-           ...OO
+       return (0, TD.J)(FD, sD.newPlayerDeal), sD.counted && null !== sD.newPlayerDeal && (WD = {
+         accountId: kD,
+         shownCount: sD.newPlayerDeal.shownCount
+       }, "landingPage" === eD.e.get("gameState") && DJ(DD, sD.newPlayerDeal, kD)), !0
+     }
+     let FJ = null;
+ 
+     function kJ(DD, JD, FD, sD, UD) {
+       var xD;
+       const {
+         gameState: dD
+       } = (0, eD.p)(["gameState"]), tD = "landingPage" === dD, {
+         pointing: yD
+       } = (0, ID.h)(), hD = (0, kD.useRef)(yD);
+       hD.current = yD;
+       const rD = (0, kD.useRef)(DD);
+ ... (23 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L496-L499` → after: `L259-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L259-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L259-L269) · [Before (L496-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L496-L499)

```diff
-       }
-       setLookPrefs(OO) {
-         this.unsentLookPrefs = {
-           ...OO
+       }), [tD, VD]);
+       const bD = null !== (xD = null === DD || void 0 === DD ? void 0 : DD.endsAt) && void 0 !== xD ? xD : null;
+       (0, kD.useEffect)((() => {
+         if (!tD || null === bD) return;
+         const DD = uD(bD) - Date.now();
+         if (DD <= 0 || DD > BD.c) return;
+         const JD = setTimeout((() => {
+           VD(!1)
+         }), DD);
+         return () => {
+           clearTimeout(JD)
```

#### 18. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L501-L632` → after: `L271-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L271-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L271-L300) · [Before (L501-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L501-L632)

```diff
-       }
-       queueOptions(OO, yO) {
-         return !this.isStopped && (yO.byteLength > kO.nc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
-           aux: OO,
-           payload: yO
-         }), !0))
-       }
-       setChunkCap(OO) {
-         return this.callCore("setChunkCap", null, (yO => yO.zyO(OO)))
-       }
-       shedMemory(OO) {
-         const yO = this.callCore("shedMemory", null, (yO => yO.gyO(OO)));
-         return 0 === yO ? null : yO
-       }
-       releaseLeftGame() {
-         this.callCore("releaseLeftGame", void 0, (OO => {
- ... (116 more removed lines; see GitHub link above)
+       }), [tD, bD, VD]);
+       const TD = null !== DD && null !== sD && null === UD;
+       (0, kD.useEffect)((() => {
+         if (null === SD || !TD || CD.current >= SD.seq) return;
+         const DD = () => cD.current === SD.seq && "landingPage" === eD.e.get("gameState"),
+           JD = setTimeout((() => {
+             const JD = rD.current,
+               FD = GD.current;
+             if (null === JD || null === FD || !DD()) return;
+             CD.current = SD.seq;
+             const kD = Date.now(),
+               UD = AD(FD, sD);
+             if (!(UD || zD(FD, {
+                 arrival: SD.kind,
+                 now: kD,
+                 endsAt: JD.endsAt,
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L634-L736` → after: `L302-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L302-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L302-L328) · [Before (L634-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L634-L736)

```diff
-       }
-       readEvents(OO) {
-         this.netOffsets.length = 0;
-         const yO = this.headerView(),
-           EO = yO[kO.nb.EventsPtr],
-           LO = yO[kO.nb.EventsLen];
-         if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === LO) return IO;
-         const zO = [],
-           nO = this.memory().buffer;
-         if (EO % 4 !== 0 || EO + LO > nO.byteLength) return this.crash(NO, `events of ${LO} bytes at ${EO} outside ${nO.byteLength} bytes of memory`), IO;
-         const dO = new DataView(nO, EO, LO),
-           BO = this.rings.net,
-           HO = (yO, EO) => yO + EO <= OO ? BO.copyWritten(yO, EO) : null;
-         let QO = 0;
-         for (; QO < LO;) {
-           const OO = QO + kO.T,
- ... (87 more removed lines; see GitHub link above)
+       }), [SD, TD, sD])
+     }
+ 
+     function sJ() {
+       const {
+         userContext: DD
+       } = (0, VD.b)(), JD = (0, hD.usePurchasesAllowed)(), [FD, UD] = (0, kD.useState)(iD.j);
+       (0, kD.useEffect)((() => (UD((0, iD.j)()), (0, iD.k)(UD))), []);
+       const xD = (0, TD.e)(DD);
+       ! function(DD, JD, FD) {
+         const [UD, xD] = (0, kD.useState)(0);
+         (0, kD.useEffect)((() => {
+           if (!JD || null === DD) return;
+           if (null !== FD) return void(0, TD.E)(DD, (0, iD.d)());
+           if (null !== (0, TD.h)(DD)) return;
+           let kD, UD = !1;
+ ... (11 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L738-L852` → after: `L330-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L330-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L330-L394) · [Before (L738-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L738-L852)

```diff
-           QO = OO + (0, kO.Ge)(BO)
-         }
-         return zO
-       }
-       takeSends(OO) {
-         this.atSendsStop = !0;
-         try {
-           OO()
-         } catch (yO) {
-           this.crashOn(jO, yO)
-         } finally {
-           this.atSendsStop = !1
-         }
-         return !this.stopped
-       }
-       forEachNetOut(OO) {
- ... (99 more removed lines; see GitHub link above)
+         }), [DD, JD, FD, UD])
+       }(xD, null !== (0, TD.l)(DD) && (JD || null !== FD), FD);
+       const dD = (0, TD.Q)();
+       return kJ(dD, (0, TD.l)(DD), DD, xD, FD),
+         function() {
+           const {
+             userContext: DD
+           } = (0, VD.b)(), {
+             gameState: JD
+           } = (0, eD.p)(["gameState"]);
+           (0, kD.useEffect)((() => {
+             if ("landingPage" !== JD || !DD.isLoggedIn()) return;
+             const FD = (0, TD.g)(DD),
+               kD = (0, ZD.w)((DD => FD.includes(DD.item)));
+             null !== kD && ((0, tD.reportAnalyticsClick)({
+               id: "store.login_resume",
+ ... (49 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L855` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L397) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L855)

```diff
-   40783: (OO, yO, EO) => {
+   38910: (DD, JD, FD) => {
```

#### 22. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L857-L858` → after: `L399-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L399-L400) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L857-L858)

```diff
-       c: () => nO,
-       f: () => zO
+       b: () => hD,
+       c: () => GD
```

#### 23. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L860-L861` → after: `L402-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L402-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L402-L414) · [Before (L860-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L860-L861)

```diff
-     var kO = EO(7087);
-     let LO = null;
+     FD(38919);
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(1447),
+       dD = FD(1530),
+       uD = FD(1862),
+       pD = FD(4467),
+       zD = FD(1788),
+       jD = FD(2449),
+       tD = FD(4814),
+       eD = FD(2349),
+       yD = FD(1349);
```

#### 24. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L864-L871` → after: `L417-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L417-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L417-L431) · [Before (L864-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L864-L871)

```diff
-       LO = {
-         scanned: !1
-       };
-       try {
-         return OO()
-       } finally {
-         LO = null
-       }
+       let {
+         endsAt: JD,
+         className: FD,
+         children: kD
+       } = DD;
+       return (0, yD.jsxs)(dD.e, {
+         level: 2,
+         as: "span",
+         className: UD()("NewPlayerDealClock", FD),
+         children: [(0, yD.jsx)(zD.e, {
+           name: "hourglass"
+         }), (0, yD.jsx)(pD.e, {
+           toTime: JD
+         }), kD]
+       })
```

#### 25. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L874-L878` → after: `L434-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L434-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L434-L506) · [Before (L874-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L874-L878)

```diff
-     function nO() {
-       const OO = LO;
-       if (null === OO) return (0, kO.e)();
-       const yO = (0, kO.e)(!OO.scanned);
-       return OO.scanned = !0, yO
+     function rD(DD) {
+       let {
+         offered: JD,
+         needsLogin: FD,
+         busy: kD,
+         highlight: sD,
+         lit: pD,
+         onBuy: zD
+       } = DD;
+       const {
+         t: hD
+       } = (0, xD.I)(), {
+         pack: rD
+       } = JD, GD = (0, tD.d)(JD.package), BD = hD("newPlayerDeal:split", {
+         usual: rD.usualGems.toLocaleString(),
+         bonus: (rD.gems - rD.usualGems).toLocaleString()
+ ... (57 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L880-L888` → after: `L508-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L508-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L508-L548) · [Before (L880-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L880-L888)

```diff
-   },
-   40896: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => kO
-     });
-     const kO = {
-       webgpu: "rust_webgpu",
-       webgl: "rust_webgl2",
-       webgl1: "rust_webgl1"
+ 
+     function GD(DD) {
+       let {
+         view: JD,
+         needsLogin: FD,
+         busy: sD,
+         highlight: uD,
+         lit: pD = !1,
+         limitBelow: zD = !0,
+         onBuy: jD
+       } = DD;
+       const {
+         t: tD
+       } = (0, xD.I)();
+       return (0, yD.jsxs)("div", {
+         className: UD()("NewPlayerDealPacks", JD.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
+ ... (25 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L891` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L551) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L891)

```diff
-   40845: (OO, yO, EO) => {
+   38925: (DD, JD, FD) => {
```

#### 28. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L894-L895` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L554) · [Before (L894-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L894-L895)

```diff
-       i: () => zO,
-       j: () => nO
+       i: () => cD
```

#### 29. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L897-L898` → after: `L556-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L556-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L556-L575) · [Before (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L897-L898)

```diff
-     var kO = EO(5377),
-       LO = EO(5370);
+     FD(38919);
+     var kD = FD(4514),
+       sD = FD(1902),
+       UD = FD(4509),
+       xD = FD(4549),
+       dD = FD(4578),
+       uD = FD(4532),
+       pD = FD(1447),
+       zD = FD(1748),
+       jD = FD(1385),
+       tD = FD(1862),
+       eD = FD(1788),
+       yD = FD(2449),
+       hD = FD(2326),
+       rD = FD(4563),
+       GD = FD(4444),
+ ... (4 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L901-L914` → after: `L578-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L578-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L578-L581) · [Before (L901-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L901-L914)

```diff
-       if (void 0 === OO.builtIn) return function(OO, yO) {
-         const EO = OO.filter((OO => (0, kO.l)([OO], yO))),
-           LO = OO => EO.some((yO => yO[OO]));
-         return {
-           sceneDepth: LO("sceneDepth"),
-           sunShadow: LO("sunShadow"),
-           airShadow: LO("airShadow")
-         }
-       }(OO.variants, yO);
-       return {
-         sceneDepth: (0, LO.i)(yO) && LO.c[OO.builtIn].sceneDepth,
-         sunShadow: !1,
-         airShadow: !1
-       }
+       return (null === DD || !(0, GD.q)(DD)) && ((0, sD.reportAnalyticsClick)({
+         id: "store.purchase_done",
+         value: `self:${JD.pack.packageId}`
+       }), null !== DD && (0, GD.u)(DD), (0, rD.t)() || qD(JD.pack.gems), !0)
```

#### 31. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L925-L928` → after: `L585-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L585-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L585-L592) · [Before (L925-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L925-L928)

```diff
-       if (void 0 === OO.builtIn) return "compiled";
-       const yO = OO.plantless ? "builtin_plantless" : "builtin",
-         EO = (0, LO.f)(OO.builtIn);
-       return 0 === EO ? yO : `${yO}_levers${EO}`
+       zD.NotificationProvider.showCustomPopup({
+         body: JD => (0, SD.jsx)(ID, {
+           gems: DD,
+           close: JD
+         }),
+         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
+         disableExitButton: !0
+       })
```

#### 32. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L941-L943` → after: `L596-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L596-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L596-L619) · [Before (L941-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L941-L943)

```diff
-       if (OO instanceof WebAssembly.RuntimeError) return !0;
-       const yO = OO instanceof Error ? OO.stack : void 0;
-       return "string" === typeof yO && LO.test(yO)
+       let {
+         gems: JD,
+         close: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, pD.I)();
+       return (0, SD.jsxs)("div", {
+         className: "NewPlayerDealAdded",
+         children: [(0, SD.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, SD.jsx)(eD.e, {
+             name: "circle-check"
+           }), (0, SD.jsx)(yD.d, {
+             amount: JD
+           }), (0, SD.jsx)("span", {
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L948-L953` → after: `L623-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L623-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L623-L634) · [Before (L948-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L948-L953)

```diff
-       var yO;
-       let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(OO instanceof Error) || !nO.test(OO.message)) return {};
-       if (!("detached" in EO)) return {
-         arrayBufferDetached: "absent"
-       };
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const {
+         userContext: FD
+       } = (0, jD.b)(), sD = (DD, FD) => {
+         JD(), (0, UD.c)(DD, FD, {
+           newPlayerDeal: !0
+         })
+       }, {
+         purchaseUnderWay: dD,
+         notice: pD,
+         buy: zD
+       } = (0, xD.o)(sD), tD = (0, uD.usePageBillingEligible)(FD), eD = (0, BD.j)(), yD = null === eD ? !tD : eD.guest && !FD.isLoggedIn();
```

#### 34. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L955-L970` → after: `L636-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L636-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L636-L678) · [Before (L955-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L955-L970)

```diff
-         arrayBufferDetached: (0, kO.Y)(null === (yO = (0, kO.P)(EO, "detached")) || void 0 === yO ? void 0 : yO.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
-       }
-     }
-     const BO = 500;
- 
-     function HO(OO) {
-       let yO = "[object Object]";
-       try {
-         yO = String(OO)
-       } catch {}
-       if ("[object Object]" !== yO) return yO;
-       try {
-         var EO, kO;
-         return null !== (EO = null === (kO = JSON.stringify(OO)) || void 0 === kO ? void 0 : kO.slice(0, BO)) && void 0 !== EO ? EO : yO
-       } catch {
-         return yO
+         purchaseUnderWay: dD,
+         notice: pD,
+         needsLogin: yD,
+         buyPack: function(JD, UD) {
+           (0, GD.B)("new_player_deal.buy", (0, LD.b)(JD.arm, DD, UD.pack.packageId)), null === eD ? zD(function(DD) {
+             return {
+               sku: DD.pack.packageId,
+               tier: DD.tier,
+               amount: DD.pack.gems,
+               bonusPercent: 0,
+               package: DD.package
+             }
+           }(UD), null, "newPlayerDeal", {
+             followPending: !1
+           }).then((DD => {
+             ! function(DD, JD, FD) {
+ ... (27 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L973` → after: `L681-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/292.js#L681-L682) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/292.js#L973)

```diff
-   }
+   },
+   38919: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/293.js#L4-L6) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/293.js#L4-L10)

```diff
-   40462: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       ITEM_FILES_WITHOUT_SPRITE: () => dO,
-       ITEM_SPRITES: () => zO,
-       ITEM_SPRITES_WITHOUT_FILE: () => nO,
-       ITEM_SPRITE_RUNS: () => LO,
-       MAX_SPRITE_ITEM_ID: () => kO
+   38950: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => kD
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L12-L16` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/293.js#L8) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/293.js#L12-L16)

```diff
-     const kO = 10397,
-       LO = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       zO = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       nO = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       dO = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     const kD = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/294.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/294.js#L2)

```diff
- export const ids = [294];
+ export const ids = [293, 294];
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/294.js#L4-L131) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/294.js#L4)

```diff
-   40508: (OO, yO, EO) => {
+   41665: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => rD,
+       i: () => eD,
+       l: () => hD
+     });
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(4316),
+       xD = FD(12639),
+       dD = FD(41676),
+       uD = FD(1447),
+       pD = FD(12636),
+       zD = FD(41669),
+       jD = FD(1349);
+ 
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L6-L11` → after: `L133-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L133-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/294.js#L133-L156) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/294.js#L6-L11)

```diff
-       rasterNametag: () => nO
-     });
-     var kO = EO(40514),
-       LO = EO(40519),
-       zO = EO(40606);
-     async function nO(OO) {
+       ProfileCardAchievements: () => tD,
+       default: () => jD
+     });
+     FD(41656);
+     var kD = FD(41696),
+       sD = FD(1447),
+       UD = FD(1788),
+       xD = FD(41665),
+       dD = FD(41669),
+       uD = FD(41681),
+       pD = FD(41687),
+       zD = FD(1349);
+ 
+     function jD(DD) {
+       let {
+         player: JD
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L13-L33` → after: `L158-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L158-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/294.js#L158-L216) · [Before (L13-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/294.js#L13-L33)

```diff
-       await zO.i.load();
-       const EO = {
-           name: OO.name,
-           info: null,
-           colour: null !== (yO = OO.nameColour) && void 0 !== yO ? yO : "default",
-           ranks: OO.ranks,
-           effects: [],
-           health: null,
-           qB: null,
-           hideNameSeed: null,
-           player: !OO.isYou && void 0 === OO.relation
-         },
-         nO = document.createElement("canvas");
-       nO.getContext("2d", {
-         willReadFrequently: !0
-       });
- ... (5 more removed lines; see GitHub link above)
+       let {
+         view: FD
+       } = DD;
+       const {
+         t: uD,
+         selectedLanguage: pD
+       } = (0, sD.I)();
+       if (!kD.c && 0 === FD.achShowcase.length) return null;
+       const jD = (0, kD.j)(null !== (JD = FD.achXp) && void 0 !== JD ? JD : 0);
+       return (0, zD.jsxs)("div", {
+         className: "ProfileCardAchievements",
+         children: [kD.c && (0, zD.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, dD.W)(uD, pD.code, jD),
+           style: {
+             color: (0, kD.f)(jD.level)
+ ... (43 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L35-L74` → after: `L218-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L218-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/294.js#L218-L224) · [Before (L35-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/294.js#L35-L74)

```diff
-     }
-   },
-   40466: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       capturePreviewPicture: () => ZO,
-       holdPreviewsLow: () => zO.d,
-       openLiveFigure: () => GO,
-       pageRenderBackend: () => KO.I,
-       rasterNametag: () => RO.rasterNametag,
-       yoursOnly: () => cO
-     });
-     var kO = EO(38235),
-       LO = EO(38226),
-       zO = EO(40471),
-       nO = EO(40475),
-       dO = EO(5270),
- ... (24 more removed lines; see GitHub link above)
+       if (0 === FD.length && 0 === xD.length) return null;
+       const uD = new Set(xD);
+       return {
+         keys: FD,
+         xp: dD,
+         inGames: xD.length,
+         inGameScope: 1 === uD.size ? [...uD][0] : null
```

#### 6. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L77-L82` → after: `L227-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L227-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/294.js#L227-L247) · [Before (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/294.js#L77-L82)

```diff
-     var wO = EO(709),
-       bO = EO(4308);
-     const DO = 30,
-       UO = 1e4;
-     var RO = EO(40508),
-       KO = EO(40648);
+ 
+     function pD(DD) {
+       return DD.achSets.filter((DD => DD.achScope !== sD.W && DD.achUnlocked > 0)).sort(((DD, JD) => JD.achUnlocked - DD.achUnlocked || JD.achUnlocked / JD.achTotal - DD.achUnlocked / DD.achTotal))
+     }
+     const zD = 4;
+ 
+     function jD(DD) {
+       return DD > zD + 1 ? zD : DD
+     }
+ 
+     function tD(DD) {
+       return DD.achRecent.filter((JD => null === JD.achKey || !DD.achShowcase.includes(JD.achKey)))
+     }
+   },
+   41696: (DD, JD, FD) => {
+     FD.d(JD, {
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L85-L125` → after: `L290-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L290-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/294.js#L290-L297) · [Before (L85-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/294.js#L85-L125)

```diff
-         minGapMs: 250,
-         now: () => performance.now(),
-         skip: zO.x
-       },
-       fO = nO.d * BO.f / BO.b;
- 
-     function GO(OO, yO, EO, BO) {
-       const tO = LO.h.openCharacter(OO, "player");
-       let RO = !1,
-         KO = !1,
-         cO = null,
-         GO = {
-           alpha: kO.d.player.yaw,
-           beta: kO.d.player.pitch
-         };
-       let ZO = null,
- ... (25 more removed lines; see GitHub link above)
+         plain: "#959eab",
+         bronze: "#e3965a",
+         silver: "#aac6ea",
+         gold: "#f5d142",
+         diamond: "#66e6f5",
+         emerald: "#5fe08a",
+         amethyst: "#c79bff",
+         ruby: "#ff6b81"
```

#### 8. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L127-L128` → after: `L299-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L299-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/294.js#L299-L347) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/294.js#L127-L128)

```diff
-       return tO.ready.then((() => !RO && function(OO, yO, EO) {
-         for (const nO of wO.q) {
+ 
+     function yD(DD) {
+       return eD[function(DD) {
+         var JD;
+         return (null !== (JD = tD.findLast((JD => {
+           let [, FD] = JD;
+           return DD >= FD
+         }))) && void 0 !== JD ? JD : tD[0])[0]
+       }(DD)]
+     }
+   },
+   41676: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => uD,
+       h: () => dD,
+       i: () => tD,
+ ... (33 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L130-L219` → after: `L349-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L349-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/294.js#L349-L359) · [Before (L130-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/294.js#L130-L219)

```diff
-           OO.setCosmetic(nO, null !== (kO = yO.cosmetics[nO]) && void 0 !== kO ? kO : (0, bO.e)(nO))
-         }
-         const LO = Promise.all(wO.q.map((yO => OO.untilDrawn(yO)))).then((() => !0)),
-           zO = new Promise((OO => {
-             setTimeout((() => {
-               EO((() => {
-                 OO(!1)
-               }))
-             }), UO)
-           }));
-         return Promise.race([LO, zO])
-       }(tO, yO, zO.b))).then((async OO => {
-         if (!RO && tO.isReady() && await JO() && OO) return (0, HO.i)(tO.dev.canvas(), (() => !RO && tO.isReady()), BO, DO)
-       })).catch((OO => {
-         console.warn("[loading-character] a figure couldn't draw", OO)
-       })), {
- ... (74 more removed lines; see GitHub link above)
+           return "string" === typeof DD && (null === (JD = (0, sD.j)(DD)) || void 0 === JD ? void 0 : JD.scope) === UD.W
+         }))),
+         FD = xD.g.filter((DD => JD.has(DD)));
+       return [...new Set([...FD, ...JD])].slice(0, zD)
+     }
+   },
+   38950: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => kD
+     });
+     const kD = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/295.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [295];
+ export const ids = [293, 295];
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4` → after: `L4-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/295.js#L4-L262) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/295.js#L4)

```diff
-   43121: (OO, yO, EO) => {
+   55352: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       GameAchievementsPanel: () => TD,
+       default: () => bD
+     });
+     FD(41656);
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(1299),
+       dD = FD(12639),
+       uD = FD(44587),
+       pD = FD(1447),
+       zD = FD(44573),
+       jD = FD(1530),
+       tD = FD(1862),
+ ... (243 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L9-L952` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/295.js#L266) · [Before (L9-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/295.js#L9-L952)

```diff
-     var kO = EO(2799),
-       LO = EO(699);
- 
-     function zO(OO, yO) {
-       return null !== OO.gameSource && (0, kO.j)(yO, OO.gameSource)
-     }
- 
-     function nO(OO, yO) {
-       if (null === OO.gameSource || "" === OO.gameSource || null === yO) return !0;
-       const EO = (0, LO.k)(yO) ? (0, LO.r)(yO) : null;
-       return null !== EO && zO(OO, EO)
-     }
-   },
-   43069: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => dO
- ... (928 more removed lines; see GitHub link above)
+     const kD = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/296.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/296.js#L4-L6)

```diff
-   40508: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       rasterNametag: () => nO
+   38972: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => SD,
+       e: () => fD,
+       h: () => LD
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L8-L11` → after: `L10-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L10-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/296.js#L10-L314) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/296.js#L8-L11)

```diff
-     var kO = EO(40514),
-       LO = EO(40519),
-       zO = EO(40606);
-     async function nO(OO) {
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(1988),
+       xD = FD(693),
+       dD = FD(4090),
+       uD = FD(1447),
+       pD = FD(2227),
+       zD = FD(1862),
+       jD = FD(2845),
+       tD = FD(2342),
+       eD = FD(2445),
+       yD = FD(4494),
+       hD = FD(3881),
+       rD = FD(4664),
+       GD = FD(5112),
+       BD = FD(1349);
+ ... (289 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L13-L33` → after: `L316-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L316-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/296.js#L316-L434) · [Before (L13-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/296.js#L13-L33)

```diff
-       await zO.i.load();
-       const EO = {
-           name: OO.name,
-           info: null,
-           colour: null !== (yO = OO.nameColour) && void 0 !== yO ? yO : "default",
-           ranks: OO.ranks,
-           effects: [],
-           health: null,
-           qB: null,
-           hideNameSeed: null,
-           player: !OO.isYou && void 0 === OO.relation
-         },
-         nO = document.createElement("canvas");
-       nO.getContext("2d", {
-         willReadFrequently: !0
-       });
- ... (5 more removed lines; see GitHub link above)
+       null === (DD = gD) || void 0 === DD || DD.tearDownNotification()
+     }
+     const OD = {
+       held: "gift",
+       claimed: "check",
+       claimable: "gift",
+       needsHyper: "lock",
+       locked: "lock"
+     };
+ 
+     function QD(DD) {
+       var JD;
+       let {
+         reward: FD,
+         rewardKey: sD,
+         confirmedSkipPrice: dD
+ ... (103 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L37-L46` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/296.js#L483) · [Before (L37-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/296.js#L37-L46)

```diff
-   40525: (OO, yO, EO) => {
-     function kO(OO, yO, EO) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(OO, yO).getContext("2d", EO);
-       const kO = document.createElement("canvas");
-       return kO.width = OO, kO.height = yO, kO.getContext("2d", EO)
-     }
- 
-     function LO(OO, yO) {
-       return OO.getContext("2d", yO)
-     }
+   38968: (DD, JD, FD) => {
```

#### 5. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L50-L51` → after: `L487-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L487-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/296.js#L487-L594) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/296.js#L50-L51)

```diff
-     })
-   }
+     });
+     FD(5120);
+     var kD = FD(1902),
+       sD = FD(2326),
+       UD = FD(4915),
+       xD = FD(5147),
+       dD = FD(4518),
+       uD = FD(4975),
+       pD = FD(1349);
+ 
+     function zD(DD, JD, FD, kD, sD) {
+       const xD = (0, pD.jsxs)(pD.Fragment, {
+         children: [(0, pD.jsx)("div", {
+           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
+           children: (0, pD.jsx)(uD.d, {
+             reward: FD
+ ... (92 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4` → after: `L4-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/297.js#L4-L231) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/297.js#L4)

```diff
-   40613: (OO, yO, EO) => {
+   55379: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       CharacterCustomisationUI: () => fJ
+     });
+     var kD = FD(66),
+       sD = FD(3876),
+       UD = FD(6261),
+       xD = FD(6225),
+       dD = FD(1385),
+       uD = FD(1393),
+       pD = FD(1319),
+       zD = FD.n(pD),
+       jD = FD(757),
+       tD = FD(702),
+       eD = FD(693),
+       yD = FD(414),
+ ... (212 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L6-L10` → after: `L233-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L233-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/297.js#L233-L237) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/297.js#L6-L10)

```diff
-       return EO(40615)
-     }
- 
-     function LO() {
-       return EO(40623)
+       (0, lD.m)({
+         mode: "self",
+         source: "characterCustomisation",
+         openItem: "superRank"
+       })
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14-L15` → after: `L241-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L241-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/297.js#L241-L1111) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/297.js#L14-L15)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(OO)
-     }
+       let {
+         BD: JD,
+         LD: FD,
+         missingRanks: kD,
+         playerRanks: sD,
+         canBuy: UD,
+         closePopup: xD
+       } = DD;
+       const {
+         t: dD
+       } = (0, hD.I)(), uD = (0, qD.o)(Date.now()), pD = eD.o.find((DD => sD.includes(DD.rank))), zD = dD((void 0 === pD ? uD : (0, qD.j)(pD.id)).nameKey), {
+         title: jD,
+         subtitle: yD,
+         textOpts: rD,
+         soldRankUnlocks: GD
+       } = function(DD, JD, FD, kD) {
+ ... (855 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L19-L20` → after: `L1180-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1180-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/297.js#L1180-L1202) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/297.js#L19-L20)

```diff
-       g: () => LO
-     })
+       f: () => uD,
+       i: () => dD
+     });
+     var kD = FD(132);
+     const sD = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
+     let UD = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       xD = sD;
+     new Map, new Map, new Map;
+ 
+     function dD(DD) {
+       var JD;
+       return null !== (JD = (0, kD.b)(UD, DD)) && void 0 !== JD ? JD : null
+     }
+ 
+     function uD(DD) {
+       var JD;
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L22-L26` → after: `L1204-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1204-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/297.js#L1204-L1219) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/297.js#L22-L26)

```diff
-   40615: (OO, yO, EO) => {
-     OO.exports = EO.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
-   40623: (OO, yO, EO) => {
-     OO.exports = EO.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   46524: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => UD,
+       e: () => xD
+     });
+     var kD = FD(132),
+       sD = FD(44955);
+ 
+     function UD(DD, JD) {
+       return "pet" === DD || "aura" === DD ? (0, sD.d)(JD, DD) : null
+     }
+ 
+     function xD(DD, JD) {
+       var FD, UD, xD;
+       return null !== (FD = null !== (UD = (0, kD.b)(DD, JD)) && void 0 !== UD ? UD : null === (xD = (0, sD.f)(JD)) || void 0 === xD ? void 0 : xD.ownInFirstPerson) && void 0 !== FD && FD
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/298.js#L4-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/298.js#L4-L8)

```diff
-   43487: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       openMobLineupPreview: () => aO,
-       openMobPreview: () => XO,
-       openPetPreview: () => CO
+   39089: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => sD,
+       d: () => UD
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L10-L29` → after: `L9-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L9-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/298.js#L9-L118) · [Before (L10-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/298.js#L10-L29)

```diff
-     var kO = EO(42043),
-       LO = EO(42346),
-       zO = EO(43492),
-       nO = EO(42645),
-       dO = EO(42652),
-       BO = EO(42522),
-       HO = EO(43507),
-       QO = EO(44369),
-       hO = EO(44373),
-       VO = EO(41094),
-       tO = EO(43514),
-       gO = EO(43527),
-       wO = EO(43544),
-       bO = EO(43551),
-       DO = EO(43686),
-       UO = EO(43564),
- ... (4 more removed lines; see GitHub link above)
+     var kD = FD(6005);
+ 
+     function sD() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const DD = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const JD = new BroadcastChannel(kD.g);
+         JD.postMessage({
+           stored: DD
+         }), JD.close()
+       } catch {
+         return null
+       }
+       return DD
+     }
+ 
+ ... (94 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L32-L127` → after: `L121-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L121-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/298.js#L121-L126) · [Before (L32-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/298.js#L32-L127)

```diff
-       const EO = function(OO) {
-         return OO.flatMap((OO => {
-           var yO;
-           let [EO, kO] = OO;
-           const LO = void 0 === kO || null === (yO = (0, cO.j)(EO, kO)) || void 0 === yO ? void 0 : yO.attachments;
-           return null !== LO && void 0 !== LO ? LO : []
-         }))
-       }(yO).map((yO => function(OO, yO) {
-         const {
-           modelGlb: EO,
-           texture: kO
-         } = yO, LO = (0, DO.i)(yO), zO = `${(0,UO.e)(EO,kO)}|${LO.keepTransforms}`;
-         let nO = FO.get(zO);
-         return nO || (nO = (0, KO.f)(OO, EO, kO, LO).then(KO.h, (OO => {
-           throw FO.delete(zO), OO
-         })), FO.set(zO, nO)), nO
- ... (80 more removed lines; see GitHub link above)
+       if (null === DD || "player" === JD || !yD(DD)) return DD;
+       const FD = {
+         ...DD
+       };
+       return DD.textureOverrides && (FD.textureOverrides = GD(DD.textureOverrides, UD, "texture")), DD.modelOverrides && (FD.modelOverrides = GD(DD.modelOverrides, UD, "model")), DD.skyBoxes && (FD.skyBoxes = GD(DD.skyBoxes, xD, "sky")), DD.customCss && (FD.customCss = function(D … [truncated]
+         const JD = DD => GD(DD, (DD => "string" === typeof DD && !eD(DD)), "CSS"),
```

#### 4. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L129-L235` → after: `L128-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L128-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/298.js#L128-L182) · [Before (L129-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/298.js#L129-L235)

```diff
-             hitBoxDimensions: IO
-           } = (0, QO.b)(LO),
-           YO = GO.d / Math.max(IO.height, IO.width);
-         if (iO = (0, bO.i)(LO, YO * FO, !0, !0), NO.setPosition(iO, DO, -IO.height * YO / 2 + (null !== (yO = null === BO || void 0 === BO ? void 0 : BO.lift) && void 0 !== yO ? yO : 0) * GO.f, 0), NO.setRotationEulerY(iO, mO), uO.meshApi instanceof vO.b && jO.length > 0) {
-           for (const [OO, yO] of jO) uO.meshApi.updatePlayerCosmetic(null, iO, OO, yO, !0);
-           ! function(OO, yO) {
-             const EO = (0, RO.h)().uh.eW;
-             for (const {
-                 attachment: zO,
-                 nodes: nO
-               }
-               of OO) {
-               const OO = nO.get(zO.modelNode);
-               if (!OO) {
-                 console.error(`Mob preview: attachment node ${zO.modelNode} not found in ${zO.modelGlb}`);
-                 continue
- ... (91 more removed lines; see GitHub link above)
+             fontFaces: FD,
+             classStyles: kD
+           } = rD(DD) ? DD : {},
+           sD = {};
+         for (const [UD, xD] of Object.entries(rD(kD) ? kD : {})) sD[UD] = JD(xD);
+         return {
+           fontFaces: (Array.isArray(FD) ? FD : []).map(JD),
+           classStyles: sD
+         }
+       }(DD.customCss)), FD
+     }
+ 
+     function rD(DD) {
+       return "object" === typeof DD && null !== DD && !Array.isArray(DD)
+     }
+ 
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L238-L259` → after: `L185-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L185-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/298.js#L185-L251) · [Before (L238-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/298.js#L238-L259)

```diff
-         this.preview = void 0, this.view = {
-           figures: [],
-           shown: []
-         }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new IO(OO, (() => () => {}), .3)
-       }
-       show(OO) {
-         OO.figures !== this.view.figures && this.preload(OO.figures), this.view = OO, this.place()
-       }
-       resize(OO, yO) {
-         this.preview.resize(OO, yO), this.aspect = OO / yO, this.place()
-       }
-       close() {
-         this.preview.close();
-         for (const OO of this.placed) null === OO || void 0 === OO || OO.remove();
-         this.placed = [], this.drawnView = null
-       }
- ... (6 more removed lines; see GitHub link above)
+         this.host = DD, this.ready = void 0, this.state = eD, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
+       }
+       readyWithin(DD) {
+         return Promise.race([this.ready, new Promise((JD => {
+           setTimeout(JD, DD)
+         }))])
+       }
+       current() {
+         return this.state
+       }
+       playerState() {
+         return {
+           pack: this.playerPack,
+           gameSource: null
+         }
+       }
+ ... (51 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L261-L263` → after: `L253-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L253-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/298.js#L253-L326) · [Before (L261-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/298.js#L261-L263)

```diff
-           of OO) null !== EO && qO(EO).catch(yO), fO(TO().TO, kO).catch(yO)
-       }
-       place() {
+         }(2e4);
+         try {
+           const DD = await Promise.race([JD.packKey(uD), yD.passed]);
+           if (null !== DD && this.onGamePack && this.state.gameSource === DD) return void dD();
+           if (null !== DD && DD === this.skippedKey) return void(this.ue || this.picks !== UD || this.usePlayerPack());
+           jD = null === DD ? null : await Promise.race([hD(uD, DD, JD), yD.passed])
+         } catch (BD) {
+           const DD = !this.ue && this.picks === UD && this.holdsOtherGamePack(uD);
+           this.host.warn(`the texture pack of ${uD} didn't load: ${DD?"the player's own shows":"the pack in play stays"}`, BD), DD && this.usePlayerPack(), dD(), eD = {
+             error: BD
+           }
+         } finally {
+           yD.clear()
+         }
+         if (null !== eD) return void(xD() || this.isUsingCustomGameTexturePack(uD) || !await this.retryAfterFailure(uD, eD.error) || xD() || await this.packForGame(DD, JD, void 0, sD));
+         if (xD()) return void dD();
+ ... (58 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L265-L356` → after: `L328-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L328-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/298.js#L328-L458) · [Before (L265-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/298.js#L265-L356)

```diff
-           figures: OO,
-           shown: yO
-         } = this.view, EO = OO.map(((EO, kO) => {
-           var LO;
-           const zO = null !== (LO = this.placed[kO]) && void 0 !== LO ? LO : null;
-           if (!yO[kO]) return null === zO || void 0 === zO || zO.remove(), null;
-           const nO = (dO = (kO + .5) / OO.length, BO = this.aspect, (.5 - dO) * GO.f * BO);
-           var dO, BO;
-           if (null !== zO && zO.figure === EO && zO.x === nO) return zO;
-           null === zO || void 0 === zO || zO.remove();
-           const HO = {
-             figure: EO,
-             x: nO,
-             placed: !1,
-             remove: () => {}
-           };
- ... (76 more removed lines; see GitHub link above)
+           store: DD,
+           warn: JD
+         } = this.host;
+         await Promise.all([!1 === this.host.oneShot ? void 0 : (0, uD.c)(DD, !0, (DD => {
+           JD("the custom game's texture pack wasn't removed from storage", DD)
+         })).then((DD => {
+           this.takeOneShot(DD)
+         }), (DD => {
+           JD("the custom game's texture pack didn't read: the player's own shows", DD)
+         })), DD.getItem(xD.b, !0).then((DD => {
+           this.takeStoredOwn(DD)
+         }), (DD => {
+           JD("the stored texture pack didn't read: the default pack shows", DD), this.takeStoredOwn(null)
+         }))]), this.update()
+       }
+       takeOneShot(DD) {
+ ... (115 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/299.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/299.js#L4)

```diff
-   40693: (OO, yO, EO) => {
+   39107: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8-L10` → after: `L7-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/299.js#L7-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/299.js#L8-L10)

```diff
-       g: () => PO,
-       h: () => CO,
-       l: () => qO,
+       e: () => yD,
+       i: () => GD,
+       k: () => xD,
+       m: () => dD,
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/299.js#L12-L16) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/299.js#L12)

```diff
-       r: () => YO
+       q: () => rD,
+       s: () => tD,
+       u: () => eD,
+       w: () => uD,
+       y: () => jD
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L14-L36` → after: `L18-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L18-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/299.js#L18-L300) · [Before (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/299.js#L14-L36)

```diff
-     var kO = EO(809),
-       LO = EO(92),
-       zO = EO(741),
-       nO = EO(874),
-       dO = EO(5557),
-       BO = EO(6356),
-       HO = EO(1133),
-       QO = EO(1497),
-       hO = EO(6359),
-       VO = EO(2908),
-       tO = EO(6368),
-       gO = EO(40699),
-       wO = EO(40708),
-       bO = EO(40714);
-     const DO = 1048576,
-       UO = 1024 * DO,
- ... (7 more removed lines; see GitHub link above)
+     const kD = 1179937895,
+       sD = 1313821514;
+     class UD extends Error {
+       constructor(DD) {
+         super(`GLB refused: it ${DD}`), this.reason = DD, this.name = "GlbRefused"
+       }
+     }
+     class xD extends Error {
+       constructor(DD) {
+         super(DD), this.name = "GlbError"
+       }
+     }
+     class dD extends xD {
+       constructor(DD, JD, FD) {
+         super(`fetching ${DD} failed: ${0===JD?FD:`${JD} ${FD}`}`), this.status = JD
+       }
+ ... (267 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L39-L296` → after: `L303-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L303-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/299.js#L303-L307) · [Before (L39-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/299.js#L39-L296)

```diff
-       const {
-         os: EO,
-         deviceMemory: kO
-       } = OO;
-       if (OO.oldIosLowMem) return {
-         footprintBytes: ZO,
-         basis: "ios-old",
-         namesLimit: !0
-       };
-       if ("ios" === EO) switch ((0, nO.f)(OO)) {
-         case "ipad_m":
-           return {
-             footprintBytes: pO(gO.c, yO), basis: "ipad-m", namesLimit: !1
-           };
-         case "ipad":
-           return {
- ... (242 more removed lines; see GitHub link above)
+       const FD = Object.keys(JD);
+       if (0 === FD.length) return null;
+       if (1 === FD.length) return rD(DD, FD[0], JD[FD[0]]);
+       const kD = FD.map((DD => `"${DD}" ${JD[DD]}`)).join("; ");
+       return `Texture pack "${DD}": ${FD.length} models were not loaded (${kD}). The default models are used instead.`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/300.js#L4)

```diff
-   42872: (OO, yO, EO) => {
+   39102: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L748-L750` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/300.js#L8) · [Before (L748-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/300.js#L748-L750)

```diff
-       k: () => LO,
-       m: () => dO,
-       n: () => HO
+       i: () => bD
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L752-L761` → after: `L10-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L10-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/300.js#L10-L91) · [Before (L752-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/300.js#L752-L761)

```diff
-     class kO extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
-       }
-     }
- 
-     function LO(OO) {
-       return OO instanceof RangeError && /call stack/i.test(OO.message) || OO instanceof Error && "InternalError" === OO.name && /recursion/i.test(OO.message)
-     }
-     const zO = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+     var kD = FD(39107);
+     const sD = {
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
+       UD = {
+         items: 1024,
+         perFile: 1024,
+ ... (66 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L765` → after: `L95-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L95-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/300.js#L95-L124) · [Before (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/300.js#L765)

```diff
-       return OO instanceof WebAssembly.RuntimeError || OO instanceof kO || LO(OO) && zO.test(null !== (yO = OO.stack) && void 0 !== yO ? yO : "")
+       return `${DD.normalized?"normalized ":""}${null!==(JD=kD.e[DD.componentType])&&void 0!==JD?JD:DD.componentType} ${DD.type}`
+     }
+ 
+     function qD(DD) {
+       const JD = JD => {
+         var FD;
+         return null !== (FD = DD[JD]) && void 0 !== FD ? FD : -1
+       };
+       return 255 === JD(0) && 216 === JD(1) ? "JPEG" : 82 === JD(0) && 73 === JD(1) && 87 === JD(8) && 69 === JD(9) ? "WebP" : 171 === JD(0) && 75 === JD(1) && 84 === JD(2) && 88 === JD(3) ? "KTX2" : "non-PNG"
+     }
+ 
+     function ID(DD) {
+       return DD.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((JD, FD) => DD[FD] === JD)) && 73 === DD[12] && 72 === DD[13] && 68 === DD[14] && 82 === DD[15]
+     }
+ 
+     function cD(DD) {
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L769-L808` → after: `L128-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L128-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/300.js#L128-L144) · [Before (L769-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/300.js#L769-L808)

```diff
-       if (nO(OO)) throw OO;
-       console.error(yO, OO)
-     }
- 
-     function BO(OO, yO, EO, LO, zO) {
-       if (yO % LO !== 0 || yO + EO > OO.byteLength) throw new kO(`${zO}: ${EO} bytes at ${yO}, ${LO}-aligned, outside ${OO.byteLength} bytes of memory`)
-     }
- 
-     function HO(OO, yO, EO, kO, LO) {
-       return 0 === EO ? null : (BO(yO, EO, kO * OO.BYTES_PER_ELEMENT, OO.BYTES_PER_ELEMENT, LO), new OO(yO, EO, kO))
-     }
- 
-     function QO(OO, yO, EO, kO, LO) {
-       return 0 === yO ? null : (BO(OO, yO, EO, kO, LO), new DataView(OO, yO, EO))
-     }
-   },
- ... (24 more removed lines; see GitHub link above)
+       var FD, sD, UD;
+       const xD = kD.q[JD.type],
+         dD = kD.c[JD.componentType];
+       if (!xD || !dD || !Number.isInteger(JD.count) || JD.count < 0) return !1;
+       if (void 0 === JD.bufferView) return !0;
+       const uD = null === (FD = DD.bufferViews) || void 0 === FD ? void 0 : FD[JD.bufferView],
+         pD = null !== (sD = JD.byteOffset) && void 0 !== sD ? sD : 0;
+       if (!uD || !LD(pD) || pD % dD !== 0) return !1;
+       const zD = xD * dD,
+         jD = null !== (UD = uD.byteStride) && void 0 !== UD ? UD : zD;
+       if (jD < zD) return !1;
+       return (0 === JD.count ? 0 : pD + jD * (JD.count - 1) + zD) <= uD.byteLength
+     }
+ 
+     function bD(DD) {
+       return DD > sD.fileBytes ? `is ${(DD/xD).toFixed(1)} MiB (the limit is ${sD.fileBytes/xD} MiB)` : null
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L812` → after: `L148-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L148-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/300.js#L148-L391) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/300.js#L812)

```diff
-         OO(yO)
+         return function(DD, JD) {
+           var FD, xD, jD, rD, LD, bD, TD, iD, mD, KD, ED, YD, MD, ND, aD, RD, HD;
+           const oD = Array.isArray(DD.extensionsUsed) && DD.extensionsUsed.includes("KHR_draco_mesh_compression");
+           if (function(DD, JD) {
+               var FD, kD;
+               const {
+                 items: sD,
+                 perFile: xD,
+                 surfaces: dD,
+                 few: uD,
+                 bounds: pD,
+                 attributeMembers: zD
+               } = UD;
+               if (SD(DD.extensionsRequired, uD) || SD(DD.animations, 1 / 0) || SD(DD.skins, 1 / 0)) return !0;
+               if (null !== (FD = DD.animations) && void 0 !== FD && FD.length || null !== (kD = DD.skins) && void 0 !== kD && kD.length) return !1;
+               if ([
+ ... (228 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L814` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/300.js#L393-L394) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/300.js#L814)

```diff
-         console.error("[bloxd-wasm-client] the game chunk's listener failed", EO)
+         if (FD instanceof kD.n) return FD.reason;
+         throw FD
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4-L22` → after: `L5-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/301.js#L5-L8) · [Before (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/301.js#L4-L22)

```diff
-   40915: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       default: () => JO
-     });
-     var kO = EO(1230),
-       LO = EO.n(kO),
-       zO = EO(58),
-       nO = EO(1836),
-       dO = EO(1226),
-       BO = EO(111),
-       HO = EO(1358),
-       QO = EO(2456),
-       hO = EO(1768),
-       VO = EO(1829),
-       tO = EO(6109),
-       gO = EO(1674),
- ... (3 more removed lines; see GitHub link above)
+   42493: (DD, JD, FD) => {
+     function kD() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L25-L31` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/301.js#L11) · [Before (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/301.js#L25-L31)

```diff
-       return "firstPartyGame" === OO.type ? {
-         type: "game",
-         gameNameWithVariation: OO.gameNameWithVariation
-       } : {
-         type: "preview",
-         preview: OO.preview
-       }
+       return DD instanceof Uint8Array && (!kD() || !Buffer.isBuffer(DD))
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L35-L47` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/301.js#L15) · [Before (L35-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/301.js#L35-L47)

```diff
-       let {
-         game: yO,
-         showPlaceholder: EO
-       } = OO;
-       return null !== yO ? (0, bO.jsx)(wO.d, {
-         source: UO(yO),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         entrySource: "customGamePlace"
-       }) : EO ? (0, bO.jsx)(wO.c, {
-         gameWidth: "100%",
-         useLongRatio: !0
-       }) : null
+       return DD instanceof ArrayBuffer
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L51-L97` → after: `L19-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L19-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/301.js#L19-L105) · [Before (L51-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/301.js#L51-L97)

```diff
-       var yO;
-       let {
-         category: EO,
-         title: kO,
-         tintColour: LO,
-         layout: zO,
-         gameCount: nO,
-         games: dO,
-         landscape: BO = !1
-       } = OO;
-       const HO = null !== (yO = null === dO || void 0 === dO ? void 0 : dO.slice(0, nO)) && void 0 !== yO ? yO : [],
-         QO = {
-           "--custom-game-place-tint": LO
-         },
-         hO = zO.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
-         tO = zO.bigTiles ? 1 : DO;
- ... (31 more removed lines; see GitHub link above)
+       return !!kD() && Buffer.isBuffer(DD)
+     }
+     var dD = FD(42501).c,
+       uD = FD(42503).e,
+       pD = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     JD.c = function(DD) {
+       if (!sD(DD) && !UD(DD) && !xD(DD)) throw new TypeError(pD);
+       var JD = !1,
+         FD = !1;
+       sD(DD) ? JD = !0 : UD(DD) && (FD = !0, DD = new Uint8Array(DD));
+       var kD, dD, zD, jD = new uD(DD),
+         tD = jD.maxCompressedLength();
+       if (JD ? (kD = new Uint8Array(tD), zD = jD.compressToBuffer(kD)) : FD ? (kD = new ArrayBuffer(tD), dD = new Uint8Array(kD), zD = jD.compressToBuffer(dD)) : (kD = Buffer.alloc(tD), zD = jD.compressToBuffer(kD)), !kD.slice) {
+         var eD = new Uint8Array(Array.prototype.slice.call(kD, 0, zD));
+         if (JD) return eD;
+         if (FD) return eD.buffer;
+ ... (71 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L126-L136` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/301.js#L109) · [Before (L126-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/301.js#L126-L136)

```diff
-       let {
-         place: yO,
-         categories: EO
-       } = OO;
-       return cO[yO]((OO => {
-         const yO = EO[OO];
-         return (0, bO.jsx)(KO, {
-           ...yO,
-           landscape: !0
-         }, yO.id)
-       }))
+       this.array = DD
```

#### 6. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L138-L161` → after: `L111-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L111-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/301.js#L111-L129) · [Before (L138-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/301.js#L138-L161)

```diff
-     const fO = {
-       parkourPlace: [{
-         columnCount: 2
-       }, {
-         columnCount: 6
-       }, {
-         columnCount: 4
-       }, {
-         columnCount: 3
-       }, {
-         columnCount: 1
-       }, {
-         columnCount: 4
-       }],
-       holidayPlace: [{
-         columnCount: 1,
- ... (8 more removed lines; see GitHub link above)
+     zD.prototype.maxCompressedLength = function() {
+       var DD = this.array.length;
+       return 32 + DD + Math.floor(DD / 6)
+     }, zD.prototype.compressToBuffer = function(DD) {
+       var JD, FD = this.array,
+         kD = FD.length,
+         sD = 0,
+         UD = 0;
+       for (UD = function(DD, JD, FD) {
+           do {
+             JD[FD] = 127 & DD, (DD >>>= 7) > 0 && (JD[FD] += 128), FD += 1
+           } while (DD > 0);
+           return FD
+         }(kD, DD, UD); sD < kD;) UD = pD(FD, sD, JD = Math.min(kD - sD, 65536), DD, UD), sD += JD;
+       return UD
+     }, JD.e = zD
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L163` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/301.js#L131) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/301.js#L163)

```diff
-     function JO() {
+     function kD(DD, JD, FD, kD, sD) {
```

#### 8. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L165-L188` → after: `L133-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L133-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/301.js#L133-L182) · [Before (L165-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/301.js#L165-L188)

```diff
-       const {
-         t: yO
-       } = (0, HO.B)(), EO = (0, nO.z)(), kO = (0, GO.m)(), gO = (0, tO.e)({
-         refresh: !0
-       }), wO = function(OO) {
-         const [yO, EO] = (0, zO.useState)((() => Date.now())), kO = (0, dO.t)(OO) ? (0, dO.g)(OO, yO) : null;
-         return (0, zO.useEffect)((() => {
-           if (null === kO) return;
-           const OO = setTimeout((() => {
-             EO(Date.now())
-           }), Math.min(kO, QO.e));
-           return () => {
-             clearTimeout(OO)
-           }
-         }), [kO]), vO && (0, dO.t)(OO) ? (0, dO.p)(OO, yO) : null
-       }(EO.customGamePlace), DO = EO.customGamePlace;
- ... (8 more removed lines; see GitHub link above)
+       for (UD = 0; UD < sD; UD++) FD[kD + UD] = DD[JD + UD]
+     }
+ 
+     function sD(DD, JD, FD, kD) {
+       var sD;
+       for (sD = 0; sD < kD; sD++) DD[JD + sD] = DD[JD - FD + sD]
+     }
+ 
+     function UD(DD) {
+       this.array = DD, this.pos = 0
+     }
+     UD.prototype.readUncompressedLength = function() {
+       for (var DD, JD, FD = 0, kD = 0; kD < 32 && this.pos < this.array.length;) {
+         if (DD = this.array[this.pos], this.pos += 1, (JD = 127 & DD) << kD >>> kD !== JD) return -1;
+         if (FD |= JD << kD, DD < 128) return FD;
+         kD += 7
+ ... (34 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L190-L197` → after: `L184-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L184-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/301.js#L184-L187) · [Before (L190-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/301.js#L190-L197)

```diff
-           return {
-             id: OO.id,
-             category: OO.category,
-             title: yO(OO.displayTranslationKey),
-             tintColour: OO.tintColour,
-             layout: JO[EO],
-             gameCount: OO.maxGames,
-             games: null !== (kO = null === cO || void 0 === cO ? void 0 : cO[OO.id]) && void 0 !== kO ? kO : null
+           try {
+             UD = new sD.Blob([DD])
+           } catch (pD) {
+             (UD = new(sD.BlobBuilder || sD.WebKitBlobBuilder || sD.MozBlobBuilder || sD.MSBlobBuilder)).append(DD), UD = UD.getBlob()
```

#### 10. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L199-L230` → after: `L189-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L189-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/301.js#L189-L199) · [Before (L199-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/301.js#L199-L230)

```diff
-         }));
-       return (0, bO.jsxs)("div", {
-         className: LO()("CustomGamePlaceContainer", "AnimFadeIn", {
-           HolidayPlace: "holidayPlace" === DO
-         }),
-         children: [(0, bO.jsx)("div", {
-           className: "BackgroundImage",
-           style: {
-             backgroundImage: `url(/textures/games/${DO}/${UO.largePicture}.png)`
-           }
-         }), (0, bO.jsx)("h1", {
-           className: "VisuallyHidden",
-           children: yO(UO.title)
-         }), (0, bO.jsx)("div", {
-           className: "CustomGamePlaceHeaderContainer",
-           children: (0, bO.jsx)(hO.c, {
- ... (16 more removed lines; see GitHub link above)
+           var xD = sD.URL || sD.webkitURL,
+             dD = xD.createObjectURL(UD),
+             uD = new sD[JD](dD, FD);
+           return xD.revokeObjectURL(dD), uD
+         } catch (pD) {
+           return new sD[JD]("data:application/javascript,".concat(encodeURIComponent(DD)), FD)
+         }
+       } catch (pD) {
+         if (!kD) throw Error("Inline worker is not supported");
+         return new sD[JD](kD, FD)
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L233` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/301.js#L202) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/301.js#L233)

```diff
-   40901: (OO, yO, EO) => {
+   42647: (DD, JD, FD) => {
```

#### 12. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L235` → after: `L204-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L204-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/301.js#L204-L209) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/301.js#L235)

```diff
-       e: () => KO
+       c: () => UD,
+       e: () => sD,
+       g: () => pD,
+       i: () => eD,
+       m: () => xD,
+       o: () => yD
```

#### 13. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L237-L271` → after: `L211-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L211-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/301.js#L211-L236) · [Before (L237-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/301.js#L237-L271)

```diff
-     var kO = EO(1431),
-       LO = EO(1228),
-       zO = EO(1230),
-       nO = EO.n(zO),
-       dO = EO(58),
-       BO = EO(1812),
-       HO = EO(4684),
-       QO = EO(1358),
-       hO = EO(3875),
-       VO = EO(1772),
-       tO = EO(4626),
-       gO = EO(4358),
-       wO = EO(4740),
-       bO = EO(1284),
-       DO = EO(1265);
-     const UO = 15e3,
- ... (19 more removed lines; see GitHub link above)
+     var kD = FD(42655);
+     const sD = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
+       UD = [-1, 1, 2, 3, 4, 5, 6, 8],
+       xD = DD => {
+         if (!DD || DD.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
+         const JD = new kD.d(DD),
+           FD = dD(JD),
+           {
+             frequencyIndex: sD,
+             sampleRate: xD
+           } = uD(JD),
+           pD = JD.readBits(4);
+         let zD = null;
+         pD >= 1 && pD <= 7 && (zD = UD[pD]);
+         let jD = FD,
+           tD = !1,
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L273-L294` → after: `L238-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L238-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/301.js#L238-L675) · [Before (L273-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/301.js#L273-L294)

```diff
-         });
-         return (0, dO.useEffect)((() => {
-           if (kO) return;
-           let zO, dO = !1;
-           const HO = async () => {
-             if ("visible" === document.visibilityState) try {
-               const kO = await BO.d.getGameEventLeaderboard(EO, {
-                 event: OO,
-                 scope: yO
-               });
-               dO || nO({
-                 requestKey: LO,
-                 leaderboard: {
-                   status: "loaded",
-                   leaderboard: kO
-                 }
- ... (6 more removed lines; see GitHub link above)
+         return null !== zD && zD > 1 && (tD = !1), {
+           objectType: FD,
+           coreObjectType: jD,
+           frequencyIndex: sD,
+           channelConfiguration: pD,
+           outputSampleRate: eD,
+           outputNumberOfChannels: tD && 1 === zD ? 2 : zD
+         }
+       },
+       dD = DD => {
+         const JD = DD.readBits(5);
+         return 31 === JD ? 32 + DD.readBits(6) : JD
+       },
+       uD = DD => {
+         const JD = DD.readBits(4);
+         return 15 === JD ? {
+ ... (422 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L296` → after: `L677-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L677-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/301.js#L677-L734) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/301.js#L296)

```diff
-               }))
+               }
+           }(0, sD.zc)(FD);
+           const eD = (0, sD.zc)(FD);
+           if (0 === eD)(0, sD.zc)(FD);
+           else if (1 === eD) {
+             FD.skipBits(1), (0, sD.Cc)(FD), (0, sD.Cc)(FD);
+             const DD = (0, sD.zc)(FD);
+             for (let JD = 0; JD < DD; JD++)(0, sD.Cc)(FD)
+           }(0, sD.zc)(FD), FD.skipBits(1);
+           const yD = (0, sD.zc)(FD),
+             rD = (0, sD.zc)(FD),
+             GD = 16 * (yD + 1),
+             BD = 16 * (rD + 1);
+           let LD = GD,
+             SD = BD;
+           const fD = FD.readBits(1);
+ ... (42 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L298` → after: `L736-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L736-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/301.js#L736-L1017) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/301.js#L298)

```diff
-             dO || (zO = setTimeout(HO, UO))
+             FD.readBits(1) && ((0, sD.zc)(FD), (0, sD.zc)(FD));
+             FD.readBits(1) && (FD.skipBits(32), FD.skipBits(32), FD.skipBits(1));
+             const DD = FD.readBits(1);
+             DD && ID(FD);
+             const JD = FD.readBits(1);
+             JD && ID(FD), (DD || JD) && FD.skipBits(1), FD.skipBits(1), iD = FD.pos, mD = FD.readBits(1), mD && (FD.skipBits(1), (0, sD.zc)(FD), (0, sD.zc)(FD), (0, sD.zc)(FD), (0, sD.zc)(FD), bD = (0, sD.zc)(FD), TD = (0, sD.zc)(FD))
+           }
+           if (null === bD) {
+             (0, sD.N)(null === TD);
+             if (44 !== UD && 86 !== UD && 100 !== UD && 110 !== UD && 122 !== UD && 244 !== UD || !(16 & xD)) {
+               const DD = yD + 1,
+                 JD = (2 - fD) * (rD + 1),
+                 FD = kD.f.find((DD => DD.level >= dD)) ?? (0, sD.gc)(kD.f),
+                 UD = Math.min(Math.floor(FD.maxDpbMbs / (DD * JD)), 16);
+               bD = UD, TD = UD
+             } else bD = 0, TD = 0
+ ... (266 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L300-L322` → after: `L1019-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1019-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/301.js#L1019-L1107) · [Before (L300-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/301.js#L300-L322)

```diff
-           return HO(), () => {
-             dO = !0, clearTimeout(zO)
-           }
-         }), [OO, yO, LO, EO, kO]), zO.requestKey === LO ? zO.leaderboard : {
-           status: "loading"
-         }
-       }(EO, vO), mO = function(OO) {
-         const yO = (0, dO.useRef)(null),
-           EO = (0, dO.useRef)(0),
-           kO = (0, dO.useRef)(),
-           [LO, zO] = (0, dO.useState)({});
-         return (0, dO.useEffect)((() => {
-           const LO = null === OO || void 0 === OO ? void 0 : OO.entries;
-           if (!LO) return;
-           const nO = new Map(LO.map((OO => [OO.player.name, OO.value]))),
-             dO = yO.current;
- ... (7 more removed lines; see GitHub link above)
+           else {
+             const DD = nD[JD];
+             DD && (uD = DD)
+           }
+         }
+         return DD.readBits(1) && DD.readBits(1), DD.readBits(1) && (DD.readBits(3), xD = DD.readBits(1), DD.readBits(1) && (FD = DD.readBits(8), kD = DD.readBits(8), UD = DD.readBits(8))), DD.readBits(1) && ((0, sD.zc)(DD), (0, sD.zc)(DD)), DD.readBits(1), DD.readBits(1), DD.read … [truncated]
+           pixelAspectRatio: uD,
+           colourPrimaries: FD,
+           transferCharacteristics: kD,
+           matrixCoefficients: UD,
+           fullRangeFlag: xD,
+           minSpatialSegmentationIdc: dD
+         }
+       },
+       KD = (DD, JD, FD) => {
+         let kD = !1,
+ ... (73 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L325-L363` → after: `L1110-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1110-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/301.js#L1110-L1424) · [Before (L325-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/301.js#L325-L363)

```diff
-           0 !== Object.keys(BO).length && (zO(BO), clearTimeout(kO.current), kO.current = setTimeout((() => {
-             zO({})
-           }), RO))
-         }), [OO]), (0, dO.useEffect)((() => () => {
-           clearTimeout(kO.current)
-         }), []), LO
-       }("loaded" === pO.status ? pO.leaderboard : null), jO = function(OO) {
-         const [yO, EO] = (0, dO.useState)(null), kO = "loaded" === OO.status ? OO.leaderboard.goalProgress : void 0;
-         return (0, dO.useEffect)((() => {
-           kO && EO(kO)
-         }), [kO]), yO
-       }(pO), sO = hO.c[`profileEffect_${fO.prizePack}`], oO = sO ? null : (0, HO.c)(fO.prizePack);
-       if (GO) return null;
-       const iO = "loaded" === pO.status ? pO.leaderboard : null,
-         lO = null !== (yO = null === iO || void 0 === iO ? void 0 : iO.entries) && void 0 !== yO ? yO : null,
-         TO = null !== iO && void 0 !== iO && iO.own && null !== lO && !lO.some((OO => OO.isOwn)) ? iO.own : null;
- ... (23 more removed lines; see GitHub link above)
+           return {
+             configurationVersion: kD,
+             generalProfileSpace: xD,
+             generalTierFlag: dD,
+             generalProfileIdc: uD,
+             generalProfileCompatibilityFlags: pD,
+             generalConstraintIndicatorFlags: zD,
+             generalLevelIdc: jD,
+             minSpatialSegmentationIdc: tD,
+             parallelismType: eD,
+             chromaFormatIdc: yD,
+             bitDepthLumaMinus8: hD,
+             bitDepthChromaMinus8: rD,
+             avgFrameRate: GD,
+             constantFrameRate: LD,
+             numTemporalLayers: SD,
+ ... (299 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L365-L519` → after: `L1426-L8303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1426-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/301.js#L1426-L8303) · [Before (L365-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/301.js#L365-L519)

```diff
-                 })]
-               })]
-             }), (0, DO.jsx)("h2", {
-               className: "GameEventPanelTitle",
-               children: FO(fO.titleKey)
-             }), fO.descriptionKey && (0, DO.jsx)("p", {
-               className: "GameEventPanelDescription",
-               children: FO(fO.descriptionKey)
-             }), (0, DO.jsxs)("div", {
-               className: "GameEventPanelPrize",
-               children: [(0, DO.jsxs)("div", {
-                 className: "GameEventPanelPrizeSummary",
-                 children: [(sO || oO) && (0, DO.jsxs)("div", {
-                   className: "GameEventPanelPrizePreview",
-                   children: [sO && (0, DO.jsx)(sO, {}), oO && (0, DO.jsx)("img", {
-                     className: "GameEventPanelPrizeImage",
- ... (139 more removed lines; see GitHub link above)
+                   let JD = 0;
+                   for (;;) {
+                     const DD = kD[UD++];
+                     if (void 0 === DD) break;
+                     if (JD += DD, DD < 255) break
+                   }
+                   if (DD === 6) {
+                     const DD = new zD.d(kD);
+                     DD.pos = 8 * UD;
+                     const JD = (0, sD.zc)(DD),
+                       FD = DD.readBits(1);
+                     if (0 === JD && 1 === FD) return "key"
+                   }
+                   UD += JD
+                 } while (UD < kD.length - 1)
+               }
+ ... (6862 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/302.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/302.js#L4-L6)

```diff
-   40940: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => DO
+   45781: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => UD
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8-L341` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/302.js#L8-L9) · [Before (L8-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/302.js#L8-L341)

```diff
-     var kO = EO(58),
-       LO = EO(1230),
-       zO = EO.n(LO),
-       nO = EO(40942),
-       dO = EO(4226),
-       BO = EO(4230);
-     const HO = new Map([
-       [BO.ib, () => EO.e(348).then((() => EO(54031))).then((OO => OO.default))]
-     ]);
-     var QO = EO(1674),
-       hO = EO(1265);
-     const VO = new Map;
- 
-     function tO(OO) {
-       var yO;
-       const [EO, LO] = (0, kO.useState)(null);
- ... (318 more removed lines; see GitHub link above)
+     var kD = FD(41146),
+       sD = FD.n(kD);
```

#### 3. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L344-L345` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/302.js#L12) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/302.js#L344-L345)

```diff
-       tO.clear();
-       for (const OO of gO) OO()
+       return sD()('/*! For license information please see replayMoments.worker.03ecca4b.worker.js.LICENSE.txt */\n(()=>{var DD={13:(DD,JD,FD)=>{var kD=FD(15),sD=FD(28);DD.exports={Protocol:kD.Service,assemble:kD.assembleProtocol},sD.copyOwnProperties(kD,DD.exports)},15:(DD,JD,FD) … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L347-L360` → after: `L14-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/302.js#L14-L18) · [Before (L347-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/302.js#L347-L360)

```diff
- 
-     function bO(OO) {
-       var yO, EO, kO;
-       return `${null!==(yO=OO.playerUrlId)&&void 0!==yO?yO:""}|${null!==(EO=OO.playerLowerCaseName)&&void 0!==EO?EO:""}|${null!==(kO=OO.achScope)&&void 0!==kO?kO:""}|${!0===OO.achAll}`
-     }
-     const DO = new Set([420, 435]),
-       UO = new WeakSet;
-     const RO = 1500;
- 
-     function KO(OO, yO) {
-       const EO = bO(yO),
-         kO = tO.get(EO);
-       if ((null === kO || void 0 === kO ? void 0 : kO.userContext) === OO) return kO.response;
-       const LO = async function(OO, yO) {
+   },
+   41146: DD => {
+     DD.exports = function(DD, JD, FD, kD) {
+       var sD = self || window;
+       try {
```

#### 5. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L365-L424` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/302.js#L21-L24) · [Before (L365-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/302.js#L365-L424)

```diff
-           if (!(kO instanceof nO.b) || 429 !== kO.httpCode) throw kO;
-           if (await (0, dO.I)((0, QO.j)(Math.max(RO, null !== (EO = kO.retryAfterMs) && void 0 !== EO ? EO : 0))), !yO()) throw UO.add(kO), kO;
-           return OO()
-         }
-       }((() => HO.d.makeSocialApiRequest("/social/get-player-achievements", OO, yO)), (() => {
-         var OO;
-         return (null === (OO = tO.get(EO)) || void 0 === OO ? void 0 : OO.response) === LO
-       })).then((OO => function(OO) {
-         var yO, EO;
-         return null === OO.achView ? OO : {
-           ...OO,
-           achReleasedScopes: null !== (yO = OO.achReleasedScopes) && void 0 !== yO ? yO : [],
-           achOwnAll: null !== (EO = OO.achOwnAll) && void 0 !== EO ? EO : null
-         }
-       }(OO)));
-       return tO.set(EO, {
- ... (44 more removed lines; see GitHub link above)
+           try {
+             UD = new sD.Blob([DD])
+           } catch (pD) {
+             (UD = new(sD.BlobBuilder || sD.WebKitBlobBuilder || sD.MozBlobBuilder || sD.MSBlobBuilder)).append(DD), UD = UD.getBlob()
```

#### 6. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L426-L449` → after: `L26-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/302.js#L26-L31) · [Before (L426-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/302.js#L426-L449)

```diff
-         })), KO(yO, {
-           playerUrlId: LO,
-           playerLowerCaseName: zO,
-           achScope: nO,
-           achAll: dO
-         }).then((EO => {
-           OO && QO({
-             key: BO,
-             userContext: yO,
-             state: {
-               status: "loaded",
-               response: EO
-             }
-           })
-         })).catch((EO => {
-           console.error("Failed to load player achievements", EO), OO && QO({
- ... (8 more removed lines; see GitHub link above)
+           var xD = sD.URL || sD.webkitURL,
+             dD = xD.createObjectURL(UD),
+             uD = new sD[JD](dD, FD);
+           return xD.revokeObjectURL(dD), uD
+         } catch (pD) {
+           return new sD[JD]("data:application/javascript,".concat(encodeURIComponent(DD)), FD)
```

#### 7. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L451-L452` → after: `L33-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/302.js#L33-L35) · [Before (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/302.js#L451-L452)

```diff
-       }), [BO, EO, yO, hO]), HO.key === BO ? HO.state : {
-         status: "loading"
+       } catch (pD) {
+         if (!kD) throw Error("Inline worker is not supported");
+         return new sD[JD](kD, FD)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L4-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L4-L8)

```diff
-   40950: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => QO,
-       f: () => VO,
-       i: () => hO
+   66154: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       loadGlbAsset: () => CJ,
+       loadGlbTree: () => cJ
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L10` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L9-L11) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L10)

```diff
-     var kO = EO(4230);
+     var kD = FD(43318),
+       sD = FD(791),
+       UD = FD(1459);
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L13` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L14) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L13)

```diff
-       return Number.isInteger(OO) && OO > 0 && OO <= kO.o
+       return (0, sD.isThroughDiscordProxy)() ? `https://${UD.e.discordDomain}/${DD.href}` : DD.href
```

#### 4. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L16-L18` → after: `L24-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L24-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L24-L72) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L16-L18)

```diff
-     function zO(OO, yO, EO, zO) {
-       const BO = (0, kO.ob)(yO);
-       return void 0 === yO.reward || zO && LO(yO.reward) || BO.push(`reward must be an integer 1-${kO.o}, in a set with a reward`), (0, kO.lb)(OO) || BO.push(`id must match ${kO.f} and not be a prototype key`), yO.progress && (Object.hasOwn(EO, yO.progress.counter) || BO.push(`pr … [truncated]
+     function jD() {
+       return zD()('(()=>{class DD extends Error{}function JD(JD,FD){const kD=JD._malloc(FD);if(0===kD)throw new DD(`Draco: the decoder\'s heap refused ${FD} bytes`);return kD}function FD(FD,kD,sD,UD){let xD=null,dD=null,uD=null;try{xD=new FD.Decoder,dD=new FD.DecoderBuffer,dD.Ini … [truncated]
+     }
+     var tD = FD(105),
+       eD = FD(6623),
+       yD = FD(977);
+     const hD = 2;
+     const rD = 1e3;
+     let GD = null,
+       BD = null;
+     const LD = [],
+       SD = [];
+     let fD = 0;
+     const nD = {
+       decodes: 0,
+       workersStarted: 0,
+ ... (33 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L23` → after: `L76-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L76-L78) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L23)

```diff
-       return void 0 === OO || /(Z|[+-]\d\d:\d\d)$/.test(OO) && !Number.isNaN(Date.parse(OO))
+       const JD = LD.indexOf(DD); - 1 !== JD && LD.splice(JD, 1);
+       const FD = SD.shift();
+       FD && ZD(FD)
```

#### 6. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L27-L150` → after: `L82-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L82-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L82-L102) · [Before (L27-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L27-L150)

```diff
-       return void 0 === yO || void 0 !== OO.retiresAt && Date.parse(OO.retiresAt) <= Date.parse(yO) ? OO : {
-         ...OO,
-         retiresAt: yO
-       }
-     }
-     const HO = function(OO) {
-         var yO, EO, HO, QO, hO;
-         const VO = null !== (yO = OO.counters) && void 0 !== yO ? yO : {},
-           tO = function(OO) {
-             const yO = [],
-               EO = OO.scope === kO.ib;
-             (0, kO.lb)(OO.scope) || yO.push(`scope must match ${kO.f} and not be a prototype key`), EO !== (OO.games === kO.A) ? yO.push(`games is "${kO.A}" exactly for the ${kO.ib} set`) : 0 === OO.games.length && yO.push("games must list at least one analytics id"), Number.isNa … [truncated]
-             const {
-               seedVersion: LO = null
-             } = OO;
-             null === LO || Number.isInteger(LO) && LO > 0 || yO.push("seedVersion must be a positive integer");
- ... (108 more removed lines; see GitHub link above)
+       DD.busy = !0, DD.releaseTimer && (clearTimeout(DD.releaseTimer), DD.releaseTimer = null);
+       DD.worker.then((FD => {
+         const kD = fD++;
+         FD.onmessage = sD => {
+           let {
+             data: UD
+           } = sD;
+           if (("decoded" === UD.id || "decodeError" === UD.id) && UD.seq === kD) {
+             if (FD.onmessage = null, FD.onerror = null, "decoded" === UD.id) return nD.decodes++, JD.resolve({
+               indices: UD.indices,
+               attributes: UD.attributes,
+               totalVertices: UD.totalVertices
+             }), void(() => {
+               const JD = SD.shift();
+               JD ? CD(DD, JD) : (DD.busy = !1, DD.releaseTimer = setTimeout((() => {
+                 const JD = LD.indexOf(DD); - 1 !== JD && LD.splice(JD, 1), DD.worker.then((DD => {
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L152-L495` → after: `L104-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L104-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L104-L186) · [Before (L152-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L152-L495)

```diff
-         },
-         achievements: {
-           welcome: {
-             title: "Welcome to Bloxd",
-             description: "Join your first game",
-             category: "general"
-           },
-           games_10: {
-             title: "Regular",
-             description: "Play 10 games",
-             category: "general",
-             progress: {
-               counter: "games_played",
-               target: 10
-             }
-           },
- ... (328 more removed lines; see GitHub link above)
+         }, FD.onerror = kD => {
+           FD.onmessage = null, FD.onerror = null, FD.terminate(), JD.reject(new Error(`Draco: the decode worker failed: ${kD.message}`)), cD(DD)
+         };
+         const sD = {
+           id: "decode",
+           seq: kD,
+           data: JD.data,
+           attributeIds: JD.attributeIds,
+           expected: JD.expected
+         };
+         FD.postMessage(sD, [JD.data.buffer])
+       }), (FD => {
+         JD.reject(FD instanceof Error ? FD : new Error(String(FD))), cD(DD)
+       }))
+     }
+ 
+ ... (67 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L497-L507` → after: `L188-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L188-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L188-L207) · [Before (L497-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L497-L507)

```diff
-             difficulty: "medium",
-             secret: !0,
-             hint: "What could be inside all those boxes?"
-           },
-           chests_1000: {
-             title: "Treasure Hoarder",
-             description: "Open 1,000 chests",
-             category: "exploration",
-             progress: {
-               counter: "chests_opened",
-               target: 1e3
+             LD = new Map,
+             SD = JD => {
+               let FD = LD.get(JD);
+               if (!FD) {
+                 var kD;
+                 const sD = DD.accessors[JD];
+                 FD = {
+                   index: JD,
+                   count: sD.count,
+                   type: sD.type,
+                   numComponents: iD.q[sD.type],
+                   componentType: sD.componentType,
+                   normalized: null !== (kD = sD.normalized) && void 0 !== kD && kD,
+                   byteOffset: sD.byteOffset,
+                   bufferView: void 0 === sD.bufferView ? null : BD(sD.bufferView),
+                   min: sD.min,
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L509-L520` → after: `L209-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L209-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L209-L410) · [Before (L509-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L509-L520)

```diff
-             difficulty: "hard",
-             secret: !0,
-             hint: "Leave no lid unlifted",
-             addedAt: "2026-12-04"
-           },
-           jumps_1000: {
-             title: "Bouncy",
-             description: "Jump 1,000 times",
-             category: "exploration",
-             progress: {
-               counter: "jumps",
-               target: 1e3
+             fD = null !== (FD = null === (kD = DD.extensionsUsed) || void 0 === kD ? void 0 : kD.includes("KHR_draco_mesh_compression")) && void 0 !== FD && FD,
+             nD = (null !== (sD = DD.meshes) && void 0 !== sD ? sD : []).map(((JD, FD) => {
+               const kD = JD.primitives.map(((JD, FD) => {
+                 var kD, sD, UD;
+                 const xD = fD ? null === (kD = JD.extensions) || void 0 === kD ? void 0 : kD.KHR_draco_mesh_compression : void 0;
+                 let dD = null;
+                 const uD = [];
+                 if (xD) {
+                   const FD = {
+                     vertices: DD.accessors[JD.attributes.POSITION].count,
+                     indices: void 0 === JD.indices ? 0 : DD.accessors[JD.indices].count,
+                     components: {}
+                   };
+                   dD = {
+                     bufferView: BD(xD.bufferView),
+                     attributeIds: {},
+ ... (186 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L684-L689` → after: `L413-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L413-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L413-L432) · [Before (L684-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L684-L689)

```diff
-         }
-       }),
-       QO = [{
-         set: HO
-       }],
-       hO = QO.map((OO => {
+           const dD = null !== (JD = UD.byteStride) && void 0 !== JD ? JD : xD * iD.c[sD.componentType];
+           return {
+             kind: kD,
+             data: UD.bytes,
+             offset: null !== (FD = sD.byteOffset) && void 0 !== FD ? FD : 0,
+             stride: dD,
+             components: xD,
+             glType: sD.componentType,
+             isNormalized: sD.normalized
+           }
+         })),
+         FD = DD.indices,
+         kD = FD && ND(FD, aD),
+         sD = DD.position;
+       return new TD.g(JD, kD, sD.count, ...RD(sD, JD))
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L691` → after: `L434-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L434-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L434-L439) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L691)

```diff
-           set: yO
+           kind: JD,
+           data: FD,
+           size: kD,
+           byteOffset: sD,
+           byteStride: UD,
+           normalized: xD
```

#### 12. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L693` → after: `L441-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L441-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L441-L449) · [Before (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L693)

```diff
-         return yO.scope
+         return {
+           kind: JD,
+           data: FD,
+           offset: sD,
+           stride: UD,
+           components: kD,
+           glType: 5120 + oD.indexOf(FD.constructor),
+           isNormalized: xD
+         }
```

#### 13. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L695-L700` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L451) · [Before (L695-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L695-L700)

```diff
- 
-     function VO(OO, yO) {
-       var EO;
-       let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       const LO = null === (EO = QO.find((yO => yO.set.scope === OO))) || void 0 === EO ? void 0 : EO.set;
-       return void 0 !== LO && Object.hasOwn("achievement" === kO ? LO.achievements : LO.counters, yO)
+       return new TD.g(FD, JD.indices, JD.totalVertices, ...RD(DD.position, FD))
```

#### 14. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L723` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L455-L456) · [Before (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L723)

```diff
-       return OO < nO ? BO[OO + 1] - BO[OO] : zO
+       const JD = DD.lastIndexOf("/");
+       return JD < 0 ? DD : DD.substring(JD + 1)
```

#### 15. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L727` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L460-L461) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L727)

```diff
-       return OO <= nO ? BO[Math.max(OO, 1)] : BO[nO] + (OO - nO) * zO
+       const JD = DD.lastIndexOf("/");
+       return JD < 0 ? "" : DD.substring(0, JD + 1)
```

#### 16. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L731-L750` → after: `L465-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L465-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L465-L470) · [Before (L731-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L731-L750)

```diff
-       let yO;
-       if (OO >= BO[nO]) yO = nO + Math.floor((OO - BO[nO]) / zO);
-       else
-         for (yO = 1; BO[yO + 1] <= OO;) yO++;
-       return {
-         level: yO,
-         xpIntoLevel: OO - QO(yO),
-         xpForNextLevel: HO(yO)
-       }
-     }
-     const VO = [
-         ["plain", 1],
-         ["bronze", 10],
-         ["silver", 20],
-         ["gold", 30],
-         ["diamond", 40],
- ... (4 more removed lines; see GitHub link above)
+       return DD.name || `node${DD.index}`
+     }
+     const OD = {
+         rotation: [0, 1, 0, 0],
+         scale: [1, 1, -1]
+       },
```

#### 17. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L752-L759` → after: `L472-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L472-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L472-L484) · [Before (L752-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L752-L759)

```diff
-         plain: "#959eab",
-         bronze: "#e3965a",
-         silver: "#aac6ea",
-         gold: "#f5d142",
-         diamond: "#66e6f5",
-         emerald: "#5fe08a",
-         amethyst: "#c79bff",
-         ruby: "#ff6b81"
+         9728: 12,
+         9729: 2,
+         9984: 9,
+         9985: 11,
+         9986: 10
+       },
+       XD = {
+         9728: 1,
+         9729: 7,
+         9984: 4,
+         9985: 5,
+         9986: 8,
+         9987: 6
```

#### 18. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L763-L769` → after: `L488-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L488-L490) · [Before (L763-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L763-L769)

```diff
-       return tO[function(OO) {
-         var yO;
-         return (null !== (yO = VO.findLast((yO => {
-           let [, EO] = yO;
-           return OO >= EO
-         }))) && void 0 !== yO ? yO : VO[0])[0]
-       }(OO)]
+       var JD, FD, kD, sD;
+       const UD = null !== (JD = DD.minFilter) && void 0 !== JD ? JD : 9987;
+       return 9729 === (null !== (FD = DD.magFilter) && void 0 !== FD ? FD : 9729) ? null !== (kD = QD[UD]) && void 0 !== kD ? kD : 3 : null !== (sD = XD[UD]) && void 0 !== sD ? sD : 4
```

#### 19. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L771-L789` → after: `L492-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L492-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L492-L495) · [Before (L771-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L771-L789)

```diff
-   },
-   40964: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => BO,
-       d: () => dO,
-       e: () => VO,
-       g: () => HO,
-       h: () => tO
-     });
-     var kO = EO(118),
-       LO = EO(4226),
-       zO = EO(4230),
-       nO = EO(4221);
-     const dO = 3,
-       BO = 64,
-       HO = 20,
- ... (3 more removed lines; see GitHub link above)
+     const WD = {
+       33071: 0,
+       33648: 2
+     };
```

#### 20. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L791-L805` → after: `L497-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L497-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L497-L503) · [Before (L791-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L791-L805)

```diff
-     function VO() {
-       return {
-         unlocks: (0, kO.k)(),
-         claims: (0, kO.k)(),
-         counters: (0, kO.k)(),
-         modesPlayed: [],
-         showcase: [],
-         showcaseChosenAt: 0,
-         creatorGames: [],
-         seeds: (0, kO.k)(),
-         companions: (0, kO.k)(),
-         announcedOutOfGame: [],
-         schema: hO,
-         unknownFields: (0, kO.k)()
-       }
+     function AD(DD) {
+       var JD;
+       return null !== (JD = WD[null !== DD && void 0 !== DD ? DD : 10497]) && void 0 !== JD ? JD : 1
+     }
+ 
+     function DJ(DD) {
+       return 9728 === DD.minFilter || 9729 === DD.minFilter
```

#### 21. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L809` → after: `L507-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L507-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L507-L550) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L809)

```diff
-       const yO = new Set(OO.filter((OO => {
+       var JD, FD, kD;
+       const sD = Float64Array.from(null !== (JD = DD.scale) && void 0 !== JD ? JD : [1, 1, 1]);
+       return DD.hasCamera && (sD[0] = -1), {
+         translation: Float64Array.from(null !== (FD = DD.translation) && void 0 !== FD ? FD : [0, 0, 0]),
+         rotation: Float64Array.from(null !== (kD = DD.rotation) && void 0 !== kD ? kD : [0, 0, 0, 1]),
+         scale: sD
+       }
+     }
+ 
+     function FJ(DD, JD) {
+       let {
+         translation: FD,
+         rotation: kD,
+         scale: sD
+       } = DD;
+       const UD = new Float32Array(16);
+ ... (28 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L811-L814` → after: `L552-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L552-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L552-L711) · [Before (L811-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L811-L814)

```diff
-           return "string" === typeof OO && (null === (yO = (0, LO.e)(OO)) || void 0 === yO ? void 0 : yO.scope) === zO.ib
-         }))),
-         EO = nO.g.filter((OO => yO.has(OO)));
-       return [...new Set([...EO, ...yO])].slice(0, QO)
+           return null !== (JD = this.own.get(DD)) && void 0 !== JD ? JD : []
+         }))
+       }
+       decodeGeometries() {
+         const DD = new Map;
+         return Promise.all(this.primitives.map((async JD => {
+           const {
+             primitive: FD
+           } = JD, kD = FD.draco;
+           let sD = kD ? DD.get(kD.bufferView.index) : Promise.resolve(HD(FD));
+           sD || (sD = YD(FD, this.decode).then((DD => gD(FD, DD))), DD.set(kD.bufferView.index, sD)), JD.geometry = await sD
+         })))
+       }
+       parentOf(DD) {
+         var JD;
+         return null !== (JD = this.parents.get(DD)) && void 0 !== JD ? JD : null
+ ... (144 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L826-L840` → after: `L714-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L714-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L714-L833) · [Before (L826-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L826-L840)

```diff
-       constructor(OO) {
-         this.sets = OO, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
-         const yO = OO.filter((OO => OO.games === LO.A));
-         if (1 !== yO.length) throw new Error(`Expected one global achievement set, got ${yO.length}`);
-         this.globalSet = yO[0];
-         for (const EO of OO) this.add(EO);
-         for (const EO of this.setsByGame.values()) EO.sort(((OO, yO) => OO.games.length - yO.games.length))
-       }
-       add(OO) {
-         if (this.setByScope.has(OO.scope) || (0, kO.d)(OO.scope)) throw new Error(`Achievement set scope ${OO.scope} is taken by another set or reads as a custom game's`);
-         if (this.setByScope.set(OO.scope, OO), OO.games !== LO.A)
-           for (const EO of OO.games) {
-             var yO;
-             const kO = null !== (yO = this.setsByGame.get(EO)) && void 0 !== yO ? yO : [];
-             kO.push(OO), this.setsByGame.set(EO, kO)
+       constructor(DD, JD) {
+         this.OF = DD, this.decode = JD, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
+       }
+       viewBytes(DD) {
+         let JD = this.viewData.get(DD.index);
+         return JD || (JD = this.bufferData.then((() => DD.bytes)), this.viewData.set(DD.index, JD)), JD
+       }
+       viewBuffer(DD) {
+         let JD = this.viewBuffers.get(DD.index);
+         return JD || (JD = this.viewBytes(DD).then((DD => new((0, UJ.e)().jj)(this.OF.vG(), DD, !1))), this.viewBuffers.set(DD.index, JD)), JD
+       }
+       vertexBuffer(DD, JD) {
+         const {
+           kind: FD,
+           data: kD
+         } = JD, sD = `${DD.index}:${FD}`;
+ ... (104 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L843` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L850) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L843)

```diff
-       getAchievementSet(OO) {
+       dispose() {
```

#### 25. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L845` → after: `L852-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L852-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L852-L861) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L845)

```diff
-         return null !== (yO = this.setByScope.get(OO)) && void 0 !== yO ? yO : null
+         for (const JD of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
+           for (const DD of JD.slice()) DD.dispose();
+           JD.length = 0
+         }
+         null === (DD = this.release) || void 0 === DD || DD.call(this), this.release = null
+       }
+     }
+     class qJ {
+       constructor(DD, JD, FD, kD, sD, UD, xD) {
+         this.asset = DD, this.OF = JD, this.tree = FD, this.geometryData = sD, this.materials = UD, this.lite = xD, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = kD ? FD : null
```

#### 26. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L847` → after: `L863-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L863-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L863-L877) · [Before (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L847)

```diff
-       getAchievementSetsForGame(OO) {
+       create(DD) {
+         if (this.lite) return DD();
+         const JD = this.OF;
+         JD._blockEntityCollection = !!this.container;
+         try {
+           const JD = DD();
+           return this.container && (JD._parentContainer = this.container), JD
+         } finally {
+           JD._blockEntityCollection = !1
+         }
+       }
+       node(DD, JD) {
+         return this.create((() => this.lite ? JD ? (0, yJ.b)(this.lite, DD) : (0, yJ.i)(this.lite, DD) : JD ? new((0, UJ.e)().Mesh)(DD, this.OF) : new((0, UJ.e)().TransformNode)(DD, this.OF)))
+       }
+       async load() {
```

#### 27. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L849` → after: `L879-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L879-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L879-L915) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L849)

```diff
-         return null !== (yO = this.setsByGame.get(OO)) && void 0 !== yO ? yO : []
+         this.asset.model.json.nodes && this.createRoot();
+         const JD = this.lite ? null : this.OF,
+           FD = null !== (DD = null === JD || void 0 === JD ? void 0 : JD.blockMaterialDirtyMechanism) && void 0 !== DD && DD;
+         let kD;
+         JD && (JD.blockMaterialDirtyMechanism = !0);
+         try {
+           kD = this.loadScene()
+         } finally {
+           null === JD || void 0 === JD || JD._forceBlockMaterialDirtyMechanism(FD)
+         }
+         await kD;
+         const {
+           root: sD,
+           tree: UD
+         } = this;
+         sD && (sD.pI(!0), UD.meshes.push(sD), UD.rootNodes.push(sD));
+ ... (21 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L851-L853` → after: `L917-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L917-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L917-L947) · [Before (L851-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L851-L853)

```diff
-       getModeKey(OO) {
-         var yO, EO;
-         return null !== (yO = null === (EO = this.getAchievementSetsForGame(OO)[0]) || void 0 === EO ? void 0 : EO.scope) && void 0 !== yO ? yO : OO
+       loadNode(DD, JD) {
+         const FD = `/nodes/${DD.index}`,
+           kD = [],
+           sD = sD => {
+             if (LJ(sD, FD), fJ(DD, sD), DD.hasCamera && !this.OF.useRightHandedSystem) {
+               const {
+                 ij: DD
+               } = sD;
+               DD.set(-1, DD.y, DD.z)
+             }
+             for (const JD of DD.children) kD.push(this.loadNode(this.asset.model.nodes[JD], (DD => {
+               DD.parent = sD
+             })));
+             (FD => {
+               SJ(FD, DD.extras), JD(FD)
+             })(sD)
+ ... (15 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L855-L858` → after: `L949-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L949-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L949-L967) · [Before (L855-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L855-L858)

```diff
-       getDefinition(OO) {
-         const yO = (0, kO.e)(OO),
-           EO = yO && this.getAchievementSet(yO.scope);
-         return EO && Object.hasOwn(EO.achievements, yO.name) ? EO.achievements[yO.name] : null
+       loadMesh(DD, JD, FD, kD) {
+         const sD = [],
+           UD = lD(JD);
+         if (1 === FD.primitives.length) {
+           const kD = FD.primitives[0];
+           sD.push(this.loadPrimitive(`${DD}/primitives/${kD.index}`, UD, kD, (DD => {
+             this.nodeObjects.set(JD.index, DD), this.nodePrimitives.set(JD.index, [DD])
+           })))
+         } else {
+           const kD = this.node(UD, !1);
+           this.nodeObjects.set(JD.index, kD);
+           const xD = [];
+           this.nodePrimitives.set(JD.index, xD);
+           for (const JD of FD.primitives) sD.push(this.loadPrimitive(`${DD}/primitives/${JD.index}`, `${UD}_primitive${JD.index}`, JD, (DD => {
+             DD.parent = kD, xD.push(DD)
+           })))
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L860-L863` → after: `L969-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L969-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L969-L985) · [Before (L860-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L860-L863)

```diff
-       getReward(OO) {
-         const yO = (0, kO.e)(OO),
-           EO = yO && this.getAchievementSet(yO.scope);
-         return EO ? (0, LO.X)(EO, yO.name) : null
+       loadPrimitive(DD, JD, FD, kD) {
+         const sD = [],
+           UD = this.node(JD, !0);
+         if (UD.sideOrientation = this.OF.useRightHandedSystem ? hJ.b.CounterClockWiseSideOrientation : hJ.b.ClockWiseSideOrientation, sD.push(this.geometryData.load(DD, FD, UD).then((DD => {
+             if ((0, xJ.f)(UD)) {
+               var JD, FD;
+               const kD = DD;
+               UD.replaceModel(kD, Int32Array.of(0, null !== (JD = null === (FD = kD.indexData) || void 0 === FD ? void 0 : FD.length) && void 0 !== JD ? JD : kD.vertexCount, 0, kD.vertexCount))
+             } else this.create((() => (DD.applyToMesh(UD), DD)))
+           }))), this.materials) {
+           const DD = 0 === FD.mode ? hJ.b.PointListDrawMode : hJ.b.TriangleFillMode,
+             JD = null === FD.material ? null : this.asset.model.materials[FD.material];
+           sD.push(this.loadMaterial(JD, DD, (DD => {
+             UD.material = DD
+           })))
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L865` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L987) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L865)

```diff
-       isClaimableIn(OO, yO) {
+       loadMaterial(DD, JD, FD) {
```

#### 32. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L867-L869` → after: `L989-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L989-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L989-L991) · [Before (L867-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L867-L869)

```diff
-         if (null === this.getReward(OO)) return !0;
-         const LO = null === (EO = (0, kO.e)(OO)) || void 0 === EO ? void 0 : EO.scope;
-         return void 0 !== LO && yO.includes(LO)
+         const sD = `${null!==(kD=null===DD||void 0===DD?void 0:DD.index)&&void 0!==kD?kD:"default"}:${JD}`;
+         let UD = this.materialData.get(sD);
+         return UD || (UD = this.createMaterial(DD, JD), this.materialData.set(sD, UD)), FD(UD.material), UD.promise
```

#### 33. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L871-L872` → after: `L993-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L993-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L993-L1026) · [Before (L871-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L871-L872)

```diff
-       getKnownKeys(OO) {
-         return OO.filter((OO => null !== this.getDefinition(OO)))
+       createMaterial(DD, JD) {
+         const FD = DD ? DD.name || `material${DD.index}` : "__GLTFLoader._default",
+           {
+             style: kD,
+             unlit: sD
+           } = this.materials;
+         let UD;
+         const xD = this.create((() => {
+           const xD = (0, BJ.g)({
+             name: FD,
+             OF: this.OF,
+             sets: {
+               ...(0, dJ.b)(this.asset, DD, kD, sD),
+               fillMode: JD
+             },
+             unrendered: !0
+ ... (18 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L875-L880` → after: `L1029-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1029-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/303.js#L1029-L1087) · [Before (L875-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/303.js#L875-L880)

```diff
-     const dO = new nO(zO.e.map((OO => {
-       let {
-         set: yO
-       } = OO;
-       return yO
-     })).sort(((OO, yO) => Number(yO.games === LO.A) - Number(OO.games === LO.A) || (OO.scope < yO.scope ? -1 : OO.scope > yO.scope ? 1 : 0))))
+ 
+     function IJ() {
+       tJ.e.dracoDecodes = nD.decodes, tJ.e.dracoWorkersStarted = nD.workersStarted, tJ.e.dracoMostWorkers = nD.mostWorkers
+     }
+     async function cJ(DD, JD, FD, sD, UD) {
+       try {
+         return await async function(DD, JD, FD, sD, UD, xD) {
+           var dD;
+           let uD;
+           const pD = null === (dD = (0, GJ.e)()) || void 0 === dD ? void 0 : dD.Kj,
+             zD = null !== pD && void 0 !== pD && pD.oV && JD === pD.pW() ? pD : null,
+             jD = UD && !zD;
+           return await sJ(DD, JD, FD, sD, kD.b, (DD => (uD = new nJ(JD, jD), new qJ(DD, JD, uD, jD, new zJ(JD, sD), xD, zD).load())), !UD), uD
+         }(DD, JD, FD, VD, sD, UD)
+       } finally {
+         IJ()
+ ... (43 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L183` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/304.js#L4) · [Before (L4-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/304.js#L4-L183)

```diff
-   41004: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => QO,
-       f: () => dO,
-       j: () => HO,
-       m: () => BO,
-       q: () => RO
-     });
-     var kO = EO(696),
-       LO = EO(2175),
-       zO = EO(7271);
-     class nO {
-       constructor(OO, yO) {
-         this.width = OO, this.capacity = yO, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(OO * yO)
-       }
-       push(OO) {
- ... (164 more removed lines; see GitHub link above)
+   66172: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L185-L189` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/304.js#L6) · [Before (L185-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/304.js#L185-L189)

```diff
-       LOOK_DEBUG_HEADER: () => QO,
-       endLookDebugTake: () => DO,
-       noteLookDroppedCopy: () => UO,
-       saveLookCapture: () => RO,
-       startLookDebug: () => bO
+       default: () => UD
```

#### 3. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L191-L207` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/304.js#L8-L9) · [Before (L191-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/304.js#L191-L207)

```diff
-     var kO = EO(7271),
-       LO = EO(1527),
-       zO = EO(2382);
-     const nO = new Map(Object.entries(kO.j).map((OO => {
-       let [yO, EO] = OO;
-       return [EO, yO]
-     })));
- 
-     function dO(OO) {
-       return (0, zO.w)(OO).toFixed(1)
-     }
- 
-     function BO(OO, yO) {
-       return `camera set by ${nO.get(OO[yO+1])}: heading ${`${dO(OO[yO+2])} -> ${dO(OO[yO+4])}`} deg, pitch ${`${dO(OO[yO+3])} -> ${dO(OO[yO+5])}`} deg, at ${OO[yO].toFixed(1)} ms`
-     }
-     var HO = EO(41004);
- ... (1 more removed lines; see GitHub link above)
+     var kD = FD(41146),
+       sD = FD.n(kD);
```

#### 4. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L209-L231` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/304.js#L11-L12) · [Before (L209-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/304.js#L209-L231)

```diff
-     function hO(OO) {
-       return Number.isFinite(OO) ? String(Math.round(10 * OO) / 10) : String(OO)
-     }
- 
-     function VO(OO) {
-       return Number.isFinite(OO) ? OO.toFixed(1) : String(OO)
-     }
-     class tO {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.AyO = 0, this.pastLimit = 0, this.lockSkips = 0, this.AV = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned … [truncated]
-       }
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.AyO > 0 || this.dropped > 0 || this.cameraSets > 0
-       }
-       unlooked() {
-         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
- ... (7 more removed lines; see GitHub link above)
+     function UD() {
+       return sD()('/*! For license information please see f5x29.procGen.worker.99801c2e.worker.js.LICENSE.txt */\n(()=>{var DD={37:DD=>{const JD="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,FD=()=>JD.now(),kD=DD=>DD===1/0||(DD=> … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L233-L264` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/304.js#L14-L19) · [Before (L233-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/304.js#L233-L264)

```diff
-     class gO {
-       constructor() {
-         var OO = this;
-         this.topicOn = (0, LO.n)("look"), this.remote = (0, LO.p)(), this.tally = new tO, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(yO) {
-           let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           if (HO.q.step(yO, EO), !OO.topicOn) return;
-           const kO = yO[EO],
-             LO = yO[EO + 1],
-             zO = yO[EO + 2],
-             nO = yO[EO + 3],
-             dO = yO[EO + 4],
-             BO = yO[EO + 5],
-             QO = yO[EO + 6],
-             tO = yO[EO + 7],
-             gO = yO[EO + 8],
-             wO = yO[EO + 9],
- ... (16 more removed lines; see GitHub link above)
+   },
+   41146: DD => {
+     DD.exports = function(DD, JD, FD, kD) {
+       var sD = self || window;
+       try {
+         try {
```

#### 6. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L266-L294` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/304.js#L21-L24) · [Before (L266-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/304.js#L266-L294)

```diff
-           const EO = null !== document.pointerLockElement;
-           if (HO.q.mouseMove(OO, EO), !this.topicOn) return;
-           const kO = this.tally,
-             {
-               movementX: LO,
-               movementY: zO
-             } = OO;
-           kO.events++, kO.pointers.set(this.pointerType, (null !== (yO = kO.pointers.get(this.pointerType)) && void 0 !== yO ? yO : 0) + 1);
-           const nO = Math.max(Math.abs(LO), Math.abs(zO));
-           kO.eventMax = Math.max(kO.eventMax, nO), nO > 0 && ("touch" !== this.pointerType || this.pointerMoved) && kO.pointerMoves++, nO >= 200 && (kO.bigEvents++, this.eventOutlier(`big mousemove (${LO}, ${zO}) at ${VO(OO.timeStamp)} ms, lock ${EO?"held":"free"}`))
-         }, this.onLockChange = () => {
-           const OO = document.pointerLockElement;
-           OO ? HO.q.lockGained() : HO.q.change(HO.b.lockLost), this.topicOn && (0, LO.j)("look", `pointer lock ${OO?`gained (${OO.tagName.toLowerCase()})`:"lost"} at ${VO(performance.now())} ms`)
-         }, this.onLockError = () => {
-           HO.q.change(HO.b.lockError), this.topicOn && (0, LO.j)("look", `pointer lock request failed at ${VO(performance.now())} ms`)
-         }, this.onVisibility = () => {
- ... (13 more removed lines; see GitHub link above)
+           try {
+             UD = new sD.Blob([DD])
+           } catch (pD) {
+             (UD = new(sD.BlobBuilder || sD.WebKitBlobBuilder || sD.MozBlobBuilder || sD.MSBlobBuilder)).append(DD), UD = UD.getBlob()
```

#### 7. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L296-L319` → after: `L26-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/304.js#L26-L31) · [Before (L296-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/304.js#L296-L319)

```diff
-           const yO = OO.looked > 0 ? OO.dtSum / OO.looked : NaN,
-             EO = [`${OO.frames} frames (${OO.looked} looked, ${OO.idle} idle${"wasm"===HO.q.client?`, ${OO.AV} carried`:""})`, `dt avg ${VO(yO)} min ${VO(OO.dtMin)} max ${VO(OO.dtMax)}, ${OO.longFrames} long`, `${OO.events} mousemoves (max ${hO(OO.eventMax)} px, ${OO.bigEvents} b … [truncated]
-           OO.dropped > 0 && EO.push(`${OO.dropped} doubled spike copies dropped`), OO.cameraSets > 0 && EO.push(`${OO.cameraSets} camera sets`), OO.cameraSetsLost > 0 && EO.push(`${OO.cameraSetsLost} camera set records lost`), OO.lost > 0 && EO.push(`${OO.lost} records lost`), OO … [truncated]
-           const kO = [];
-           OO.events > 0 && kO.push(`moves by pointer: ${Array.from(OO.pointers,(OO=>{let[yO,EO]=OO;return`${yO} ${EO}`})).join(", ")}`), "wasm" === HO.q.client && kO.push(`menu ${OO.menuFrames}, frozen ${OO.frozenFrames}, lockless ${OO.locklessFrames} frames`, `moves dropped: unp … [truncated]
-         }
-       }
-       start(OO, yO) {
-         if (HO.q.start(OO, null !== document.pointerLockElement), this.takes = yO, this.topicOn) {
-           const {
-             screen: yO
-           } = window;
-           (0, LO.j)("look", `start: ${OO} client, dpr ${window.devicePixelRatio}, screen ${yO.width}x${yO.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
-         }
-         if (!this.started) {
-           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
- ... (8 more removed lines; see GitHub link above)
+           var xD = sD.URL || sD.webkitURL,
+             dD = xD.createObjectURL(UD),
+             uD = new sD[JD](dD, FD);
+           return xD.revokeObjectURL(dD), uD
+         } catch (pD) {
+           return new sD[JD]("data:application/javascript,".concat(encodeURIComponent(DD)), FD)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/305.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/305.js#L4)

```diff
-   41013: (OO, yO, EO) => {
+   41240: (DD, JD, FD) => {
+     function kD(DD, JD, FD) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(DD, JD).getContext("2d", FD);
+       const kD = document.createElement("canvas");
+       return kD.width = DD, kD.height = JD, kD.getContext("2d", FD)
+     }
+ 
+     function sD(DD, JD) {
+       return DD.getContext("2d", JD)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L6` → after: `L15-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/305.js#L15-L21) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/305.js#L6)

```diff
-       showInterestPopup: () => BO
+       c: () => sD,
+       f: () => kD
+     })
+   },
+   41519: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => dD
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L8-L13` → after: `L23-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L23-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/305.js#L23-L872) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/305.js#L8-L13)

```diff
-     EO(6605);
-     var kO = EO(58),
-       LO = EO(1631),
-       zO = EO(6609),
-       nO = EO(6235),
-       dO = EO(1265);
+     const kD = 1 << 20,
+       sD = 1 << 21,
+       UD = 1024,
+       xD = 2048;
+ 
+     function dD(DD, JD, FD) {
+       const dD = DD + kD,
+         uD = JD + UD,
+         pD = FD + kD;
+       return dD < 0 || dD >= sD || pD < 0 || pD >= sD || uD < 0 || uD >= xD ? -1 : (dD * sD + pD) * xD + uD
+     }
+   },
+   41510: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => kD,
+       f: () => xD,
+ ... (834 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L16-L17` → after: `L875-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L875-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/305.js#L875-L952) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/305.js#L16-L17)

```diff
-       const OO = {
-         saved: !1
+       const DD = sD;
+       if (null === DD) return (0, kD.b)();
+       const JD = (0, kD.b)(!DD.scanned);
+       return DD.scanned = !0, JD
+     }
+   },
+   41630: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => kD
+     });
+     const kD = {
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
+     }
+   },
+ ... (62 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L19-L33` → after: `L954-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L954-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/305.js#L954-L958) · [Before (L19-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/305.js#L19-L33)

```diff
-       return LO.NotificationProvider.showCustomPopup({
-         body: yO => (0, dO.jsx)(HO, {
-           onSave: EO => {
-             OO.saved = !0, (0, nO.s)(EO), yO()
-           },
-           onSkip: yO
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           OO.saved || (0, nO.t)("popup")
-         }
-       })
-     }
+       return {
+         arrayBufferDetached: (0, kD.T)(null === (JD = (0, kD.M)(FD, "detached")) || void 0 === JD ? void 0 : JD.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
+     }
+     const uD = 500;
```

#### 6. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L36-L46` → after: `L961-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L961-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/305.js#L961-L971) · [Before (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/305.js#L36-L46)

```diff
-       let {
-         onSave: yO,
-         onSkip: EO
-       } = OO;
-       return (0, kO.useEffect)((() => {
-         (0, nO.p)()
-       }), []), (0, dO.jsx)(zO.e, {
-         onSave: yO,
-         onSkip: EO,
-         padDefaultFocus: !0
-       })
+       let JD = "[object Object]";
+       try {
+         JD = String(DD)
+       } catch {}
+       if ("[object Object]" !== JD) return JD;
+       try {
+         var FD, kD;
+         return null !== (FD = null === (kD = JSON.stringify(DD)) || void 0 === kD ? void 0 : kD.slice(0, uD)) && void 0 !== FD ? FD : JD
+       } catch {
+         return JD
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/306.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/306.js#L4)

```diff
-   41065: (OO, yO, EO) => {
+   41180: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/306.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/306.js#L6)

```diff
-       PartyStripFigures: () => KO
+       ITEM_FILES_WITHOUT_SPRITE: () => dD,
+       ITEM_SPRITES: () => UD,
+       ITEM_SPRITES_WITHOUT_FILE: () => xD,
+       ITEM_SPRITE_RUNS: () => sD,
+       MAX_SPRITE_ITEM_ID: () => kD
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L8-L277` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/306.js#L12-L16) · [Before (L8-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/306.js#L8-L277)

```diff
-     var kO = EO(58),
-       LO = EO(6697),
-       zO = EO(38226),
-       nO = EO(41068),
-       dO = EO(41097),
-       BO = EO(6679),
-       HO = EO(40471),
-       QO = EO(40483),
-       hO = EO(6693);
- 
-     function VO(OO) {
-       return (0, HO.b)(OO)
-     }
-     class tO {
-       constructor(OO, yO, EO) {
-         this.container = OO, this.onDone = EO, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.xh = () => {
- ... (254 more removed lines; see GitHub link above)
+     const kD = 10404,
+       sD = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       UD = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       xD = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       dD = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/307.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/307.js#L4)

```diff
-   54414: (OO, yO, EO) => {
+   41224: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/307.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/307.js#L6)

```diff
-       PostMatchWinners: () => tO
+       rasterNametag: () => xD
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L19` → after: `L8-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L8-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/307.js#L8-L58) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/307.js#L8-L19)

```diff
-     var kO = EO(58),
-       LO = EO(1230),
-       zO = EO.n(LO),
-       nO = EO(38226),
-       dO = EO(41068),
-       BO = EO(41097),
-       HO = EO(2498),
-       QO = EO(41379),
-       hO = EO(41385),
-       VO = EO(1265);
-     const tO = (0, kO.memo)((function(OO) {
-       var yO, EO;
+     var kD = FD(41229),
+       sD = FD(41231),
+       UD = FD(41337);
+     async function xD(DD) {
+       var JD;
+       await UD.k.load();
+       const FD = {
+           name: DD.name,
+           info: null,
+           colour: null !== (JD = DD.nameColour) && void 0 !== JD ? JD : "default",
+           ranks: DD.ranks,
+           effects: [],
+           health: null,
+           Dp: null,
+           hideNameSeed: null,
+           player: !DD.isYou && void 0 === DD.relation
+ ... (35 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L21` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/307.js#L60-L62) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/307.js#L21)

```diff
-         view: LO
+         canvas: FD,
+         x: kD,
+         width: sD
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L23-L67` → after: `L64-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L64-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/307.js#L64-L205) · [Before (L23-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/307.js#L23-L67)

```diff
-       const tO = (0, HO.k)("players"),
-         gO = (0, kO.useRef)(null),
-         wO = LO.winners.slice(0, (0, QO.o)(LO)),
-         bO = LO.winners.length - wO.length,
-         DO = (0, kO.useMemo)((() => wO.map((OO => ({
-           cosmetics: (0, QO.b)(OO, tO.byId),
-           size: 1.15,
-           JG: null,
-           animation: dO.h
-         })))), [LO.Dh]),
-         UO = (0, kO.useMemo)((() => ({
-           figures: DO,
-           shown: DO.map((() => !0))
-         })), [DO]);
-       return (0, BO.b)(gO, nO.f, UO), (0, VO.jsxs)("div", {
-         className: "PostMatchWinners",
- ... (29 more removed lines; see GitHub link above)
+       if (0 === sD || 0 === FD.height) return null;
+       if (eD ??= document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         }), null === eD) return null;
+       const UD = eD.canvas;
+       UD.height = Math.min(FD.height, JD), UD.width = Math.max(1, Math.round(sD * UD.height / FD.height));
+       const xD = eD;
+       return xD.imageSmoothingQuality = "high", xD.drawImage(FD, kD, 0, sD, FD.height, 0, 0, UD.width, UD.height), {
+         cols: UD.width,
+         rows: UD.height,
+         pixels: xD.getImageData(0, 0, UD.width, UD.height).data
+       }
+     }
+     var hD = FD(757),
+       rD = FD(4429);
+     const GD = 30,
+ ... (126 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L69` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/307.js#L207) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/307.js#L69)

```diff
-   41097: (OO, yO, EO) => {
+   41205: (DD, JD, FD) => {
```

#### 7. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L100-L112` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/307.js#L212-L213) · [Before (L100-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/307.js#L100-L112)

```diff
-     var kO = EO(41084),
-       LO = EO(41077);
- 
-     function zO(OO, yO) {
-       let [EO, kO, LO] = OO;
-       return [0, .5, 1].map((OO => ({
-         timeFraction: OO,
-         rotation: {
-           Wz: "catmull-rom-spline",
-           point: [EO, kO, LO + (.5 === OO ? yO : 0)]
-         }
-       })))
-     }
+     const kD = 4e5,
+       sD = 2;
```

#### 8. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L115-L166` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/307.js#L216-L218) · [Before (L115-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/307.js#L115-L166)

```diff
-       return {
-         Xz: 3200,
-         loop: !0,
-         Cz: {
-           Root: {
-             timeline: [0, .5, 1].map((OO => ({
-               timeFraction: OO,
-               position: {
-                 Wz: "catmull-rom-spline",
-                 point: [0, .5 === OO ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((OO => ({
-               timeFraction: OO,
- ... (36 more removed lines; see GitHub link above)
+       let [UD, xD] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [DD, JD], dD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kD, uD = Math.min(Number.isFinite(FD) && FD > 0 ? FD : 1, sD);
+       const pD = Math.max(0, UD, DD) * Math.max(0, xD, JD) * uD * uD;
+       return pD > dD && (uD *= Math.sqrt(dD / pD)), [Math.max(1, Math.floor(Math.max(0, DD) * uD)), Math.max(1, Math.floor(Math.max(0, JD) * uD))]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L4)

```diff
-   41091: (OO, yO, EO) => {
+   44098: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L6-L8)

```diff
-       d: () => dO,
-       g: () => nO,
-       h: () => LO
+       c: () => xD,
+       e: () => UD
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10-L32` → after: `L9-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L9-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L9-L40) · [Before (L10-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L10-L32)

```diff
-     const kO = 1024,
-       LO = 16,
-       zO = 36e4;
-     class nO {
-       constructor(OO) {
-         this.boneCount = OO, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * OO), this.position = new Float64Array(3 * OO), this.scale = new Float64Array(3 * OO).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let OO = 0; OO < this.boneCount; OO++)
-           if (0 !== this.touched[OO])
-             for (let yO = 3 * OO; yO < 3 * OO + 3; yO++) {
-               const OO = this.rotation[yO],
-                 EO = this.position[yO],
-                 nO = this.scale[yO];
-               OO >= -36e4 && OO <= zO || (this.rotation[yO] = BO(OO, zO)), EO >= -1024 && EO <= kO || (this.position[yO] = BO(EO, kO)), nO >= -LO && nO <= LO || (this.scale[yO] = BO(nO, LO, 1))
-             }
- ... (7 more removed lines; see GitHub link above)
+     var kD = FD(3047),
+       sD = FD(734);
+ 
+     function UD(DD, JD) {
+       return null !== DD.gameSource && (0, kD.o)(JD, DD.gameSource)
+     }
+ 
+     function xD(DD, JD) {
+       if (null === DD.gameSource || "" === DD.gameSource || null === JD) return !0;
+       const FD = (0, sD.n)(JD) ? (0, sD.y)(JD) : null;
+       return null !== FD && UD(DD, FD)
+     }
+   },
+   44063: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => dD
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L35-L55` → after: `L43-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L43-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L43-L52) · [Before (L35-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L35-L55)

```diff
-     class dO {
-       constructor(OO) {
-         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * OO), this.position = new Float64Arra … [truncated]
-       }
-       touch(OO, yO, EO) {
-         0 === this.touched[OO] && (this.touched[OO] = 1, this.touchedBones[this.touchedCount++] = OO), this.boneWeight[OO] += yO, EO && (this.overrides[OO] = 1)
-       }
-       applyTo(OO, yO, EO) {
-         let kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         for (let LO = 0; LO < this.touchedCount; LO++) {
-           const zO = this.touchedBones[LO],
-             nO = this.boneWeight[zO];
-           if (EO || 1 === this.overrides[zO]) {
-             const EO = yO * Math.min(1, nO);
-             for (let yO = 3 * zO; yO < 3 * zO + 3; yO++) OO.rotation[yO] += (this.rotation[yO] / nO - OO.rotation[yO]) * EO, OO.position[yO] += (this.position[yO] / nO - OO.position[yO]) * EO, OO.scale[yO] += (1 + this.scaleDelta[yO] / nO - OO.scale[yO]) * EO
-           } else {
- ... (5 more removed lines; see GitHub link above)
+     const dD = new class {
+       constructor() {
+         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD,
+           JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sD.n;
+         this.decode = DD, this.register = JD, this.decoded = new Map
+       }
+       warm() {
+         for (let DD = 0; DD < kD.b.length; DD++) this.part(DD).catch((JD => {
+           console.warn(`The grayscale armour ${kD.b[DD]} image didn't decode ahead of use`, JD)
+         }))
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L57-L61` → after: `L54-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L54-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L54-L80) · [Before (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L57-L61)

```diff
-       clear() {
-         for (let OO = 0; OO < this.touchedCount; OO++) {
-           const yO = this.touchedBones[OO];
-           this.touched[yO] = 0, this.overrides[yO] = 0, this.boneWeight[yO] = 0;
-           for (let OO = 3 * yO; OO < 3 * yO + 3; OO++) this.rotation[OO] = 0, this.position[OO] = 0, this.scaleDelta[OO] = 0
+       async load(DD, JD) {
+         const {
+           width: FD,
+           height: UD,
+           pixels: xD
+         } = await this.part(DD), dD = new ImageData(function(DD, JD) {
+           const FD = new Uint8ClampedArray(DD.length);
+           for (let kD = 0; kD < DD.length; kD += 4) FD[kD] = Math.round(DD[kD] * JD[0] / 255), FD[kD + 1] = Math.round(DD[kD + 1] * JD[1] / 255), FD[kD + 2] = Math.round(DD[kD + 2] * JD[2] / 255), FD[kD + 3] = DD[kD + 3];
+           return FD
+         }(xD, function(DD) {
+           return [DD >>> 16 & 255, DD >>> 8 & 255, 255 & DD]
+         }(JD)), FD, UD);
+         let uD;
+         try {
+           uD = await createImageBitmap(dD, {
+             premultiplyAlpha: "none",
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L65-L69` → after: `L83-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L83-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L83-L92) · [Before (L65-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L65-L69)

```diff
-     }
- 
-     function BO(OO, yO) {
-       let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(OO) ? EO : Math.min(yO, Math.max(-yO, OO))
+       part(DD) {
+         const JD = this.decoded.get(DD);
+         if (void 0 !== JD) return JD;
+         const FD = this.decode(DD).catch((JD => {
+           throw this.decoded.delete(DD), JD instanceof sD.b ? JD : new sD.b("decode", `grayscale armour ${kD.b[DD]}`, {
+             cause: JD
+           })
+         }));
+         return this.decoded.set(DD, FD), FD
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L72` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L95) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L72)

```diff
-   41084: (OO, yO, EO) => {
+   44003: (DD, JD, FD) => {
```

#### 8. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L74-L75` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L97) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L74-L75)

```diff
-       b: () => BO,
-       c: () => dO
+       e: () => xD
```

#### 9. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L77-L80` → after: `L99-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L99-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L99-L160) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L77-L80)

```diff
-     var kO = EO(41094),
-       LO = EO(404),
-       zO = EO(2382),
-       nO = EO(41091);
+     var kD = FD(992),
+       sD = FD(987),
+       UD = FD(5748);
+     const xD = new class {
+       constructor(DD) {
+         this.deps = DD, this.enabled = void 0, this.restoredCount = 0
+       }
+       beforeFrame(DD, JD) {
+         this.enabled ??= this.deps.on();
+         const FD = this.enabled && this.restoredCount < 3 && this.deps.hidden(JD),
+           {
+             p_: kD
+           } = DD;
+         null === kD || void 0 === kD || kD(FD)
+       }
+       lost(DD) {
+ ... (46 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L83-L89` → after: `L163-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L163-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L163-L178) · [Before (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L83-L89)

```diff
-       if ("Xz" in OO) return ZO.createAnimationScript(OO);
-       return new QO(OO).createAnimationScript()
-     }
- 
-     function BO(OO, yO, EO, LO) {
-       const zO = OO.Xz <= 0 ? 1 : yO + EO * Math.max(0, LO) / OO.Xz;
-       return OO.az === kO.m.LoopOnLastFrame ? zO % 1 : OO.az === kO.m.NoLoop && zO >= 1 ? null : Math.min(1, zO)
+       const JD = (0, kD.o)();
+       JD.catch((() => {}));
+       let sD = null;
+       return {
+         glbUrl: DD,
+         lifeformAtlasUrl: async DD => (await JD).lifeformAtlasUrl(DD),
+         armourAtlasUrl: async () => (await FD.e(10).then((() => FD(39111)))).armourAtlasUrl,
+         capeUrl: async DD => (await JD).capeUrl(DD),
+         attachmentImageUrl: async DD => (await JD).attachmentImageUrl(DD),
+         blockImageUrl: async DD => (await JD).blockImageUrl(DD),
+         groupAtlasUrl: async DD => (await JD).groupAtlasUrl(DD),
+         particleTextureUrl: async DD => (await JD).particleTextureUrl(DD),
+         particleItemUrl: async DD => (sD ??= FD.e(52).then((() => FD(56555))).catch((DD => {
+           throw sD = null, DD
+         })), (await sD).particleItemUrl(DD))
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L92-L102` → after: `L181-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L181-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L181-L189) · [Before (L92-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L92-L102)

```diff
-       createAnimationScript(OO) {
-         const {
-           Xz: yO,
-           loop: EO,
-           Cz: kO
-         } = OO;
-         return {
-           Xz: Math.round(yO),
-           az: this.createLoopMode(null !== EO && void 0 !== EO && EO),
-           Cz: this.createNodeSkeletonAnimationScript(null !== kO && void 0 !== kO ? kO : null)
-         }
+       constructor(DD, JD) {
+         var FD, dD, uD, pD, zD;
+         let jD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.sources = DD, this.onFailure = JD, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
+         const tD = null !== (FD = jD.pace) && void 0 !== FD ? FD : sD.f,
+           eD = null !== (dD = jD.load) && void 0 !== dD ? dD : (DD, JD, FD) => (0, xD.j)(this, DD, jD.fetchImage, JD, FD);
+         this.load = (DD, JD, FD) => tD((() => eD(DD, JD, FD))), this.release = null !== (uD = jD.release) && void 0 !== uD ? uD : DD => {
+           (0, xD.r)(this, DD)
+         }, this.fetchFile = null !== (pD = jD.fetchFile) && void 0 !== pD ? pD : DD => (0, kD.i)(DD), this.greyscaleArmour = null !== (zD = jD.greyscaleArmour) && void 0 !== zD ? zD : UD.e
```

#### 12. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L104-L122` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L191-L192) · [Before (L104-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L104-L122)

```diff
-       createLoopMode(OO) {
-         switch (OO) {
-           case !1:
-             return kO.m.NoLoop;
-           case !0:
-             return kO.m.LoopOnLastFrame;
-           case "hold-on-last-frame":
-             return kO.m.HoldOnLastFrame
-         }
-         throw new Error(`Invalid loop mode schema: ${OO}`)
-       }
-       createNodeSkeletonAnimationScript(OO) {
-         if (null === OO) return null;
-         const yO = {};
-         for (const EO in OO) {
-           const kO = OO[EO];
- ... (3 more removed lines; see GitHub link above)
+       get waiting() {
+         return this.ready.length
```

#### 13. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L124-L132` → after: `L194-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L194-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L194-L198) · [Before (L124-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L124-L132)

```diff
-       createNodeAnimationScript(OO) {
-         const {
-           timeline: yO
-         } = OO, EO = yO.filter((OO => Number.isFinite(OO.timeFraction)));
-         return EO.sort(((OO, yO) => OO.timeFraction - yO.timeFraction)), {
-           rotation: this.createTimelineFromKeyframes(EO, "rotation", tO),
-           position: this.createTimelineFromKeyframes(EO, "position", wO),
-           scale: this.createTimelineFromKeyframes(EO, "scale", wO, DO)
-         }
+       get inFlight() {
+         return this.loading.size
+       }
+       glbWritten(DD, JD) {
+         this.glbWrittenImages.set(DD, ID(JD))
```

#### 14. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L134-L135` → after: `L200-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L200-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L200-L206) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L134-L135)

```diff
-       createTimelineFromKeyframes(OO, yO, EO) {
-         let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OO => OO;
+       glbTaken(DD, JD) {
+         const FD = this.glbWrittenImages.get(DD);
+         this.glbWrittenImages.delete(DD), JD && this.setGlbImages(DD, void 0 !== FD && FD.length > 0 ? FD : void 0)
+       }
+       setGlbImages(DD, JD) {
+         var FD;
+         this.glbTakenCount.set(DD, (null !== (FD = this.glbTakenCount.get(DD)) && void 0 !== FD ? FD : 0) + 1), void 0 === JD ? this.glbImages.delete(DD) : this.glbImages.set(DD, JD);
```

#### 15. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L137-L141` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L208-L209) · [Before (L137-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L137-L141)

```diff
-         for (const HO of OO) {
-           const OO = HO[yO];
-           if (OO) {
-             const yO = this.createAnimationFrameWithoutPrecomputes(HO.timeFraction, OO, kO);
-             hO(yO) && LO.push(yO)
+         for (const {
+             key: sD
```

#### 16. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L144-L156` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L219) · [Before (L144-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L144-L156)

```diff
-         const zO = [];
-         for (let HO = 0; HO < LO.length; HO++) {
-           var nO, dO, BO;
-           const OO = LO[HO],
-             yO = null !== (nO = LO[HO - 1]) && void 0 !== nO ? nO : OO,
-             kO = null !== (dO = LO[HO + 1]) && void 0 !== dO ? dO : OO,
-             QO = null !== (BO = LO[HO + 2]) && void 0 !== BO ? BO : kO;
-           zO.push({
-             ...OO,
-             ...EO(yO.post, yO.timeFraction, OO.post, OO.timeFraction, kO.pre, kO.timeFraction, QO.pre, QO.timeFraction)
-           })
-         }
-         return zO
+         this.loadAgain(kD)
```

#### 17. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L158-L170` → after: `L221-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L221-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L221-L236) · [Before (L158-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L158-L170)

```diff
-       createAnimationFrameWithoutPrecomputes(OO, yO, EO) {
-         let kO, LO, zO = null;
-         var nO;
-         if ("object" === typeof yO && "point" in yO) zO = null !== (nO = yO.Wz) && void 0 !== nO ? nO : null, kO = yO.point, LO = yO.point;
-         else if ("object" === typeof yO && "pre" in yO) {
-           var dO;
-           zO = null !== (dO = yO.Wz) && void 0 !== dO ? dO : null, kO = yO.pre, LO = yO.post
-         } else kO = yO, LO = yO;
-         return {
-           timeFraction: OO,
-           Wz: this.createLerpMode(zO),
-           pre: EO(kO),
-           post: EO(LO)
+       onEvent(DD) {
+         if (this.ue) return;
+         const JD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
+         for (let FD = 0; FD + 8 <= DD.byteLength; FD += 8) {
+           const DD = JD.getUint8(FD),
+             kD = JD.getUint32(FD + 4, !0);
+           if (DD === zD) {
+             this.answered.delete(kD), this.release(kD);
+             continue
+           }
+           const sD = {
+             kind: JD.getUint8(FD + 1),
+             index: JD.getUint8(FD + 2),
+             word: kD
+           };
+           DD === uD ? this.want(sD) : DD === pD && this.loading.delete(BD(sD))
```

#### 18. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L173-L174` → after: `L239-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L239-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L239-L246) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L173-L174)

```diff
-       createLerpMode(OO) {
-         return null === OO ? kO.k.Linear : HO.LERP_MODE_SCHEMA_MAPPING[OO]
+       reload(DD, JD) {
+         const FD = FD => DD.includes(FD.kind) && (void 0 === JD || JD(FD)),
+           kD = new Map;
+         for (const sD of this.answered.values()) FD(sD) && kD.set(BD(sD), sD);
+         for (const [sD, {
+             key: UD
+           }] of this.loading) FD(UD) && kD.set(sD, UD);
+         this.loadAgain(kD.values())
```

#### 19. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L176-L183` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L248-L249) · [Before (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L176-L183)

```diff
-     }
-     HO.LERP_MODE_SCHEMA_MAPPING = {
-       linear: kO.k.Linear,
-       "catmull-rom-spline": kO.k.CatmullRomSpline
-     };
-     class QO {
-       constructor(OO) {
-         this.animationSchema = OO
+       loadAgain(DD) {
+         for (const JD of DD) this.loading.delete(BD(JD)), this.want(JD)
```

#### 20. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L185-L195` → after: `L251-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L251-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L251-L256) · [Before (L185-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L185-L195)

```diff
-       createAnimationScript() {
-         const {
-           animation_length: OO,
-           loop: yO,
-           bones: EO
-         } = this.animationSchema;
-         return {
-           Xz: Math.round(1e3 * OO),
-           az: this.createLoopMode(null !== yO && void 0 !== yO && yO),
-           Cz: this.createNodeSkeletonAnimationScript(null !== EO && void 0 !== EO ? EO : null)
-         }
+       drain(DD) {
+         if (null !== DD)
+           for (; this.ready.length > 0;) {
+             if (!DD(dD, 0, this.ready[0].record)) return;
+             this.ready.shift()
+           }
```

#### 21. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L197-L215` → after: `L258-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L258-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L258-L261) · [Before (L197-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L197-L215)

```diff
-       createLoopMode(OO) {
-         switch (OO) {
-           case !1:
-             return kO.m.NoLoop;
-           case !0:
-             return kO.m.LoopOnLastFrame;
-           case "hold_on_last_frame":
-             return kO.m.HoldOnLastFrame
-         }
-         throw new Error(`Invalid Blockbench loop mode schema: ${OO}`)
-       }
-       createNodeSkeletonAnimationScript(OO) {
-         if (null === OO) return null;
-         const yO = {};
-         for (const EO in OO) {
-           const kO = OO[EO];
- ... (3 more removed lines; see GitHub link above)
+       dispose() {
+         this.ue = !0, this.loading.clear(), this.ready.length = 0;
+         for (const DD of this.answered.keys()) this.release(DD);
+         this.answered.clear()
```

#### 22. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L217-L226` → after: `L263-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L263-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L263-L314) · [Before (L217-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L217-L226)

```diff
-       createNodeAnimationScript(OO) {
-         const {
-           rotation: yO,
-           position: EO,
-           scale: kO
-         } = OO;
-         return {
-           rotation: this.createAnimationTimeline(null !== yO && void 0 !== yO ? yO : null, RO, tO, !0),
-           position: this.createAnimationTimeline(null !== EO && void 0 !== EO ? EO : null, cO, wO, !1),
-           scale: this.createAnimationTimeline(null !== kO && void 0 !== kO ? kO : null, bO, wO, !1)
+       want(DD) {
+         const JD = BD(DD);
+         if (this.loading.has(JD)) return;
+         const FD = {
+           key: DD
+         };
+         this.loading.set(JD, FD), this.loadKey(DD).then((kD => {
+           this.ue || this.loading.get(JD) !== FD ? this.release(kD.id) : (this.loading.delete(JD), this.answered.set(kD.id, DD), this.ready.push({
+             record: SD(DD, eD, kD),
+             key: DD,
+             id: kD.id
+           }))
+         }), (kD => {
+           if (this.ue || this.loading.get(JD) !== FD) return;
+           this.loading.delete(JD), this.onFailure({
+             key: DD,
+ ... (36 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L229-L249` → after: `L317-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L317-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L317-L327) · [Before (L229-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L229-L249)

```diff
-       createAnimationTimeline(OO, yO, EO, kO) {
-         if (null === OO) return [];
-         (Array.isArray(OO) || "number" === typeof OO) && (OO = {
-           "0.0": OO
-         });
-         const LO = Object.entries(OO).map((OO => {
-           let [EO, kO] = OO;
-           const LO = Number(EO) / this.animationSchema.animation_length;
-           return this.createAnimationFrameWithoutPrecomputes(LO, kO, yO)
-         })).filter(hO);
-         LO.sort(((OO, yO) => OO.timeFraction - yO.timeFraction)), kO && function(OO) {
-           for (let yO = 1; yO < OO.length; yO++) {
-             const EO = OO[yO - 1].post,
-               kO = OO[yO],
-               LO = FO(kO.pre),
-               zO = FO(kO.post),
- ... (5 more removed lines; see GitHub link above)
+       async glbImage(DD) {
+         var JD;
+         let FD = this.glbImages.get(DD.word);
+         if (void 0 === FD) {
+           const JD = this.glbTakenCount.get(DD.word),
+             kD = LD(await this.sources.glbUrl(DD.word), DD);
+           try {
+             FD = ID(await this.fetchFile(kD))
+           } catch (sD) {
+             throw new xD.b("fetch", kD, {
+               cause: sD
```

#### 24. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L252-L263` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L330) · [Before (L252-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L252-L263)

```diff
-         }(LO);
-         const zO = [];
-         for (let HO = 0; HO < LO.length; HO++) {
-           var nO, dO, BO;
-           const OO = LO[HO],
-             yO = null !== (nO = LO[HO - 1]) && void 0 !== nO ? nO : OO,
-             kO = null !== (dO = LO[HO + 1]) && void 0 !== dO ? dO : OO,
-             QO = null !== (BO = LO[HO + 2]) && void 0 !== BO ? BO : kO;
-           zO.push({
-             ...OO,
-             ...EO(yO.post, yO.timeFraction, OO.post, OO.timeFraction, kO.pre, kO.timeFraction, QO.pre, QO.timeFraction)
-           })
+           this.glbTakenCount.get(DD.word) === JD && this.glbImages.set(DD.word, FD)
```

#### 25. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L267-L274` → after: `L338-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L338-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L338-L423) · [Before (L267-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L267-L274)

```diff
-       createAnimationFrameWithoutPrecomputes(OO, yO, EO) {
-         let kO, LO, zO = null;
-         if ("object" === typeof yO && "post" in yO) {
-           var nO;
-           zO = null !== (nO = yO.lerp_mode) && void 0 !== nO ? nO : null, LO = EO(yO.post), kO = void 0 !== yO.pre ? EO(yO.pre) : LO
-         } else {
-           const OO = EO(yO);
-           LO = OO, kO = OO
+     }
+ 
+     function BD(DD) {
+       let {
+         kind: JD,
+         index: FD,
+         word: kD
+       } = DD;
+       return `${JD}:${FD}:${kD}`
+     }
+ 
+     function LD(DD, JD) {
+       if (null === DD) throw new xD.b("fetch", `no URL for image ${BD(JD)}`, {
+         cause: null
+       });
+       return DD
+ ... (70 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L276-L280` → after: `L425-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L425-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L425-L436) · [Before (L276-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L276-L280)

```diff
-         return {
-           timeFraction: OO,
-           Wz: this.createLerpMode(zO),
-           pre: kO,
-           post: LO
+       }
+       setFollower(DD) {
+         this.follower = DD, this.startFollower()
+       }
+       wanted() {
+         this.isWanted = !0;
+         for (const DD of [...this.wantedListeners]) DD();
+         this.startFollower()
+       }
+       onWanted(DD) {
+         return this.wantedListeners.add(DD), () => {
+           this.wantedListeners.delete(DD)
```

#### 27. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L283-L284` → after: `L439-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L439-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L439-L494) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L283-L284)

```diff
-       createLerpMode(OO) {
-         return null === OO ? kO.k.Linear : QO.LERP_MODE_SCHEMA_MAPPING[OO]
+       onChange(DD) {
+         return this.listeners.add(DD), () => {
+           this.listeners.delete(DD)
+         }
+       }
+       startFollower() {
+         const DD = this.follower;
+         this.isWanted && null !== DD && (this.follower = null, DD((() => {
+           this.follower = DD
+         })))
+       }
+       change(DD) {
+         const JD = this.current;
+         if (DD(), this.current !== JD)
+           for (const FD of this.listeners) FD()
+       }
+ ... (40 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L289` → after: `L501-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L501-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L501-L530) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L289)

```diff
-       return Number.isFinite(OO.timeFraction) && VO(OO.pre) && VO(OO.post)
+       const JD = [kD.h.ArmourAtlas, kD.h.LifeformAtlas, kD.h.GroupAtlas, kD.h.BlockImage, kD.h.Particle];
+       DD.reload(JD, (DD => {
+         switch (DD.kind) {
+           case kD.h.Particle:
+             return DD.index === kD.l.Item;
+           case kD.h.LifeformAtlas:
+             return DD.word !== zD;
+           default:
+             return !0
+         }
+       }))
+     }
+   },
+   43989: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => kD,
+ ... (14 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L293` → after: `L534-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L534-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L534-L536) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L293)

```diff
-       return Number.isFinite(OO[0]) && Number.isFinite(OO[1]) && Number.isFinite(OO[2])
+       uD((() => {
+         window.location.replace(DD(window.location.href))
+       }))
```

#### 30. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L296-L305` → after: `L539-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L539-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L539-L547) · [Before (L296-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L296-L305)

```diff
-     function tO(OO, yO, EO, kO, LO, zO, nO, dO) {
-       const BO = zO - yO,
-         HO = zO - kO,
-         QO = dO - kO,
-         hO = [null, null, null];
-       for (let VO = 0; VO < hO.length; VO++) hO[VO] = gO(OO[VO], EO[VO], LO[VO], nO[VO], BO, QO);
-       return {
-         Az: HO,
-         ez: hO
-       }
+     function dD(DD) {
+       Promise.resolve().then((() => FD(121))).then((JD => {
+         let {
+           currentUrl: FD
+         } = JD;
+         xD((() => FD.mergeSearchParamsInto(DD)))
+       }), (() => {
+         xD((() => DD))
+       }))
```

#### 31. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L308-L312` → after: `L550-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L550-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L550-L592) · [Before (L308-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L308-L312)

```diff
-     function gO(OO, yO, EO, kO, zO, nO) {
-       return {
-         Mz: LO.c.computeShortestRotation(OO, EO) / zO,
-         yn: LO.c.computeShortestRotation(yO, kO) / nO,
-         delta: LO.c.computeShortestRotation(yO, EO)
+     function uD(DD) {
+       null !== window.onbeforeunload ? Promise.resolve().then((() => FD(2481))).then((JD => {
+         let {
+           prepareForUnloadWithoutConfirmation: FD
+         } = JD;
+         try {
+           FD()
+         } catch (kD) {
+           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", kD), window.onbeforeunload = null
+         }
+         DD()
+       }), (() => {
+         window.onbeforeunload = null, DD()
+       })) : DD()
+     }
+   },
+ ... (27 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L316-L324` → after: `L596-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L596-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L596-L600) · [Before (L316-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L316-L324)

```diff
-     function wO(OO, yO, EO, kO, LO, zO, nO, dO) {
-       const BO = zO - yO,
-         HO = zO - kO,
-         QO = dO - kO,
-         hO = [null, null, null];
-       for (let VO = 0; VO < hO.length; VO++) hO[VO] = {
-         Mz: (LO[VO] - OO[VO]) / BO,
-         yn: (nO[VO] - EO[VO]) / QO,
-         delta: LO[VO] - EO[VO]
+     function eD() {
+       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sD;
+       xD + dD.length === 0 && (uD = !1);
+       const JD = {
+         fps: DD
```

#### 33. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L326-L328` → after: `L602-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L602-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/308.js#L602-L604) · [Before (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/308.js#L326-L328)

```diff
-       return {
-         Az: HO,
-         ez: hO
+       return dD.push(JD), () => {
+         const DD = dD.indexOf(JD);
+         DD >= 0 && dD.splice(DD, 1)
```
